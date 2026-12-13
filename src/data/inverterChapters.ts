import { BiText, ChapterDef } from '../types';
import { createDefaultInvParams, InvSimParams } from '../utils/inverterPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « onduleur 12 V → 230 V ». */
export function buildInvParams(chapterId: number, exampleId?: string): InvSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<InvSimParams> = {}) => createDefaultInvParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'inv1-idle') return d(ex, { pload: 0, probe: 'pushpull' });
      if (ex === 'inv1-lvc') return d(ex, { vbat: 11.2, pload: 300 });
      return d('inv1-base', { pload: 200, probe: 'pushpull' });
    case 2:
      if (ex === 'inv2-one') return d(ex, { npar: 1, pload: 300, probe: 'share' });
      if (ex === 'inv2-three') return d(ex, { npar: 3, pload: 300, probe: 'share' });
      return d('inv2-two', { pload: 300, probe: 'share' });
    case 3:
      if (ex === 'inv3-filter') return d(ex, { pload: 200 });
      if (ex === 'inv3-fsw') return d(ex, { pload: 200, fsw: 10e3, probe: 'spwm' });
      return d('inv3-spwm', { pload: 200, probe: 'spwm' });
    case 4:
      if (ex === 'inv4-clamp') return d(ex, { pload: 300, probe: 'pushpull' });
      if (ex === 'inv4-400') return d(ex, { pload: 400 });
      return d('inv4-budget', { pload: 300 });
    case 5:
      if (ex === 'inv5-clamp') return d(ex, { pload: 300, fault: 'no-clamp', probe: 'pushpull' });
      if (ex === 'inv5-shoot') return d(ex, { pload: 200, fault: 'shoot-through', probe: 'spwm' });
      return d('inv5-gate', { pload: 300, fault: 'fet-open', probe: 'share' });
    default:
      return d('inv1-base', { pload: 200, probe: 'pushpull' });
  }
}

const VARS = [
  { symbol: '$V_{bat}$', meaning: t('Tension aux bornes de l’onduleur (batterie moins chute du câble)', 'الجهد على طرفي العاكس (البطارية ناقص هبوط الكابل)', 'Voltage at the inverter terminals (battery minus cable drop)'), unit: '$10{,}5 \\dots 15\\,\\text{V}$' },
  { symbol: '$n$', meaning: t('Rapport de spires secondaire / demi-primaire', 'نسبة لفّات الثانوي / نصف الابتدائي', 'Secondary / half-primary turns ratio'), unit: '$40$' },
  { symbol: '$D$', meaning: t('Rapport cyclique de chaque côté du push-pull', 'نسبة الدور لكل جهة من push-pull', 'Duty cycle of each push-pull side'), unit: '$\\le 0{,}45$' },
  { symbol: '$V_{bus}$', meaning: t('Tension du bus continu haute tension', 'جهد الخط المستمر العالي', 'High-voltage DC bus'), unit: '$360\\,\\text{V}$' },
  { symbol: '$m$', meaning: t('Indice de modulation de la SPWM', 'مؤشّر تعديل SPWM', 'SPWM modulation index'), unit: '$0 \\dots 1$' },
];

export const INV_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Push-pull et bus 360 V
  {
    id: 1,
    slug: 'inverter-pushpull',
    pageRef: 'Cas 1 · Élévation push-pull',
    title: t('Du 12 V au bus 360 V', 'من 12 V إلى خط 360 V', 'From 12 V to a 360 V Bus'),
    subtitle: t(
      'Un onduleur « pur sinus » de $300\\,\\text{W}$ part d’une batterie au plomb. Premier étage : un push-pull piloté par un SG3525 à $25\\,\\text{kHz}$, quatre IRF3205 et un transformateur de rapport $40$ qui produit un bus continu de $360\\,\\text{V}$.',
      'ينطلق عاكس «جيبي نقي» بقدرة $300\\,\\text{W}$ من بطارية رصاص. الطور الأول: push-pull يقوده SG3525 عند $25\\,\\text{kHz}$، وأربعة IRF3205، ومحوّل نسبته $40$ ينتج خطاً مستمراً بجهد $360\\,\\text{V}$.',
      'A $300\\,\\text{W}$ “pure sine” inverter starts from a lead-acid battery. First stage: a push-pull driven by an SG3525 at $25\\,\\text{kHz}$, four IRF3205s and a ratio-$40$ transformer that produce a $360\\,\\text{V}$ DC bus.'
    ),
    analogyTitle: t('Les deux rameurs', 'المجدّفان', 'The Two Rowers'),
    analogyText: t(
      'Deux rameurs tirent à tour de rôle sur la même corde, enroulée sur un treuil démultiplié.\n\n- Chacun tire pendant moins de la moitié du temps (le rapport cyclique $D$).\n- Le treuil (le transformateur) multiplie la course par $40$.\n- Si l’un des rameurs tire plus que l’autre, la corde finit par glisser d’un côté : c’est la saturation du noyau.',
      'يشدّ مجدّفان بالتناوب على الحبل نفسه الملفوف على رافعة مضاعِفة.\n\n- يشدّ كلّ منهما أقلّ من نصف الوقت (نسبة الدور $D$).\n- تضاعف الرافعة (المحوّل) المشوار $40$ مرّة.\n- إن شدّ أحدهما أكثر من الآخر انزلق الحبل في النهاية إلى جهة: هذا تشبّع القلب.',
      'Two rowers take turns pulling the same rope, wound on a geared winch.\n\n- Each pulls for less than half the time (the duty cycle $D$).\n- The winch (the transformer) multiplies the travel by $40$.\n- If one rower pulls harder than the other, the rope eventually slips to one side: that is core saturation.'
    ),
    theory: [
      {
        fr: "### Le push-pull\nLe primaire a un point milieu relié au $+12\\,\\text{V}$. Chaque moitié a son groupe de MOSFET vers la masse :\n\n- le côté A conduit pendant $D \\cdot T$, puis tout est bloqué ;\n- le côté B conduit pendant $D \\cdot T$ dans l’autre sens ;\n- le flux du noyau s’inverse à chaque demi-période, comme en alternatif.\n\nLe secondaire redressé donne :\n\n$V_{bus} \\approx 0{,}97 \\cdot 2 n D \\, V_{bat}$\n\nLe facteur $0{,}97$ représente les chutes des diodes et du cuivre. Le SG3525 limite $D$ à $0{,}45$ : il reste un temps mort pour que les deux côtés ne conduisent jamais ensemble.\n\n[Exemple : $200\\,\\text{W}$, $V_{bat} = 12{,}08\\,\\text{V}$ aux bornes : $D = 38{,}4\\,\\%$ pour tenir $360\\,\\text{V}$.]\n\n[À retenir : la boucle du SG3525 ajuste $D$ pour garder $360\\,\\text{V}$ quand la batterie baisse.]",
        ar: "### دارة push-pull\nللابتدائي نقطة وسطى موصولة بـ $+12\\,\\text{V}$. لكل نصف مجموعته من MOSFET نحو الأرضي:\n\n- توصل الجهة A خلال $D \\cdot T$ ثم يُحجب الكل؛\n- توصل الجهة B خلال $D \\cdot T$ في الاتجاه المعاكس؛\n- ينعكس تدفّق القلب في كل نصف دور كما في المتناوب.\n\nيعطي الثانوي المقوَّم:\n\n$V_{bus} \\approx 0.97 \\cdot 2 n D \\, V_{bat}$\n\nيمثّل المعامل $0.97$ هبوط الدايودات والنحاس. يحدّ SG3525 ‏$D$ عند $0.45$: يبقى زمن ميت حتى لا توصل الجهتان معاً أبداً.\n\n[مثال : ‏$200\\,\\text{W}$ و$V_{bat} = 12.08\\,\\text{V}$ على الطرفين: ‏$D = 38.4\\,\\%$ للحفاظ على $360\\,\\text{V}$.]\n\n[للتذكّر : تضبط حلقة SG3525 ‏$D$ للحفاظ على $360\\,\\text{V}$ حين تنخفض البطارية.]",
        en: "### The push-pull\nThe primary has a centre tap tied to $+12\\,\\text{V}$. Each half has its own group of MOSFETs to ground:\n\n- side A conducts for $D \\cdot T$, then everything is off;\n- side B conducts for $D \\cdot T$ in the opposite direction;\n- the core flux reverses every half-period, as with AC.\n\nThe rectified secondary gives:\n\n$V_{bus} \\approx 0.97 \\cdot 2 n D \\, V_{bat}$\n\nThe $0.97$ factor accounts for diode and copper drops. The SG3525 limits $D$ to $0.45$: a dead time remains so that both sides never conduct together.\n\n[Example : $200\\,\\text{W}$, $V_{bat} = 12.08\\,\\text{V}$ at the terminals: $D = 38.4\\,\\%$ to hold $360\\,\\text{V}$.]\n\n[Key point : the SG3525 loop adjusts $D$ to keep $360\\,\\text{V}$ as the battery sags.]",
      },
      {
        fr: "### Le courant côté 12 V\nÀ $300\\,\\text{W}$ en sortie, la batterie fournit environ $28{,}5\\,\\text{A}$. Ce courant ne circule que pendant la conduction :\n\n$I_{on} = \\dfrac{I_{bat}}{2D}$\n\nLe câble et la résistance interne de la batterie ($28\\,\\text{m}\\Omega$ au total) font chuter la tension aux bornes. À $33\\,\\text{A}$, ils retirent $0{,}9\\,\\text{V}$.\n\nLa coupure basse tension (LVC) surveille la tension **aux bornes** de l’onduleur ($10{,}5\\,\\text{V}$). Une batterie un peu fatiguée peut donc déclencher sous forte charge alors qu’elle affiche encore $11{,}2\\,\\text{V}$ au repos.\n\n[À retenir : côté 12 V, chaque milliohm compte : $28\\,\\text{m}\\Omega$ à $28{,}5\\,\\text{A}$ dissipent $23\\,\\text{W}$.]",
        ar: "### التيار في جهة 12 V\nعند $300\\,\\text{W}$ في المخرج تقدّم البطارية نحو $28.5\\,\\text{A}$. لا يمرّ هذا التيار إلا أثناء التوصيل:\n\n$I_{on} = \\dfrac{I_{bat}}{2D}$\n\nيُسقط الكابل والمقاومة الداخلية للبطارية ($28\\,\\text{m}\\Omega$ إجمالاً) الجهد على الطرفين. عند $33\\,\\text{A}$ يقتطعان $0.9\\,\\text{V}$.\n\nتراقب وقاية الجهد المنخفض (LVC) الجهد **على طرفي** العاكس ($10.5\\,\\text{V}$). فقد تُفعَّل بطارية متعبة قليلاً تحت حمل كبير مع أنها تُظهر $11.2\\,\\text{V}$ في الراحة.\n\n[للتذكّر : في جهة 12 V كل ميلي أوم مهمّ: ‏$28\\,\\text{m}\\Omega$ عند $28.5\\,\\text{A}$ تبدّد $23\\,\\text{W}$.]",
        en: "### The current on the 12 V side\nAt $300\\,\\text{W}$ out, the battery supplies about $28.5\\,\\text{A}$. This current only flows during conduction:\n\n$I_{on} = \\dfrac{I_{bat}}{2D}$\n\nThe cable and the battery’s internal resistance ($28\\,\\text{m}\\Omega$ in total) pull the terminal voltage down. At $33\\,\\text{A}$, they take away $0.9\\,\\text{V}$.\n\nThe low-voltage cut-off (LVC) watches the voltage **at the inverter terminals** ($10.5\\,\\text{V}$). A slightly tired battery can therefore trip it under heavy load while still showing $11.2\\,\\text{V}$ at rest.\n\n[Key point : on the 12 V side every milliohm counts: $28\\,\\text{m}\\Omega$ at $28.5\\,\\text{A}$ dissipate $23\\,\\text{W}$.]",
      },
    ],
    formula: '$V_{bus} \\approx 0{,}97 \\cdot 2\\,n\\,D\\,V_{bat}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'inv1-base',
        pageRef: 'Ex. 1.1',
        title: t('200 W : D = 38,4 %', '200 W: ‏D = 38.4 %', '200 W: D = 38.4 %'),
        summary: t(
          '$18{,}5\\,\\text{A}$ tirés de la batterie, $24\\,\\text{A}$ pendant la conduction, rendement $89{,}7\\,\\%$.',
          '$18.5\\,\\text{A}$ من البطارية، و$24\\,\\text{A}$ أثناء التوصيل، والمردود $89.7\\,\\%$.',
          '$18.5\\,\\text{A}$ drawn from the battery, $24\\,\\text{A}$ during conduction, $89.7\\,\\%$ efficiency.'
        ),
        howItWorks: t(
          '1. Aux bornes : $12{,}6 - 18{,}5 \\times 0{,}028 = 12{,}08\\,\\text{V}$.\n2. $D = 360 / (0{,}97 \\times 80 \\times 12{,}08) = 0{,}384$.\n3. $I_{on} = 18{,}45 / (2 \\times 0{,}384) = 24{,}0\\,\\text{A}$.\n4. Sur la sonde « Push-pull », $V_{DS}$ reste près de $0$ pendant la conduction, monte à $2 V_{bat}$ quand l’autre côté conduit, et la pince le coupe à $45\\,\\text{V}$ au blocage.',
          '1. على الطرفين: ‏$12.6 - 18.5 \\times 0.028 = 12.08\\,\\text{V}$.\n2. ‏$D = 360 / (0.97 \\times 80 \\times 12.08) = 0.384$.\n3. ‏$I_{on} = 18.45 / (2 \\times 0.384) = 24.0\\,\\text{A}$.\n4. على مسبار «Push-pull» يبقى $V_{DS}$ قرب $0$ أثناء التوصيل، ويصعد إلى $2 V_{bat}$ حين توصل الجهة الأخرى، ويقصّه الملقط عند $45\\,\\text{V}$ عند الحجب.',
          '1. At the terminals: $12.6 - 18.5 \\times 0.028 = 12.08\\,\\text{V}$.\n2. $D = 360 / (0.97 \\times 80 \\times 12.08) = 0.384$.\n3. $I_{on} = 18.45 / (2 \\times 0.384) = 24.0\\,\\text{A}$.\n4. On the “Push-pull” probe, $V_{DS}$ stays near $0$ during conduction, rises to $2 V_{bat}$ when the other side conducts, and the clamp cuts it at $45\\,\\text{V}$ at turn-off.'
        ),
        components: ['SG3525', '4 × IRF3205', 'TR1 2+2 : 80'],
      },
      {
        id: 'inv1-idle',
        pageRef: 'Ex. 1.2',
        title: t('À vide : 0,49 A', 'في الفراغ: 0.49 A', 'No Load: 0.49 A'),
        summary: t(
          'Sans charge, l’onduleur consomme quand même $6{,}2\\,\\text{W}$.',
          'دون حمل يستهلك العاكس رغم ذلك $6.2\\,\\text{W}$.',
          'With no load, the inverter still draws $6.2\\,\\text{W}$.'
        ),
        howItWorks: t(
          '- Le SG3525, le pilote du pont, les ventilateurs et le courant magnétisant du transformateur coûtent $\\approx 6\\,\\text{W}$.\n- En $24\\,\\text{h}$, cela fait $150\\,\\text{Wh}$, soit $12\\,\\text{Ah}$ : le quart d’une batterie de $50\\,\\text{Ah}$.\n- D’où les modes « veille » qui coupent le pont tant qu’aucune charge n’est détectée.',
          '- يكلّف SG3525 ومشغّل الجسر والمراوح وتيار مغنطة المحوّل $\\approx 6\\,\\text{W}$.\n- في $24\\,\\text{h}$ يعطي ذلك $150\\,\\text{Wh}$ أي $12\\,\\text{Ah}$: ربع بطارية $50\\,\\text{Ah}$.\n- ومن هنا أنماط «الاستعداد» التي توقف الجسر ما دام لا يُكشف أيّ حمل.',
          '- The SG3525, the bridge driver, the fans and the transformer’s magnetising current cost $\\approx 6\\,\\text{W}$.\n- Over $24\\,\\text{h}$ that is $150\\,\\text{Wh}$, i.e. $12\\,\\text{Ah}$: a quarter of a $50\\,\\text{Ah}$ battery.\n- Hence the “standby” modes that stop the bridge until a load is detected.'
        ),
        components: ['SG3525', 'EGS002'],
      },
      {
        id: 'inv1-lvc',
        pageRef: 'Ex. 1.3',
        title: t('Batterie à 11,2 V : coupure', 'بطارية عند 11.2 V: قطع', 'Battery at 11.2 V: Cut-Off'),
        summary: t(
          'À $300\\,\\text{W}$, $32{,}7\\,\\text{A}$ font tomber les bornes à $10{,}3\\,\\text{V}$ : la LVC arrête l’onduleur.',
          'عند $300\\,\\text{W}$ تُسقط $32.7\\,\\text{A}$ الطرفين إلى $10.3\\,\\text{V}$: توقف LVC العاكس.',
          'At $300\\,\\text{W}$, $32.7\\,\\text{A}$ pull the terminals down to $10.3\\,\\text{V}$: the LVC stops the inverter.'
        ),
        howItWorks: t(
          '1. Plus la tension baisse, plus le courant monte pour la même puissance.\n2. $11{,}2 - 32{,}7 \\times 0{,}028 = 10{,}3\\,\\text{V} < 10{,}5\\,\\text{V}$.\n3. Remède : câble plus gros et plus court. Avec $10\\,\\text{m}\\Omega$ de moins, l’onduleur continuerait à tourner.',
          '1. كلما انخفض الجهد صعد التيار للقدرة نفسها.\n2. ‏$11.2 - 32.7 \\times 0.028 = 10.3\\,\\text{V} < 10.5\\,\\text{V}$.\n3. العلاج: كابل أغلظ وأقصر. مع $10\\,\\text{m}\\Omega$ أقلّ يواصل العاكس العمل.',
          '1. The lower the voltage, the higher the current for the same power.\n2. $11.2 - 32.7 \\times 0.028 = 10.3\\,\\text{V} < 10.5\\,\\text{V}$.\n3. Remedy: a thicker, shorter cable. With $10\\,\\text{m}\\Omega$ less, the inverter would keep running.'
        ),
        components: ['Câble 2 × 1 m', 'LVC 10,5 V'],
      },
    ],
    prediction: {
      question: t(
        'La batterie passe de $12{,}6$ à $11{,}5\\,\\text{V}$, à $200\\,\\text{W}$. Le rapport cyclique…',
        'تنتقل البطارية من $12.6$ إلى $11.5\\,\\text{V}$ عند $200\\,\\text{W}$. نسبة الدور…',
        'The battery goes from $12.6$ to $11.5\\,\\text{V}$, at $200\\,\\text{W}$. The duty cycle…'
      ),
      options: [
        t('reste à 38 % : seul le bus baisse', 'تبقى 38 %: الخط وحده ينخفض', 'stays at 38 %: only the bus drops'),
        t('monte à environ 42 % pour garder 360 V', 'تصعد إلى نحو 42 % للحفاظ على 360 V', 'rises to about 42 % to keep 360 V'),
        t('descend, car le courant baisse', 'تنخفض لأن التيار ينخفض', 'falls, because the current drops'),
      ],
      correctIndex: 1,
      explanation: t(
        'Le bus est régulé : $D = 360 / (0{,}97 \\times 80 \\times 10{,}93) = 42{,}4\\,\\%$. Le courant batterie monte à $20{,}4\\,\\text{A}$. Il reste de la marge jusqu’à $D_{max} = 45\\,\\%$.',
        'الخط منظَّم: ‏$D = 360 / (0.97 \\times 80 \\times 10.93) = 42.4\\,\\%$. يصعد تيار البطارية إلى $20.4\\,\\text{A}$. ويبقى هامش حتى $D_{max} = 45\\,\\%$.',
        'The bus is regulated: $D = 360 / (0.97 \\times 80 \\times 10.93) = 42.4\\,\\%$. Battery current rises to $20.4\\,\\text{A}$. There is still margin up to $D_{max} = 45\\,\\%$.'
      ),
    },
    teacherNote: t(
      'Insister sur la différence entre tension de la batterie au repos et tension aux bornes sous charge : c’est la cause n° 1 des coupures « inexpliquées » sur le terrain.',
      'التأكيد على الفرق بين جهد البطارية في الراحة والجهد على الطرفين تحت الحمل: هذا السبب الأول للانقطاعات «غير المفسَّرة» ميدانياً.',
      'Stress the difference between the battery’s rest voltage and the terminal voltage under load: it is the number-one cause of “unexplained” cut-offs in the field.'
    ),
  },
  // ------------------------------------------------------------------ 2 · MOSFET en parallèle
  {
    id: 2,
    slug: 'inverter-parallel',
    pageRef: 'Cas 2 · MOSFET en parallèle',
    title: t('Mettre des MOSFET en parallèle', 'وضع MOSFET على التوازي', 'Paralleling MOSFETs'),
    subtitle: t(
      'À $300\\,\\text{W}$, chaque demi-primaire commute $36\\,\\text{A}$. On partage ce courant entre deux IRF3205 côte à côte sur le même radiateur. Comment se répartit-il, et que gagne-t-on ?',
      'عند $300\\,\\text{W}$ يبدّل كل نصف ابتدائي $36\\,\\text{A}$. نقسم هذا التيار بين IRF3205 اثنين متجاورين على المشتّت نفسه. كيف يتوزّع وماذا نربح؟',
      'At $300\\,\\text{W}$, each half-primary switches $36\\,\\text{A}$. We split this current between two IRF3205s side by side on the same heatsink. How does it divide, and what do we gain?'
    ),
    analogyTitle: t('Les guichets d’autoroute', 'أكشاك الطريق السريع', 'The Toll Booths'),
    analogyText: t(
      'Ouvrir un deuxième guichet ne divise pas seulement la file par deux : l’attente totale baisse bien plus.\n\n- Les voitures choisissent le guichet le plus rapide (le MOSFET de plus faible $R_{DS(on)}$).\n- Un guichet surchargé ralentit (le MOSFET chaud voit sa résistance monter) et les voitures se reportent sur l’autre.\n- Le partage s’équilibre tout seul.',
      'فتح كشك ثانٍ لا يقسم الطابور على اثنين فحسب: ينخفض الانتظار الكلّي أكثر بكثير.\n\n- تختار السيارات الكشك الأسرع (MOSFET ذو $R_{DS(on)}$ الأصغر).\n- يتباطأ الكشك المزدحم (يسخن MOSFET فترتفع مقاومته) فتتحوّل السيارات إلى الآخر.\n- يتوازن التقاسم وحده.',
      'Opening a second booth does not just halve the queue: the total waiting drops far more.\n\n- Cars choose the fastest booth (the MOSFET with the lowest $R_{DS(on)}$).\n- An overloaded booth slows down (the hot MOSFET’s resistance rises) and cars move to the other one.\n- The sharing balances itself.'
    ),
    theory: [
      {
        fr: "### Les pertes de conduction en $I^2$\nUn MOSFET passant est une résistance : $P = I^2 \\, R_{DS(on)} \\, D$.\n\nAvec $k$ transistors identiques, chacun porte $I/k$ :\n\n- par transistor : $(I/k)^2 R = P/k^2$ ;\n- au total : $P/k$.\n\nDeux IRF3205 dissipent donc **deux fois moins** au total qu’un seul, et **quatre fois moins** chacun.\n\n[Exemple : $300\\,\\text{W}$, un seul IRF3205 par côté : $5{,}66\\,\\text{W}$ chacun. Deux : $1{,}64$ et $1{,}56\\,\\text{W}$.]\n\n[À retenir : paralléliser divise les pertes de conduction par le nombre de transistors.]",
        ar: "### ضياعات التوصيل بـ $I^2$\nMOSFET الموصل مقاومة: ‏$P = I^2 \\, R_{DS(on)} \\, D$.\n\nمع $k$ ترانزستورات متماثلة يحمل كلّ منها $I/k$:\n\n- لكل ترانزستور: ‏$(I/k)^2 R = P/k^2$؛\n- إجمالاً: ‏$P/k$.\n\nفيبدّد IRF3205 اثنان **نصف** ما يبدّده واحد إجمالاً، و**ربعه** لكلّ منهما.\n\n[مثال : ‏$300\\,\\text{W}$ مع IRF3205 واحد لكل جهة: ‏$5.66\\,\\text{W}$ لكلّ منها. مع اثنين: ‏$1.64$ و$1.56\\,\\text{W}$.]\n\n[للتذكّر : التوازي يقسم ضياعات التوصيل على عدد الترانزستورات.]",
        en: "### Conduction losses go as $I^2$\nAn on-state MOSFET is a resistor: $P = I^2 \\, R_{DS(on)} \\, D$.\n\nWith $k$ identical transistors, each carries $I/k$:\n\n- per transistor: $(I/k)^2 R = P/k^2$;\n- in total: $P/k$.\n\nTwo IRF3205s therefore dissipate **half** as much in total as one, and **a quarter** each.\n\n[Example : $300\\,\\text{W}$, one IRF3205 per side: $5.66\\,\\text{W}$ each. Two: $1.64$ and $1.56\\,\\text{W}$.]\n\n[Key point : paralleling divides conduction losses by the number of transistors.]",
      },
      {
        fr: "### Un partage qui s’équilibre seul\nDeux IRF3205 ne sont jamais identiques. Ici : $7{,}6$, $8{,}0$ et $8{,}4\\,\\text{m}\\Omega$ à $25\\,°\\text{C}$. Le courant se partage selon les conductances :\n\n$I_k = I_{on} \\dfrac{1/R_k}{\\sum 1/R_i}$\n\n$R_{DS(on)}$ augmente avec la température ($+0{,}7\\,\\%/°\\text{C}$ dans ce modèle). Le MOSFET qui prend plus chauffe plus, sa résistance monte et il cède du courant : c’est une **contre-réaction thermique**.\n\nCette stabilité ne vaut que pour la conduction. Pendant la commutation, c’est la tension de seuil $V_{GS(th)}$ qui décide, et elle **baisse** avec la température. Il faut donc :\n\n- une résistance de grille par MOSFET (pas une seule pour le groupe) ;\n- un câblage symétrique ;\n- un radiateur commun.\n\n[À retenir : en conduction, les MOSFET se partagent bien. À la commutation, c’est le câblage qui fait le partage.]",
        ar: "### تقاسم يتوازن وحده\nلا يتطابق IRF3205 اثنان أبداً. هنا: ‏$7.6$ و$8.0$ و$8.4\\,\\text{m}\\Omega$ عند $25\\,°\\text{C}$. يتقاسم التيار حسب الموصليات:\n\n$I_k = I_{on} \\dfrac{1/R_k}{\\sum 1/R_i}$\n\nتزداد $R_{DS(on)}$ مع الحرارة ($+0.7\\,\\%/°\\text{C}$ في هذا النموذج). يسخن MOSFET الذي يأخذ أكثر فترتفع مقاومته ويتخلّى عن جزء من التيار: إنها **تغذية راجعة حرارية**.\n\nلا يصحّ هذا الاستقرار إلا في التوصيل. أثناء التبديل يقرّر جهد العتبة $V_{GS(th)}$، وهو **ينخفض** مع الحرارة. لذا يلزم:\n\n- مقاومة بوابة لكل MOSFET (لا واحدة للمجموعة)؛\n- توصيلات متناظرة؛\n- مشتّت مشترك.\n\n[للتذكّر : في التوصيل تتقاسم MOSFET جيداً. عند التبديل تصنع التوصيلات التقاسم.]",
        en: "### Sharing that balances itself\nTwo IRF3205s are never identical. Here: $7.6$, $8.0$ and $8.4\\,\\text{m}\\Omega$ at $25\\,°\\text{C}$. The current divides according to the conductances:\n\n$I_k = I_{on} \\dfrac{1/R_k}{\\sum 1/R_i}$\n\n$R_{DS(on)}$ rises with temperature ($+0.7\\,\\%/°\\text{C}$ in this model). The MOSFET that takes more heats more, its resistance rises and it gives up current: this is **thermal negative feedback**.\n\nThis stability only holds in conduction. During switching, the threshold voltage $V_{GS(th)}$ decides, and it **falls** with temperature. You therefore need:\n\n- one gate resistor per MOSFET (not one for the group);\n- symmetrical wiring;\n- a common heatsink.\n\n[Key point : in conduction MOSFETs share well. During switching, the layout does the sharing.]",
      },
    ],
    formula: '$I_k = I_{on} \\dfrac{1/R_{DS,k}}{\\sum_i 1/R_{DS,i}}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'inv2-two',
        pageRef: 'Ex. 2.1',
        title: t('Deux IRF3205 : 51 % / 49 %', 'IRF3205 اثنان: 51 % / 49 %', 'Two IRF3205s: 51 % / 49 %'),
        summary: t(
          '$36{,}3\\,\\text{A}$ par côté, partagés en $18{,}6$ et $17{,}7\\,\\text{A}$.',
          '$36.3\\,\\text{A}$ لكل جهة، مقسّمة إلى $18.6$ و$17.7\\,\\text{A}$.',
          '$36.3\\,\\text{A}$ per side, split into $18.6$ and $17.7\\,\\text{A}$.'
        ),
        howItWorks: t(
          '1. À $33\\,°\\text{C}$, $R_{DS(on)}$ vaut $8{,}05$ et $8{,}47\\,\\text{m}\\Omega$.\n2. Écart de $5\\,\\%$ sur la résistance, donc $5\\,\\%$ sur le courant : $51{,}3\\,\\%$ / $48{,}7\\,\\%$.\n3. Pertes push-pull totales : $6{,}4\\,\\text{W}$ pour les quatre transistors.\n4. Sonde « Partage » : les deux rampes de courant ont la même forme, à $5\\,\\%$ près.',
          '1. عند $33\\,°\\text{C}$ تساوي $R_{DS(on)}$ ‏$8.05$ و$8.47\\,\\text{m}\\Omega$.\n2. فرق $5\\,\\%$ في المقاومة يعني $5\\,\\%$ في التيار: ‏$51.3\\,\\%$ / $48.7\\,\\%$.\n3. ضياعات push-pull الكلّية: ‏$6.4\\,\\text{W}$ للترانزستورات الأربعة.\n4. مسبار «التقاسم»: لمنحدري التيار الشكل نفسه بفارق $5\\,\\%$.',
          '1. At $33\\,°\\text{C}$, $R_{DS(on)}$ is $8.05$ and $8.47\\,\\text{m}\\Omega$.\n2. A $5\\,\\%$ resistance gap gives a $5\\,\\%$ current gap: $51.3\\,\\%$ / $48.7\\,\\%$.\n3. Total push-pull losses: $6.4\\,\\text{W}$ for the four transistors.\n4. “Sharing” probe: both current ramps have the same shape, within $5\\,\\%$.'
        ),
        components: ['Q1A/Q2A IRF3205', 'R_G 10 Ω × 4'],
      },
      {
        id: 'inv2-one',
        pageRef: 'Ex. 2.2',
        title: t('Un seul IRF3205 par côté', 'IRF3205 واحد لكل جهة', 'A Single IRF3205 per Side'),
        summary: t(
          '$36{,}8\\,\\text{A}$ dans un transistor : $5{,}66\\,\\text{W}$ chacun, $11{,}3\\,\\text{W}$ au total.',
          '$36.8\\,\\text{A}$ في ترانزستور واحد: ‏$5.66\\,\\text{W}$ لكلّ منهما و$11.3\\,\\text{W}$ إجمالاً.',
          '$36.8\\,\\text{A}$ in one transistor: $5.66\\,\\text{W}$ each, $11.3\\,\\text{W}$ in total.'
        ),
        howItWorks: t(
          '- Les pertes push-pull passent de $6{,}4$ à $11{,}3\\,\\text{W}$.\n- Le rendement perd $1{,}3$ point ($87{,}8\\,\\%$ au lieu de $89{,}1\\,\\%$).\n- $T_j$ reste à $43\\,°\\text{C}$ grâce au radiateur : un seul IRF3205 tiendrait ici. On parallélise surtout pour le rendement et pour les pointes de démarrage des moteurs.',
          '- تنتقل ضياعات push-pull من $6.4$ إلى $11.3\\,\\text{W}$.\n- يفقد المردود $1.3$ نقطة ($87.8\\,\\%$ بدل $89.1\\,\\%$).\n- تبقى $T_j$ عند $43\\,°\\text{C}$ بفضل المشتّت: يصمد IRF3205 واحد هنا. نلجأ إلى التوازي أساساً من أجل المردود وذروات إقلاع المحرّكات.',
          '- Push-pull losses go from $6.4$ to $11.3\\,\\text{W}$.\n- Efficiency loses $1.3$ points ($87.8\\,\\%$ instead of $89.1\\,\\%$).\n- $T_j$ stays at $43\\,°\\text{C}$ thanks to the heatsink: a single IRF3205 would cope here. We parallel mainly for efficiency and for motor start-up surges.'
        ),
        components: ['Q1A IRF3205', 'Q1B IRF3205'],
      },
      {
        id: 'inv2-three',
        pageRef: 'Ex. 2.3',
        title: t('Trois par côté', 'ثلاثة لكل جهة', 'Three per Side'),
        summary: t(
          'Partage $35{,}0$ / $33{,}3$ / $31{,}7\\,\\%$, pertes $5{,}0\\,\\text{W}$ : le gain diminue.',
          'تقاسم $35.0$ / $33.3$ / $31.7\\,\\%$ وضياعات $5.0\\,\\text{W}$: يتناقص الربح.',
          'Sharing $35.0$ / $33.3$ / $31.7\\,\\%$, losses $5.0\\,\\text{W}$: the gain shrinks.'
        ),
        howItWorks: t(
          '1. Les pertes de conduction suivent $1/k$, mais les pertes de commutation, elles, ne baissent pas.\n2. De 1 à 2 transistors : $-4{,}9\\,\\text{W}$. De 2 à 3 : $-1{,}4\\,\\text{W}$ seulement.\n3. Chaque transistor ajoute aussi sa capacité de grille, que le SG3525 doit charger à chaque commutation.',
          '1. تتبع ضياعات التوصيل $1/k$، أمّا ضياعات التبديل فلا تنخفض.\n2. من 1 إلى 2 ترانزستور: ‏$-4.9\\,\\text{W}$. ومن 2 إلى 3: ‏$-1.4\\,\\text{W}$ فقط.\n3. يضيف كل ترانزستور كذلك سعة بوابته التي يجب على SG3525 شحنها عند كل تبديل.',
          '1. Conduction losses follow $1/k$, but switching losses do not fall.\n2. From 1 to 2 transistors: $-4.9\\,\\text{W}$. From 2 to 3: only $-1.4\\,\\text{W}$.\n3. Each transistor also adds its gate capacitance, which the SG3525 must charge at every edge.'
        ),
        components: ['Q1A…Q3A IRF3205'],
      },
    ],
    prediction: {
      question: t(
        'Un IRF3205 du groupe chauffe un peu plus que son voisin. Que fait son courant ?',
        'يسخن أحد IRF3205 في المجموعة أكثر قليلاً من جاره. ماذا يفعل تياره؟',
        'One IRF3205 in the group runs slightly hotter than its neighbour. What does its current do?'
      ),
      options: [
        t('Il augmente : emballement thermique', 'يزداد: انفلات حراري', 'It rises: thermal runaway'),
        t('Il diminue : sa résistance monte', 'ينقص: ترتفع مقاومته', 'It falls: its resistance rises'),
        t('Il ne change pas', 'لا يتغيّر', 'It does not change'),
      ],
      correctIndex: 1,
      explanation: t(
        'En conduction, le MOSFET se comporte comme une résistance à coefficient positif : plus chaud, il conduit moins bien et rend du courant à ses voisins. C’est l’inverse du BJT, dont la $V_{BE}$ baisse avec la température et qui a besoin de résistances d’émetteur pour être mis en parallèle.',
        'في التوصيل يتصرّف MOSFET كمقاومة ذات معامل موجب: كلما سخن قلّ توصيله وأعاد التيار إلى جيرانه. هذا عكس BJT الذي ينخفض $V_{BE}$ فيه مع الحرارة ويحتاج إلى مقاومات باعث ليوضع على التوازي.',
        'In conduction, the MOSFET behaves like a positive-coefficient resistor: hotter, it conducts less well and hands current back to its neighbours. This is the opposite of the BJT, whose $V_{BE}$ falls with temperature and which needs emitter resistors to be paralleled.'
      ),
    },
    teacherNote: t(
      'Faire varier le nombre de transistors et lire la carte « Rendement » : le gain de 1 à 2 est net, celui de 2 à 3 beaucoup plus faible.',
      'غيّروا عدد الترانزستورات واقرؤوا بطاقة «المردود»: الربح من 1 إلى 2 واضح، ومن 2 إلى 3 أضعف بكثير.',
      'Vary the number of transistors and read the “Efficiency” card: the gain from 1 to 2 is clear, from 2 to 3 much smaller.'
    ),
  },
  // ------------------------------------------------------------------ 3 · SPWM et filtre LC
  {
    id: 3,
    slug: 'inverter-spwm',
    pageRef: 'Cas 3 · SPWM et filtre',
    title: t('SPWM et filtre LC', 'SPWM والمرشّح LC', 'SPWM and the LC Filter'),
    subtitle: t(
      'Second étage : un pont en H de quatre IRF840 découpe le bus $360\\,\\text{V}$ à $20\\,\\text{kHz}$ (module EGS002). La largeur des impulsions suit une sinusoïde ; un filtre $2\\,\\text{mH}$ / $2{,}2\\,\\mu\\text{F}$ ne garde que le $50\\,\\text{Hz}$.',
      'الطور الثاني: جسر H من أربعة IRF840 يقطّع خط $360\\,\\text{V}$ عند $20\\,\\text{kHz}$ (وحدة EGS002). يتبع عرض النبضات جيباً، ولا يحتفظ مرشّح $2\\,\\text{mH}$ / $2.2\\,\\mu\\text{F}$ إلا بـ $50\\,\\text{Hz}$.',
      'Second stage: an H-bridge of four IRF840s chops the $360\\,\\text{V}$ bus at $20\\,\\text{kHz}$ (EGS002 module). The pulse width follows a sine wave; a $2\\,\\text{mH}$ / $2.2\\,\\mu\\text{F}$ filter keeps only the $50\\,\\text{Hz}$.'
    ),
    analogyTitle: t('Le robinet tout-ou-rien', 'الصنبور «مفتوح أو مغلق»', 'The On-Off Tap'),
    analogyText: t(
      'On veut remplir une baignoire avec un débit qui monte et descend doucement, mais le robinet ne sait qu’être ouvert ou fermé.\n\n- On l’ouvre très souvent, plus ou moins longtemps à chaque fois (la SPWM).\n- La baignoire (le filtre LC) lisse les à-coups.\n- Plus on actionne le robinet vite, plus le niveau est régulier.',
      'نريد ملء حوض بتدفّق يصعد وينزل بلطف، لكن الصنبور لا يعرف إلا الفتح أو الغلق.\n\n- نفتحه كثيراً جداً، لمدّة أطول أو أقصر كل مرّة (SPWM).\n- يملّس الحوض (المرشّح LC) الهزّات.\n- كلما شغّلنا الصنبور أسرع كان المستوى أكثر انتظاماً.',
      'We want to fill a bathtub with a flow that rises and falls gently, but the tap can only be open or shut.\n\n- We open it very often, for a longer or shorter time each time (SPWM).\n- The bathtub (the LC filter) smooths the jolts.\n- The faster we work the tap, the steadier the level.'
    ),
    theory: [
      {
        fr: "### La SPWM unipolaire\nChaque bras du pont compare la consigne sinusoïdale à une porteuse triangulaire de $20\\,\\text{kHz}$ :\n\n- le bras A suit $+m \\sin \\omega t$, le bras B suit $-m \\sin \\omega t$ ;\n- $v_{AB}$ vaut $0$ ou $+V_{bus}$ pendant l’alternance positive, $0$ ou $-V_{bus}$ pendant la négative ;\n- la composante à $50\\,\\text{Hz}$ vaut $m \\, V_{bus}$ en crête.\n\nLe résidu de découpage est à $2 f_{sw} = 40\\,\\text{kHz}$ : deux fois plus haut qu’en bipolaire, pour les mêmes commutations.\n\n[Exemple : $m = 325 / (360 \\times 1{,}0) = 0{,}904$. Il reste $10\\,\\%$ de marge pour compenser une baisse du bus.]\n\n[À retenir : unipolaire = un palier à zéro et une ondulation à $2 f_{sw}$, donc un filtre plus petit.]",
        ar: "### SPWM أحادي القطب\nيقارن كل ذراع من الجسر المرجع الجيبي بحامل مثلّثي $20\\,\\text{kHz}$:\n\n- يتبع الذراع A ‏$+m \\sin \\omega t$ ويتبع الذراع B ‏$-m \\sin \\omega t$؛\n- يساوي $v_{AB}$ ‏$0$ أو $+V_{bus}$ في نصف الموجة الموجب، و$0$ أو $-V_{bus}$ في السالب؛\n- تساوي مركّبة $50\\,\\text{Hz}$ ‏$m \\, V_{bus}$ قمّةً.\n\nبقايا التقطيع عند $2 f_{sw} = 40\\,\\text{kHz}$: ضعف ما في ثنائي القطب للتبديلات نفسها.\n\n[مثال : ‏$m = 325 / (360 \\times 1.0) = 0.904$. يبقى هامش $10\\,\\%$ لتعويض انخفاض الخط.]\n\n[للتذكّر : أحادي القطب = درجة عند الصفر وتموّج عند $2 f_{sw}$، أي مرشّح أصغر.]",
        en: "### Unipolar SPWM\nEach bridge leg compares the sine reference with a $20\\,\\text{kHz}$ triangular carrier:\n\n- leg A follows $+m \\sin \\omega t$, leg B follows $-m \\sin \\omega t$;\n- $v_{AB}$ is $0$ or $+V_{bus}$ during the positive half-cycle, $0$ or $-V_{bus}$ during the negative one;\n- the $50\\,\\text{Hz}$ component has a peak of $m \\, V_{bus}$.\n\nThe switching residue is at $2 f_{sw} = 40\\,\\text{kHz}$: twice as high as bipolar, for the same number of switchings.\n\n[Example : $m = 325 / (360 \\times 1.0) = 0.904$. That leaves a $10\\,\\%$ margin to compensate a bus droop.]\n\n[Key point : unipolar = a zero step and ripple at $2 f_{sw}$, hence a smaller filter.]",
      },
      {
        fr: "### Le filtre LC\nSa fréquence propre :\n\n$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = 2{,}4\\,\\text{kHz}$\n\n- À $50\\,\\text{Hz}$, très en dessous de $f_0$, le filtre laisse passer (gain $\\approx 1$).\n- À $40\\,\\text{kHz}$, il atténue d’environ $(f_0 / 2f_{sw})^2 \\approx 1/280$.\n\nLe compromis sur $f_{sw}$ :\n\n- plus haut : meilleur filtrage, mais plus de pertes de commutation dans les IRF840 ;\n- plus bas : un filtre plus gros ou plus de résidu.\n\n[Exemple : à $20\\,\\text{kHz}$, distorsion $0{,}20\\,\\%$ et $2{,}1\\,\\text{W}$ dans le pont ; à $10\\,\\text{kHz}$, $0{,}72\\,\\%$ et $1{,}7\\,\\text{W}$.]\n\n[À retenir : $f_0$ doit être loin au-dessus de $50\\,\\text{Hz}$ et loin en dessous de $2 f_{sw}$.]",
        ar: "### المرشّح LC\nتردّده الذاتي:\n\n$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = 2.4\\,\\text{kHz}$\n\n- عند $50\\,\\text{Hz}$ وهي أدنى بكثير من $f_0$ يمرّر المرشّح (كسب $\\approx 1$).\n- عند $40\\,\\text{kHz}$ يخمد بنحو $(f_0 / 2f_{sw})^2 \\approx 1/280$.\n\nالمفاضلة على $f_{sw}$:\n\n- أعلى: ترشيح أفضل لكن ضياعات تبديل أكثر في IRF840؛\n- أدنى: مرشّح أكبر أو بقايا أكثر.\n\n[مثال : عند $20\\,\\text{kHz}$ تشويه $0.20\\,\\%$ و$2.1\\,\\text{W}$ في الجسر؛ وعند $10\\,\\text{kHz}$ ‏$0.72\\,\\%$ و$1.7\\,\\text{W}$.]\n\n[للتذكّر : يجب أن تكون $f_0$ أعلى بكثير من $50\\,\\text{Hz}$ وأدنى بكثير من $2 f_{sw}$.]",
        en: "### The LC filter\nIts natural frequency:\n\n$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = 2.4\\,\\text{kHz}$\n\n- At $50\\,\\text{Hz}$, far below $f_0$, the filter passes (gain $\\approx 1$).\n- At $40\\,\\text{kHz}$, it attenuates by roughly $(f_0 / 2f_{sw})^2 \\approx 1/280$.\n\nThe trade-off on $f_{sw}$:\n\n- higher: better filtering, but more switching loss in the IRF840s;\n- lower: a bigger filter or more residue.\n\n[Example : at $20\\,\\text{kHz}$, $0.20\\,\\%$ distortion and $2.1\\,\\text{W}$ in the bridge; at $10\\,\\text{kHz}$, $0.72\\,\\%$ and $1.7\\,\\text{W}$.]\n\n[Key point : $f_0$ must sit well above $50\\,\\text{Hz}$ and well below $2 f_{sw}$.]",
      },
    ],
    formula: '$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} \\qquad \\hat V_{out} = m\\,V_{bus}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'inv3-spwm',
        pageRef: 'Ex. 3.1',
        title: t('Les impulsions près de la crête', 'النبضات قرب القمّة', 'The Pulses Near the Peak'),
        summary: t(
          'Zoom de $1\\,\\text{ms}$ : $v_{AB}$ saute entre $0$ et $360\\,\\text{V}$, $v_{out}$ reste lisse.',
          'تكبير $1\\,\\text{ms}$: يقفز $v_{AB}$ بين $0$ و$360\\,\\text{V}$ ويبقى $v_{out}$ أملس.',
          '$1\\,\\text{ms}$ zoom: $v_{AB}$ jumps between $0$ and $360\\,\\text{V}$, $v_{out}$ stays smooth.'
        ),
        howItWorks: t(
          '1. Près de la crête ($5\\,\\text{ms}$), la consigne vaut $0{,}9$ : $v_{AB}$ est à $360\\,\\text{V}$ presque tout le temps.\n2. Les « trous » à $0\\,\\text{V}$ se répètent à $40\\,\\text{kHz}$ : ce sont les instants où les deux bras sont du même côté.\n3. La moyenne glissante de ces créneaux redonne $325\\,\\text{V}$ crête.',
          '1. قرب القمّة ($5\\,\\text{ms}$) يساوي المرجع $0.9$: يكون $v_{AB}$ عند $360\\,\\text{V}$ معظم الوقت.\n2. تتكرّر «الثقوب» عند $0\\,\\text{V}$ بتردد $40\\,\\text{kHz}$: إنها اللحظات التي يكون فيها الذراعان في الجهة نفسها.\n3. يعيد المتوسط المنزلق لهذه النبضات $325\\,\\text{V}$ قمّةً.',
          '1. Near the peak ($5\\,\\text{ms}$), the reference is $0.9$: $v_{AB}$ sits at $360\\,\\text{V}$ almost all the time.\n2. The “gaps” at $0\\,\\text{V}$ repeat at $40\\,\\text{kHz}$: those are the moments when both legs are on the same side.\n3. The running average of these pulses gives back $325\\,\\text{V}$ peak.'
        ),
        components: ['EGS002', '4 × IRF840'],
      },
      {
        id: 'inv3-filter',
        pageRef: 'Ex. 3.2',
        title: t('Sortie filtrée : 0,2 % de distorsion', 'مخرج مرشَّح: تشويه 0.2 %', 'Filtered Output: 0.2 % Distortion'),
        summary: t(
          '$230\\,\\text{V}$ efficaces, résidu de découpage de $1{,}3\\,\\text{V}$ crête.',
          '$230\\,\\text{V}$ فعّالة وبقايا تقطيع $1.3\\,\\text{V}$ قمّةً.',
          '$230\\,\\text{V}$ RMS, $1.3\\,\\text{V}$ peak switching residue.'
        ),
        howItWorks: t(
          '- Sonde « Sortie » : $v_{out}$ est une sinusoïde de $\\pm 325\\,\\text{V}$.\n- $i_L$ ($\\pm 1{,}55\\,\\text{A}$ à $200\\,\\text{W}$) est en avance sur la tension : le condensateur de $2{,}2\\,\\mu\\text{F}$ prend lui-même $0{,}16\\,\\text{A}$ à $50\\,\\text{Hz}$.\n- À vide, ce courant capacitif circule toujours : il fait partie de la consommation à vide.',
          '- مسبار «المخرج»: ‏$v_{out}$ جيب $\\pm 325\\,\\text{V}$.\n- يتقدّم $i_L$ ($\\pm 1.55\\,\\text{A}$ عند $200\\,\\text{W}$) على الجهد: يأخذ مكثّف $2.2\\,\\mu\\text{F}$ وحده $0.16\\,\\text{A}$ عند $50\\,\\text{Hz}$.\n- في الفراغ يبقى هذا التيار السعوي سارياً: إنه جزء من الاستهلاك في الفراغ.',
          '- “Output” probe: $v_{out}$ is a $\\pm 325\\,\\text{V}$ sine wave.\n- $i_L$ ($\\pm 1.55\\,\\text{A}$ at $200\\,\\text{W}$) leads the voltage: the $2.2\\,\\mu\\text{F}$ capacitor itself takes $0.16\\,\\text{A}$ at $50\\,\\text{Hz}$.\n- At no load this capacitive current still flows: it is part of the no-load consumption.'
        ),
        components: ['L1 2 mH', 'C5 2,2 µF / 400 V~'],
      },
      {
        id: 'inv3-fsw',
        pageRef: 'Ex. 3.3',
        title: t('Découper à 10 kHz', 'التقطيع عند 10 kHz', 'Switching at 10 kHz'),
        summary: t(
          'Distorsion $0{,}72\\,\\%$ au lieu de $0{,}20\\,\\%$, mais $0{,}35\\,\\text{W}$ de moins dans le pont.',
          'تشويه $0.72\\,\\%$ بدل $0.20\\,\\%$ لكن $0.35\\,\\text{W}$ أقلّ في الجسر.',
          'Distortion $0.72\\,\\%$ instead of $0.20\\,\\%$, but $0.35\\,\\text{W}$ less in the bridge.'
        ),
        howItWorks: t(
          '1. Le résidu passe à $20\\,\\text{kHz}$, plus près de $f_0$ : l’atténuation tombe à $\\approx 1/70$.\n2. Le résidu crête monte de $1{,}3$ à $3{,}6\\,\\text{V}$.\n3. Le gain sur les pertes est faible : à $300\\,\\text{V}$ et $1\\,\\text{A}$, les IRF840 commutent vite. Et $10\\,\\text{kHz}$ s’entend : la plupart des onduleurs restent au-dessus de $16\\,\\text{kHz}$.',
          '1. تنتقل البقايا إلى $20\\,\\text{kHz}$ أقرب إلى $f_0$: ينخفض الإخماد إلى $\\approx 1/70$.\n2. تصعد قمّة البقايا من $1.3$ إلى $3.6\\,\\text{V}$.\n3. الربح في الضياعات ضعيف: عند $300\\,\\text{V}$ و$1\\,\\text{A}$ تبدّل IRF840 بسرعة. و$10\\,\\text{kHz}$ مسموعة: تبقى معظم العواكس فوق $16\\,\\text{kHz}$.',
          '1. The residue moves to $20\\,\\text{kHz}$, closer to $f_0$: attenuation drops to $\\approx 1/70$.\n2. The peak residue rises from $1.3$ to $3.6\\,\\text{V}$.\n3. The loss saving is small: at $300\\,\\text{V}$ and $1\\,\\text{A}$, the IRF840s switch fast. And $10\\,\\text{kHz}$ is audible: most inverters stay above $16\\,\\text{kHz}$.'
        ),
        components: ['EGS002'],
      },
    ],
    prediction: {
      question: t(
        'On double $f_{sw}$ sans toucher au filtre. Le résidu de découpage est divisé par…',
        'نضاعف $f_{sw}$ دون المساس بالمرشّح. تُقسَم بقايا التقطيع على…',
        'We double $f_{sw}$ without touching the filter. The switching residue is divided by…'
      ),
      options: [t('2', '2', '2'), t('environ 4', 'نحو 4', 'about 4'), t('environ 8', 'نحو 8', 'about 8')],
      correctIndex: 1,
      explanation: t(
        'Au-dessus de $f_0$, un filtre LC du second ordre atténue en $1/f^2$ : doubler la fréquence divise le résidu par $\\approx 4$. Le banc donne $3{,}6\\,\\text{V}$ à $10\\,\\text{kHz}$ et $1{,}3\\,\\text{V}$ à $20\\,\\text{kHz}$ (rapport $2{,}8$, car le résidu n’est pas une sinusoïde pure).',
        'فوق $f_0$ يخمد مرشّح LC من الرتبة الثانية بـ $1/f^2$: مضاعفة التردد تقسم البقايا على $\\approx 4$. يعطي المختبر $3.6\\,\\text{V}$ عند $10\\,\\text{kHz}$ و$1.3\\,\\text{V}$ عند $20\\,\\text{kHz}$ (نسبة $2.8$ لأن البقايا ليست جيباً نقياً).',
        'Above $f_0$, a second-order LC filter attenuates as $1/f^2$: doubling the frequency divides the residue by $\\approx 4$. The bench gives $3.6\\,\\text{V}$ at $10\\,\\text{kHz}$ and $1.3\\,\\text{V}$ at $20\\,\\text{kHz}$ (ratio $2.8$, because the residue is not a pure sine).'
      ),
    },
    teacherNote: t(
      'Comparer la sonde « SPWM » à la sonde « Sortie » : c’est le même signal, avant et après le filtre.',
      'قارنوا مسبار «SPWM» بمسبار «المخرج»: إنها الإشارة نفسها قبل المرشّح وبعده.',
      'Compare the “SPWM” probe with the “Output” probe: it is the same signal, before and after the filter.'
    ),
  },
  // ------------------------------------------------------------------ 4 · Pertes, pince, thermique
  {
    id: 4,
    slug: 'inverter-losses',
    pageRef: 'Cas 4 · Pertes et pince RCD',
    title: t('Où passent les watts ?', 'أين تذهب الواطات؟', 'Where Do the Watts Go?'),
    subtitle: t(
      'Bilan complet à $300\\,\\text{W}$ : transformateur, MOSFET, pince RCD, pont, câbles. On découvre aussi pourquoi chaque drain du push-pull a besoin d’une pince.',
      'حصيلة كاملة عند $300\\,\\text{W}$: المحوّل وMOSFET وملقط RCD والجسر والكابلات. ونكتشف أيضاً لماذا يحتاج كل مصرف في push-pull إلى ملقط.',
      'Full budget at $300\\,\\text{W}$: transformer, MOSFETs, RCD clamp, bridge, cables. We also see why every push-pull drain needs a clamp.'
    ),
    analogyTitle: t('Le tuyau d’arrosage fermé d’un coup', 'خرطوم الريّ يُغلق فجأة', 'The Garden Hose Shut Suddenly'),
    analogyText: t(
      'Fermez brutalement une vanne sur un tuyau où l’eau court vite : un coup de bélier fait trembler la canalisation.\n\n- L’eau en mouvement (le courant dans l’inductance de fuite) ne peut pas s’arrêter net.\n- La pression monte jusqu’à ce que quelque chose cède (l’avalanche du MOSFET).\n- La pince RCD est une soupape qui s’ouvre à $45\\,\\text{V}$ et absorbe le choc.',
      'أغلقوا صماماً فجأة على خرطوم يجري فيه الماء بسرعة: تهزّ ضربة مائية الأنبوب.\n\n- لا يمكن للماء المتحرّك (التيار في وشيعة التسرّب) أن يتوقّف دفعة واحدة.\n- يصعد الضغط حتى ينهار شيء ما (انهيار MOSFET).\n- ملقط RCD صمّام يفتح عند $45\\,\\text{V}$ ويمتصّ الصدمة.',
      'Slam a valve shut on a hose where water runs fast: a water hammer shakes the pipe.\n\n- The moving water (the current in the leakage inductance) cannot stop dead.\n- Pressure rises until something gives (the MOSFET’s avalanche).\n- The RCD clamp is a relief valve that opens at $45\\,\\text{V}$ and absorbs the shock.'
    ),
    theory: [
      {
        fr: "### Le bilan à 300 W\nL’onduleur reçoit $11{,}80\\,\\text{V} \\times 28{,}5\\,\\text{A} = 336{,}5\\,\\text{W}$ à ses bornes :\n\n- transformateur et redresseur ($96\\,\\%$) : $12{,}7\\,\\text{W}$ ;\n- pince RCD : $6{,}9\\,\\text{W}$ ;\n- MOSFET du push-pull : $6{,}4\\,\\text{W}$ ;\n- auxiliaires : $6\\,\\text{W}$ ;\n- pont en H : $4{,}3\\,\\text{W}$ ;\n- filtre : $0{,}3\\,\\text{W}$.\n\nRendement : $300 / 336{,}5 = 89{,}1\\,\\%$.\n\nEn amont, le câble et la batterie perdent encore $23\\,\\text{W}$. Ils sont hors du rendement « constructeur », mais bien vidés de la batterie.\n\n[À retenir : le pont 360 V coûte peu. Les pertes se concentrent côté 12 V, où les courants sont 30 fois plus forts.]",
        ar: "### الحصيلة عند 300 W\nيتلقّى العاكس $11.80\\,\\text{V} \\times 28.5\\,\\text{A} = 336.5\\,\\text{W}$ على طرفيه:\n\n- المحوّل والمقوّم ($96\\,\\%$): ‏$12.7\\,\\text{W}$؛\n- ملقط RCD: ‏$6.9\\,\\text{W}$؛\n- MOSFET طور push-pull: ‏$6.4\\,\\text{W}$؛\n- الدارات المساعدة: ‏$6\\,\\text{W}$؛\n- جسر H: ‏$4.3\\,\\text{W}$؛\n- المرشّح: ‏$0.3\\,\\text{W}$.\n\nالمردود: ‏$300 / 336.5 = 89.1\\,\\%$.\n\nقبل ذلك يضيّع الكابل والبطارية $23\\,\\text{W}$ أخرى. هي خارج مردود «الصانع» لكنها تُسحب فعلاً من البطارية.\n\n[للتذكّر : جسر 360 V قليل الكلفة. تتركّز الضياعات في جهة 12 V حيث التيارات أكبر بثلاثين مرّة.]",
        en: "### The budget at 300 W\nThe inverter receives $11.80\\,\\text{V} \\times 28.5\\,\\text{A} = 336.5\\,\\text{W}$ at its terminals:\n\n- transformer and rectifier ($96\\,\\%$): $12.7\\,\\text{W}$;\n- RCD clamp: $6.9\\,\\text{W}$;\n- push-pull MOSFETs: $6.4\\,\\text{W}$;\n- auxiliaries: $6\\,\\text{W}$;\n- H-bridge: $4.3\\,\\text{W}$;\n- filter: $0.3\\,\\text{W}$.\n\nEfficiency: $300 / 336.5 = 89.1\\,\\%$.\n\nUpstream, the cable and battery lose another $23\\,\\text{W}$. They are outside the “manufacturer” efficiency, but still drained from the battery.\n\n[Key point : the 360 V bridge costs little. Losses concentrate on the 12 V side, where currents are 30 times larger.]",
      },
      {
        fr: "### L’inductance de fuite et la pince RCD\nLe couplage primaire–secondaire n’est pas parfait : une inductance de fuite $L_{lk} \\approx 0{,}1\\,\\mu\\text{H}$ reste en série avec chaque demi-primaire.\n\nAu blocage, elle porte encore $I_{on}$ et son énergie doit aller quelque part :\n\n$E = \\tfrac{1}{2} L_{lk} I_{on}^2$\n\nLa pince RCD (diode rapide, condensateur, résistance) capte cette énergie dès que $V_{DS}$ dépasse $45\\,\\text{V}$ et la dissipe dans la résistance.\n\nComme la pince s’oppose aussi à la tension réfléchie $2 V_{bat}$, elle dissipe plus que $E \\cdot f$ :\n\n$P = \\tfrac{1}{2} L_{lk} I_{on}^2 f \\dfrac{V_{cl}}{V_{cl} - 2V_{bat}}$\n\n[Exemple : $300\\,\\text{W}$ : $66\\,\\mu\\text{J}$ par blocage, $3{,}5\\,\\text{W}$ par côté.]\n\n[À retenir : un IRF3205 tient $55\\,\\text{V}$. Sans pince, chaque blocage dépasse cette limite.]",
        ar: "### وشيعة التسرّب وملقط RCD\nالاقتران بين الابتدائي والثانوي غير تامّ: تبقى وشيعة تسرّب $L_{lk} \\approx 0.1\\,\\mu\\text{H}$ على التوالي مع كل نصف ابتدائي.\n\nعند الحجب ما زالت تحمل $I_{on}$، ويجب أن تذهب طاقتها إلى مكان ما:\n\n$E = \\tfrac{1}{2} L_{lk} I_{on}^2$\n\nيلتقط ملقط RCD (دايود سريع ومكثّف ومقاومة) هذه الطاقة ما إن يتجاوز $V_{DS}$ ‏$45\\,\\text{V}$ ويبدّدها في المقاومة.\n\nولأن الملقط يعاكس أيضاً الجهد المنعكس $2 V_{bat}$ فإنه يبدّد أكثر من $E \\cdot f$:\n\n$P = \\tfrac{1}{2} L_{lk} I_{on}^2 f \\dfrac{V_{cl}}{V_{cl} - 2V_{bat}}$\n\n[مثال : ‏$300\\,\\text{W}$: ‏$66\\,\\mu\\text{J}$ لكل حجب و$3.5\\,\\text{W}$ لكل جهة.]\n\n[للتذكّر : يتحمّل IRF3205 ‏$55\\,\\text{V}$. دون ملقط يتجاوز كل حجب هذا الحدّ.]",
        en: "### Leakage inductance and the RCD clamp\nPrimary–secondary coupling is not perfect: a leakage inductance $L_{lk} \\approx 0.1\\,\\mu\\text{H}$ remains in series with each half-primary.\n\nAt turn-off it still carries $I_{on}$, and its energy must go somewhere:\n\n$E = \\tfrac{1}{2} L_{lk} I_{on}^2$\n\nThe RCD clamp (fast diode, capacitor, resistor) catches this energy as soon as $V_{DS}$ exceeds $45\\,\\text{V}$ and burns it in the resistor.\n\nBecause the clamp also opposes the reflected voltage $2 V_{bat}$, it dissipates more than $E \\cdot f$:\n\n$P = \\tfrac{1}{2} L_{lk} I_{on}^2 f \\dfrac{V_{cl}}{V_{cl} - 2V_{bat}}$\n\n[Example : $300\\,\\text{W}$: $66\\,\\mu\\text{J}$ per turn-off, $3.5\\,\\text{W}$ per side.]\n\n[Key point : an IRF3205 is rated $55\\,\\text{V}$. Without a clamp, every turn-off exceeds that limit.]",
      },
    ],
    formula: '$P_{clamp} = \\tfrac{1}{2} L_{lk} I_{on}^2 f \\dfrac{V_{cl}}{V_{cl} - 2V_{bat}}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'inv4-budget',
        pageRef: 'Ex. 4.1',
        title: t('Bilan à 300 W : 89,1 %', 'الحصيلة عند 300 W: ‏89.1 %', 'Budget at 300 W: 89.1 %'),
        summary: t(
          '$36{,}5\\,\\text{W}$ de pertes dans l’onduleur, plus $23\\,\\text{W}$ dans le câble et la batterie.',
          '$36.5\\,\\text{W}$ ضياعات في العاكس، و$23\\,\\text{W}$ إضافية في الكابل والبطارية.',
          '$36.5\\,\\text{W}$ of losses in the inverter, plus $23\\,\\text{W}$ in the cable and battery.'
        ),
        howItWorks: t(
          '1. Le transformateur est le premier poste ($12{,}7\\,\\text{W}$).\n2. Pince et MOSFET viennent ensuite, à égalité ($\\approx 6{,}5\\,\\text{W}$ chacun).\n3. Le radiateur du push-pull ($1\\,\\text{K/W}$) monte à $31\\,°\\text{C}$, celui du pont ($3\\,\\text{K/W}$) à $38\\,°\\text{C}$.\n4. Toutes les jonctions restent sous $40\\,°\\text{C}$ : grosse marge thermique.',
          '1. المحوّل أوّل بند ($12.7\\,\\text{W}$).\n2. يليه الملقط وMOSFET بالتساوي ($\\approx 6.5\\,\\text{W}$ لكلّ منهما).\n3. يصعد مشتّت push-pull ‏($1\\,\\text{K/W}$) إلى $31\\,°\\text{C}$ ومشتّت الجسر ($3\\,\\text{K/W}$) إلى $38\\,°\\text{C}$.\n4. تبقى كل الوصلات تحت $40\\,°\\text{C}$: هامش حراري كبير.',
          '1. The transformer is the biggest item ($12.7\\,\\text{W}$).\n2. Clamp and MOSFETs come next, roughly equal ($\\approx 6.5\\,\\text{W}$ each).\n3. The push-pull heatsink ($1\\,\\text{K/W}$) reaches $31\\,°\\text{C}$, the bridge heatsink ($3\\,\\text{K/W}$) $38\\,°\\text{C}$.\n4. All junctions stay below $40\\,°\\text{C}$: a large thermal margin.'
        ),
        components: ['HS1 1 K/W', 'HS2 3 K/W'],
      },
      {
        id: 'inv4-clamp',
        pageRef: 'Ex. 4.2',
        title: t('V_DS plafonnée à 45 V', 'V_DS مسقوف عند 45 V', 'V_DS Capped at 45 V'),
        summary: t(
          'La pince coupe la pointe à $45\\,\\text{V}$, $10\\,\\text{V}$ sous la limite de l’IRF3205.',
          'يقصّ الملقط الذروة عند $45\\,\\text{V}$، أي $10\\,\\text{V}$ تحت حدّ IRF3205.',
          'The clamp cuts the spike at $45\\,\\text{V}$, $10\\,\\text{V}$ below the IRF3205’s limit.'
        ),
        howItWorks: t(
          '- Sonde « Push-pull » : au blocage, un plateau à $45\\,\\text{V}$ dure environ $0{,}2\\,\\mu\\text{s}$, le temps de vider $L_{lk}$.\n- Viennent ensuite une oscillation amortie autour de $V_{bat}$, puis le palier à $2 V_{bat} = 23{,}6\\,\\text{V}$ quand l’autre côté conduit.\n- La ligne pointillée marque les $55\\,\\text{V}$ du composant.',
          '- مسبار «Push-pull»: عند الحجب تدوم هضبة عند $45\\,\\text{V}$ نحو $0.2\\,\\mu\\text{s}$، وهو وقت تفريغ $L_{lk}$.\n- يليها تذبذب مخمَّد حول $V_{bat}$ ثم درجة $2 V_{bat} = 23.6\\,\\text{V}$ حين توصل الجهة الأخرى.\n- يدلّ الخط المنقّط على $55\\,\\text{V}$ للمكوّن.',
          '- “Push-pull” probe: at turn-off, a $45\\,\\text{V}$ plateau lasts about $0.2\\,\\mu\\text{s}$, the time to empty $L_{lk}$.\n- Then comes a damped ring around $V_{bat}$, then the $2 V_{bat} = 23.6\\,\\text{V}$ step when the other side conducts.\n- The dotted line marks the part’s $55\\,\\text{V}$.'
        ),
        components: ['D5/D6 UF4007', 'C3 10 nF', 'R5 1 kΩ 5 W'],
      },
      {
        id: 'inv4-400',
        pageRef: 'Ex. 4.3',
        title: t('Pointe à 400 W', 'ذروة 400 W', 'A 400 W Peak'),
        summary: t(
          '$39{,}5\\,\\text{A}$ à la batterie, rendement $88{,}0\\,\\%$, et $44\\,\\text{W}$ perdus dans le câble.',
          '$39.5\\,\\text{A}$ من البطارية، ومردود $88.0\\,\\%$، و$44\\,\\text{W}$ ضائعة في الكابل.',
          '$39.5\\,\\text{A}$ from the battery, $88.0\\,\\%$ efficiency, and $44\\,\\text{W}$ lost in the cable.'
        ),
        howItWorks: t(
          '1. Les pertes en $I^2$ (MOSFET, pince, câble) augmentent plus vite que la puissance.\n2. La pince passe à $12{,}3\\,\\text{W}$, soit $6{,}1\\,\\text{W}$ par côté : plus que sa résistance de $5\\,\\text{W}$ ne tient en continu.\n3. Au-delà de $45\\,\\text{A}$ (vers $450\\,\\text{W}$), la protection de surintensité coupe.',
          '1. تزداد الضياعات بـ $I^2$ (MOSFET والملقط والكابل) أسرع من القدرة.\n2. يصل الملقط إلى $12.3\\,\\text{W}$ أي $6.1\\,\\text{W}$ لكل جهة: أكثر ممّا تتحمّله مقاومته $5\\,\\text{W}$ باستمرار.\n3. بعد $45\\,\\text{A}$ (نحو $450\\,\\text{W}$) تقطع وقاية التيار الزائد.',
          '1. $I^2$ losses (MOSFETs, clamp, cable) grow faster than the power.\n2. The clamp reaches $12.3\\,\\text{W}$, i.e. $6.1\\,\\text{W}$ per side: more than its $5\\,\\text{W}$ resistor can take continuously.\n3. Beyond $45\\,\\text{A}$ (around $450\\,\\text{W}$), the overcurrent protection trips.'
        ),
        components: ['F1 50 A', 'Câble 16 mm²'],
      },
    ],
    prediction: {
      question: t(
        'On enlève la pince RCD. Le rendement affiché…',
        'نزيل ملقط RCD. المردود المعروض…',
        'We remove the RCD clamp. The displayed efficiency…'
      ),
      options: [
        t('chute nettement', 'ينخفض بوضوح', 'drops sharply'),
        t('monte légèrement, mais les MOSFET encaissent l’énergie en avalanche', 'يرتفع قليلاً لكن MOSFET تمتصّ الطاقة بالانهيار', 'rises slightly, but the MOSFETs absorb the energy in avalanche'),
        t('ne change pas et rien n’est abîmé', 'لا يتغيّر ولا يتلف شيء', 'does not change and nothing is harmed'),
      ],
      correctIndex: 1,
      explanation: t(
        'Sans pince, l’énergie de fuite ne disparaît pas : elle est dissipée dans les MOSFET, à $69\\,\\text{V}$ au lieu de $45\\,\\text{V}$. Comme $69\\,\\text{V}$ est plus loin de $2V_{bat}$, la perte totale baisse un peu ($89{,}6\\,\\%$ au lieu de $89{,}1\\,\\%$), mais chaque IRF3205 subit $25\\,000$ avalanches par seconde.',
        'دون ملقط لا تختفي طاقة التسرّب: تتبدّد في MOSFET عند $69\\,\\text{V}$ بدل $45\\,\\text{V}$. ولأن $69\\,\\text{V}$ أبعد عن $2V_{bat}$ تنخفض الضياعات الكلّية قليلاً ($89.6\\,\\%$ بدل $89.1\\,\\%$)، لكن كل IRF3205 يتعرّض لـ $25\\,000$ انهيار في الثانية.',
        'Without a clamp, the leakage energy does not vanish: it is dissipated in the MOSFETs, at $69\\,\\text{V}$ instead of $45\\,\\text{V}$. Because $69\\,\\text{V}$ is further from $2V_{bat}$, total loss falls slightly ($89.6\\,\\%$ instead of $89.1\\,\\%$), but each IRF3205 suffers $25\\,000$ avalanches per second.'
      ),
    },
    teacherNote: t(
      'Le rendement ne dit rien de la fiabilité : un montage sans pince peut afficher un meilleur rendement et vivre beaucoup moins longtemps.',
      'لا يقول المردود شيئاً عن الموثوقية: قد تُظهر دارة بلا ملقط مردوداً أفضل وتعيش مدّة أقصر بكثير.',
      'Efficiency says nothing about reliability: a design without a clamp can show better efficiency and live far shorter.'
    ),
  },
  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'inverter-faults',
    pageRef: 'Cas 5 · Diagnostic',
    title: t('Diagnostiquer l’onduleur', 'تشخيص العاكس', 'Diagnosing the Inverter'),
    subtitle: t(
      'Trois pannes classiques des onduleurs à MOSFET : une grille coupée dans un groupe parallèle, une pince RCD absente, un temps mort réglé à zéro.',
      'ثلاثة أعطال كلاسيكية في العواكس بـ MOSFET: بوابة مقطوعة في مجموعة متوازية، وملقط RCD غائب، وزمن ميت مضبوط على الصفر.',
      'Three classic faults of MOSFET inverters: an open gate in a parallel group, a missing RCD clamp, dead time set to zero.'
    ),
    analogyTitle: t('L’équipe qui tire à la corde', 'الفريق الذي يشدّ الحبل', 'The Tug-of-War Team'),
    analogyText: t(
      'Une équipe de tir à la corde gagne encore avec un équipier qui fait semblant… mais les autres s’épuisent.\n\n- Une panne dans un groupe parallèle ne se voit pas à la sortie.\n- Elle se voit sur la température et sur le partage du courant.\n- Il faut donc mesurer chaque transistor, pas seulement le résultat.',
      'يفوز فريق شدّ الحبل رغم وجود عضو يتظاهر بالشدّ… لكن الآخرين يُنهَكون.\n\n- لا يظهر عطل في مجموعة متوازية على المخرج.\n- يظهر على الحرارة وعلى تقاسم التيار.\n- يجب إذن قياس كل ترانزستور لا النتيجة وحدها.',
      'A tug-of-war team still wins with one member only pretending… but the others wear out.\n\n- A fault in a parallel group does not show at the output.\n- It shows in temperature and current sharing.\n- So each transistor must be measured, not just the result.'
    ),
    theory: [
      {
        fr: "### Une panne qui ne se voit pas\nSi la résistance de grille de $Q_{2A}$ est coupée, ce transistor reste bloqué. $Q_{1A}$ porte alors seul tout le courant du côté A :\n\n- pertes $\\times 4$ pour $Q_{1A}$ ($I^2$) ;\n- sortie toujours à $230\\,\\text{V}$, rendement à peine plus bas.\n\nAvec un seul transistor par côté, la même panne est franche : le côté A ne conduit plus, le flux ne s’inverse plus, le noyau sature et la protection coupe.\n\nMesures : la $V_{GS}$ de chaque transistor à l’oscilloscope, ou au repos, la résistance grille–source (≈ $10\\,\\text{k}\\Omega$ de rappel ; infinie si la piste est coupée).\n\n[À retenir : redondance ne veut pas dire sûreté. Une panne masquée use le survivant.]",
        ar: "### عطل لا يُرى\nإذا انقطعت مقاومة بوابة $Q_{2A}$ يبقى هذا الترانزستور محجوباً. فيحمل $Q_{1A}$ وحده كل تيار الجهة A:\n\n- ضياعات $\\times 4$ لـ $Q_{1A}$ ($I^2$)؛\n- يبقى المخرج عند $230\\,\\text{V}$ والمردود أدنى بقليل.\n\nمع ترانزستور واحد لكل جهة يكون العطل نفسه صريحاً: لا توصل الجهة A، ولا ينعكس التدفّق، ويتشبّع القلب، وتقطع الوقاية.\n\nالقياسات: ‏$V_{GS}$ لكل ترانزستور على راسم الإشارة، أو في الراحة مقاومة البوابة–المنبع ($\\approx 10\\,\\text{k}\\Omega$ للإرجاع؛ لانهائية إن انقطع المسار).\n\n[للتذكّر : التكرار لا يعني الأمان. العطل المقنَّع يُنهك الناجي.]",
        en: "### A fault you cannot see\nIf $Q_{2A}$’s gate resistor is open, that transistor stays off. $Q_{1A}$ then carries all of side A’s current alone:\n\n- losses $\\times 4$ for $Q_{1A}$ ($I^2$);\n- output still at $230\\,\\text{V}$, efficiency barely lower.\n\nWith one transistor per side, the same fault is blatant: side A no longer conducts, the flux no longer reverses, the core saturates and the protection trips.\n\nMeasurements: each transistor’s $V_{GS}$ on the scope, or at rest the gate–source resistance ($\\approx 10\\,\\text{k}\\Omega$ pull-down; infinite if the track is open).\n\n[Key point : redundancy is not safety. A masked fault wears out the survivor.]",
      },
      {
        fr: "### Avalanche et conduction croisée\n**Pince absente.** Le pic de blocage n’est plus limité : le MOSFET entre en avalanche vers $69\\,\\text{V}$. L’énergie de fuite est dissipée dans la puce, $25\\,000$ fois par seconde. L’IRF3205 est garanti en avalanche répétitive, mais la marge disparaît : il suffit d’une pointe de courant (démarrage d’un moteur) pour dépasser l’énergie admise.\n\n**Temps mort nul.** Dans un bras du pont, le transistor haut et le transistor bas conduisent ensemble pendant quelques dizaines de nanosecondes à chaque commutation. Le bus $360\\,\\text{V}$ est court-circuité ; la pointe de courant n’est limitée que par le câblage :\n\n$P_{st} \\approx \\tfrac{1}{2} V_{bus} \\, I_{pk} \\, t_{st} \\cdot 4 f_{sw}$\n\nCette perte existe même à vide.\n\n[À retenir : un pont qui chauffe à vide signe un temps mort insuffisant.]",
        ar: "### الانهيار والتوصيل المتقاطع\n**ملقط غائب.** لم تعد ذروة الحجب محدودة: يدخل MOSFET في الانهيار نحو $69\\,\\text{V}$. تتبدّد طاقة التسرّب في الشريحة $25\\,000$ مرّة في الثانية. IRF3205 مضمون في الانهيار المتكرّر لكن الهامش يختفي: تكفي ذروة تيار (إقلاع محرّك) لتجاوز الطاقة المسموح بها.\n\n**زمن ميت معدوم.** في ذراع من الجسر يوصل الترانزستور العلوي والسفلي معاً بضع عشرات من النانوثانية عند كل تبديل. يُقصَر خط $360\\,\\text{V}$، ولا تحدّ ذروة التيار إلا التوصيلات:\n\n$P_{st} \\approx \\tfrac{1}{2} V_{bus} \\, I_{pk} \\, t_{st} \\cdot 4 f_{sw}$\n\nهذا الضياع موجود حتى في الفراغ.\n\n[للتذكّر : جسر يسخن في الفراغ علامة زمن ميت غير كافٍ.]",
        en: "### Avalanche and shoot-through\n**Missing clamp.** The turn-off spike is no longer limited: the MOSFET avalanches at about $69\\,\\text{V}$. The leakage energy is dissipated in the die, $25\\,000$ times a second. The IRF3205 is rated for repetitive avalanche, but the margin is gone: a single current surge (a motor starting) is enough to exceed the allowed energy.\n\n**Zero dead time.** In one bridge leg, the high-side and low-side transistors conduct together for a few tens of nanoseconds at every edge. The $360\\,\\text{V}$ bus is shorted; the current spike is limited only by the wiring:\n\n$P_{st} \\approx \\tfrac{1}{2} V_{bus} \\, I_{pk} \\, t_{st} \\cdot 4 f_{sw}$\n\nThis loss exists even at no load.\n\n[Key point : a bridge that heats up at no load signals insufficient dead time.]",
      },
    ],
    formula: '$P_{st} \\approx \\tfrac{1}{2}\\,V_{bus}\\,I_{pk}\\,t_{st}\\cdot 4 f_{sw}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'inv5-gate',
        pageRef: 'Ex. 5.1',
        title: t('Grille de Q2A coupée', 'بوابة Q2A مقطوعة', 'Q2A Gate Open'),
        summary: t(
          '$Q_{1A}$ porte $36{,}5\\,\\text{A}$ seul : $5{,}5\\,\\text{W}$ au lieu de $1{,}6\\,\\text{W}$.',
          'يحمل $Q_{1A}$ ‏$36.5\\,\\text{A}$ وحده: ‏$5.5\\,\\text{W}$ بدل $1.6\\,\\text{W}$.',
          '$Q_{1A}$ carries $36.5\\,\\text{A}$ alone: $5.5\\,\\text{W}$ instead of $1.6\\,\\text{W}$.'
        ),
        howItWorks: t(
          '1. Sonde « Partage » : la courbe de $Q_{2A}$ est plate à $0$, celle de $Q_{1A}$ double.\n2. Sortie : $230\\,\\text{V}$, rendement $88{,}5\\,\\%$ au lieu de $89{,}1\\,\\%$. Rien d’alarmant vu de l’extérieur.\n3. $T_j(Q_{1A}) = 41\\,°\\text{C}$ contre $33\\,°\\text{C}$ : écart visible au thermomètre infrarouge.\n4. Réparation : remplacer la résistance de grille et vérifier $Q_{2A}$ (grille–source en mode diode : pas de court-circuit).',
          '1. مسبار «التقاسم»: منحنى $Q_{2A}$ مسطّح عند $0$، ومنحنى $Q_{1A}$ مضاعَف.\n2. المخرج: ‏$230\\,\\text{V}$ والمردود $88.5\\,\\%$ بدل $89.1\\,\\%$. لا شيء مقلق من الخارج.\n3. ‏$T_j(Q_{1A}) = 41\\,°\\text{C}$ مقابل $33\\,°\\text{C}$: فرق يُرى بمقياس الحرارة بالأشعّة تحت الحمراء.\n4. الإصلاح: استبدال مقاومة البوابة والتحقّق من $Q_{2A}$ (البوابة–المنبع بنمط الدايود: لا قصر).',
          '1. “Sharing” probe: $Q_{2A}$’s trace is flat at $0$, $Q_{1A}$’s doubles.\n2. Output: $230\\,\\text{V}$, efficiency $88.5\\,\\%$ instead of $89.1\\,\\%$. Nothing alarming from outside.\n3. $T_j(Q_{1A}) = 41\\,°\\text{C}$ versus $33\\,°\\text{C}$: a gap visible with an infrared thermometer.\n4. Repair: replace the gate resistor and check $Q_{2A}$ (gate–source in diode mode: no short).'
        ),
        components: ['R_G Q2A 10 Ω', 'Q1A IRF3205'],
      },
      {
        id: 'inv5-clamp',
        pageRef: 'Ex. 5.2',
        title: t('Pince RCD absente', 'ملقط RCD غائب', 'Missing RCD Clamp'),
        summary: t(
          '$V_{DS}$ monte à $69\\,\\text{V}$ : $5{,}0\\,\\text{W}$ d’avalanche répartis dans les quatre IRF3205.',
          'يصعد $V_{DS}$ إلى $69\\,\\text{V}$: ‏$5.0\\,\\text{W}$ من الانهيار موزّعة على IRF3205 الأربعة.',
          '$V_{DS}$ rises to $69\\,\\text{V}$: $5.0\\,\\text{W}$ of avalanche spread across the four IRF3205s.'
        ),
        howItWorks: t(
          '1. Sonde « Push-pull » : la pointe franchit la ligne des $55\\,\\text{V}$ et s’écrase sur $69\\,\\text{V}$.\n2. L’oscillation qui suit est plus ample : rien n’amortit plus le circuit résonant fuite + capacité de drain.\n3. Pertes push-pull : $11{,}5\\,\\text{W}$ au lieu de $6{,}4\\,\\text{W}$.\n4. Cause typique : diode UF4007 de la pince coupée, ou résistance de $1\\,\\text{k}\\Omega$ grillée (contrôle à l’ohmmètre).',
          '1. مسبار «Push-pull»: تتجاوز الذروة خط $55\\,\\text{V}$ وتنسحق عند $69\\,\\text{V}$.\n2. التذبذب التالي أوسع: لم يعد شيء يخمّد الدارة الرنّانة تسرّب + سعة المصرف.\n3. ضياعات push-pull: ‏$11.5\\,\\text{W}$ بدل $6.4\\,\\text{W}$.\n4. سبب نموذجي: دايود UF4007 للملقط مقطوع أو مقاومة $1\\,\\text{k}\\Omega$ محترقة (فحص بالأوم متر).',
          '1. “Push-pull” probe: the spike crosses the $55\\,\\text{V}$ line and flattens at $69\\,\\text{V}$.\n2. The ringing that follows is larger: nothing damps the leakage + drain capacitance resonance any more.\n3. Push-pull losses: $11.5\\,\\text{W}$ instead of $6.4\\,\\text{W}$.\n4. Typical cause: the clamp’s UF4007 diode open, or the $1\\,\\text{k}\\Omega$ resistor burnt (check with an ohmmeter).'
        ),
        components: ['D5 UF4007', 'R5 1 kΩ'],
      },
      {
        id: 'inv5-shoot',
        pageRef: 'Ex. 5.3',
        title: t('Temps mort nul : coupure thermique', 'زمن ميت معدوم: قطع حراري', 'Zero Dead Time: Thermal Cut-Out'),
        summary: t(
          '$21{,}6\\,\\text{W}$ de conduction croisée : le radiateur du pont dépasse $90\\,°\\text{C}$.',
          '$21.6\\,\\text{W}$ من التوصيل المتقاطع: يتجاوز مشتّت الجسر $90\\,°\\text{C}$.',
          '$21.6\\,\\text{W}$ of shoot-through: the bridge heatsink exceeds $90\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. $\\tfrac{1}{2} \\times 360 \\times 30 \\times 50\\,\\text{ns} \\times 4 \\times 20\\,\\text{kHz} = 21{,}6\\,\\text{W}$, quelle que soit la charge.\n2. Avec $3\\,\\text{K/W}$, le radiateur atteint $98\\,°\\text{C}$ : la sonde CTN coupe l’onduleur.\n3. Même à $100\\,\\text{W}$, la coupure se produit : la perte ne dépend pas de la charge.\n4. Remède : régler le temps mort de l’EGS002 (cavaliers) à $\\ge 300\\,\\text{ns}$ ; vérifier les pilotes IR2110.',
          '1. ‏$\\tfrac{1}{2} \\times 360 \\times 30 \\times 50\\,\\text{ns} \\times 4 \\times 20\\,\\text{kHz} = 21.6\\,\\text{W}$ أيّاً كان الحمل.\n2. مع $3\\,\\text{K/W}$ يبلغ المشتّت $98\\,°\\text{C}$: يقطع مسبار NTC العاكس.\n3. حتى عند $100\\,\\text{W}$ يحدث القطع: لا يتعلّق الضياع بالحمل.\n4. العلاج: ضبط الزمن الميت في EGS002 (القافزات) على $\\ge 300\\,\\text{ns}$، والتحقّق من مشغّلات IR2110.',
          '1. $\\tfrac{1}{2} \\times 360 \\times 30 \\times 50\\,\\text{ns} \\times 4 \\times 20\\,\\text{kHz} = 21.6\\,\\text{W}$, whatever the load.\n2. At $3\\,\\text{K/W}$, the heatsink reaches $98\\,°\\text{C}$: the NTC sensor shuts the inverter down.\n3. Even at $100\\,\\text{W}$ the cut-out happens: the loss does not depend on the load.\n4. Remedy: set the EGS002 dead time (jumpers) to $\\ge 300\\,\\text{ns}$; check the IR2110 drivers.'
        ),
        components: ['EGS002', 'IR2110 × 2', 'CTN 10 kΩ'],
      },
    ],
    prediction: {
      question: t(
        'Un onduleur chauffe fortement à vide, mais fonctionne normalement en charge. Suspect principal ?',
        'يسخن عاكس بشدّة في الفراغ لكنه يعمل عادياً تحت الحمل. المشتبه الأول؟',
        'An inverter runs hot at no load but works normally under load. Main suspect?'
      ),
      options: [
        t('Un MOSFET du push-pull à la grille coupée', 'MOSFET في push-pull بوابته مقطوعة', 'A push-pull MOSFET with an open gate'),
        t('Un temps mort trop court dans le pont', 'زمن ميت قصير جداً في الجسر', 'Too short a dead time in the bridge'),
        t('Le condensateur du filtre', 'مكثّف المرشّح', 'The filter capacitor'),
      ],
      correctIndex: 1,
      explanation: t(
        'La conduction croisée dépend de $V_{bus}$ et de $f_{sw}$, pas du courant de charge : elle est présente dès que le pont commute. Une grille coupée, elle, ne se remarque que sous forte charge, quand $I^2 R$ devient important.',
        'يتعلّق التوصيل المتقاطع بـ $V_{bus}$ و$f_{sw}$ لا بتيار الحمل: يوجد ما إن يبدّل الجسر. أمّا البوابة المقطوعة فلا تُلاحَظ إلا تحت حمل كبير حين يصبح $I^2 R$ مهمّاً.',
        'Shoot-through depends on $V_{bus}$ and $f_{sw}$, not on load current: it is there as soon as the bridge switches. An open gate, by contrast, only shows under heavy load, when $I^2 R$ becomes significant.'
      ),
    },
    teacherNote: t(
      'Pour chaque panne, demander d’abord quelle mesure la trahit : température d’un boîtier, forme de $V_{DS}$, ou consommation à vide.',
      'لكل عطل اسألوا أولاً عن القياس الذي يكشفه: حرارة علبة، أو شكل $V_{DS}$، أو الاستهلاك في الفراغ.',
      'For each fault, first ask which measurement gives it away: a case temperature, the shape of $V_{DS}$, or no-load consumption.'
    ),
  },
];
