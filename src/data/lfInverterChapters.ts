import { BiText, ChapterDef } from '../types';
import { createDefaultLfParams, LfSimParams } from '../utils/lfInverterPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « onduleur 600 W basse fréquence ». */
export function buildLfParams(chapterId: number, exampleId?: string): LfSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<LfSimParams> = {}) => createDefaultLfParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'lf1-noload') return d(ex, { pLoad: 0, probe: 'out' });
      if (ex === 'lf1-300') return d(ex, { pLoad: 300, probe: 'out' });
      return d('lf1-base', { probe: 'out' });
    case 2:
      if (ex === 'lf2-5k') return d(ex, { fSw: 5e3, probe: 'spwm' });
      if (ex === 'lf2-25k') return d(ex, { fSw: 25e3, probe: 'spwm' });
      return d('lf2-spwm', { probe: 'spwm' });
    case 3:
      if (ex === 'lf3-n1') return d(ex, { nPar: 1, probe: 'share' });
      if (ex === 'lf3-n4') return d(ex, { nPar: 4, probe: 'share' });
      return d('lf3-share', { probe: 'share' });
    case 4:
      if (ex === 'lf4-pf') return d(ex, { pf: 0.7, probe: 'out' });
      if (ex === 'lf4-low') return d(ex, { vBat: 22, probe: 'bat' });
      return d('lf4-bat', { probe: 'bat' });
    case 5:
      if (ex === 'lf5-dc') return d(ex, { fault: 'dc-bias', probe: 'out' });
      if (ex === 'lf5-cap') return d(ex, { fault: 'cap-dry', probe: 'bat' });
      return d('lf5-gate', { fault: 'gate-open', probe: 'share' });
    default:
      return d('lf1-base', { probe: 'out' });
  }
}

const VARS = [
  { symbol: '$n$', meaning: t('Rapport du transformateur 14 V : 230 V', 'نسبة المحوّل 14 V : 230 V', 'Transformer ratio 14 V : 230 V'), unit: '$16{,}4$' },
  { symbol: '$m$', meaning: t('Indice de modulation SPWM', 'مؤشّر التضمين SPWM', 'SPWM modulation index'), unit: '$0 \\dots 0{,}97$' },
  { symbol: '$V_{bus}$', meaning: t('Tension batterie aux bornes du pont', 'جهد البطارية على أطراف الجسر', 'Battery voltage at the bridge'), unit: '$21 \\dots 29\\,\\text{V}$' },
  { symbol: '$R_{DS(on)}$', meaning: t('Résistance d’un IRF3205 passant', 'مقاومة IRF3205 في التوصيل', 'On-resistance of one IRF3205'), unit: '$8\\,\\text{m}\\Omega$ max à $25\\,°\\text{C}$' },
  { symbol: '$f_{sw}$', meaning: t('Fréquence de découpage', 'تردد التقطيع', 'Switching frequency'), unit: '$5 \\dots 25\\,\\text{kHz}$' },
];

export const LF_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Architecture
  {
    id: 1,
    slug: 'lf-architecture',
    pageRef: 'Cas 1 · Architecture',
    title: t('De 24 V continus à 230 V alternatifs', 'من 24 V مستمرّة إلى 230 V متناوبة', 'From 24 V DC to 230 V AC'),
    subtitle: t(
      'Deux batteries de $12\\,\\text{V}$ en série alimentent un pont en H de MOSFET qui attaque un transformateur $50\\,\\text{Hz}$ de $14\\,\\text{V}$ : $230\\,\\text{V}$. C’est l’architecture des onduleurs « basse fréquence » des secours domestiques.',
      'بطاريتان بـ $12\\,\\text{V}$ على التسلسل تغذّيان جسراً H من MOSFET يقود محوّلاً $50\\,\\text{Hz}$ بنسبة $14\\,\\text{V}$ : $230\\,\\text{V}$. إنها بنية العاكسات «منخفضة التردد» في أنظمة الطوارئ المنزلية.',
      'Two $12\\,\\text{V}$ batteries in series feed a MOSFET H-bridge driving a $50\\,\\text{Hz}$ transformer, $14\\,\\text{V}$ : $230\\,\\text{V}$. This is the architecture of “low-frequency” home backup inverters.'
    ),
    analogyTitle: t('Le levier et le treuil', 'الرافعة والونش', 'The Lever and the Winch'),
    analogyText: t(
      'Un treuil permet de soulever une voiture à la main : on tourne beaucoup, avec peu de force.\n\n- Côté batterie, la « force » (la tension) est faible et le « mouvement » (le courant) énorme : $44\\,\\text{A}$.\n- Le transformateur échange l’un contre l’autre : $16{,}4$ fois plus de tension, $16{,}4$ fois moins de courant.\n- Comme tout mécanisme, il a ses frottements : ici, environ $11\\,\\%$ de pertes.',
      'يسمح الونش برفع سيارة باليد: ندير كثيراً بقوّة قليلة.\n\n- من جهة البطارية «القوّة» (الجهد) ضعيفة و«الحركة» (التيار) هائلة: ‏$44\\,\\text{A}$.\n- يبادل المحوّل إحداهما بالأخرى: جهد أكبر بـ $16.4$ مرّة وتيار أصغر بـ $16.4$ مرّة.\n- وككلّ آلية له احتكاكه: هنا نحو $11\\,\\%$ ضياعات.',
      'A winch lets you lift a car by hand: you turn a lot, with little force.\n\n- On the battery side, the “force” (voltage) is low and the “motion” (current) huge: $44\\,\\text{A}$.\n- The transformer trades one for the other: $16.4$ times more voltage, $16.4$ times less current.\n- Like any mechanism, it has friction: here, about $11\\,\\%$ losses.'
    ),
    theory: [
      {
        fr: "### Pourquoi un transformateur 50 Hz\nLe pont en H ne sait produire qu’une tension alternative inférieure à celle de la batterie ($\\approx 24\\,\\text{V}$ crête). Il faut donc élever.\n\n- Transformateur $14\\,\\text{V} : 230\\,\\text{V}$, soit $n = 16{,}4$ : $14\\,\\text{V}$ efficaces font $19{,}8\\,\\text{V}$ crête, une marge confortable sous $24\\,\\text{V}$.\n- Lourd (≈ $8\\,\\text{kg}$ de fer et de cuivre), mais robuste : isolation galvanique et forte tenue aux surcharges de démarrage (moteurs, compresseurs).\n- Côté primaire, $600\\,\\text{W}$ sous $14\\,\\text{V}$ demandent $43{,}9\\,\\text{A}$ efficaces, $62\\,\\text{A}$ crête.\n\n[À retenir : un onduleur basse fréquence est un pont en H basse tension suivi d’un transformateur élévateur.]",
        ar: "### لماذا محوّل 50 Hz\nلا ينتج الجسر H إلا جهداً متناوباً أصغر من جهد البطارية (نحو $24\\,\\text{V}$ ذروةً). لا بدّ إذن من الرفع.\n\n- محوّل $14\\,\\text{V} : 230\\,\\text{V}$ أي $n = 16.4$: ‏$14\\,\\text{V}$ فعّالة تعطي $19.8\\,\\text{V}$ ذروةً، بهامش مريح تحت $24\\,\\text{V}$.\n- ثقيل (نحو $8\\,\\text{kg}$ من الحديد والنحاس) لكنه متين: عزل غلفاني وتحمّل كبير لتيارات إقلاع المحرّكات والضواغط.\n- في الابتدائي تتطلّب $600\\,\\text{W}$ تحت $14\\,\\text{V}$ ‏$43.9\\,\\text{A}$ فعّالة و$62\\,\\text{A}$ ذروةً.\n\n[للتذكّر : العاكس منخفض التردد جسر H منخفض الجهد يليه محوّل رافع.]",
        en: "### Why a 50 Hz transformer\nThe H-bridge can only produce an AC voltage lower than the battery's ($\\approx 24\\,\\text{V}$ peak). So it must be stepped up.\n\n- A $14\\,\\text{V} : 230\\,\\text{V}$ transformer, $n = 16.4$: $14\\,\\text{V}$ rms is $19.8\\,\\text{V}$ peak, comfortably below $24\\,\\text{V}$.\n- Heavy (≈ $8\\,\\text{kg}$ of iron and copper) but rugged: galvanic isolation and strong tolerance of start-up surges (motors, compressors).\n- On the primary, $600\\,\\text{W}$ at $14\\,\\text{V}$ needs $43.9\\,\\text{A}$ rms, $62\\,\\text{A}$ peak.\n\n[Key point : a low-frequency inverter is a low-voltage H-bridge followed by a step-up transformer.]",
      },
      {
        fr: "### Le bilan de puissance\nÀ $600\\,\\text{W}$ sous $25\\,\\text{V}$, la batterie fournit $676\\,\\text{W}$ : rendement $88{,}8\\,\\%$. Les $76\\,\\text{W}$ perdus se répartissent ainsi :\n\n- cuivre du transformateur $30{,}9\\,\\text{W}$ ($I_p^2 \\times 16\\,\\text{m}\\Omega$) et fer $12\\,\\text{W}$ ;\n- MOSFET $16{,}8\\,\\text{W}$ (conduction $13{,}1$, commutation $3{,}6$) ;\n- câbles et fusible $8{,}8\\,\\text{W}$, électronique et ventilateur $6\\,\\text{W}$, condensateurs $1{,}6\\,\\text{W}$.\n\n[À retenir : à basse tension, chaque milliohm compte : $44\\,\\text{A}$ dans $1\\,\\text{m}\\Omega$ font déjà $2\\,\\text{W}$.]",
        ar: "### حصيلة القدرة\nعند $600\\,\\text{W}$ تحت $25\\,\\text{V}$ تقدّم البطارية $676\\,\\text{W}$: المردود $88.8\\,\\%$. وتتوزّع الـ $76\\,\\text{W}$ الضائعة هكذا:\n\n- نحاس المحوّل $30.9\\,\\text{W}$ ‏($I_p^2 \\times 16\\,\\text{m}\\Omega$) وحديده $12\\,\\text{W}$؛\n- MOSFET ‏$16.8\\,\\text{W}$ (توصيل $13.1$ وتبديل $3.6$)؛\n- الكابلات والمصهر $8.8\\,\\text{W}$، والإلكترونيات والمروحة $6\\,\\text{W}$، والمكثّفات $1.6\\,\\text{W}$.\n\n[للتذكّر : في الجهد المنخفض كلّ ميلي أوم مهمّ: ‏$44\\,\\text{A}$ في $1\\,\\text{m}\\Omega$ تعطي $2\\,\\text{W}$.]",
        en: "### The power budget\nAt $600\\,\\text{W}$ from $25\\,\\text{V}$, the battery supplies $676\\,\\text{W}$: $88.8\\,\\%$ efficiency. The $76\\,\\text{W}$ lost break down as:\n\n- transformer copper $30.9\\,\\text{W}$ ($I_p^2 \\times 16\\,\\text{m}\\Omega$) and iron $12\\,\\text{W}$;\n- MOSFETs $16.8\\,\\text{W}$ (conduction $13.1$, switching $3.6$);\n- cables and fuse $8.8\\,\\text{W}$, electronics and fan $6\\,\\text{W}$, capacitors $1.6\\,\\text{W}$.\n\n[Key point : at low voltage every milliohm counts: $44\\,\\text{A}$ through $1\\,\\text{m}\\Omega$ is already $2\\,\\text{W}$.]",
      },
    ],
    formula: '$I_p \\approx \\dfrac{n\\,P}{V_{out}\\cos\\varphi} = \\dfrac{16{,}4 \\times 600}{230} \\approx 43\\,\\text{A}, \\qquad \\eta = \\dfrac{P_{out}}{P_{bat}}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'lf1-base',
        pageRef: 'Ex. 1.1',
        title: t('600 W sur une charge résistive', '600 W على حمل مقاوم', '600 W into a Resistive Load'),
        summary: t(
          'Sortie $230\\,\\text{V}$ sinusoïdale ; au primaire, $43{,}9\\,\\text{A}$ efficaces, $62\\,\\text{A}$ crête, en phase avec la tension.',
          'مخرج $230\\,\\text{V}$ جيبي؛ وفي الابتدائي $43.9\\,\\text{A}$ فعّالة و$62\\,\\text{A}$ ذروةً على طور الجهد.',
          'Sinusoidal $230\\,\\text{V}$ output; on the primary, $43.9\\,\\text{A}$ rms, $62\\,\\text{A}$ peak, in phase with the voltage.'
        ),
        howItWorks: t(
          '1. Sonde « Sortie » : tension de sortie (bleu, $325\\,\\text{V}$ crête) et courant primaire (rouge).\n2. $600\\,\\text{W} / 14\\,\\text{V} = 42{,}9\\,\\text{A}$ pour la charge ; le condensateur de sortie et l’inductance magnétisante ajoutent une petite composante réactive.\n3. Batterie : $27{,}3\\,\\text{A}$ en moyenne sous $24{,}7\\,\\text{V}$ à ses bornes.',
          '1. مسبار «المخرج»: جهد المخرج (أزرق، $325\\,\\text{V}$ ذروةً) والتيار الابتدائي (أحمر).\n2. ‏$600\\,\\text{W} / 14\\,\\text{V} = 42.9\\,\\text{A}$ للحمل؛ ويضيف مكثّف المخرج والمحاثّة المغنطة مركّبة ردّية صغيرة.\n3. البطارية: ‏$27.3\\,\\text{A}$ في المتوسّط تحت $24.7\\,\\text{V}$ على أطرافها.',
          '1. “Output” probe: output voltage (blue, $325\\,\\text{V}$ peak) and primary current (red).\n2. $600\\,\\text{W} / 14\\,\\text{V} = 42.9\\,\\text{A}$ for the load; the output capacitor and magnetising inductance add a small reactive part.\n3. Battery: $27.3\\,\\text{A}$ on average at $24.7\\,\\text{V}$ across its terminals.'
        ),
        components: ['Transformateur 14 V : 230 V 800 VA', '2 × batterie 12 V 100 Ah'],
      },
      {
        id: 'lf1-noload',
        pageRef: 'Ex. 1.2',
        title: t('À vide : 19 W tout de même', 'في الفراغ: 19 W مع ذلك', 'No Load: Still 19 W'),
        summary: t(
          'Sans aucune charge, l’onduleur tire $0{,}76\\,\\text{A}$ à la batterie ($19\\,\\text{W}$) : pertes fer, électronique et courant réactif du filtre.',
          'دون أيّ حمل يسحب العاكس $0.76\\,\\text{A}$ من البطارية ($19\\,\\text{W}$): ضياعات الحديد والإلكترونيات والتيار الردّي للمرشّح.',
          'With no load at all, the inverter draws $0.76\\,\\text{A}$ from the battery ($19\\,\\text{W}$): iron losses, electronics and the filter’s reactive current.'
        ),
        howItWorks: t(
          '1. Le condensateur de sortie ($4{,}7\\,\\mu\\text{F}$, vu comme $1{,}27\\,\\text{mF}$ au primaire) appelle $5{,}6\\,\\text{A}$ ; l’inductance magnétisante en compense $1{,}2\\,\\text{A}$ : $4{,}5\\,\\text{A}$ circulent au primaire.\n2. Ce courant est réactif : il ne coûte que ses pertes Joule, mais le fer coûte $12\\,\\text{W}$ en permanence.\n3. Une batterie de $100\\,\\text{Ah}$ se vide en quelques jours rien qu’à vide : d’où le mode « veille » des onduleurs du commerce.',
          '1. يستدعي مكثّف المخرج ($4.7\\,\\mu\\text{F}$، يُرى $1.27\\,\\text{mF}$ في الابتدائي) ‏$5.6\\,\\text{A}$؛ وتعوّض المحاثّة المغنطة $1.2\\,\\text{A}$ منها: يدور $4.5\\,\\text{A}$ في الابتدائي.\n2. هذا التيار ردّي: لا يكلّف إلا ضياعات جول، لكن الحديد يكلّف $12\\,\\text{W}$ باستمرار.\n3. تفرغ بطارية $100\\,\\text{Ah}$ في بضعة أيام في الفراغ وحده: ومن هنا وضع «الاستعداد» في العاكسات التجارية.',
          '1. The output capacitor ($4.7\\,\\mu\\text{F}$, seen as $1.27\\,\\text{mF}$ on the primary) draws $5.6\\,\\text{A}$; the magnetising inductance cancels $1.2\\,\\text{A}$ of it: $4.5\\,\\text{A}$ flow in the primary.\n2. This current is reactive: it only costs its Joule losses, but the iron costs $12\\,\\text{W}$ continuously.\n3. A $100\\,\\text{Ah}$ battery empties in a few days at no load alone: hence the “standby” mode of commercial inverters.'
        ),
        components: ['C de sortie 4,7 µF 275 V~ X2'],
      },
      {
        id: 'lf1-300',
        pageRef: 'Ex. 1.3',
        title: t('Mi-charge : le meilleur rendement', 'نصف الحمل: أفضل مردود', 'Half Load: The Best Efficiency'),
        summary: t(
          'À $300\\,\\text{W}$, le rendement monte à $89{,}8\\,\\%$ : $334\\,\\text{W}$ tirés de la batterie, $13{,}4\\,\\text{A}$.',
          'عند $300\\,\\text{W}$ يرتفع المردود إلى $89.8\\,\\%$: ‏$334\\,\\text{W}$ تُسحب من البطارية، ‏$13.4\\,\\text{A}$.',
          'At $300\\,\\text{W}$, efficiency rises to $89.8\\,\\%$: $334\\,\\text{W}$ drawn from the battery, $13.4\\,\\text{A}$.'
        ),
        howItWorks: t(
          '1. Les pertes fixes (fer $12\\,\\text{W}$, électronique $6\\,\\text{W}$) pèsent lourd à faible charge.\n2. Les pertes Joule croissent comme $I^2$ : cuivre $8{,}3\\,\\text{W}$ à $300\\,\\text{W}$, $30{,}9\\,\\text{W}$ à $600\\,\\text{W}$.\n3. Le rendement est maximal quand pertes fixes et pertes variables sont du même ordre : ici vers la mi-charge.',
          '1. تثقل الضياعات الثابتة (الحديد $12\\,\\text{W}$ والإلكترونيات $6\\,\\text{W}$) عند الحمل الضعيف.\n2. تنمو ضياعات جول كـ $I^2$: النحاس $8.3\\,\\text{W}$ عند $300\\,\\text{W}$ و$30.9\\,\\text{W}$ عند $600\\,\\text{W}$.\n3. يبلغ المردود أقصاه حين تتقارب الضياعات الثابتة والمتغيّرة: هنا نحو نصف الحمل.',
          '1. Fixed losses (iron $12\\,\\text{W}$, electronics $6\\,\\text{W}$) weigh heavily at light load.\n2. Joule losses grow as $I^2$: copper $8.3\\,\\text{W}$ at $300\\,\\text{W}$, $30.9\\,\\text{W}$ at $600\\,\\text{W}$.\n3. Efficiency peaks when fixed and variable losses are of the same order: here around half load.'
        ),
        components: ['Charge 300 W'],
      },
    ],
    prediction: {
      question: t(
        'Deux batteries plomb $12\\,\\text{V}$ $100\\,\\text{Ah}$ alimentent l’onduleur à $600\\,\\text{W}$ ($27\\,\\text{A}$). Combien de temps d’autonomie utile, sans abîmer les batteries ?',
        'تغذّي بطاريتا رصاص $12\\,\\text{V}$ ‏$100\\,\\text{Ah}$ العاكس عند $600\\,\\text{W}$ ($27\\,\\text{A}$). كم من الاستقلالية المفيدة دون إتلاف البطاريتين؟',
        'Two $12\\,\\text{V}$ $100\\,\\text{Ah}$ lead-acid batteries run the inverter at $600\\,\\text{W}$ ($27\\,\\text{A}$). How much useful runtime, without damaging the batteries?'
      ),
      options: [t('environ 7 h', 'نحو 7 ساعات', 'about 7 h'), t('environ 3 h 40', 'نحو 3 ساعات و40 دقيقة', 'about 3 h 40'), t('environ 1 h 30', 'نحو ساعة ونصف', 'about 1 h 30')],
      correctIndex: 2,
      explanation: t(
        'Les batteries sont en série : $100\\,\\text{Ah}$ sous $24\\,\\text{V}$, soit $3{,}7\\,\\text{h}$ en théorie. Mais à ce régime (≈ C/4) un accumulateur plomb ne rend qu’environ $80\\,\\%$ de sa capacité, et on ne le décharge pas sous $50\\,\\%$ pour préserver sa durée de vie : $\\approx 1\\,\\text{h}\\,30$.',
        'البطاريتان على التسلسل: ‏$100\\,\\text{Ah}$ تحت $24\\,\\text{V}$ أي $3.7\\,\\text{h}$ نظرياً. لكن عند هذا النظام (نحو C/4) لا تعطي بطارية الرصاص إلا نحو $80\\,\\%$ من سعتها، ولا تُفرَّغ تحت $50\\,\\%$ حفاظاً على عمرها: نحو ساعة ونصف.',
        'The batteries are in series: $100\\,\\text{Ah}$ at $24\\,\\text{V}$, i.e. $3.7\\,\\text{h}$ in theory. But at this rate (≈ C/4) a lead-acid battery only delivers about $80\\,\\%$ of its capacity, and it is not discharged below $50\\,\\%$ to preserve its life: $\\approx 1\\,\\text{h}\\,30$.'
      ),
    },
    teacherNote: t(
      'Mesurer à la pince ampèremétrique DC le courant batterie à vide puis à mi-charge : la consommation à vide surprend toujours. Comparer avec la plaque signalétique (« courant à vide »).',
      'قيسوا بكمّاشة أمبيرية DC تيار البطارية في الفراغ ثم عند نصف الحمل: استهلاك الفراغ يفاجئ دائماً. قارنوه بلوحة البيانات («تيار الفراغ»).',
      'Measure the battery current with a DC clamp meter at no load, then at half load: the no-load draw always surprises. Compare with the nameplate (“no-load current”).'
    ),
  },

  // ------------------------------------------------------------------ 2 · SPWM et filtre
  {
    id: 2,
    slug: 'lf-spwm',
    pageRef: 'Cas 2 · SPWM',
    title: t('Fabriquer une sinusoïde par découpage', 'صنع موجة جيبية بالتقطيع', 'Building a Sine Wave by Switching'),
    subtitle: t(
      'Le pont ne connaît que trois états : $+V_{bus}$, $0$ et $-V_{bus}$. En modulant la largeur des impulsions au rythme d’une sinusoïde, puis en filtrant, on obtient une sortie à moins de $1\\,\\%$ de distorsion.',
      'لا يعرف الجسر إلا ثلاث حالات: ‏$+V_{bus}$ و$0$ و$-V_{bus}$. بتضمين عرض النبضات على إيقاع موجة جيبية ثم الترشيح نحصل على مخرج بتشوّه أقلّ من $1\\,\\%$.',
      'The bridge only knows three states: $+V_{bus}$, $0$ and $-V_{bus}$. By modulating pulse width with a sine wave, then filtering, we get an output with less than $1\\,\\%$ distortion.'
    ),
    analogyTitle: t('Le cycliste et le pédalier', 'الدرّاج والدوّاسة', 'The Cyclist and the Pedals'),
    analogyText: t(
      'Un cycliste ne pédale pas « un peu » : il appuie à fond par petites poussées.\n\n- La masse du vélo lisse ces poussées en une vitesse régulière.\n- Pour ralentir ou accélérer, il change la durée de chaque poussée, pas sa force.\n- Ici, les poussées sont les impulsions du pont, la masse du vélo est le filtre LC.',
      'لا يدوس الدرّاج «قليلاً»: يضغط بكلّ قوّته بدفعات قصيرة.\n\n- تنعّم كتلة الدرّاجة هذه الدفعات إلى سرعة منتظمة.\n- ليبطئ أو يسرع يغيّر مدّة كلّ دفعة لا قوّتها.\n- هنا الدفعات هي نبضات الجسر وكتلة الدرّاجة هي المرشّح LC.',
      'A cyclist does not pedal “a little”: they push hard in short strokes.\n\n- The bike’s mass smooths those strokes into a steady speed.\n- To slow down or speed up, they change each stroke’s duration, not its force.\n- Here the strokes are the bridge pulses and the bike’s mass is the LC filter.'
    ),
    theory: [
      {
        fr: "### SPWM unipolaire\nLe contrôleur (type EG8010) compare une sinusoïde à $50\\,\\text{Hz}$ à une porteuse triangulaire à $f_{sw} = 20\\,\\text{kHz}$.\n\n- Un bras découpe à $f_{sw}$ avec un rapport cyclique $d = m\\,|\\sin\\theta|$ ; l’autre bras bascule seulement à $50\\,\\text{Hz}$ pour choisir le signe.\n- La moyenne glissante de $v_{AB}$ vaut $m\\,V_{bus}\\sin\\theta$ : la fondamentale a pour amplitude $m\\,V_{bus}$.\n- À $600\\,\\text{W}$ sous $25\\,\\text{V}$ : $m = 0{,}886$. La régulation agit sur $m$ pour tenir $230\\,\\text{V}$, jusqu’à la butée $m = 0{,}97$.\n\n[À retenir : la sinusoïde est dans la largeur des impulsions, pas dans leur hauteur.]",
        ar: "### SPWM أحادي القطب\nيقارن المتحكّم (من نوع EG8010) موجة جيبية $50\\,\\text{Hz}$ بموجة حاملة مثلّثية عند $f_{sw} = 20\\,\\text{kHz}$.\n\n- يقطّع ذراع عند $f_{sw}$ بنسبة دور $d = m\\,|\\sin\\theta|$؛ ولا ينقلب الذراع الآخر إلا عند $50\\,\\text{Hz}$ لاختيار الإشارة.\n- المتوسّط المنزلق لـ $v_{AB}$ يساوي $m\\,V_{bus}\\sin\\theta$: سعة الأساسية $m\\,V_{bus}$.\n- عند $600\\,\\text{W}$ تحت $25\\,\\text{V}$: ‏$m = 0.886$. يعمل التنظيم على $m$ للحفاظ على $230\\,\\text{V}$ حتى الحدّ $m = 0.97$.\n\n[للتذكّر : الموجة الجيبية في عرض النبضات لا في ارتفاعها.]",
        en: "### Unipolar SPWM\nThe controller (EG8010 type) compares a $50\\,\\text{Hz}$ sine to a triangular carrier at $f_{sw} = 20\\,\\text{kHz}$.\n\n- One leg switches at $f_{sw}$ with duty $d = m\\,|\\sin\\theta|$; the other leg only toggles at $50\\,\\text{Hz}$ to choose the sign.\n- The moving average of $v_{AB}$ is $m\\,V_{bus}\\sin\\theta$: the fundamental has amplitude $m\\,V_{bus}$.\n- At $600\\,\\text{W}$ from $25\\,\\text{V}$: $m = 0.886$. The regulation acts on $m$ to hold $230\\,\\text{V}$, up to the $m = 0.97$ limit.\n\n[Key point : the sine wave is in the pulse width, not in the pulse height.]",
      },
      {
        fr: "### Le filtre est déjà dans le transformateur\nL’inductance de fuite du transformateur ($10\\,\\mu\\text{H}$ ramenée au primaire) et le condensateur de sortie ($4{,}7\\,\\mu\\text{F} \\times n^2 = 1{,}27\\,\\text{mF}$) forment un passe-bas.\n\n- Fréquence de coupure : $f_0 = 1/2\\pi\\sqrt{LC} = 1{,}41\\,\\text{kHz}$, très au-dessus de $50\\,\\text{Hz}$.\n- À $20\\,\\text{kHz}$, l’atténuation vaut environ $(f_{sw}/f_0)^2 \\approx 200$ : il reste $0{,}23\\,\\%$ de distorsion.\n- Diviser $f_{sw}$ par deux multiplie le résidu par quatre.\n\n[À retenir : filtre du second ordre, $-40\\,\\text{dB}$ par décade au-delà de $f_0$.]",
        ar: "### المرشّح موجود في المحوّل\nتشكّل محاثّة تسرّب المحوّل ($10\\,\\mu\\text{H}$ مرجعةً إلى الابتدائي) ومكثّف المخرج ($4.7\\,\\mu\\text{F} \\times n^2 = 1.27\\,\\text{mF}$) مرشّحاً تمريرياً منخفضاً.\n\n- تردد القطع: ‏$f_0 = 1/2\\pi\\sqrt{LC} = 1.41\\,\\text{kHz}$، أعلى بكثير من $50\\,\\text{Hz}$.\n- عند $20\\,\\text{kHz}$ يبلغ التوهين نحو $(f_{sw}/f_0)^2 \\approx 200$: يبقى $0.23\\,\\%$ تشوّهاً.\n- قسمة $f_{sw}$ على اثنين تضرب البقية في أربعة.\n\n[للتذكّر : مرشّح من الرتبة الثانية، ‏$-40\\,\\text{dB}$ لكلّ عقد فوق $f_0$.]",
        en: "### The filter is already in the transformer\nThe transformer’s leakage inductance ($10\\,\\mu\\text{H}$ referred to the primary) and the output capacitor ($4.7\\,\\mu\\text{F} \\times n^2 = 1.27\\,\\text{mF}$) form a low-pass filter.\n\n- Cut-off frequency: $f_0 = 1/2\\pi\\sqrt{LC} = 1.41\\,\\text{kHz}$, far above $50\\,\\text{Hz}$.\n- At $20\\,\\text{kHz}$, attenuation is about $(f_{sw}/f_0)^2 \\approx 200$: $0.23\\,\\%$ distortion remains.\n- Halving $f_{sw}$ multiplies the residue by four.\n\n[Key point : second-order filter, $-40\\,\\text{dB}$ per decade above $f_0$.]",
      },
    ],
    formula: '$\\hat V_{1} = m\\,V_{bus}, \\qquad f_0 = \\dfrac{1}{2\\pi\\sqrt{L_f\\, n^2 C}} = 1{,}41\\,\\text{kHz}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'lf2-spwm',
        pageRef: 'Ex. 2.1',
        title: t('Une période, 400 impulsions', 'دورة واحدة، 400 نبضة', 'One Period, 400 Pulses'),
        summary: t(
          'À $20\\,\\text{kHz}$, une période de $20\\,\\text{ms}$ contient $400$ impulsions dont la largeur suit $m\\,|\\sin\\theta|$, avec $m = 0{,}886$.',
          'عند $20\\,\\text{kHz}$ تحتوي دورة $20\\,\\text{ms}$ على $400$ نبضة يتبع عرضها $m\\,|\\sin\\theta|$ مع $m = 0.886$.',
          'At $20\\,\\text{kHz}$, a $20\\,\\text{ms}$ period contains $400$ pulses whose width follows $m\\,|\\sin\\theta|$, with $m = 0.886$.'
        ),
        howItWorks: t(
          '1. Sonde « SPWM » : $v_{AB}$ (orange) saute entre $0$ et $\\pm 24{,}5\\,\\text{V}$ ; les impulsions s’élargissent vers la crête.\n2. La courbe bleue est la tension primaire après filtrage : $19{,}8\\,\\text{V}$ crête.\n3. Au point milieu de la crête, l’impulsion occupe $88{,}6\\,\\%$ de la période.',
          '1. مسبار «SPWM»: يقفز $v_{AB}$ (برتقالي) بين $0$ و$\\pm 24.5\\,\\text{V}$؛ وتتّسع النبضات نحو الذروة.\n2. المنحنى الأزرق هو الجهد الابتدائي بعد الترشيح: ‏$19.8\\,\\text{V}$ ذروةً.\n3. عند الذروة تشغل النبضة $88.6\\,\\%$ من الدورة.',
          '1. “SPWM” probe: $v_{AB}$ (orange) jumps between $0$ and $\\pm 24.5\\,\\text{V}$; pulses widen towards the peak.\n2. The blue curve is the primary voltage after filtering: $19.8\\,\\text{V}$ peak.\n3. At the peak, the pulse fills $88.6\\,\\%$ of the period.'
        ),
        components: ['Contrôleur SPWM type EG8010', '2 × IR2110'],
      },
      {
        id: 'lf2-5k',
        pageRef: 'Ex. 2.2',
        title: t('5 kHz : moins de pertes, plus de distorsion', '5 kHz: ضياعات أقلّ وتشوّه أكبر', '5 kHz: Fewer Losses, More Distortion'),
        summary: t(
          'À $5\\,\\text{kHz}$, la commutation ne coûte plus que $0{,}9\\,\\text{W}$, mais la distorsion monte à $3{,}9\\,\\%$ et le transformateur siffle.',
          'عند $5\\,\\text{kHz}$ لا يكلّف التبديل إلا $0.9\\,\\text{W}$، لكن التشوّه يرتفع إلى $3.9\\,\\%$ ويصفر المحوّل.',
          'At $5\\,\\text{kHz}$, switching only costs $0.9\\,\\text{W}$, but distortion rises to $3.9\\,\\%$ and the transformer whistles.'
        ),
        howItWorks: t(
          '1. Les pertes de commutation sont proportionnelles à $f_{sw}$ : $3{,}6\\,\\text{W}$ à $20\\,\\text{kHz}$, $0{,}9\\,\\text{W}$ à $5\\,\\text{kHz}$.\n2. L’atténuation du filtre tombe de $\\approx 200$ à $\\approx 12$ : le résidu de découpage est seize fois plus grand.\n3. $5\\,\\text{kHz}$ est en plein dans la bande audible : les tôles du transformateur vibrent.',
          '1. ضياعات التبديل متناسبة مع $f_{sw}$: ‏$3.6\\,\\text{W}$ عند $20\\,\\text{kHz}$ و$0.9\\,\\text{W}$ عند $5\\,\\text{kHz}$.\n2. ينخفض توهين المرشّح من نحو $200$ إلى نحو $12$: بقية التقطيع أكبر بستّ عشرة مرّة.\n3. ‏$5\\,\\text{kHz}$ في قلب النطاق المسموع: تهتزّ صفائح المحوّل.',
          '1. Switching losses are proportional to $f_{sw}$: $3.6\\,\\text{W}$ at $20\\,\\text{kHz}$, $0.9\\,\\text{W}$ at $5\\,\\text{kHz}$.\n2. Filter attenuation falls from $\\approx 200$ to $\\approx 12$: the switching residue is sixteen times larger.\n3. $5\\,\\text{kHz}$ is right in the audible band: the transformer laminations vibrate.'
        ),
        components: ['Transformateur 14 V : 230 V'],
      },
      {
        id: 'lf2-25k',
        pageRef: 'Ex. 2.3',
        title: t('25 kHz : la sortie la plus propre', '25 kHz: أنظف مخرج', '25 kHz: The Cleanest Output'),
        summary: t(
          'À $25\\,\\text{kHz}$, la distorsion tombe à $0{,}14\\,\\%$ mais la commutation coûte $4{,}5\\,\\text{W}$.',
          'عند $25\\,\\text{kHz}$ ينخفض التشوّه إلى $0.14\\,\\%$ لكن التبديل يكلّف $4.5\\,\\text{W}$.',
          'At $25\\,\\text{kHz}$, distortion falls to $0.14\\,\\%$ but switching costs $4.5\\,\\text{W}$.'
        ),
        howItWorks: t(
          '1. Chaque front dure $180\\,\\text{ns}$ avec trois IRF3205 par interrupteur : à $25\\,\\text{kHz}$, cela représente $0{,}9\\,\\%$ du temps.\n2. Le rendement baisse peu ($88{,}6\\,\\%$) car le cuivre du transformateur domine les pertes.\n3. Au-delà de $20\\,\\text{kHz}$ le gain en distorsion devient marginal : c’est le compromis habituel.',
          '1. تدوم كلّ جبهة $180\\,\\text{ns}$ مع ثلاثة IRF3205 لكلّ مفتاح: عند $25\\,\\text{kHz}$ يمثّل ذلك $0.9\\,\\%$ من الزمن.\n2. ينخفض المردود قليلاً ($88.6\\,\\%$) لأن نحاس المحوّل يهيمن على الضياعات.\n3. فوق $20\\,\\text{kHz}$ يصير الربح في التشوّه هامشياً: إنها التسوية المعتادة.',
          '1. Each edge lasts $180\\,\\text{ns}$ with three IRF3205s per switch: at $25\\,\\text{kHz}$, that is $0.9\\,\\%$ of the time.\n2. Efficiency drops only a little ($88.6\\,\\%$) because transformer copper dominates the losses.\n3. Above $20\\,\\text{kHz}$ the distortion gain becomes marginal: the usual compromise.'
        ),
        components: ['IRF3205 × 12'],
      },
    ],
    prediction: {
      question: t(
        'On passe de $f_{sw} = 20\\,\\text{kHz}$ à $10\\,\\text{kHz}$. La distorsion de la sortie ($0{,}23\\,\\%$) devient environ…',
        'ننتقل من $f_{sw} = 20\\,\\text{kHz}$ إلى $10\\,\\text{kHz}$. يصير تشوّه المخرج ($0.23\\,\\%$) نحو…',
        'We go from $f_{sw} = 20\\,\\text{kHz}$ to $10\\,\\text{kHz}$. Output distortion ($0.23\\,\\%$) becomes about…'
      ),
      options: [t('0,46 %', '0.46 %', '0.46 %'), t('0,9 %', '0.9 %', '0.9 %'), t('inchangée', 'دون تغيير', 'unchanged')],
      correctIndex: 1,
      explanation: t(
        'Filtre du second ordre : l’atténuation varie comme $f^2$. Diviser $f_{sw}$ par deux multiplie le résidu par quatre : $0{,}91\\,\\%$ sur le banc.',
        'مرشّح من الرتبة الثانية: يتغيّر التوهين كـ $f^2$. قسمة $f_{sw}$ على اثنين تضرب البقية في أربعة: ‏$0.91\\,\\%$ على المنصّة.',
        'Second-order filter: attenuation scales as $f^2$. Halving $f_{sw}$ multiplies the residue by four: $0.91\\,\\%$ on the bench.'
      ),
    },
    teacherNote: t(
      'À l’oscilloscope, sonde différentielle obligatoire entre les deux bras (aucun point n’est à la masse). Montrer d’abord $v_{AB}$ à $2\\,\\text{ms/div}$ puis à $20\\,\\mu\\text{s/div}$ près de la crête.',
      'على راسم الإشارات يلزم مسبار تفاضلي بين الذراعين (لا نقطة موصولة بالأرضي). اعرضوا أولاً $v_{AB}$ عند $2\\,\\text{ms/div}$ ثم عند $20\\,\\mu\\text{s/div}$ قرب الذروة.',
      'On the oscilloscope, a differential probe between the two legs is mandatory (no point is at ground). Show $v_{AB}$ first at $2\\,\\text{ms/div}$, then at $20\\,\\mu\\text{s/div}$ near the peak.'
    ),
  },

  // ------------------------------------------------------------------ 3 · MOSFET en parallèle
  {
    id: 3,
    slug: 'lf-parallel',
    pageRef: 'Cas 3 · Parallèle',
    title: t('Mettre des MOSFET en parallèle', 'وضع MOSFET على التوازي', 'Paralleling MOSFETs'),
    subtitle: t(
      'Chaque interrupteur du pont est fait de trois IRF3205 en parallèle : douze MOSFET au total. Comment se partagent-ils $62\\,\\text{A}$ crête, et pourquoi pas un seul, ou quatre ?',
      'كلّ مفتاح في الجسر مكوّن من ثلاثة IRF3205 على التوازي: اثنا عشر MOSFET في المجموع. كيف يتقاسمون $62\\,\\text{A}$ ذروةً، ولماذا لا واحد أو أربعة؟',
      'Each bridge switch is made of three IRF3205s in parallel: twelve MOSFETs in total. How do they share $62\\,\\text{A}$ peak, and why not one, or four?'
    ),
    analogyTitle: t('Les guichets du péage', 'شبابيك الأداء', 'The Toll Booths'),
    analogyText: t(
      'Trois guichets ouverts au péage : les voitures se répartissent selon la rapidité de chaque guichet.\n\n- Un guichet un peu plus rapide attire un peu plus de voitures.\n- S’il s’engorge (s’il chauffe), il ralentit et les voitures vont ailleurs : la file s’équilibre d’elle-même.\n- Ouvrir plus de guichets prend aussi du temps au chef de poste : c’est le pilote de grille.',
      'ثلاثة شبابيك مفتوحة في محطّة الأداء: تتوزّع السيارات حسب سرعة كلّ شبّاك.\n\n- الشبّاك الأسرع قليلاً يجذب سيارات أكثر قليلاً.\n- إن ازدحم (إن سخن) أبطأ فتذهب السيارات إلى غيره: يتوازن الطابور تلقائياً.\n- فتح شبابيك أكثر يأخذ أيضاً وقتاً من رئيس المحطّة: إنه مشغّل البوابة.',
      'Three toll booths open: cars spread according to each booth’s speed.\n\n- A slightly faster booth draws slightly more cars.\n- If it jams (heats up), it slows down and cars go elsewhere: the queue balances itself.\n- Opening more booths also takes the supervisor’s time: that is the gate driver.'
    ),
    theory: [
      {
        fr: "### Le partage statique\nPassants, les MOSFET se comportent comme des résistances en parallèle : chacun prend un courant inversement proportionnel à son $R_{DS(on)}$.\n\n- Dispersion de fabrication : $-6\\,\\%$, $+4\\,\\%$, $+9\\,\\%$ autour de $8\\,\\text{m}\\Omega$. Partage : $36{,}1$ / $32{,}7$ / $31{,}2\\,\\%$.\n- $R_{DS(on)}$ augmente d’environ $0{,}67\\,\\%/\\text{K}$ : le MOSFET le plus chargé chauffe, sa résistance monte, il cède du courant. Le partage est stable.\n- Résistance équivalente à $63\\,°\\text{C}$ : $3{,}4\\,\\text{m}\\Omega$ par interrupteur ; conduction $2 I_p^2 R = 13{,}1\\,\\text{W}$.\n\n[À retenir : contrairement au bipolaire, le MOSFET se met facilement en parallèle grâce au coefficient positif de $R_{DS(on)}$.]",
        ar: "### التقاسم الساكن\nفي التوصيل تتصرّف MOSFET كمقاومات على التوازي: يأخذ كلّ منها تياراً يتناسب عكسياً مع $R_{DS(on)}$ الخاصّة به.\n\n- تشتّت التصنيع: ‏$-6\\,\\%$ و$+4\\,\\%$ و$+9\\,\\%$ حول $8\\,\\text{m}\\Omega$. التقاسم: ‏$36.1$ / $32.7$ / $31.2\\,\\%$.\n- ترتفع $R_{DS(on)}$ بنحو $0.67\\,\\%/\\text{K}$: يسخن الترانزستور الأكثر تحميلاً فترتفع مقاومته فيتخلّى عن جزء من التيار. التقاسم مستقرّ.\n- المقاومة المكافئة عند $63\\,°\\text{C}$: ‏$3.4\\,\\text{m}\\Omega$ لكلّ مفتاح؛ التوصيل $2 I_p^2 R = 13.1\\,\\text{W}$.\n\n[للتذكّر : خلافاً للثنائي القطب يسهل وضع MOSFET على التوازي بفضل المعامل الموجب لـ $R_{DS(on)}$.]",
        en: "### Static sharing\nWhen on, MOSFETs behave like resistors in parallel: each takes a current inversely proportional to its $R_{DS(on)}$.\n\n- Manufacturing spread: $-6\\,\\%$, $+4\\,\\%$, $+9\\,\\%$ around $8\\,\\text{m}\\Omega$. Sharing: $36.1$ / $32.7$ / $31.2\\,\\%$.\n- $R_{DS(on)}$ rises about $0.67\\,\\%/\\text{K}$: the most loaded MOSFET heats, its resistance rises, it gives up current. Sharing is stable.\n- Equivalent resistance at $63\\,°\\text{C}$: $3.4\\,\\text{m}\\Omega$ per switch; conduction $2 I_p^2 R = 13.1\\,\\text{W}$.\n\n[Key point : unlike the bipolar transistor, the MOSFET parallels easily thanks to the positive coefficient of $R_{DS(on)}$.]",
      },
      {
        fr: "### Le prix : une commutation plus lente\nLe même IR2110 doit charger les grilles de tous les MOSFET d’un interrupteur.\n\n- Charge de commutation $Q_{sw} \\approx 60\\,\\text{nC}$ par IRF3205, courant de grille $\\approx 1\\,\\text{A}$ : un front dure $n \\times 60\\,\\text{ns}$.\n- Pertes de commutation $\\propto n$ : $1{,}2$ / $2{,}4$ / $3{,}6$ / $4{,}8\\,\\text{W}$ pour $n = 1 \\dots 4$.\n- Pertes de conduction $\\propto 1/n$ : le total MOSFET passe de $51{,}6\\,\\text{W}$ ($n = 1$) à $22{,}7$, $16{,}8$ puis $14{,}4\\,\\text{W}$.\n\n[À retenir : au-delà de trois, chaque MOSFET ajouté rapporte peu ; il faudrait un pilote de grille plus puissant.]",
        ar: "### الثمن: تبديل أبطأ\nيجب على IR2110 نفسه شحن بوابات كلّ MOSFET في المفتاح.\n\n- شحنة التبديل $Q_{sw} \\approx 60\\,\\text{nC}$ لكلّ IRF3205، وتيار البوابة نحو $1\\,\\text{A}$: تدوم الجبهة $n \\times 60\\,\\text{ns}$.\n- ضياعات التبديل $\\propto n$: ‏$1.2$ / $2.4$ / $3.6$ / $4.8\\,\\text{W}$ لـ $n = 1 \\dots 4$.\n- ضياعات التوصيل $\\propto 1/n$: ينتقل مجموع MOSFET من $51.6\\,\\text{W}$ ($n = 1$) إلى $22.7$ ثم $16.8$ ثم $14.4\\,\\text{W}$.\n\n[للتذكّر : بعد ثلاثة لا يضيف كلّ MOSFET جديد إلا القليل؛ يلزم مشغّل بوابة أقوى.]",
        en: "### The price: slower switching\nThe same IR2110 must charge the gates of all MOSFETs in a switch.\n\n- Switching charge $Q_{sw} \\approx 60\\,\\text{nC}$ per IRF3205, gate current $\\approx 1\\,\\text{A}$: an edge lasts $n \\times 60\\,\\text{ns}$.\n- Switching losses $\\propto n$: $1.2$ / $2.4$ / $3.6$ / $4.8\\,\\text{W}$ for $n = 1 \\dots 4$.\n- Conduction losses $\\propto 1/n$: total MOSFET loss goes from $51.6\\,\\text{W}$ ($n = 1$) to $22.7$, $16.8$, then $14.4\\,\\text{W}$.\n\n[Key point : beyond three, each extra MOSFET gains little; a stronger gate driver would be needed.]",
      },
    ],
    formula: '$I_k = I\\,\\dfrac{1/R_k}{\\sum_j 1/R_j}, \\qquad P_{cond} = 2\\,I_p^2\\,\\dfrac{R_{DS(on)}}{n}, \\qquad t_c = \\dfrac{n\\,Q_{sw}}{I_G}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'lf3-share',
        pageRef: 'Ex. 3.1',
        title: t('22, 20 et 19 A crête', '22 و20 و19 A ذروةً', '22, 20 and 19 A Peak'),
        summary: t(
          'À la crête, Q1 porte $22{,}4\\,\\text{A}$, Q2 $20{,}3\\,\\text{A}$, Q3 $19{,}4\\,\\text{A}$ ; leurs jonctions restent toutes à $62$–$63\\,°\\text{C}$.',
          'عند الذروة يحمل Q1 ‏$22.4\\,\\text{A}$ وQ2 ‏$20.3\\,\\text{A}$ وQ3 ‏$19.4\\,\\text{A}$؛ وتبقى كلّ الوصلات عند $62$–$63\\,°\\text{C}$.',
          'At the peak, Q1 carries $22.4\\,\\text{A}$, Q2 $20.3\\,\\text{A}$, Q3 $19.4\\,\\text{A}$; their junctions all stay at $62$–$63\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. Sonde « Partage » : courant de drain de chacun des trois MOSFET pendant une alternance.\n2. L’écart de $15\\,\\%$ de résistance ne donne que $5\\,\\text{K}$ d’écart… en fait moins de $1\\,\\text{K}$ : les trois partagent le même radiateur à $60\\,°\\text{C}$.\n3. Chaque IRF3205 travaille à moins d’un tiers de sa limite de broches ($75\\,\\text{A}$).',
          '1. مسبار «التقاسم»: تيار المصرف لكلّ من الترانزستورات الثلاثة خلال نصف موجة.\n2. فارق $15\\,\\%$ في المقاومة لا يعطي فرقاً حرارياً يُذكر (أقلّ من $1\\,\\text{K}$): الثلاثة على المبدّد نفسه عند $60\\,°\\text{C}$.\n3. يعمل كلّ IRF3205 بأقلّ من ثلث حدّ أطرافه ($75\\,\\text{A}$).',
          '1. “Sharing” probe: drain current of each of the three MOSFETs over one half-cycle.\n2. The $15\\,\\%$ resistance spread gives barely any temperature difference (under $1\\,\\text{K}$): all three share the same heatsink at $60\\,°\\text{C}$.\n3. Each IRF3205 runs at less than a third of its lead limit ($75\\,\\text{A}$).'
        ),
        components: ['3 × IRF3205 par interrupteur', 'R_G 10 Ω individuelles'],
      },
      {
        id: 'lf3-n1',
        pageRef: 'Ex. 3.2',
        title: t('Un seul MOSFET : sécurité thermique', 'MOSFET واحد: حماية حرارية', 'A Single MOSFET: Thermal Trip'),
        summary: t(
          'Avec un IRF3205 par interrupteur, les MOSFET dissipent $51{,}6\\,\\text{W}$ : le radiateur atteindrait $112\\,°\\text{C}$ et l’onduleur se coupe.',
          'مع IRF3205 واحد لكلّ مفتاح تبدّد MOSFET ‏$51.6\\,\\text{W}$: سيبلغ المبدّد $112\\,°\\text{C}$ فيتوقّف العاكس.',
          'With one IRF3205 per switch, the MOSFETs dissipate $51.6\\,\\text{W}$: the heatsink would reach $112\\,°\\text{C}$ and the inverter shuts down.'
        ),
        howItWorks: t(
          '1. Toute la crête ($62\\,\\text{A}$) passe dans un seul boîtier TO-220 : à la limite de ses broches.\n2. Chaud, $R_{DS(on)}$ atteint $13\\,\\text{m}\\Omega$ : la conduction grimpe à $50\\,\\text{W}$, ce qui chauffe encore.\n3. $35 + 1{,}5 \\times 51{,}6 = 112\\,°\\text{C}$ : le thermostat du radiateur, réglé à $85\\,°\\text{C}$, coupe avant.',
          '1. تمرّ الذروة كلّها ($62\\,\\text{A}$) في علبة TO-220 واحدة: عند حدّ أطرافها.\n2. حين تسخن تبلغ $R_{DS(on)}$ ‏$13\\,\\text{m}\\Omega$: يرتفع التوصيل إلى $50\\,\\text{W}$، فيزداد التسخين.\n3. ‏$35 + 1.5 \\times 51.6 = 112\\,°\\text{C}$: يقطع منظّم حرارة المبدّد المضبوط على $85\\,°\\text{C}$ قبل ذلك.',
          '1. The whole peak ($62\\,\\text{A}$) goes through a single TO-220 package: at its lead limit.\n2. Hot, $R_{DS(on)}$ reaches $13\\,\\text{m}\\Omega$: conduction climbs to $50\\,\\text{W}$, which heats further.\n3. $35 + 1.5 \\times 51.6 = 112\\,°\\text{C}$: the heatsink thermostat, set at $85\\,°\\text{C}$, trips first.'
        ),
        components: ['Thermostat bilame 85 °C sur radiateur'],
      },
      {
        id: 'lf3-n4',
        pageRef: 'Ex. 3.3',
        title: t('Quatre MOSFET : un gain modeste', 'أربعة MOSFET: ربح متواضع', 'Four MOSFETs: A Modest Gain'),
        summary: t(
          'Avec quatre IRF3205, les MOSFET ne perdent plus que $14{,}4\\,\\text{W}$ au lieu de $16{,}8\\,\\text{W}$ : $2{,}4\\,\\text{W}$ gagnés pour quatre composants de plus.',
          'مع أربعة IRF3205 لا تضيع MOSFET إلا $14.4\\,\\text{W}$ بدل $16.8\\,\\text{W}$: ربح $2.4\\,\\text{W}$ مقابل أربعة مكوّنات إضافية.',
          'With four IRF3205s, the MOSFETs only lose $14.4\\,\\text{W}$ instead of $16.8\\,\\text{W}$: $2.4\\,\\text{W}$ saved for four more parts.'
        ),
        howItWorks: t(
          '1. Conduction : $13{,}1 \\to 9{,}5\\,\\text{W}$.\n2. Commutation : $3{,}6 \\to 4{,}8\\,\\text{W}$, chaque front dure maintenant $240\\,\\text{ns}$.\n3. Le rendement ne gagne que $0{,}3$ point ($89{,}1\\,\\%$) : le transformateur reste la principale source de pertes.',
          '1. التوصيل: ‏$13.1 \\to 9.5\\,\\text{W}$.\n2. التبديل: ‏$3.6 \\to 4.8\\,\\text{W}$، وتدوم كلّ جبهة الآن $240\\,\\text{ns}$.\n3. لا يربح المردود إلا $0.3$ نقطة ($89.1\\,\\%$): يبقى المحوّل المصدر الرئيسي للضياعات.',
          '1. Conduction: $13.1 \\to 9.5\\,\\text{W}$.\n2. Switching: $3.6 \\to 4.8\\,\\text{W}$, each edge now lasts $240\\,\\text{ns}$.\n3. Efficiency gains only $0.3$ points ($89.1\\,\\%$): the transformer remains the main loss source.'
        ),
        components: ['4 × IRF3205 par interrupteur'],
      },
    ],
    prediction: {
      question: t(
        'On retire un MOSFET de chaque interrupteur ($n = 3 \\to 2$). Les pertes de conduction sont multipliées par environ…',
        'ننزع MOSFET من كلّ مفتاح ($n = 3 \\to 2$). تُضرب ضياعات التوصيل في نحو…',
        'One MOSFET is removed from each switch ($n = 3 \\to 2$). Conduction losses are multiplied by about…'
      ),
      options: [t('0,67', '0.67', '0.67'), t('1,5', '1.5', '1.5'), t('2,25', '2.25', '2.25')],
      correctIndex: 1,
      explanation: t(
        'À courant donné, $P = I^2 R/n$ : passer de trois à deux multiplie par $3/2$. Sur le banc, $13{,}1 \\to 20{,}3\\,\\text{W}$ (×1,55), un peu plus car les MOSFET plus chauds ont un $R_{DS(on)}$ plus élevé.',
        'عند تيار معطى $P = I^2 R/n$: الانتقال من ثلاثة إلى اثنين يضرب في $3/2$. على المنصّة $13.1 \\to 20.3\\,\\text{W}$ ‏(×1.55)، أكثر قليلاً لأن MOSFET الأسخن لها $R_{DS(on)}$ أعلى.',
        'At a given current, $P = I^2 R/n$: going from three to two multiplies by $3/2$. On the bench, $13.1 \\to 20.3\\,\\text{W}$ (×1.55), slightly more because hotter MOSFETs have a higher $R_{DS(on)}$.'
      ),
    },
    teacherNote: t(
      'Insister sur les résistances de grille individuelles ($10\\,\\Omega$ par MOSFET) : reliées directement, des grilles en parallèle peuvent osciller à plusieurs dizaines de MHz.',
      'أكّدوا على مقاومات البوابة الفردية ($10\\,\\Omega$ لكلّ MOSFET): إن وُصلت البوابات المتوازية مباشرة فقد تتذبذب عند عشرات MHz.',
      'Stress the individual gate resistors ($10\\,\\Omega$ per MOSFET): tied directly, paralleled gates can oscillate at tens of MHz.'
    ),
  },

  // ------------------------------------------------------------------ 4 · Batterie et charge
  {
    id: 4,
    slug: 'lf-battery',
    pageRef: 'Cas 4 · Batterie',
    title: t('La batterie, la charge et la régulation', 'البطارية والحمل والتنظيم', 'Battery, Load and Regulation'),
    subtitle: t(
      'Une sortie monophasée ne demande pas une puissance constante : elle pulse à $100\\,\\text{Hz}$. La batterie le sent, la régulation doit composer avec sa chute de tension.',
      'المخرج أحادي الطور لا يطلب قدرة ثابتة: إنها تنبض عند $100\\,\\text{Hz}$. تشعر البطارية بذلك، وعلى التنظيم أن يتعامل مع هبوط جهدها.',
      'A single-phase output does not draw constant power: it pulses at $100\\,\\text{Hz}$. The battery feels it, and the regulation must cope with its voltage drop.'
    ),
    analogyTitle: t('Le rameur', 'المجذّف', 'The Rower'),
    analogyText: t(
      'Un rameur ne tire pas en continu : il tire, se replace, tire encore.\n\n- Le bateau avance régulièrement, mais l’effort dans les bras pulse à chaque coup de rame.\n- Une sinusoïde fait de même : la puissance passe par zéro deux fois par période, soit $100$ fois par seconde.\n- Un rameur fatigué (batterie vide) tire moins fort : le bateau ralentit.',
      'لا يسحب المجذّف باستمرار: يسحب ثم يعود ثم يسحب.\n\n- يتقدّم القارب بانتظام لكن الجهد في الذراعين ينبض مع كلّ ضربة.\n- الموجة الجيبية كذلك: تمرّ القدرة بالصفر مرّتين في كلّ دورة أي $100$ مرّة في الثانية.\n- المجذّف المتعب (بطارية فارغة) يسحب بقوّة أقلّ: يبطئ القارب.',
      'A rower does not pull continuously: they pull, recover, pull again.\n\n- The boat moves steadily, but the effort in the arms pulses with each stroke.\n- A sine wave does the same: power goes through zero twice per period, $100$ times per second.\n- A tired rower (flat battery) pulls less hard: the boat slows down.'
    ),
    theory: [
      {
        fr: "### L’ondulation à 100 Hz\nEn monophasé, la puissance instantanée vaut $p(t) = P - S\\cos(2\\omega t - \\varphi)$.\n\n- À $600\\,\\text{W}$, le courant batterie oscille entre $\\approx 0$ et $54\\,\\text{A}$ autour de $27{,}3\\,\\text{A}$ : $33{,}2\\,\\text{A}$ efficaces.\n- Les $8{,}8\\,\\text{mF}$ du bus présentent $0{,}18\\,\\Omega$ à $100\\,\\text{Hz}$, contre $20\\,\\text{m}\\Omega$ pour la batterie et ses câbles : la batterie fournit $99\\,\\%$ de l’ondulation.\n- Câbles et fusible se dimensionnent sur $33\\,\\text{A}$ efficaces et $54\\,\\text{A}$ crête, pas sur $27\\,\\text{A}$.\n\n[À retenir : les condensateurs de bus filtrent le découpage, pas le $100\\,\\text{Hz}$.]",
        ar: "### التموّج عند 100 Hz\nفي أحادي الطور تساوي القدرة اللحظية $p(t) = P - S\\cos(2\\omega t - \\varphi)$.\n\n- عند $600\\,\\text{W}$ يتأرجح تيار البطارية بين نحو $0$ و$54\\,\\text{A}$ حول $27.3\\,\\text{A}$: ‏$33.2\\,\\text{A}$ فعّالة.\n- تُظهر مكثّفات الخط ($8.8\\,\\text{mF}$) ‏$0.18\\,\\Omega$ عند $100\\,\\text{Hz}$ مقابل $20\\,\\text{m}\\Omega$ للبطارية وكابلاتها: تقدّم البطارية $99\\,\\%$ من التموّج.\n- تُحدَّد الكابلات والمصهر على $33\\,\\text{A}$ فعّالة و$54\\,\\text{A}$ ذروةً لا على $27\\,\\text{A}$.\n\n[للتذكّر : مكثّفات الخط ترشّح التقطيع لا الـ $100\\,\\text{Hz}$.]",
        en: "### The 100 Hz ripple\nIn single phase, instantaneous power is $p(t) = P - S\\cos(2\\omega t - \\varphi)$.\n\n- At $600\\,\\text{W}$, battery current swings between $\\approx 0$ and $54\\,\\text{A}$ around $27.3\\,\\text{A}$: $33.2\\,\\text{A}$ rms.\n- The bus’s $8.8\\,\\text{mF}$ shows $0.18\\,\\Omega$ at $100\\,\\text{Hz}$, against $20\\,\\text{m}\\Omega$ for the battery and its cables: the battery supplies $99\\,\\%$ of the ripple.\n- Cables and fuse are sized for $33\\,\\text{A}$ rms and $54\\,\\text{A}$ peak, not $27\\,\\text{A}$.\n\n[Key point : bus capacitors filter the switching, not the $100\\,\\text{Hz}$.]",
      },
      {
        fr: "### Régulation, batterie faible et facteur de puissance\nLa boucle ajuste $m$ pour garder $230\\,\\text{V}$.\n\n- À la crête de courant, le bus tombe à $V_{bat} - 20\\,\\text{m}\\Omega \\times I_{pk}$. Sous $\\approx 23\\,\\text{V}$, $m$ atteint $0{,}97$ et la sortie commence à baisser.\n- Coupure à $21\\,\\text{V}$ ($10{,}5\\,\\text{V}$ par batterie) pour éviter la sulfatation.\n- Une charge inductive ($\\cos\\varphi = 0{,}7$) demande $43\\,\\%$ de courant en plus pour la même puissance : les pertes Joule doublent presque.\n\n[À retenir : un onduleur se dimensionne en VA et en courant crête, pas seulement en watts.]",
        ar: "### التنظيم والبطارية الضعيفة ومعامل القدرة\nتضبط الحلقة $m$ للحفاظ على $230\\,\\text{V}$.\n\n- عند ذروة التيار ينزل الخط إلى $V_{bat} - 20\\,\\text{m}\\Omega \\times I_{pk}$. تحت نحو $23\\,\\text{V}$ يبلغ $m$ ‏$0.97$ ويبدأ المخرج في الانخفاض.\n- القطع عند $21\\,\\text{V}$ ($10.5\\,\\text{V}$ لكلّ بطارية) لتجنّب الكبرتة.\n- يطلب الحمل الحثّي ($\\cos\\varphi = 0.7$) تياراً أكبر بـ $43\\,\\%$ للقدرة نفسها: تتضاعف ضياعات جول تقريباً.\n\n[للتذكّر : يُحدَّد العاكس بالـ VA وبتيار الذروة لا بالواط وحده.]",
        en: "### Regulation, low battery and power factor\nThe loop adjusts $m$ to keep $230\\,\\text{V}$.\n\n- At the current peak, the bus drops to $V_{bat} - 20\\,\\text{m}\\Omega \\times I_{pk}$. Below $\\approx 23\\,\\text{V}$, $m$ reaches $0.97$ and the output starts to fall.\n- Cut-off at $21\\,\\text{V}$ ($10.5\\,\\text{V}$ per battery) to avoid sulphation.\n- An inductive load ($\\cos\\varphi = 0.7$) needs $43\\,\\%$ more current for the same power: Joule losses almost double.\n\n[Key point : an inverter is sized in VA and peak current, not just watts.]",
      },
    ],
    formula: '$i_{bat}(t) \\approx \\dfrac{P - S\\cos(2\\omega t - \\varphi)}{V_{bus}}, \\qquad m = \\dfrac{\\sqrt2\\,|V_{inv}|}{V_{bus,min}} \\le 0{,}97$',
    formulaVars: VARS,
    examples: [
      {
        id: 'lf4-bat',
        pageRef: 'Ex. 4.1',
        title: t('27 A en moyenne, 54 A en crête', '27 A في المتوسّط و54 A ذروةً', '27 A Average, 54 A Peak'),
        summary: t(
          'Le courant batterie ondule à $100\\,\\text{Hz}$ entre $0{,}6$ et $54\\,\\text{A}$ ; le bus suit, de $25{,}0$ à $23{,}9\\,\\text{V}$.',
          'يتموّج تيار البطارية عند $100\\,\\text{Hz}$ بين $0.6$ و$54\\,\\text{A}$؛ ويتبعه الخط من $25.0$ إلى $23.9\\,\\text{V}$.',
          'Battery current ripples at $100\\,\\text{Hz}$ between $0.6$ and $54\\,\\text{A}$; the bus follows, from $25.0$ to $23.9\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Sonde « Batterie » : $i_{bat}$ (ambre) fait deux bosses par période de $20\\,\\text{ms}$.\n2. $v_{bus}$ (violet) descend de $20\\,\\text{m}\\Omega \\times 54\\,\\text{A} = 1{,}1\\,\\text{V}$ à chaque bosse.\n3. Pertes dans les câbles : $33{,}2^2 \\times 8\\,\\text{m}\\Omega = 8{,}8\\,\\text{W}$ — calculées sur l’efficace, pas sur la moyenne.',
          '1. مسبار «البطارية»: يرسم $i_{bat}$ (كهرماني) حدبتين في كلّ دورة $20\\,\\text{ms}$.\n2. ينخفض $v_{bus}$ (بنفسجي) بـ $20\\,\\text{m}\\Omega \\times 54\\,\\text{A} = 1.1\\,\\text{V}$ مع كلّ حدبة.\n3. ضياعات الكابلات: ‏$33.2^2 \\times 8\\,\\text{m}\\Omega = 8.8\\,\\text{W}$ — محسوبة على القيمة الفعّالة لا المتوسّطة.',
          '1. “Battery” probe: $i_{bat}$ (amber) makes two humps per $20\\,\\text{ms}$ period.\n2. $v_{bus}$ (violet) dips by $20\\,\\text{m}\\Omega \\times 54\\,\\text{A} = 1.1\\,\\text{V}$ on each hump.\n3. Cable losses: $33.2^2 \\times 8\\,\\text{m}\\Omega = 8.8\\,\\text{W}$ — computed on the rms value, not the mean.'
        ),
        components: ['Câble 25 mm²', 'Fusible ANL 60 A'],
      },
      {
        id: 'lf4-pf',
        pageRef: 'Ex. 4.2',
        title: t('Charge inductive : cos φ = 0,7', 'حمل حثّي: cos φ = 0.7', 'Inductive Load: cos φ = 0.7'),
        summary: t(
          'Mêmes $600\\,\\text{W}$, mais $58{,}8\\,\\text{A}$ efficaces au primaire ($83\\,\\text{A}$ crête) : rendement $83{,}4\\,\\%$ et radiateur à $82\\,°\\text{C}$.',
          'الـ $600\\,\\text{W}$ نفسها لكن $58.8\\,\\text{A}$ فعّالة في الابتدائي ($83\\,\\text{A}$ ذروةً): المردود $83.4\\,\\%$ والمبدّد عند $82\\,°\\text{C}$.',
          'The same $600\\,\\text{W}$, but $58.8\\,\\text{A}$ rms on the primary ($83\\,\\text{A}$ peak): $83.4\\,\\%$ efficiency and the heatsink at $82\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. Sonde « Sortie » : le courant est en retard de $46\\,°$ sur la tension.\n2. Pertes cuivre $55\\,\\text{W}$ et MOSFET $31\\,\\text{W}$, contre $31$ et $17\\,\\text{W}$ en résistif.\n3. Le radiateur frôle les $85\\,°\\text{C}$ de la sécurité thermique : un moteur de $600\\,\\text{W}$ est à la limite de cet onduleur.',
          '1. مسبار «المخرج»: يتأخّر التيار عن الجهد بـ $46\\,°$.\n2. ضياعات النحاس $55\\,\\text{W}$ وMOSFET ‏$31\\,\\text{W}$ مقابل $31$ و$17\\,\\text{W}$ في الحمل المقاوم.\n3. يقترب المبدّد من $85\\,°\\text{C}$ للحماية الحرارية: محرّك بـ $600\\,\\text{W}$ في حدود هذا العاكس.',
          '1. “Output” probe: current lags voltage by $46\\,°$.\n2. Copper losses $55\\,\\text{W}$ and MOSFETs $31\\,\\text{W}$, against $31$ and $17\\,\\text{W}$ when resistive.\n3. The heatsink nears the $85\\,°\\text{C}$ thermal trip: a $600\\,\\text{W}$ motor is at this inverter’s limit.'
        ),
        components: ['Moteur de pompe 600 W'],
      },
      {
        id: 'lf4-low',
        pageRef: 'Ex. 4.3',
        title: t('Batterie à 22 V : la sortie tombe à 220 V', 'بطارية عند 22 V: ينخفض المخرج إلى 220 V', 'Battery at 22 V: Output Falls to 220 V'),
        summary: t(
          'À $22\\,\\text{V}$, le bus descend à $20{,}9\\,\\text{V}$ en crête de courant ; même avec $m = 0{,}97$, la sortie ne dépasse pas $220\\,\\text{V}$.',
          'عند $22\\,\\text{V}$ ينزل الخط إلى $20.9\\,\\text{V}$ عند ذروة التيار؛ وحتى مع $m = 0.97$ لا يتجاوز المخرج $220\\,\\text{V}$.',
          'At $22\\,\\text{V}$, the bus drops to $20.9\\,\\text{V}$ at the current peak; even with $m = 0.97$, the output does not exceed $220\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Il faudrait $21{,}2\\,\\text{V}$ crête au pont (tension primaire + chutes) ; $0{,}97 \\times 20{,}9 = 20{,}3\\,\\text{V}$ seulement.\n2. La charge résistive suit : $548\\,\\text{W}$ au lieu de $600\\,\\text{W}$.\n3. Un peu plus bas, le bus moyen passe sous $21\\,\\text{V}$ et l’onduleur coupe.',
          '1. يلزم $21.2\\,\\text{V}$ ذروةً على الجسر (الجهد الابتدائي + الهبوطات)؛ ‏$0.97 \\times 20.9 = 20.3\\,\\text{V}$ فقط.\n2. يتبع الحمل المقاوم: ‏$548\\,\\text{W}$ بدل $600\\,\\text{W}$.\n3. أدنى بقليل ينزل متوسّط الخط تحت $21\\,\\text{V}$ فيقطع العاكس.',
          '1. The bridge would need $21.2\\,\\text{V}$ peak (primary voltage + drops); $0.97 \\times 20.9 = 20.3\\,\\text{V}$ only.\n2. The resistive load follows: $548\\,\\text{W}$ instead of $600\\,\\text{W}$.\n3. A little lower, the average bus falls below $21\\,\\text{V}$ and the inverter cuts out.'
        ),
        components: ['Batterie déchargée'],
      },
    ],
    prediction: {
      question: t(
        'On branche une charge de $750\\,\\text{W}$ sur l’onduleur de $600\\,\\text{W}$. Que se passe-t-il ?',
        'نوصل حملاً بـ $750\\,\\text{W}$ بالعاكس ذي $600\\,\\text{W}$. ماذا يحدث؟',
        'A $750\\,\\text{W}$ load is connected to the $600\\,\\text{W}$ inverter. What happens?'
      ),
      options: [t('la sortie baisse un peu', 'ينخفض المخرج قليلاً', 'the output drops a little'), t('la protection de surcharge coupe la sortie', 'تقطع حماية الحمل الزائد المخرج', 'the overload protection shuts the output down'), t('les MOSFET claquent', 'تنهار MOSFET', 'the MOSFETs blow')],
      correctIndex: 1,
      explanation: t(
        'Le seuil est réglé à $120\\,\\%$ du nominal ($720\\,\\text{W}$). Électriquement les MOSFET tiendraient ($77\\,\\text{A}$ crête pour trois), mais le transformateur et le radiateur ne tiendraient pas longtemps.',
        'العتبة مضبوطة على $120\\,\\%$ من الاسمي ($720\\,\\text{W}$). كهربائياً تتحمّل MOSFET ‏($77\\,\\text{A}$ ذروةً لثلاثة)، لكن المحوّل والمبدّد لن يصمدا طويلاً.',
        'The threshold is set at $120\\,\\%$ of rating ($720\\,\\text{W}$). Electrically the MOSFETs would cope ($77\\,\\text{A}$ peak for three), but the transformer and heatsink would not last long.'
      ),
    },
    teacherNote: t(
      'Avec une pince DC à bande passante suffisante, montrer l’ondulation à 100 Hz du courant batterie : beaucoup d’élèves s’attendent à un courant continu.',
      'بكمّاشة DC ذات عرض نطاق كافٍ، اعرضوا تموّج تيار البطارية عند 100 Hz: يتوقّع كثير من التلاميذ تياراً مستمراً.',
      'With a DC clamp of sufficient bandwidth, show the 100 Hz ripple of the battery current: many students expect a steady DC current.'
    ),
  },

  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'lf-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Diagnostiquer trois pannes', 'تشخيص ثلاثة أعطال', 'Diagnosing Three Faults'),
    subtitle: t(
      'Une grille coupée, une commande dissymétrique et des condensateurs fatigués : l’onduleur fonctionne encore, mais chacun de ces défauts le mène vers la panne franche.',
      'بوابة مقطوعة وقيادة غير متناظرة ومكثّفات متعبة: لا يزال العاكس يعمل، لكن كلّ عطل منها يقوده نحو العطل الصريح.',
      'An open gate, an asymmetric drive and worn capacitors: the inverter still runs, but each defect leads it towards outright failure.'
    ),
    analogyTitle: t('Le mécanicien à l’écoute', 'الميكانيكي المنصت', 'The Listening Mechanic'),
    analogyText: t(
      'Un bon mécanicien entend une courroie qui patine avant qu’elle casse.\n\n- Un MOSFET plus froid que ses voisins, un transformateur qui ronfle, des condensateurs bombés sont ces bruits-là.\n- On mesure avant de remplacer : thermomètre infrarouge, multimètre en continu, ESR-mètre.\n- Remplacer au hasard un MOSFET « qui a l’air grillé » laisse souvent la vraie cause en place.',
      'يسمع الميكانيكي الجيّد الحزام المنزلق قبل أن ينقطع.\n\n- MOSFET أبرد من جيرانه ومحوّل يطنّ ومكثّفات منتفخة: هذه هي الأصوات.\n- نقيس قبل الاستبدال: مقياس حرارة بالأشعّة تحت الحمراء ومقياس متعدّد في المستمرّ ومقياس ESR.\n- استبدال MOSFET «يبدو محترقاً» عشوائياً يترك السبب الحقيقي غالباً.',
      'A good mechanic hears a slipping belt before it snaps.\n\n- A MOSFET cooler than its neighbours, a humming transformer, bulging capacitors: those are the noises.\n- Measure before replacing: infrared thermometer, multimeter on DC, ESR meter.\n- Randomly replacing a MOSFET “that looks burnt” often leaves the real cause in place.'
    ),
    theory: [
      {
        fr: "### Mesurer un MOSFET de puissance\nHors tension, condensateurs déchargés :\n\n- Diode interne (mode diode, pointe rouge sur S, noire sur D) : $0{,}45$ à $0{,}55\\,\\text{V}$. Une lecture proche de $0$ dans les deux sens signale un MOSFET en court-circuit — mais trois en parallèle se masquent l’un l’autre : dessouder ou couper la piste de drain.\n- Résistance de grille : $10\\,\\Omega$ attendus entre la sortie de l’IR2110 et chaque grille. Une résistance ouverte laisse le MOSFET bloqué, froid.\n- En fonctionnement, un thermomètre infrarouge montre l’intrus : sur un même radiateur, le MOSFET qui ne travaille pas est le plus froid.\n\n[À retenir : en parallèle, une panne ne se voit pas à la sortie, seulement dans la répartition.]",
        ar: "### قياس MOSFET القدرة\nدون جهد والمكثّفات مفرّغة:\n\n- الدايود الداخلي (وضع الدايود، الطرف الأحمر على S والأسود على D): ‏$0.45$ إلى $0.55\\,\\text{V}$. قراءة قريبة من $0$ في الاتجاهين تدلّ على MOSFET في قصر — لكن ثلاثة على التوازي يخفي بعضها بعضاً: افصلوا اللحام أو اقطعوا مسار المصرف.\n- مقاومة البوابة: ‏$10\\,\\Omega$ متوقّعة بين مخرج IR2110 وكلّ بوابة. المقاومة المفتوحة تترك MOSFET مقطوعاً بارداً.\n- أثناء التشغيل يكشف مقياس الحرارة بالأشعّة الدخيل: على المبدّد نفسه يكون الترانزستور الذي لا يعمل هو الأبرد.\n\n[للتذكّر : على التوازي لا يظهر العطل في المخرج بل في التوزيع فقط.]",
        en: "### Measuring a power MOSFET\nPower off, capacitors discharged:\n\n- Body diode (diode mode, red lead on S, black on D): $0.45$ to $0.55\\,\\text{V}$. A reading near $0$ both ways means a shorted MOSFET — but three in parallel mask each other: desolder or cut the drain trace.\n- Gate resistor: $10\\,\\Omega$ expected between the IR2110 output and each gate. An open resistor leaves the MOSFET off, cold.\n- In operation, an infrared thermometer shows the odd one out: on the same heatsink, the MOSFET that does no work is the coolest.\n\n[Key point : in parallel, a fault does not show at the output, only in the sharing.]",
      },
      {
        fr: "### Composante continue et condensateurs\nDeux défauts qui ne se voient pas à l’œil nu sur la sortie :\n\n- Un transformateur $50\\,\\text{Hz}$ ne supporte aucune tension continue : son primaire ne fait que quelques $\\text{m}\\Omega$. $0{,}29\\,\\text{V}$ continus y font circuler $19\\,\\text{A}$, le noyau sature d’un côté. Mesure : voltmètre en continu aux bornes du primaire, moins de $10\\,\\text{mV}$ attendus.\n- Condensateurs de bus : $2200\\,\\mu\\text{F}$ neufs $\\approx 20\\,\\text{m}\\Omega$ chacun ; asséchés, $\\approx 320\\,\\text{m}\\Omega$. Mesure à l’ESR-mètre, en circuit.\n\n[À retenir : ronflement du transformateur et condensateurs bombés sont des symptômes, pas des pannes.]",
        ar: "### المركّبة المستمرّة والمكثّفات\nعطلان لا يُريان بالعين المجرّدة على المخرج:\n\n- لا يتحمّل محوّل $50\\,\\text{Hz}$ أيّ جهد مستمرّ: لا يتعدّى ابتدائيه بضعة $\\text{m}\\Omega$. ‏$0.29\\,\\text{V}$ مستمرّة تمرّر فيه $19\\,\\text{A}$ فتتشبّع النواة من جهة. القياس: فولطمتر مستمرّ على أطراف الابتدائي، أقلّ من $10\\,\\text{mV}$ متوقّعة.\n- مكثّفات الخط: ‏$2200\\,\\mu\\text{F}$ جديدة نحو $20\\,\\text{m}\\Omega$ لكلّ منها؛ جافّة نحو $320\\,\\text{m}\\Omega$. القياس بمقياس ESR داخل الدارة.\n\n[للتذكّر : طنين المحوّل وانتفاخ المكثّفات أعراض لا أعطال.]",
        en: "### DC offset and capacitors\nTwo defects you cannot see by eye on the output:\n\n- A $50\\,\\text{Hz}$ transformer tolerates no DC voltage: its primary is only a few $\\text{m}\\Omega$. $0.29\\,\\text{V}$ DC drives $19\\,\\text{A}$ through it, and the core saturates on one side. Measurement: DC voltmeter across the primary, under $10\\,\\text{mV}$ expected.\n- Bus capacitors: new $2200\\,\\mu\\text{F}$ parts are $\\approx 20\\,\\text{m}\\Omega$ each; dried out, $\\approx 320\\,\\text{m}\\Omega$. Measure with an ESR meter, in circuit.\n\n[Key point : transformer hum and bulging capacitors are symptoms, not faults.]",
      },
    ],
    formula: '$I_{DC} = \\dfrac{\\varepsilon\\, V_{bus}}{2R_{DS(on)}/n + R_{prim}}, \\qquad P_{ESR} = I_{C,eff}^2\\, ESR$',
    formulaVars: VARS,
    examples: [
      {
        id: 'lf5-gate',
        pageRef: 'Ex. 5.1',
        title: t('Grille de Q1 coupée', 'بوابة Q1 مقطوعة', 'Q1 Gate Open'),
        summary: t(
          'La sortie est intacte, mais Q2 et Q3 portent $31{,}7$ et $30{,}4\\,\\text{A}$ crête, Q1 rien. La conduction passe de $13{,}1$ à $22{,}2\\,\\text{W}$.',
          'المخرج سليم لكن Q2 وQ3 يحملان $31.7$ و$30.4\\,\\text{A}$ ذروةً وQ1 لا شيء. ينتقل التوصيل من $13.1$ إلى $22.2\\,\\text{W}$.',
          'The output is intact, but Q2 and Q3 carry $31.7$ and $30.4\\,\\text{A}$ peak, Q1 nothing. Conduction rises from $13.1$ to $22.2\\,\\text{W}$.'
        ),
        howItWorks: t(
          '1. Sonde « Partage » : la courbe de Q1 reste à zéro.\n2. Le radiateur monte de $60$ à $72\\,°\\text{C}$ ; Q2 et Q3 à $77\\,°\\text{C}$, Q1 à $72\\,°\\text{C}$ seulement.\n3. Hors tension, l’ohmmètre lit une résistance infinie sur $R_{G1}$ au lieu de $10\\,\\Omega$ : remplacer la résistance, pas le MOSFET.',
          '1. مسبار «التقاسم»: يبقى منحنى Q1 عند الصفر.\n2. يرتفع المبدّد من $60$ إلى $72\\,°\\text{C}$؛ وQ2 وQ3 إلى $77\\,°\\text{C}$ وQ1 إلى $72\\,°\\text{C}$ فقط.\n3. دون جهد يقرأ الأوممتر مقاومة لانهائية على $R_{G1}$ بدل $10\\,\\Omega$: استبدلوا المقاومة لا MOSFET.',
          '1. “Sharing” probe: Q1’s curve stays at zero.\n2. The heatsink rises from $60$ to $72\\,°\\text{C}$; Q2 and Q3 reach $77\\,°\\text{C}$, Q1 only $72\\,°\\text{C}$.\n3. Power off, the ohmmeter reads open on $R_{G1}$ instead of $10\\,\\Omega$: replace the resistor, not the MOSFET.'
        ),
        components: ['R_G 10 Ω 0805'],
      },
      {
        id: 'lf5-dc',
        pageRef: 'Ex. 5.2',
        title: t('Commande dissymétrique : le transformateur sature', 'قيادة غير متناظرة: يتشبّع المحوّل', 'Asymmetric Drive: The Transformer Saturates'),
        summary: t(
          '$1{,}2\\,\\%$ de rapport cyclique en plus sur une alternance : $19\\,\\text{A}$ continus, pics de $80\\,\\text{A}$ d’un seul côté, rendement $86{,}5\\,\\%$.',
          '‏$1.2\\,\\%$ زيادة في نسبة الدور على نصف موجة: ‏$19\\,\\text{A}$ مستمرّة وذرى $80\\,\\text{A}$ من جهة واحدة والمردود $86.5\\,\\%$.',
          '$1.2\\,\\%$ extra duty on one half-cycle: $19\\,\\text{A}$ DC, $80\\,\\text{A}$ peaks on one side only, $86.5\\,\\%$ efficiency.'
        ),
        howItWorks: t(
          '1. Sonde « Sortie » : le courant primaire présente un pic pointu, toujours du même côté (positif), à chaque période.\n2. Le courant magnétisant atteint $62\\,\\text{A}$ crête au lieu de $1{,}7\\,\\text{A}$ : le noyau est sorti de sa zone linéaire.\n3. Cause typique : quartz ou condensateur de référence du contrôleur défaillant, ou un IR2110 qui retarde un front. Mesurer le continu aux bornes du primaire.',
          '1. مسبار «المخرج»: يُظهر التيار الابتدائي ذروة حادّة دائماً في الجهة نفسها (الموجبة) في كلّ دورة.\n2. يبلغ تيار المغنطة $62\\,\\text{A}$ ذروةً بدل $1.7\\,\\text{A}$: خرجت النواة من منطقتها الخطّية.\n3. السبب المعتاد: بلّورة أو مكثّف مرجعي معطوب في المتحكّم، أو IR2110 يؤخّر جبهة. قيسوا المستمرّ على أطراف الابتدائي.',
          '1. “Output” probe: the primary current shows a sharp peak, always on the same (positive) side, every period.\n2. Magnetising current reaches $62\\,\\text{A}$ peak instead of $1.7\\,\\text{A}$: the core has left its linear region.\n3. Typical cause: a faulty crystal or reference capacitor in the controller, or an IR2110 delaying one edge. Measure the DC across the primary.'
        ),
        components: ['Transformateur 14 V : 230 V'],
      },
      {
        id: 'lf5-cap',
        pageRef: 'Ex. 5.3',
        title: t('Condensateurs de bus asséchés', 'مكثّفات الخط جافّة', 'Dried-Out Bus Capacitors'),
        summary: t(
          'ESR totale $80\\,\\text{m}\\Omega$ au lieu de $5$ : $25{,}5\\,\\text{W}$ dissipés dans les condensateurs, $5\\,\\text{V}$ crête-à-crête d’ondulation de découpage sur le bus.',
          'ESR الكلّية $80\\,\\text{m}\\Omega$ بدل $5$: ‏$25.5\\,\\text{W}$ تتبدّد في المكثّفات و$5\\,\\text{V}$ من القمّة إلى القمّة تموّجاً على الخط.',
          'Total ESR $80\\,\\text{m}\\Omega$ instead of $5$: $25.5\\,\\text{W}$ dissipated in the capacitors, $5\\,\\text{V}$ peak-to-peak switching ripple on the bus.'
        ),
        howItWorks: t(
          '1. Les condensateurs absorbent $17{,}8\\,\\text{A}$ efficaces de courant de découpage : $17{,}8^2 \\times 0{,}08 = 25\\,\\text{W}$, plus de $6\\,\\text{W}$ chacun.\n2. Ils chauffent, sèchent encore plus vite : la panne s’accélère d’elle-même.\n3. Remplacer par des modèles « faible ESR, $105\\,°\\text{C}$ » de courant d’ondulation suffisant ($\\geq 5\\,\\text{A}$ chacun).',
          '1. تمتصّ المكثّفات $17.8\\,\\text{A}$ فعّالة من تيار التقطيع: ‏$17.8^2 \\times 0.08 = 25\\,\\text{W}$، أكثر من $6\\,\\text{W}$ لكلّ منها.\n2. تسخن فتجفّ أسرع: يتسارع العطل من تلقاء نفسه.\n3. استبدلوها بطُرز «ESR منخفضة، ‏$105\\,°\\text{C}$» بتيار تموّج كافٍ ($\\geq 5\\,\\text{A}$ لكلّ منها).',
          '1. The capacitors absorb $17.8\\,\\text{A}$ rms of switching current: $17.8^2 \\times 0.08 = 25\\,\\text{W}$, over $6\\,\\text{W}$ each.\n2. They heat up and dry even faster: the failure accelerates itself.\n3. Replace with “low-ESR, $105\\,°\\text{C}$” parts with enough ripple-current rating ($\\geq 5\\,\\text{A}$ each).'
        ),
        components: ['4 × 2200 µF 35 V faible ESR'],
      },
    ],
    prediction: {
      question: t(
        'Au thermomètre infrarouge, sur un même radiateur, trois IRF3205 en parallèle mesurent $77$, $77$ et $72\\,°\\text{C}$. Lequel est en cause ?',
        'بمقياس الحرارة بالأشعّة تحت الحمراء، على المبدّد نفسه، تقيس ثلاثة IRF3205 على التوازي $77$ و$77$ و$72\\,°\\text{C}$. أيّها المعني؟',
        'With an infrared thermometer, on the same heatsink, three paralleled IRF3205s read $77$, $77$ and $72\\,°\\text{C}$. Which one is at fault?'
      ),
      options: [t('l’un des deux à 77 °C', 'أحد الاثنين عند 77 °C', 'one of the two at 77 °C'), t('celui à 72 °C', 'الذي عند 72 °C', 'the one at 72 °C'), t('aucun : l’écart est normal', 'لا أحد: الفارق عادي', 'none: the difference is normal')],
      correctIndex: 1,
      explanation: t(
        'Le MOSFET le plus froid ne conduit pas : il n’a que la température du radiateur. Les deux autres font son travail. Vérifier d’abord sa résistance de grille.',
        'الترانزستور الأبرد لا يوصّل: ليست له إلا حرارة المبدّد. والآخران يقومان بعمله. افحصوا أولاً مقاومة بوابته.',
        'The coolest MOSFET is not conducting: it only has the heatsink temperature. The other two are doing its work. Check its gate resistor first.'
      ),
    },
    teacherNote: t(
      'Sécurité : le côté $230\\,\\text{V}$ est mortel et le côté $24\\,\\text{V}$ peut débiter des centaines d’ampères en court-circuit. Fusible au plus près de la batterie, retirer montres et bagues.',
      'السلامة: جهة $230\\,\\text{V}$ قاتلة وجهة $24\\,\\text{V}$ قد تعطي مئات الأمبيرات في القصر. مصهر قريب جداً من البطارية، وانزعوا الساعات والخواتم.',
      'Safety: the $230\\,\\text{V}$ side is lethal and the $24\\,\\text{V}$ side can deliver hundreds of amps into a short. Fuse as close to the battery as possible; remove watches and rings.'
    ),
  },
];
