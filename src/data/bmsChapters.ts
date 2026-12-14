import { BiText, ChapterDef } from '../types';
import { BmSimParams, createDefaultBmParams } from '../utils/bmsPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « BMS Li-ion 3S / 4S ». */
export function buildBmParams(chapterId: number, exampleId?: string): BmSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<BmSimParams> = {}) => createDefaultBmParams({ chapterId, exampleId: id, ...o });
  const full = { op: 'discharge' as const, soc0: 1, dSoc: 0 };
  switch (chapterId) {
    case 1:
      if (ex === 'bm1-4s') return d(ex, { nS: 4, dSoc: 0, probe: 'pack' });
      if (ex === 'bm1-load') return d(ex, { ...full, iLoad: 10, probe: 'cells' });
      return d('bm1-ocv', { dSoc: 0, probe: 'ocv' });
    case 2:
      if (ex === 'bm2-uv') return d(ex, { ...full, iLoad: 5, probe: 'cells' });
      if (ex === 'bm2-ocd') return d(ex, { ...full, iLoad: 18, probe: 'pack' });
      return d('bm2-ov', { balance: false, probe: 'cells' });
    case 3:
      if (ex === 'bm3-zero') return d(ex, { dSoc: 0, probe: 'balance' });
      if (ex === 'bm3-big') return d(ex, { dSoc: 0.2, probe: 'cells' });
      return d('bm3-bal', { probe: 'balance' });
    case 4:
      if (ex === 'bm4-10a') return d(ex, { ...full, iLoad: 10, probe: 'cells' });
      if (ex === 'bm4-4s') return d(ex, { ...full, nS: 4, iLoad: 5, probe: 'pack' });
      return d('bm4-2a', { ...full, iLoad: 2, probe: 'pack' });
    case 5:
      if (ex === 'bm5-fet') return d(ex, { fault: 'chg-fet-short', balance: false, dSoc: 0.2, probe: 'cells' });
      if (ex === 'bm5-stuck') return d(ex, { ...full, fault: 'bal-stuck', iLoad: 2, probe: 'cells' });
      return d('bm5-weak', { ...full, fault: 'cell-weak', iLoad: 5, probe: 'cells' });
    default:
      return d('bm1-ocv', { dSoc: 0, probe: 'ocv' });
  }
}

const VARS = [
  { symbol: '$n_S$', meaning: t('Nombre de cellules en série', 'عدد الخلايا على التسلسل', 'Number of cells in series'), unit: '$3$ ou $4$' },
  { symbol: '$V_{OV}, V_{UV}$', meaning: t('Seuils de surtension et sous-tension par cellule', 'عتبتا فرط الجهد وانخفاضه لكلّ خلية', 'Per-cell over- and undervoltage thresholds'), unit: '$4{,}25$ / $2{,}80\\,\\text{V}$' },
  { symbol: '$C$', meaning: t('Capacité d’une cellule 18650', 'سعة خلية 18650', 'Capacity of one 18650 cell'), unit: '$3\\,\\text{Ah}$' },
  { symbol: '$R_{bal}$', meaning: t('Résistance d’équilibrage', 'مقاومة الموازنة', 'Balancing resistor'), unit: '$39\\,\\Omega$' },
  { symbol: '$R_{DS(on)}$', meaning: t('MOSFET CHG ou DSG passant', 'MOSFET ‏CHG أو DSG في التوصيل', 'CHG or DSG MOSFET when on'), unit: '$2\\,\\text{m}\\Omega$' },
];

export const BM_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Le pack
  {
    id: 1,
    slug: 'bms-pack',
    pageRef: 'Cas 1 · Le pack',
    title: t('Cellules en série : le pack 3S ou 4S', 'خلايا على التسلسل: الحزمة 3S أو 4S', 'Cells in Series: The 3S or 4S Pack'),
    subtitle: t(
      'Trois ou quatre cellules 18650 de $3\\,\\text{Ah}$ en série forment un pack de $11{,}1$ ou $14{,}8\\,\\text{V}$ nominaux. Avant de les protéger, il faut savoir lire leur tension.',
      'ثلاث أو أربع خلايا 18650 بسعة $3\\,\\text{Ah}$ على التسلسل تشكّل حزمة بـ $11.1$ أو $14.8\\,\\text{V}$ اسمياً. قبل حمايتها يجب معرفة قراءة جهدها.',
      'Three or four $3\\,\\text{Ah}$ 18650 cells in series make an $11.1$ or $14.8\\,\\text{V}$ nominal pack. Before protecting them, you must know how to read their voltage.'
    ),
    analogyTitle: t('La cordée d’alpinistes', 'فريق المتسلّقين المربوط', 'The Roped Climbing Team'),
    analogyText: t(
      'Des alpinistes encordés avancent ensemble : la cordée va au rythme du plus lent.\n\n- En série, le même courant traverse toutes les cellules : elles se chargent et se vident ensemble.\n- La tension du pack est la somme des tensions : chaque cellule ajoute sa « hauteur ».\n- Le BMS est le guide : il surveille chaque alpiniste, pas seulement la cordée.',
      'يتقدّم المتسلّقون المربوطون معاً: يسير الفريق بإيقاع أبطئهم.\n\n- على التسلسل يمرّ التيار نفسه في كلّ الخلايا: تُشحن وتفرغ معاً.\n- جهد الحزمة مجموع الجهود: تضيف كلّ خلية «ارتفاعها».\n- BMS هو الدليل: يراقب كلّ متسلّق لا الفريق وحده.',
      'Roped climbers move together: the team goes at the pace of the slowest.\n\n- In series, the same current flows through every cell: they charge and empty together.\n- Pack voltage is the sum of the voltages: each cell adds its “height”.\n- The BMS is the guide: it watches each climber, not just the team.'
    ),
    theory: [
      {
        fr: "### La tension raconte l’état de charge\nUne cellule NMC n’a pas une tension fixe : elle suit sa courbe de tension à vide (OCV).\n\n- $2{,}75\\,\\text{V}$ vide, $3{,}55\\,\\text{V}$ à $20\\,\\%$, $3{,}74\\,\\text{V}$ à $50\\,\\%$, $3{,}99\\,\\text{V}$ à $80\\,\\%$, $4{,}20\\,\\text{V}$ pleine.\n- La courbe est plate au milieu : $50\\,\\text{mV}$ séparent $40$ et $50\\,\\%$. Elle se redresse aux extrémités, là où se placent les seuils de protection.\n- 3S : $8{,}4$ à $12{,}6\\,\\text{V}$, $33\\,\\text{Wh}$ ; 4S : $11{,}2$ à $16{,}8\\,\\text{V}$, $44\\,\\text{Wh}$.\n\n[À retenir : la tension à vide d’une cellule au repos est un bon indicateur de son état de charge, sauf au milieu de la courbe.]",
        ar: "### الجهد يحكي حالة الشحن\nليس لخلية NMC جهد ثابت: تتبع منحنى جهد الفراغ (OCV).\n\n- ‏$2.75\\,\\text{V}$ فارغة، و$3.55\\,\\text{V}$ عند $20\\,\\%$، و$3.74\\,\\text{V}$ عند $50\\,\\%$، و$3.99\\,\\text{V}$ عند $80\\,\\%$، و$4.20\\,\\text{V}$ ممتلئة.\n- المنحنى مسطّح في الوسط: ‏$50\\,\\text{mV}$ تفصل $40$ عن $50\\,\\%$. ويشتدّ عند الطرفين حيث توضع عتبات الحماية.\n- ‏3S: من $8.4$ إلى $12.6\\,\\text{V}$، ‏$33\\,\\text{Wh}$؛ ‏4S: من $11.2$ إلى $16.8\\,\\text{V}$، ‏$44\\,\\text{Wh}$.\n\n[للتذكّر : جهد الفراغ لخلية مستريحة مؤشّر جيّد على حالة شحنها، إلا في وسط المنحنى.]",
        en: "### Voltage tells the state of charge\nAn NMC cell does not have a fixed voltage: it follows its open-circuit voltage (OCV) curve.\n\n- $2.75\\,\\text{V}$ empty, $3.55\\,\\text{V}$ at $20\\,\\%$, $3.74\\,\\text{V}$ at $50\\,\\%$, $3.99\\,\\text{V}$ at $80\\,\\%$, $4.20\\,\\text{V}$ full.\n- The curve is flat in the middle: $50\\,\\text{mV}$ separate $40$ and $50\\,\\%$. It steepens at the ends, where the protection thresholds sit.\n- 3S: $8.4$ to $12.6\\,\\text{V}$, $33\\,\\text{Wh}$; 4S: $11.2$ to $16.8\\,\\text{V}$, $44\\,\\text{Wh}$.\n\n[Key point : a rested cell's open-circuit voltage is a good state-of-charge indicator, except in the middle of the curve.]",
      },
      {
        fr: "### La résistance interne\nChaque cellule a environ $40\\,\\text{m}\\Omega$ de résistance interne.\n\n- Sous $10\\,\\text{A}$, elle perd $0{,}4\\,\\text{V}$ : une cellule pleine affiche $3{,}80\\,\\text{V}$ au lieu de $4{,}20\\,\\text{V}$.\n- En charge, c’est l’inverse : la tension mesurée dépasse la tension à vide de $I \\times R$.\n- Le BMS compare donc des tensions sous courant : une cellule à forte résistance (vieillie) atteint les seuils plus tôt.\n\n[À retenir : tension mesurée = tension à vide ± $I \\times R_{int}$.]",
        ar: "### المقاومة الداخلية\nلكلّ خلية نحو $40\\,\\text{m}\\Omega$ مقاومة داخلية.\n\n- تحت $10\\,\\text{A}$ تفقد $0.4\\,\\text{V}$: تُظهر الخلية الممتلئة $3.80\\,\\text{V}$ بدل $4.20\\,\\text{V}$.\n- في الشحن العكس: يتجاوز الجهد المقاس جهد الفراغ بـ $I \\times R$.\n- يقارن BMS إذن جهوداً تحت التيار: الخلية ذات المقاومة الكبيرة (المتقادمة) تبلغ العتبات أبكر.\n\n[للتذكّر : الجهد المقاس = جهد الفراغ ± $I \\times R_{int}$.]",
        en: "### Internal resistance\nEach cell has about $40\\,\\text{m}\\Omega$ of internal resistance.\n\n- At $10\\,\\text{A}$, it loses $0.4\\,\\text{V}$: a full cell reads $3.80\\,\\text{V}$ instead of $4.20\\,\\text{V}$.\n- When charging, it is the reverse: the measured voltage exceeds the open-circuit voltage by $I \\times R$.\n- So the BMS compares voltages under current: a high-resistance (aged) cell reaches the thresholds sooner.\n\n[Key point : measured voltage = open-circuit voltage ± $I \\times R_{int}$.]",
      },
    ],
    formula: '$V_{pack} = \\sum_{k=1}^{n_S} \\left(V_{OCV}(SoC_k) \\pm I\\,R_k\\right), \\qquad E = n_S \\times 3{,}7\\,\\text{V} \\times C$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bm1-ocv',
        pageRef: 'Ex. 1.1',
        title: t('Charger un pack 3S équilibré', 'شحن حزمة 3S متوازنة', 'Charging a Balanced 3S Pack'),
        summary: t(
          'De $20\\,\\%$, à $1{,}5\\,\\text{A}$ : charge terminée en $1\\,\\text{h}\\,44$, $2{,}39\\,\\text{Ah}$ stockés, cellules entre $4{,}193$ et $4{,}204\\,\\text{V}$.',
          'من $20\\,\\%$ عند $1.5\\,\\text{A}$: اكتمل الشحن في $1\\,\\text{h}\\,44$، و$2.39\\,\\text{Ah}$ مخزّنة، والخلايا بين $4.193$ و$4.204\\,\\text{V}$.',
          'From $20\\,\\%$ at $1.5\\,\\text{A}$: charge complete in $1\\,\\text{h}\\,44$, $2.39\\,\\text{Ah}$ stored, cells between $4.193$ and $4.204\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Sonde « OCV » : la courbe violette et la position finale de chaque cellule, toutes près de $100\\,\\%$.\n2. Le chargeur limite le courant à $1{,}5\\,\\text{A}$ (CC), puis maintient $12{,}6\\,\\text{V}$ (CV) pendant que le courant décroît.\n3. Il s’arrête à $C/20 = 0{,}15\\,\\text{A}$ : la petite dispersion de capacité ($\\pm 1\\,\\%$) laisse $11\\,\\text{mV}$ d’écart.',
          '1. مسبار «OCV»: المنحنى البنفسجي والموضع النهائي لكلّ خلية، كلّها قرب $100\\,\\%$.\n2. يحدّ الشاحن التيار عند $1.5\\,\\text{A}$ (CC) ثم يحافظ على $12.6\\,\\text{V}$ (CV) بينما ينخفض التيار.\n3. يتوقّف عند $C/20 = 0.15\\,\\text{A}$: يترك التشتّت الصغير للسعة ($\\pm 1\\,\\%$) فارقاً بـ $11\\,\\text{mV}$.',
          '1. “OCV” probe: the violet curve and each cell’s final position, all near $100\\,\\%$.\n2. The charger limits current to $1.5\\,\\text{A}$ (CC), then holds $12.6\\,\\text{V}$ (CV) while the current tapers.\n3. It stops at $C/20 = 0.15\\,\\text{A}$: the small capacity spread ($\\pm 1\\,\\%$) leaves an $11\\,\\text{mV}$ gap.'
        ),
        components: ['3 × 18650 NMC 3 Ah', 'Chargeur CC-CV 12,6 V'],
      },
      {
        id: 'bm1-4s',
        pageRef: 'Ex. 1.2',
        title: t('Le même essai en 4S', 'التجربة نفسها في 4S', 'The Same Test in 4S'),
        summary: t(
          'En 4S, le chargeur monte à $16{,}8\\,\\text{V}$ ; même durée et mêmes ampères-heures, mais $37{,}2\\,\\text{Wh}$ stockés au lieu de $28{,}0$.',
          'في 4S يصعد الشاحن إلى $16.8\\,\\text{V}$؛ المدّة نفسها والأمبير-ساعات نفسها، لكن $37.2\\,\\text{Wh}$ مخزّنة بدل $28.0$.',
          'In 4S, the charger rises to $16.8\\,\\text{V}$; same duration and same amp-hours, but $37.2\\,\\text{Wh}$ stored instead of $28.0$.'
        ),
        howItWorks: t(
          '1. Sonde « Pack » : tension du pack (bleu) et courant (ambre), palier CC puis décroissance CV.\n2. Le courant est le même dans toutes les cellules : la capacité en Ah ne change pas avec le nombre de cellules en série.\n3. L’énergie, elle, croît avec la tension : $\\times 4/3$.',
          '1. مسبار «الحزمة»: جهد الحزمة (أزرق) والتيار (كهرماني)، مرحلة CC ثم تناقص CV.\n2. التيار نفسه في كلّ الخلايا: لا تتغيّر السعة بالـ Ah مع عدد الخلايا على التسلسل.\n3. أمّا الطاقة فتنمو مع الجهد: ‏$\\times 4/3$.',
          '1. “Pack” probe: pack voltage (blue) and current (amber), CC plateau then CV taper.\n2. The same current flows in every cell: Ah capacity does not change with the number of series cells.\n3. Energy, however, grows with voltage: $\\times 4/3$.'
        ),
        components: ['4 × 18650 NMC 3 Ah'],
      },
      {
        id: 'bm1-load',
        pageRef: 'Ex. 1.3',
        title: t('Décharge à 10 A : la chute ohmique', 'تفريغ عند 10 A: الهبوط الأومي', '10 A Discharge: The Ohmic Drop'),
        summary: t(
          'Dès la première seconde à $10\\,\\text{A}$, chaque cellule pleine tombe de $4{,}20$ à $\\approx 3{,}80\\,\\text{V}$ ; le pack délivre $11{,}35\\,\\text{V}$.',
          'منذ الثانية الأولى عند $10\\,\\text{A}$ تنزل كلّ خلية ممتلئة من $4.20$ إلى نحو $3.80\\,\\text{V}$؛ وتعطي الحزمة $11.35\\,\\text{V}$.',
          'From the first second at $10\\,\\text{A}$, each full cell drops from $4.20$ to $\\approx 3.80\\,\\text{V}$; the pack delivers $11.35\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Sonde « Cellules » : les trois courbes partent de $3{,}78$ à $3{,}82\\,\\text{V}$ selon leur résistance ($\\pm 5\\,\\%$).\n2. Les MOSFET et le shunt ($5\\,\\text{m}\\Omega$ au total) prennent encore $50\\,\\text{mV}$.\n3. La décharge s’arrête après $17\\,\\text{min}$, $2{,}85\\,\\text{Ah}$ : la cellule la plus résistante touche $2{,}80\\,\\text{V}$ la première.',
          '1. مسبار «الخلايا»: تنطلق المنحنيات الثلاثة من $3.78$ إلى $3.82\\,\\text{V}$ حسب مقاومتها ($\\pm 5\\,\\%$).\n2. تأخذ MOSFET ومقاومة القياس ($5\\,\\text{m}\\Omega$ في المجموع) ‏$50\\,\\text{mV}$ أخرى.\n3. يتوقّف التفريغ بعد $17\\,\\text{min}$ و$2.85\\,\\text{Ah}$: تلمس الخلية الأكثر مقاومة $2.80\\,\\text{V}$ أوّلاً.',
          '1. “Cells” probe: the three curves start between $3.78$ and $3.82\\,\\text{V}$ depending on their resistance ($\\pm 5\\,\\%$).\n2. The MOSFETs and shunt ($5\\,\\text{m}\\Omega$ total) take another $50\\,\\text{mV}$.\n3. Discharge stops after $17\\,\\text{min}$, $2.85\\,\\text{Ah}$: the most resistive cell reaches $2.80\\,\\text{V}$ first.'
        ),
        components: ['Charge électronique 10 A'],
      },
    ],
    prediction: {
      question: t('Quelle est la tension d’un pack 4S NMC complètement chargé ?', 'ما جهد حزمة 4S ‏NMC مشحونة تماماً؟', 'What is the voltage of a fully charged 4S NMC pack?'),
      options: [t('14,8 V', '14.8 V', '14.8 V'), t('16,8 V', '16.8 V', '16.8 V'), t('12,6 V', '12.6 V', '12.6 V')],
      correctIndex: 1,
      explanation: t(
        '$4 \\times 4{,}2\\,\\text{V} = 16{,}8\\,\\text{V}$. $14{,}8\\,\\text{V}$ est la tension nominale ($4 \\times 3{,}7$), atteinte vers la mi-charge.',
        '‏$4 \\times 4.2\\,\\text{V} = 16.8\\,\\text{V}$. ‏$14.8\\,\\text{V}$ هو الجهد الاسمي ($4 \\times 3.7$) ويُبلغ نحو نصف الشحن.',
        '$4 \\times 4.2\\,\\text{V} = 16.8\\,\\text{V}$. $14.8\\,\\text{V}$ is the nominal voltage ($4 \\times 3.7$), reached around half charge.'
      ),
    },
    teacherNote: t(
      'Faire mesurer chaque cellule d’un pack au multimètre sur le connecteur d’équilibrage (B0…B3) : la somme doit égaler la tension du pack à quelques millivolts près.',
      'اطلبوا قياس كلّ خلية في الحزمة بالمقياس المتعدّد على موصل الموازنة (B0…B3): يجب أن يساوي المجموع جهد الحزمة ببضعة ميلي فولط.',
      'Have students measure each cell of a pack with a multimeter on the balance connector (B0…B3): the sum must equal the pack voltage within a few millivolts.'
    ),
  },

  // ------------------------------------------------------------------ 2 · Protections
  {
    id: 2,
    slug: 'bms-protect',
    pageRef: 'Cas 2 · Protections',
    title: t('Les protections : tension et courant', 'الحمايات: الجهد والتيار', 'Protections: Voltage and Current'),
    subtitle: t(
      'Le circuit de mesure (AFE) lit chaque cellule et le courant sur un shunt de $1\\,\\text{m}\\Omega$. Il commande deux MOSFET montés tête-bêche : l’un coupe la charge, l’autre la décharge.',
      'تقرأ دارة القياس (AFE) كلّ خلية والتيار على مقاومة قياس $1\\,\\text{m}\\Omega$. وتقود ترانزستوري MOSFET متعاكسين: أحدهما يقطع الشحن والآخر التفريغ.',
      'The measurement circuit (AFE) reads each cell and the current on a $1\\,\\text{m}\\Omega$ shunt. It drives two back-to-back MOSFETs: one cuts the charge, the other the discharge.'
    ),
    analogyTitle: t('Les deux portes de l’écluse', 'بابا الهويس', 'The Two Lock Gates'),
    analogyText: t(
      'Une écluse a une porte amont et une porte aval.\n\n- Fermer l’amont empêche l’eau d’entrer, mais elle peut encore sortir : c’est le MOSFET de charge.\n- Fermer l’aval empêche l’eau de sortir, mais elle peut encore entrer : c’est le MOSFET de décharge.\n- L’éclusier ne regarde pas le niveau moyen : il surveille chaque bassin.',
      'للهويس باب علوي وباب سفلي.\n\n- غلق العلوي يمنع الماء من الدخول لكنه يستطيع الخروج: إنه ترانزستور الشحن.\n- غلق السفلي يمنع الماء من الخروج لكنه يستطيع الدخول: إنه ترانزستور التفريغ.\n- لا ينظر حارس الهويس إلى المستوى المتوسّط: يراقب كلّ حوض.',
      'A lock has an upstream and a downstream gate.\n\n- Closing upstream stops water from entering, but it can still leave: that is the charge MOSFET.\n- Closing downstream stops water from leaving, but it can still enter: that is the discharge MOSFET.\n- The lock keeper does not look at the average level: they watch every basin.'
    ),
    theory: [
      {
        fr: "### Les seuils, cellule par cellule\nL’AFE (type BQ76920) compare chaque cellule et le courant à des seuils programmés :\n\n- Surtension (OV) $4{,}25\\,\\text{V}$, réarmement $4{,}10\\,\\text{V}$ ; sous-tension (UV) $2{,}80\\,\\text{V}$, réarmement $3{,}00\\,\\text{V}$.\n- Surintensité de décharge (OCD) $15\\,\\text{A}$, soit $15\\,\\text{mV}$ sur le shunt, avec quelques centaines de ms de délai ; court-circuit (SCD) $60\\,\\text{A}$ ($60\\,\\text{mV}$), coupure en $\\approx 200\\,\\mu\\text{s}$.\n- Les seuils sont par cellule : un pack à $12{,}6\\,\\text{V}$ peut cacher une cellule à $4{,}25\\,\\text{V}$ et deux à $4{,}17\\,\\text{V}$.\n\n[À retenir : un BMS ne protège pas « le pack », il protège sa cellule la plus faible.]",
        ar: "### العتبات خلية بخلية\nيقارن AFE (من نوع BQ76920) كلّ خلية والتيار بعتبات مبرمجة:\n\n- فرط الجهد (OV) ‏$4.25\\,\\text{V}$ والعودة $4.10\\,\\text{V}$؛ وانخفاض الجهد (UV) ‏$2.80\\,\\text{V}$ والعودة $3.00\\,\\text{V}$.\n- فرط تيار التفريغ (OCD) ‏$15\\,\\text{A}$ أي $15\\,\\text{mV}$ على مقاومة القياس، بتأخير بضع مئات من ms؛ والقصر (SCD) ‏$60\\,\\text{A}$ ‏($60\\,\\text{mV}$) بقطع في نحو $200\\,\\mu\\text{s}$.\n- العتبات لكلّ خلية: قد تخفي حزمة عند $12.6\\,\\text{V}$ خلية عند $4.25\\,\\text{V}$ واثنتين عند $4.17\\,\\text{V}$.\n\n[للتذكّر : لا يحمي BMS «الحزمة»، بل يحمي أضعف خلاياها.]",
        en: "### Thresholds, cell by cell\nThe AFE (BQ76920 type) compares each cell and the current to programmed thresholds:\n\n- Overvoltage (OV) $4.25\\,\\text{V}$, recovery $4.10\\,\\text{V}$; undervoltage (UV) $2.80\\,\\text{V}$, recovery $3.00\\,\\text{V}$.\n- Discharge overcurrent (OCD) $15\\,\\text{A}$, i.e. $15\\,\\text{mV}$ on the shunt, with a few hundred ms delay; short circuit (SCD) $60\\,\\text{A}$ ($60\\,\\text{mV}$), cut-off in $\\approx 200\\,\\mu\\text{s}$.\n- Thresholds are per cell: a pack at $12.6\\,\\text{V}$ can hide one cell at $4.25\\,\\text{V}$ and two at $4.17\\,\\text{V}$.\n\n[Key point : a BMS does not protect “the pack”, it protects its weakest cell.]",
      },
      {
        fr: "### Pourquoi deux MOSFET tête-bêche\nUn MOSFET bloqué conduit encore par sa diode interne, dans un sens.\n\n- Le MOSFET CHG bloqué arrête la charge ; sa diode laisse passer la décharge. Après une surtension, le pack reste utilisable.\n- Le MOSFET DSG bloqué arrête la décharge ; sa diode laisse passer la charge. Après une sous-tension, on peut recharger.\n- Côté masse, $2 \\times 2\\,\\text{m}\\Omega$ : à $5\\,\\text{A}$, $0{,}1\\,\\text{W}$ seulement, aucun radiateur.\n\n[À retenir : un seul MOSFET ne peut bloquer qu’un sens de courant.]",
        ar: "### لماذا ترانزستوران MOSFET متعاكسان\nيوصّل MOSFET المقطوع مع ذلك عبر دايوده الداخلي في اتجاه واحد.\n\n- يوقف MOSFET ‏CHG المقطوع الشحن؛ ويمرّر دايوده التفريغ. بعد فرط جهد تبقى الحزمة صالحة للاستعمال.\n- يوقف MOSFET ‏DSG المقطوع التفريغ؛ ويمرّر دايوده الشحن. بعد انخفاض جهد يمكن إعادة الشحن.\n- في جهة الأرضي $2 \\times 2\\,\\text{m}\\Omega$: عند $5\\,\\text{A}$ ‏$0.1\\,\\text{W}$ فقط، دون مبدّد.\n\n[للتذكّر : لا يستطيع MOSFET واحد حجب إلا اتجاه واحد للتيار.]",
        en: "### Why two back-to-back MOSFETs\nAn off MOSFET still conducts through its body diode, in one direction.\n\n- The off CHG MOSFET stops charging; its diode lets discharge through. After an overvoltage, the pack remains usable.\n- The off DSG MOSFET stops discharging; its diode lets charge through. After an undervoltage, you can recharge.\n- On the ground side, $2 \\times 2\\,\\text{m}\\Omega$: at $5\\,\\text{A}$, only $0.1\\,\\text{W}$, no heatsink.\n\n[Key point : a single MOSFET can only block one direction of current.]",
      },
    ],
    formula: '$V_k > V_{OV} \\Rightarrow \\text{CHG off}, \\quad V_k < V_{UV} \\Rightarrow \\text{DSG off}, \\quad I\\,R_{shunt} > V_{OCD} \\Rightarrow \\text{DSG off}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bm2-ov',
        pageRef: 'Ex. 2.1',
        title: t('Surtension sur la cellule 1', 'فرط جهد على الخلية 1', 'Overvoltage on Cell 1'),
        summary: t(
          'Cellule 1 en avance de $8\\,\\%$, sans équilibrage : elle touche $4{,}25\\,\\text{V}$ après $1\\,\\text{h}\\,25$ alors que les deux autres ne sont qu’à $4{,}17$ et $4{,}14\\,\\text{V}$.',
          'الخلية 1 متقدّمة بـ $8\\,\\%$ دون موازنة: تلمس $4.25\\,\\text{V}$ بعد $1\\,\\text{h}\\,25$ بينما الأخريان عند $4.17$ و$4.14\\,\\text{V}$ فقط.',
          'Cell 1 is $8\\,\\%$ ahead, without balancing: it hits $4.25\\,\\text{V}$ after $1\\,\\text{h}\\,25$ while the other two are only at $4.17$ and $4.14\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Sonde « Cellules » : la courbe rouge (cellule 1) rejoint la ligne OV avant les autres.\n2. L’AFE ouvre le MOSFET CHG : seuls $2{,}14\\,\\text{Ah}$ sont stockés, contre $2{,}39\\,\\text{Ah}$ pour un pack équilibré.\n3. Le pack affiche $12{,}57\\,\\text{V}$, presque « plein » au voltmètre : seule la mesure par cellule révèle le problème.',
          '1. مسبار «الخلايا»: يبلغ المنحنى الأحمر (الخلية 1) خطّ OV قبل الأخرى.\n2. يفتح AFE ترانزستور CHG: لا تُخزَّن إلا $2.14\\,\\text{Ah}$ مقابل $2.39\\,\\text{Ah}$ لحزمة متوازنة.\n3. تُظهر الحزمة $12.57\\,\\text{V}$، «ممتلئة» تقريباً في الفولطمتر: وحده القياس لكلّ خلية يكشف المشكلة.',
          '1. “Cells” probe: the red curve (cell 1) reaches the OV line before the others.\n2. The AFE opens the CHG MOSFET: only $2.14\\,\\text{Ah}$ are stored, against $2.39\\,\\text{Ah}$ for a balanced pack.\n3. The pack reads $12.57\\,\\text{V}$, almost “full” on a voltmeter: only per-cell measurement reveals the problem.'
        ),
        components: ['AFE type BQ76920', 'MOSFET CHG'],
      },
      {
        id: 'bm2-uv',
        pageRef: 'Ex. 2.2',
        title: t('Sous-tension en fin de décharge', 'انخفاض الجهد في نهاية التفريغ', 'Undervoltage at the End of Discharge'),
        summary: t(
          'À $5\\,\\text{A}$ depuis la pleine charge : la cellule 2 tombe à $2{,}79\\,\\text{V}$ après $35\\,\\text{min}$ ; $2{,}90\\,\\text{Ah}$ et $31{,}0\\,\\text{Wh}$ fournis.',
          'عند $5\\,\\text{A}$ من الشحن الكامل: تنزل الخلية 2 إلى $2.79\\,\\text{V}$ بعد $35\\,\\text{min}$؛ ‏$2.90\\,\\text{Ah}$ و$31.0\\,\\text{Wh}$ مقدَّمة.',
          'At $5\\,\\text{A}$ from full: cell 2 drops to $2.79\\,\\text{V}$ after $35\\,\\text{min}$; $2.90\\,\\text{Ah}$ and $31.0\\,\\text{Wh}$ delivered.'
        ),
        howItWorks: t(
          '1. La cellule 2 a la capacité la plus faible ($-1\\,\\%$) et la résistance la plus forte ($+5\\,\\%$) : elle plonge la première.\n2. Au moment de la coupure, la cellule 3 est encore à $3{,}02\\,\\text{V}$ : $210\\,\\text{mV}$ d’écart en fin de décharge, là où la courbe est raide.\n3. Le MOSFET DSG s’ouvre ; la diode du MOSFET DSG permettra de recharger.',
          '1. للخلية 2 أصغر سعة ($-1\\,\\%$) وأكبر مقاومة ($+5\\,\\%$): تنهار أوّلاً.\n2. لحظة القطع تكون الخلية 3 ما تزال عند $3.02\\,\\text{V}$: فارق $210\\,\\text{mV}$ في نهاية التفريغ حيث المنحنى حادّ.\n3. ينفتح ترانزستور DSG؛ وسيسمح دايوده بإعادة الشحن.',
          '1. Cell 2 has the lowest capacity ($-1\\,\\%$) and highest resistance ($+5\\,\\%$): it dives first.\n2. At cut-off, cell 3 is still at $3.02\\,\\text{V}$: a $210\\,\\text{mV}$ spread at end of discharge, where the curve is steep.\n3. The DSG MOSFET opens; its body diode will allow recharging.'
        ),
        components: ['MOSFET DSG'],
      },
      {
        id: 'bm2-ocd',
        pageRef: 'Ex. 2.3',
        title: t('18 A : surintensité', '18 A: فرط تيار', '18 A: Overcurrent'),
        summary: t(
          '$18\\,\\text{A}$ créent $18\\,\\text{mV}$ sur le shunt, au-dessus du seuil de $15\\,\\text{mV}$ : la décharge est coupée en quelques centaines de ms.',
          '‏$18\\,\\text{A}$ تولّد $18\\,\\text{mV}$ على مقاومة القياس فوق عتبة $15\\,\\text{mV}$: يُقطع التفريغ في بضع مئات من ms.',
          '$18\\,\\text{A}$ produce $18\\,\\text{mV}$ on the shunt, above the $15\\,\\text{mV}$ threshold: discharge is cut within a few hundred ms.'
        ),
        howItWorks: t(
          '1. Le délai évite les déclenchements intempestifs sur les appels de courant brefs (démarrage d’un moteur).\n2. Au-delà de $60\\,\\text{A}$ (court-circuit), la coupure est quasi immédiate.\n3. Le pack se réarme quand la charge est retirée : aucune pièce n’a souffert.',
          '1. يتجنّب التأخير التفعيل الخاطئ عند سحب تيار قصير (إقلاع محرّك).\n2. فوق $60\\,\\text{A}$ (قصر) يكون القطع شبه فوري.\n3. تعود الحزمة للعمل حين يُنزع الحمل: لم تتضرّر أيّ قطعة.',
          '1. The delay avoids nuisance trips on brief inrush currents (a motor starting).\n2. Above $60\\,\\text{A}$ (short circuit), cut-off is almost immediate.\n3. The pack re-arms once the load is removed: no part was harmed.'
        ),
        components: ['Shunt 1 mΩ 2512'],
      },
    ],
    prediction: {
      question: t(
        'Pourquoi le BMS utilise-t-il deux MOSFET en série, tête-bêche, plutôt qu’un seul ?',
        'لماذا يستعمل BMS ترانزستوري MOSFET على التسلسل ومتعاكسين بدل واحد؟',
        'Why does the BMS use two MOSFETs in series, back to back, rather than one?'
      ),
      options: [
        t('pour diviser les pertes par deux', 'لقسمة الضياعات على اثنين', 'to halve the losses'),
        t('pour pouvoir bloquer chaque sens de courant indépendamment', 'لتمكين حجب كلّ اتجاه للتيار باستقلالية', 'to block each current direction independently'),
        t('pour supporter une tension double', 'لتحمّل جهد مضاعف', 'to withstand twice the voltage'),
      ],
      correctIndex: 1,
      explanation: t(
        'La diode interne d’un MOSFET conduit toujours dans un sens. Avec deux MOSFET opposés, on coupe la charge seule, la décharge seule, ou les deux. Les pertes, elles, doublent.',
        'يوصّل الدايود الداخلي لـ MOSFET دائماً في اتجاه. مع ترانزستورين متعاكسين نقطع الشحن وحده أو التفريغ وحده أو كليهما. أمّا الضياعات فتتضاعف.',
        'A MOSFET’s body diode always conducts in one direction. With two opposed MOSFETs, you can cut charge alone, discharge alone, or both. Losses, meanwhile, double.'
      ),
    },
    teacherNote: t(
      'Ne jamais tester la protection court-circuit d’un vrai pack avec un fil : utiliser une charge électronique en mode impulsion et une alimentation de laboratoire limitée.',
      'لا تختبروا أبداً حماية القصر لحزمة حقيقية بسلك: استعملوا حملاً إلكترونياً في وضع النبضة وتغذية مخبرية محدودة.',
      'Never test a real pack’s short-circuit protection with a wire: use an electronic load in pulse mode and a current-limited bench supply.'
    ),
  },

  // ------------------------------------------------------------------ 3 · Équilibrage
  {
    id: 3,
    slug: 'bms-balance',
    pageRef: 'Cas 3 · Équilibrage',
    title: t('L’équilibrage passif', 'الموازنة السلبية', 'Passive Balancing'),
    subtitle: t(
      'Des cellules en série finissent toujours par se désaligner. L’équilibrage passif brûle un peu d’énergie dans une résistance pour ralentir les cellules en avance.',
      'تنتهي الخلايا على التسلسل دائماً بعدم التوافق. تحرق الموازنة السلبية قليلاً من الطاقة في مقاومة لإبطاء الخلايا المتقدّمة.',
      'Series cells always end up drifting apart. Passive balancing burns a little energy in a resistor to slow down the cells that are ahead.'
    ),
    analogyTitle: t('Les verres sous la carafe', 'الكؤوس تحت الإبريق', 'The Glasses under the Jug'),
    analogyText: t(
      'On remplit trois verres en même temps avec une carafe à trois becs.\n\n- Si l’un était déjà un peu plein, il déborde avant que les autres soient pleins.\n- L’équilibrage passif perce un petit trou dans ce verre : il se remplit moins vite, les autres le rattrapent.\n- Le trou est petit : il faut plusieurs remplissages pour rattraper un gros écart.',
      'نملأ ثلاث كؤوس في الوقت نفسه بإبريق بثلاثة مصبّات.\n\n- إن كانت إحداها ممتلئة قليلاً من قبل فستفيض قبل امتلاء الأخرى.\n- تثقب الموازنة السلبية ثقباً صغيراً في تلك الكأس: تمتلئ أبطأ فتلحق بها الأخرى.\n- الثقب صغير: يلزم عدّة ملء لتدارك فارق كبير.',
      'You fill three glasses at once with a three-spout jug.\n\n- If one was already a little full, it overflows before the others are full.\n- Passive balancing drills a small hole in that glass: it fills more slowly and the others catch up.\n- The hole is small: it takes several fillings to make up a large gap.'
    ),
    theory: [
      {
        fr: "### Une résistance par cellule\nChaque cellule a une résistance de $39\\,\\Omega$ commutée par un petit MOSFET.\n\n- À $4{,}1\\,\\text{V}$ : $I_{bal} = 4{,}1/39 = 105\\,\\text{mA}$ et $0{,}43\\,\\text{W}$ par résistance.\n- L’AFE n’équilibre qu’en charge, au-dessus de $3{,}9\\,\\text{V}$, et seulement les cellules à plus de $15\\,\\text{mV}$ au-dessus de la plus basse.\n- Pendant ce temps, la cellule équilibrée reçoit $1{,}5 - 0{,}105\\,\\text{A}$ : elle se charge $7\\,\\%$ moins vite.\n\n[À retenir : l’équilibrage passif ne déplace pas d’énergie, il en gaspille un peu.]",
        ar: "### مقاومة لكلّ خلية\nلكلّ خلية مقاومة $39\\,\\Omega$ يقطعها MOSFET صغير.\n\n- عند $4.1\\,\\text{V}$: ‏$I_{bal} = 4.1/39 = 105\\,\\text{mA}$ و$0.43\\,\\text{W}$ لكلّ مقاومة.\n- لا يوازن AFE إلا أثناء الشحن، فوق $3.9\\,\\text{V}$، وفقط الخلايا الأعلى من الأدنى بأكثر من $15\\,\\text{mV}$.\n- خلال ذلك تتلقّى الخلية الموازَنة $1.5 - 0.105\\,\\text{A}$: تُشحن أبطأ بـ $7\\,\\%$.\n\n[للتذكّر : لا تنقل الموازنة السلبية الطاقة، بل تهدر قليلاً منها.]",
        en: "### One resistor per cell\nEach cell has a $39\\,\\Omega$ resistor switched by a small MOSFET.\n\n- At $4.1\\,\\text{V}$: $I_{bal} = 4.1/39 = 105\\,\\text{mA}$ and $0.43\\,\\text{W}$ per resistor.\n- The AFE only balances while charging, above $3.9\\,\\text{V}$, and only cells more than $15\\,\\text{mV}$ above the lowest.\n- Meanwhile, the balanced cell receives $1.5 - 0.105\\,\\text{A}$: it charges $7\\,\\%$ more slowly.\n\n[Key point : passive balancing does not move energy, it wastes a little.]",
      },
      {
        fr: "### Combien de temps pour rattraper un écart\nUn écart de $8\\,\\%$ sur $3\\,\\text{Ah}$ représente $240\\,\\text{mAh}$.\n\n- À $105\\,\\text{mA}$, il faut $2{,}3\\,\\text{h}$ d’équilibrage, alors qu’il n’est actif que pendant la dernière demi-heure de charge.\n- Un pack déséquilibré se corrige donc sur plusieurs cycles ; un écart de $20\\,\\%$ demande $5{,}7\\,\\text{h}$.\n- Les écarts naissent d’autodécharges différentes, de températures différentes dans le pack et de capacités inégales.\n\n[À retenir : l’équilibrage passif entretient un pack sain, il ne sauve pas un pack très déséquilibré.]",
        ar: "### كم من الوقت لتدارك فارق\nفارق $8\\,\\%$ على $3\\,\\text{Ah}$ يمثّل $240\\,\\text{mAh}$.\n\n- عند $105\\,\\text{mA}$ يلزم $2.3\\,\\text{h}$ من الموازنة، بينما لا تنشط إلا في نصف الساعة الأخير من الشحن.\n- تُصحَّح الحزمة غير المتوازنة إذن على عدّة دورات؛ وفارق $20\\,\\%$ يتطلّب $5.7\\,\\text{h}$.\n- تنشأ الفوارق من اختلاف التفريغ الذاتي والحرارة داخل الحزمة وتفاوت السعات.\n\n[للتذكّر : الموازنة السلبية تصون حزمة سليمة، ولا تنقذ حزمة شديدة الاختلال.]",
        en: "### How long to make up a gap\nAn $8\\,\\%$ gap on $3\\,\\text{Ah}$ is $240\\,\\text{mAh}$.\n\n- At $105\\,\\text{mA}$, it takes $2.3\\,\\text{h}$ of balancing, while balancing is only active during the last half hour of charge.\n- An unbalanced pack is therefore corrected over several cycles; a $20\\,\\%$ gap needs $5.7\\,\\text{h}$.\n- Gaps come from different self-discharge rates, temperature differences within the pack and unequal capacities.\n\n[Key point : passive balancing maintains a healthy pack, it does not rescue a badly unbalanced one.]",
      },
    ],
    formula: '$I_{bal} = \\dfrac{V_{cell}}{R_{bal}} \\approx 105\\,\\text{mA}, \\qquad t_{eq} = \\dfrac{\\Delta SoC \\cdot C}{I_{bal}}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bm3-bal',
        pageRef: 'Ex. 3.1',
        title: t('Équilibrage actif : la charge va au bout', 'الموازنة نشطة: يكتمل الشحن', 'Balancing On: The Charge Completes'),
        summary: t(
          'Même écart de $8\\,\\%$ qu’en 2.1, équilibrage activé : la charge se termine normalement en $1\\,\\text{h}\\,43$ ; $126\\,\\text{mAh}$ ont été dissipés dans R1.',
          'الفارق نفسه $8\\,\\%$ كما في 2.1 مع تفعيل الموازنة: ينتهي الشحن عادياً في $1\\,\\text{h}\\,43$؛ وتبدّدت $126\\,\\text{mAh}$ في R1.',
          'The same $8\\,\\%$ gap as in 2.1, balancing on: the charge completes normally in $1\\,\\text{h}\\,43$; $126\\,\\text{mAh}$ were dissipated in R1.'
        ),
        howItWorks: t(
          '1. Sonde « Équilibrage » : le courant de la cellule 1 passe à $\\approx 108\\,\\text{mA}$ dès qu’elle dépasse $3{,}9\\,\\text{V}$.\n2. La cellule 1 finit à $4{,}239\\,\\text{V}$, juste sous le seuil OV : sans équilibrage elle l’aurait franchi (ex. 2.1).\n3. $2{,}34\\,\\text{Ah}$ stockés au lieu de $2{,}14$ ; l’écart restant sera réduit au cycle suivant.',
          '1. مسبار «الموازنة»: يصير تيار الخلية 1 نحو $108\\,\\text{mA}$ بمجرّد تجاوزها $3.9\\,\\text{V}$.\n2. تنتهي الخلية 1 عند $4.239\\,\\text{V}$ تحت عتبة OV مباشرة: دون موازنة كانت ستتجاوزها (المثال 2.1).\n3. ‏$2.34\\,\\text{Ah}$ مخزّنة بدل $2.14$؛ وسيتقلّص الفارق الباقي في الدورة التالية.',
          '1. “Balancing” probe: cell 1’s bleed current goes to $\\approx 108\\,\\text{mA}$ as soon as it exceeds $3.9\\,\\text{V}$.\n2. Cell 1 ends at $4.239\\,\\text{V}$, just below the OV threshold: without balancing it would have crossed it (ex. 2.1).\n3. $2.34\\,\\text{Ah}$ stored instead of $2.14$; the remaining gap will shrink on the next cycle.'
        ),
        components: ['3 × R 39 Ω 1206', '3 × MOSFET d’équilibrage'],
      },
      {
        id: 'bm3-zero',
        pageRef: 'Ex. 3.2',
        title: t('Pack sain : un équilibrage discret', 'حزمة سليمة: موازنة خفيفة', 'Healthy Pack: Discreet Balancing'),
        summary: t(
          'Sans écart initial, l’équilibrage ne dissipe que $19\\,\\text{mAh}$ en fin de charge, pour compenser la dispersion de capacité.',
          'دون فارق ابتدائي لا تبدّد الموازنة إلا $19\\,\\text{mAh}$ في نهاية الشحن لتعويض تشتّت السعة.',
          'With no initial gap, balancing only dissipates $19\\,\\text{mAh}$ at the end of charge, to compensate the capacity spread.'
        ),
        howItWorks: t(
          '1. Les cellules restent à moins de $15\\,\\text{mV}$ l’une de l’autre presque toute la charge.\n2. En fin de charge, la cellule de plus faible capacité monte un peu plus vite : l’AFE la freine brièvement.\n3. C’est le régime normal d’un pack bien appairé.',
          '1. تبقى الخلايا ضمن $15\\,\\text{mV}$ من بعضها طوال الشحن تقريباً.\n2. في نهاية الشحن تصعد الخلية الأصغر سعة أسرع قليلاً: يبطئها AFE لفترة قصيرة.\n3. إنه النظام العادي لحزمة جيّدة الاقتران.',
          '1. Cells stay within $15\\,\\text{mV}$ of each other for almost the whole charge.\n2. At the end, the lowest-capacity cell rises a little faster: the AFE briefly slows it.\n3. That is the normal regime of a well-matched pack.'
        ),
        components: ['Cellules appairées ±1 %'],
      },
      {
        id: 'bm3-big',
        pageRef: 'Ex. 3.3',
        title: t('Écart de 20 % : l’équilibrage ne suffit pas', 'فارق 20 %: الموازنة لا تكفي', '20 % Gap: Balancing Is Not Enough'),
        summary: t(
          'Avec $20\\,\\%$ d’avance sur la cellule 1, même équilibrée, elle atteint $4{,}25\\,\\text{V}$ après $1\\,\\text{h}\\,15$ : $1{,}87\\,\\text{Ah}$ stockés seulement.',
          'مع تقدّم $20\\,\\%$ للخلية 1، حتى مع الموازنة، تبلغ $4.25\\,\\text{V}$ بعد $1\\,\\text{h}\\,15$: ‏$1.87\\,\\text{Ah}$ مخزّنة فقط.',
          'With cell 1 $20\\,\\%$ ahead, even with balancing, it reaches $4.25\\,\\text{V}$ after $1\\,\\text{h}\\,15$: only $1.87\\,\\text{Ah}$ stored.'
        ),
        howItWorks: t(
          '1. L’équilibrage n’a eu le temps de dissiper que $88\\,\\text{mAh}$ sur les $600\\,\\text{mAh}$ d’écart.\n2. Chaque recharge interrompue par OV n’en dissipe guère plus : il faudrait $5{,}7\\,\\text{h}$ cumulées.\n3. Solution d’atelier : recharger la cellule basse séparément, ou décharger la cellule haute à travers une résistance, avant de remonter le pack.',
          '1. لم تتمكّن الموازنة إلا من تبديد $88\\,\\text{mAh}$ من فارق $600\\,\\text{mAh}$.\n2. كلّ شحن يقطعه OV لا يبدّد أكثر بكثير: يلزم $5.7\\,\\text{h}$ مجمّعة.\n3. حلّ الورشة: شحن الخلية المنخفضة على حدة أو تفريغ الخلية المرتفعة عبر مقاومة قبل إعادة تركيب الحزمة.',
          '1. Balancing only had time to dissipate $88\\,\\text{mAh}$ of the $600\\,\\text{mAh}$ gap.\n2. Each OV-interrupted charge hardly dissipates more: $5.7\\,\\text{h}$ cumulative would be needed.\n3. Workshop fix: charge the low cell separately, or discharge the high cell through a resistor, before reassembling the pack.'
        ),
        components: ['Chargeur de cellule individuelle'],
      },
    ],
    prediction: {
      question: t(
        'Avec $105\\,\\text{mA}$ d’équilibrage, combien d’heures faut-il pour rattraper un écart de $8\\,\\%$ sur des cellules de $3\\,\\text{Ah}$ ?',
        'مع موازنة بـ $105\\,\\text{mA}$، كم ساعة يلزم لتدارك فارق $8\\,\\%$ على خلايا بـ $3\\,\\text{Ah}$؟',
        'With $105\\,\\text{mA}$ of balancing, how many hours are needed to make up an $8\\,\\%$ gap on $3\\,\\text{Ah}$ cells?'
      ),
      options: [t('environ 15 min', 'نحو 15 دقيقة', 'about 15 min'), t('environ 2,3 h', 'نحو 2.3 h', 'about 2.3 h'), t('environ 23 h', 'نحو 23 h', 'about 23 h')],
      correctIndex: 1,
      explanation: t(
        '$0{,}08 \\times 3\\,\\text{Ah} = 240\\,\\text{mAh}$ ; $240 / 105 \\approx 2{,}3\\,\\text{h}$. Comme l’équilibrage n’agit qu’en fin de charge, cela représente plusieurs cycles.',
        '‏$0.08 \\times 3\\,\\text{Ah} = 240\\,\\text{mAh}$؛ ‏$240 / 105 \\approx 2.3\\,\\text{h}$. ولأن الموازنة لا تعمل إلا في نهاية الشحن فهذا يمثّل عدّة دورات.',
        '$0.08 \\times 3\\,\\text{Ah} = 240\\,\\text{mAh}$; $240 / 105 \\approx 2.3\\,\\text{h}$. Since balancing only acts at the end of charge, that means several cycles.'
      ),
    },
    teacherNote: t(
      'Au thermomètre infrarouge, montrer les résistances d’équilibrage chaudes en fin de charge : c’est le seul signe visible de l’équilibrage.',
      'بمقياس الحرارة بالأشعّة تحت الحمراء، اعرضوا مقاومات الموازنة الساخنة في نهاية الشحن: إنها العلامة الوحيدة المرئية للموازنة.',
      'With an infrared thermometer, show the warm balancing resistors at the end of charge: they are the only visible sign of balancing.'
    ),
  },

  // ------------------------------------------------------------------ 4 · Décharge et capacité
  {
    id: 4,
    slug: 'bms-capacity',
    pageRef: 'Cas 4 · Capacité',
    title: t('Décharge, capacité et énergie utiles', 'التفريغ والسعة والطاقة المفيدة', 'Discharge, Usable Capacity and Energy'),
    subtitle: t(
      'La capacité inscrite sur la cellule n’est pas toujours celle qu’on récupère : le courant de décharge, la cellule la plus faible et le nombre de cellules en série décident.',
      'السعة المكتوبة على الخلية ليست دائماً ما نسترجعه: يقرّر ذلك تيار التفريغ وأضعف خلية وعدد الخلايا على التسلسل.',
      'The capacity printed on the cell is not always what you get back: discharge current, the weakest cell and the number of series cells decide.'
    ),
    analogyTitle: t('Le réservoir et le robinet', 'الخزّان والصنبور', 'The Tank and the Tap'),
    analogyText: t(
      'Un réservoir se vide par un tuyau étroit.\n\n- Robinet à peine ouvert : on récupère presque toute l’eau.\n- Grand ouvert : la pression tombe vite dans le tuyau et l’on s’arrête avant d’avoir tout vidé.\n- Plusieurs réservoirs en cascade s’arrêtent quand le premier est vide.',
      'يفرغ خزّان عبر أنبوب ضيّق.\n\n- صنبور مفتوح قليلاً: نسترجع الماء كلّه تقريباً.\n- مفتوح كلّياً: ينخفض الضغط بسرعة في الأنبوب فنتوقّف قبل إفراغه كلّه.\n- خزّانات متتالية تتوقّف حين يفرغ أوّلها.',
      'A tank empties through a narrow pipe.\n\n- Tap barely open: you get almost all the water.\n- Wide open: pressure in the pipe falls fast and you stop before it is empty.\n- Tanks in cascade stop when the first one is empty.'
    ),
    theory: [
      {
        fr: "### Le courant réduit l’énergie\nÀ fort courant, la chute $I \\times R$ abaisse la tension de chaque cellule.\n\n- Le seuil de $2{,}80\\,\\text{V}$ est atteint plus tôt : $2{,}94\\,\\text{Ah}$ à $2\\,\\text{A}$, $2{,}85\\,\\text{Ah}$ à $10\\,\\text{A}$.\n- La tension moyenne est plus basse : l’énergie baisse davantage, de $32{,}4$ à $28{,}7\\,\\text{Wh}$ ($-11\\,\\%$).\n- La différence est dissipée en chaleur dans les cellules : $3 \\times 10^2 \\times 0{,}04 = 12\\,\\text{W}$ à $10\\,\\text{A}$.\n\n[À retenir : capacité et énergie se donnent toujours pour un courant de décharge.]",
        ar: "### التيار يقلّص الطاقة\nعند تيار كبير يخفض الهبوط $I \\times R$ جهد كلّ خلية.\n\n- تُبلغ عتبة $2.80\\,\\text{V}$ أبكر: ‏$2.94\\,\\text{Ah}$ عند $2\\,\\text{A}$ و$2.85\\,\\text{Ah}$ عند $10\\,\\text{A}$.\n- الجهد المتوسّط أخفض: تنخفض الطاقة أكثر من $32.4$ إلى $28.7\\,\\text{Wh}$ ‏($-11\\,\\%$).\n- يتبدّد الفرق حرارةً في الخلايا: ‏$3 \\times 10^2 \\times 0.04 = 12\\,\\text{W}$ عند $10\\,\\text{A}$.\n\n[للتذكّر : تُعطى السعة والطاقة دائماً لتيار تفريغ معيّن.]",
        en: "### Current reduces energy\nAt high current, the $I \\times R$ drop lowers each cell’s voltage.\n\n- The $2.80\\,\\text{V}$ threshold is reached sooner: $2.94\\,\\text{Ah}$ at $2\\,\\text{A}$, $2.85\\,\\text{Ah}$ at $10\\,\\text{A}$.\n- Average voltage is lower: energy drops more, from $32.4$ to $28.7\\,\\text{Wh}$ ($-11\\,\\%$).\n- The difference is dissipated as heat in the cells: $3 \\times 10^2 \\times 0.04 = 12\\,\\text{W}$ at $10\\,\\text{A}$.\n\n[Key point : capacity and energy are always stated for a given discharge current.]",
      },
      {
        fr: "### 3S ou 4S\nAjouter une cellule en série ne change pas les ampères-heures, mais multiplie l’énergie par $4/3$.\n\n- À $5\\,\\text{A}$ : $31{,}0\\,\\text{Wh}$ en 3S, $41{,}3\\,\\text{Wh}$ en 4S, pour la même durée de $35\\,\\text{min}$.\n- Le choix dépend de la plage de tension acceptée par l’appareil : 3S ($8{,}4$–$12{,}6\\,\\text{V}$) pour un appareil « 12 V », 4S ($11{,}2$–$16{,}8\\,\\text{V}$) pour un appareil « 14,4 V ».\n- Pour une même puissance, le 4S débite $25\\,\\%$ de courant en moins : moins de pertes dans les câbles et les MOSFET.\n\n[À retenir : choisir le nombre de cellules d’après la tension, puis la capacité d’après l’autonomie.]",
        ar: "### ‏3S أم 4S\nإضافة خلية على التسلسل لا تغيّر الأمبير-ساعات لكنها تضرب الطاقة في $4/3$.\n\n- عند $5\\,\\text{A}$: ‏$31.0\\,\\text{Wh}$ في 3S و$41.3\\,\\text{Wh}$ في 4S للمدّة نفسها $35\\,\\text{min}$.\n- يتوقّف الاختيار على مجال الجهد الذي يقبله الجهاز: ‏3S ‏($8.4$–$12.6\\,\\text{V}$) لجهاز «12 V» و4S ‏($11.2$–$16.8\\,\\text{V}$) لجهاز «14.4 V».\n- للقدرة نفسها يعطي 4S تياراً أقلّ بـ $25\\,\\%$: ضياعات أقلّ في الكابلات وMOSFET.\n\n[للتذكّر : اختاروا عدد الخلايا حسب الجهد ثم السعة حسب الاستقلالية.]",
        en: "### 3S or 4S\nAdding a cell in series does not change the amp-hours, but multiplies energy by $4/3$.\n\n- At $5\\,\\text{A}$: $31.0\\,\\text{Wh}$ in 3S, $41.3\\,\\text{Wh}$ in 4S, for the same $35\\,\\text{min}$.\n- The choice depends on the voltage range the device accepts: 3S ($8.4$–$12.6\\,\\text{V}$) for a “12 V” device, 4S ($11.2$–$16.8\\,\\text{V}$) for a “14.4 V” device.\n- For the same power, 4S draws $25\\,\\%$ less current: lower losses in cables and MOSFETs.\n\n[Key point : choose the number of cells from the voltage, then the capacity from the runtime.]",
      },
    ],
    formula: '$E = \\int V_{pack}\\, I\\, dt, \\qquad P_{cell} = n_S\\, I^2 R_{int}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bm4-2a',
        pageRef: 'Ex. 4.1',
        title: t('Décharge douce à 2 A', 'تفريغ هادئ عند 2 A', 'Gentle 2 A Discharge'),
        summary: t(
          'À $2\\,\\text{A}$, le pack tient $1\\,\\text{h}\\,28$ et fournit $2{,}94\\,\\text{Ah}$, $32{,}4\\,\\text{Wh}$ : presque toute la capacité nominale.',
          'عند $2\\,\\text{A}$ تصمد الحزمة $1\\,\\text{h}\\,28$ وتعطي $2.94\\,\\text{Ah}$ و$32.4\\,\\text{Wh}$: كلّ السعة الاسمية تقريباً.',
          'At $2\\,\\text{A}$, the pack lasts $1\\,\\text{h}\\,28$ and delivers $2.94\\,\\text{Ah}$, $32.4\\,\\text{Wh}$: almost the full rated capacity.'
        ),
        howItWorks: t(
          '1. Sonde « Pack » : la tension descend lentement de $12{,}3$ à $\\approx 8{,}7\\,\\text{V}$, avec le plateau typique au milieu.\n2. Le courant reste constant à $-2\\,\\text{A}$ jusqu’à l’ouverture du MOSFET DSG.\n3. Les MOSFET ne dissipent que $16\\,\\text{mW}$.',
          '1. مسبار «الحزمة»: ينخفض الجهد ببطء من $12.3$ إلى نحو $8.7\\,\\text{V}$ مع الهضبة المعتادة في الوسط.\n2. يبقى التيار ثابتاً عند $-2\\,\\text{A}$ حتى انفتاح ترانزستور DSG.\n3. لا تبدّد MOSFET إلا $16\\,\\text{mW}$.',
          '1. “Pack” probe: voltage falls slowly from $12.3$ to $\\approx 8.7\\,\\text{V}$, with the typical plateau in the middle.\n2. Current stays constant at $-2\\,\\text{A}$ until the DSG MOSFET opens.\n3. The MOSFETs only dissipate $16\\,\\text{mW}$.'
        ),
        components: ['Charge 2 A'],
      },
      {
        id: 'bm4-10a',
        pageRef: 'Ex. 4.2',
        title: t('Décharge à 10 A : 11 % d’énergie en moins', 'تفريغ عند 10 A: طاقة أقلّ بـ 11 %', '10 A Discharge: 11 % Less Energy'),
        summary: t(
          'À $10\\,\\text{A}$, $17\\,\\text{min}$ seulement, $2{,}85\\,\\text{Ah}$ et $28{,}7\\,\\text{Wh}$ ; les cellules chauffent de $12\\,\\text{W}$ au total.',
          'عند $10\\,\\text{A}$ ‏$17\\,\\text{min}$ فقط و$2.85\\,\\text{Ah}$ و$28.7\\,\\text{Wh}$؛ وتسخن الخلايا بـ $12\\,\\text{W}$ في المجموع.',
          'At $10\\,\\text{A}$, only $17\\,\\text{min}$, $2.85\\,\\text{Ah}$ and $28.7\\,\\text{Wh}$; the cells heat by $12\\,\\text{W}$ in total.'
        ),
        howItWorks: t(
          '1. Sonde « Cellules » : toutes les courbes sont décalées de $0{,}4\\,\\text{V}$ vers le bas.\n2. La coupure UV arrive alors que la tension à vide des cellules est encore entre $3{,}2$ et $3{,}4\\,\\text{V}$ : il reste de la charge, inaccessible à ce courant.\n3. Au repos, la tension remonte : un pack « vide » à $10\\,\\text{A}$ peut encore alimenter une petite charge.',
          '1. مسبار «الخلايا»: كلّ المنحنيات مُزاحة بـ $0.4\\,\\text{V}$ نحو الأسفل.\n2. يأتي قطع UV وجهد الفراغ للخلايا ما يزال بين $3.2$ و$3.4\\,\\text{V}$: تبقى شحنة لا يمكن بلوغها بهذا التيار.\n3. في الراحة يعود الجهد إلى الارتفاع: حزمة «فارغة» عند $10\\,\\text{A}$ قد تغذّي حملاً صغيراً بعد.',
          '1. “Cells” probe: all curves are shifted $0.4\\,\\text{V}$ down.\n2. The UV cut-off comes while the cells’ open-circuit voltage is still between $3.2$ and $3.4\\,\\text{V}$: charge remains, inaccessible at this current.\n3. At rest, voltage recovers: a pack “empty” at $10\\,\\text{A}$ can still power a small load.'
        ),
        components: ['Charge 10 A'],
      },
      {
        id: 'bm4-4s',
        pageRef: 'Ex. 4.3',
        title: t('Pack 4S à 5 A', 'حزمة 4S عند 5 A', '4S Pack at 5 A'),
        summary: t(
          'Même courant et même durée ($35\\,\\text{min}$, $2{,}90\\,\\text{Ah}$), mais $41{,}3\\,\\text{Wh}$ au lieu de $31{,}0\\,\\text{Wh}$ en 3S.',
          'التيار نفسه والمدّة نفسها ($35\\,\\text{min}$، ‏$2.90\\,\\text{Ah}$) لكن $41.3\\,\\text{Wh}$ بدل $31.0\\,\\text{Wh}$ في 3S.',
          'Same current and duration ($35\\,\\text{min}$, $2.90\\,\\text{Ah}$), but $41.3\\,\\text{Wh}$ instead of $31.0\\,\\text{Wh}$ in 3S.'
        ),
        howItWorks: t(
          '1. Sonde « Pack » : la tension part de $16$ et finit vers $11{,}5\\,\\text{V}$.\n2. Le rapport des énergies, $41{,}3/31{,}0 = 1{,}33$, est exactement $4/3$.\n3. L’AFE surveille désormais quatre entrées de cellule : le connecteur d’équilibrage a cinq fils (B0…B4).',
          '1. مسبار «الحزمة»: ينطلق الجهد من $16$ وينتهي نحو $11.5\\,\\text{V}$.\n2. نسبة الطاقتين $41.3/31.0 = 1.33$ تساوي $4/3$ تماماً.\n3. يراقب AFE الآن أربعة مداخل خلايا: لموصل الموازنة خمسة أسلاك (B0…B4).',
          '1. “Pack” probe: voltage starts at $16$ and ends around $11.5\\,\\text{V}$.\n2. The energy ratio, $41.3/31.0 = 1.33$, is exactly $4/3$.\n3. The AFE now monitors four cell inputs: the balance connector has five wires (B0…B4).'
        ),
        components: ['4 × 18650 NMC 3 Ah'],
      },
    ],
    prediction: {
      question: t(
        'Le même pack 3S fournit $32{,}4\\,\\text{Wh}$ à $2\\,\\text{A}$. À $10\\,\\text{A}$, il fournit…',
        'تعطي الحزمة 3S نفسها $32.4\\,\\text{Wh}$ عند $2\\,\\text{A}$. عند $10\\,\\text{A}$ تعطي…',
        'The same 3S pack delivers $32.4\\,\\text{Wh}$ at $2\\,\\text{A}$. At $10\\,\\text{A}$, it delivers…'
      ),
      options: [t('autant', 'القدر نفسه', 'the same'), t('environ 10 % de moins', 'أقلّ بنحو 10 %', 'about 10 % less'), t('environ cinq fois moins', 'أقلّ بنحو خمس مرّات', 'about five times less')],
      correctIndex: 1,
      explanation: t(
        '$28{,}7\\,\\text{Wh}$, soit $-11\\,\\%$ : la chute $I \\times R$ abaisse la tension et avance la coupure. La durée, elle, est divisée par cinq puisque le courant est multiplié par cinq.',
        '‏$28.7\\,\\text{Wh}$ أي $-11\\,\\%$: يخفض الهبوط $I \\times R$ الجهد ويقدّم القطع. أمّا المدّة فتُقسم على خمسة لأن التيار ضُرب في خمسة.',
        '$28.7\\,\\text{Wh}$, i.e. $-11\\,\\%$: the $I \\times R$ drop lowers the voltage and brings the cut-off forward. The duration, however, is divided by five since current is five times larger.'
      ),
    },
    teacherNote: t(
      'Mesurer la résistance interne d’une cellule par la chute de tension entre deux courants ($\\Delta V / \\Delta I$) plutôt qu’à l’ohmmètre, qui ne donne rien de juste sur une source.',
      'قيسوا المقاومة الداخلية لخلية بهبوط الجهد بين تيارين ($\\Delta V / \\Delta I$) بدل الأوممتر الذي لا يعطي قيمة صحيحة على مصدر.',
      'Measure a cell’s internal resistance from the voltage drop between two currents ($\\Delta V / \\Delta I$) rather than with an ohmmeter, which gives nothing meaningful on a source.'
    ),
  },

  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'bms-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Diagnostiquer trois pannes', 'تشخيص ثلاثة أعطال', 'Diagnosing Three Faults'),
    subtitle: t(
      'Une cellule vieillie, un MOSFET de charge en court-circuit, un équilibrage bloqué : trois pannes réelles, trois façons différentes de perdre de l’autonomie ou de la sécurité.',
      'خلية متقادمة وترانزستور شحن في قصر وموازنة عالقة: ثلاثة أعطال حقيقية وثلاث طرق مختلفة لفقدان الاستقلالية أو الأمان.',
      'An aged cell, a shorted charge MOSFET, a stuck balancing circuit: three real faults, three different ways to lose runtime or safety.'
    ),
    analogyTitle: t('Le détective et ses indices', 'المحقّق وأدلّته', 'The Detective and the Clues'),
    analogyText: t(
      'Le détective ne soupçonne pas tout le monde : il relève les indices et les recoupe.\n\n- Quelle cellule déclenche ? En charge ou en décharge ? Au repos aussi ?\n- Les tensions de cellule, la mesure des MOSFET en mode diode et la température des résistances d’équilibrage sont les indices.\n- Une seule mesure ne suffit jamais : on confronte charge, décharge et repos.',
      'لا يشكّ المحقّق في الجميع: يجمع الأدلّة ويقاطعها.\n\n- أيّ خلية تفعّل الحماية؟ في الشحن أم التفريغ؟ وفي الراحة أيضاً؟\n- جهود الخلايا وقياس MOSFET في وضع الدايود وحرارة مقاومات الموازنة هي الأدلّة.\n- لا يكفي قياس واحد أبداً: نقابل الشحن والتفريغ والراحة.',
      'The detective does not suspect everyone: they gather clues and cross-check them.\n\n- Which cell trips? In charge or discharge? At rest too?\n- Cell voltages, MOSFET diode-mode readings and balancing-resistor temperature are the clues.\n- One measurement is never enough: compare charge, discharge and rest.'
    ),
    theory: [
      {
        fr: "### Cellule faible ou défaut du BMS ?\nUne cellule vieillie déclenche les deux seuils : OV en charge, UV en décharge.\n\n- Indice : c’est toujours la même cellule, et sa tension s’écarte davantage sous fort courant (résistance interne doublée).\n- Test : charger le pack, le laisser reposer une heure, puis mesurer chaque cellule. Sous $10\\,\\text{mV}$ d’écart, l’équilibrage a fait son travail ; décharger ensuite à courant connu et noter la cellule qui chute.\n- Remède : remplacer la cellule par une cellule de même modèle, même lot si possible, chargée au même niveau que les autres.\n\n[À retenir : un pack ne vaut que sa cellule la plus faible.]",
        ar: "### خلية ضعيفة أم عطل في BMS؟\nتفعّل الخلية المتقادمة العتبتين: OV في الشحن وUV في التفريغ.\n\n- الدليل: إنها الخلية نفسها دائماً، ويبتعد جهدها أكثر تحت تيار كبير (مقاومة داخلية مضاعفة).\n- الاختبار: اشحنوا الحزمة، اتركوها ساعة ثم قيسوا كلّ خلية. تحت $10\\,\\text{mV}$ من الفارق تكون الموازنة قد أدّت عملها؛ ثم فرّغوا بتيار معروف وسجّلوا الخلية التي تنهار.\n- العلاج: استبدال الخلية بخلية من الطراز نفسه، ومن الدفعة نفسها إن أمكن، مشحونة إلى مستوى الأخرى.\n\n[للتذكّر : لا تساوي الحزمة إلا أضعف خلاياها.]",
        en: "### Weak cell or BMS fault?\nAn aged cell trips both thresholds: OV when charging, UV when discharging.\n\n- Clue: it is always the same cell, and its voltage deviates more at high current (doubled internal resistance).\n- Test: charge the pack, let it rest an hour, then measure each cell. Under $10\\,\\text{mV}$ of spread, balancing has done its job; then discharge at a known current and note which cell drops.\n- Remedy: replace the cell with the same model, same batch if possible, charged to the same level as the others.\n\n[Key point : a pack is only as good as its weakest cell.]",
      },
      {
        fr: "### Mesurer les MOSFET et l’équilibrage\nPack débranché du chargeur et de la charge :\n\n- MOSFET CHG et DSG en mode diode : $\\approx 0{,}5\\,\\text{V}$ dans le sens de la diode, rien dans l’autre. $\\approx 0\\,\\text{V}$ dans les deux sens : MOSFET en court-circuit, la protection correspondante est perdue.\n- Équilibrage : au repos, aucune résistance de $39\\,\\Omega$ ne doit chauffer, et la tension à ses bornes doit être nulle. Une résistance tiède au repos signale un MOSFET d’équilibrage collé.\n- La protection secondaire (fusible commandé à $4{,}35\\,\\text{V}$) est la dernière barrière : si elle a sauté, chercher pourquoi la première n’a pas agi.\n\n[À retenir : une protection qui ne déclenche jamais n’est pas forcément une protection qui fonctionne.]",
        ar: "### قياس MOSFET والموازنة\nالحزمة مفصولة عن الشاحن والحمل:\n\n- ترانزستورا CHG وDSG في وضع الدايود: نحو $0.5\\,\\text{V}$ في اتجاه الدايود ولا شيء في الآخر. نحو $0\\,\\text{V}$ في الاتجاهين: MOSFET في قصر وفُقدت الحماية المقابلة.\n- الموازنة: في الراحة لا يجب أن تسخن أيّ مقاومة $39\\,\\Omega$ ويجب أن يكون الجهد على أطرافها صفراً. مقاومة دافئة في الراحة تدلّ على MOSFET موازنة عالق.\n- الحماية الثانوية (مصهر متحكَّم فيه عند $4.35\\,\\text{V}$) هي الحاجز الأخير: إن انصهر فابحثوا لماذا لم تعمل الأولى.\n\n[للتذكّر : الحماية التي لا تعمل أبداً ليست بالضرورة حماية سليمة.]",
        en: "### Measuring the MOSFETs and balancing\nPack disconnected from charger and load:\n\n- CHG and DSG MOSFETs in diode mode: $\\approx 0.5\\,\\text{V}$ in the diode direction, nothing in the other. $\\approx 0\\,\\text{V}$ both ways: shorted MOSFET, the corresponding protection is lost.\n- Balancing: at rest, no $39\\,\\Omega$ resistor should be warm, and the voltage across it should be zero. A warm resistor at rest signals a stuck balancing MOSFET.\n- The secondary protection (controlled fuse at $4.35\\,\\text{V}$) is the last barrier: if it has blown, find out why the first one did not act.\n\n[Key point : a protection that never trips is not necessarily a protection that works.]",
      },
    ],
    formula: '$t_{vide} = \\dfrac{SoC \\cdot C}{V/R_{bal}}, \\qquad V_{DS}(\\text{mode diode}) \\approx 0{,}5\\,\\text{V} \\text{ (sain)}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bm5-weak',
        pageRef: 'Ex. 5.1',
        title: t('Cellule 2 vieillie', 'الخلية 2 متقادمة', 'Cell 2 Aged'),
        summary: t(
          '$2{,}1\\,\\text{Ah}$ et $84\\,\\text{m}\\Omega$ au lieu de $3\\,\\text{Ah}$ et $42\\,\\text{m}\\Omega$ : à $5\\,\\text{A}$, coupure UV après $24\\,\\text{min}$ et $1{,}99\\,\\text{Ah}$ ($66\\,\\%$).',
          '‏$2.1\\,\\text{Ah}$ و$84\\,\\text{m}\\Omega$ بدل $3\\,\\text{Ah}$ و$42\\,\\text{m}\\Omega$: عند $5\\,\\text{A}$ قطع UV بعد $24\\,\\text{min}$ و$1.99\\,\\text{Ah}$ ‏($66\\,\\%$).',
          '$2.1\\,\\text{Ah}$ and $84\\,\\text{m}\\Omega$ instead of $3\\,\\text{Ah}$ and $42\\,\\text{m}\\Omega$: at $5\\,\\text{A}$, UV cut-off after $24\\,\\text{min}$ and $1.99\\,\\text{Ah}$ ($66\\,\\%$).'
        ),
        howItWorks: t(
          '1. Sonde « Cellules » : la courbe bleue (cellule 2) part plus bas (chute $I R$ double) et plonge bien avant les autres.\n2. À la coupure, les cellules 1 et 3 sont encore à $3{,}44$–$3{,}46\\,\\text{V}$ sous charge : un tiers de leur charge est perdu.\n3. En charge, la même cellule atteint $4{,}25\\,\\text{V}$ la première : l’équilibrage ne peut pas compenser une capacité manquante.',
          '1. مسبار «الخلايا»: ينطلق المنحنى الأزرق (الخلية 2) أخفض (هبوط $I R$ مضاعف) وينهار قبل الأخرى بكثير.\n2. عند القطع تكون الخليتان 1 و3 ما تزالان عند $3.44$–$3.46\\,\\text{V}$ تحت الحمل: ضاع ثلث شحنتهما.\n3. في الشحن تبلغ الخلية نفسها $4.25\\,\\text{V}$ أوّلاً: لا تستطيع الموازنة تعويض سعة مفقودة.',
          '1. “Cells” probe: the blue curve (cell 2) starts lower (doubled $I R$ drop) and dives well before the others.\n2. At cut-off, cells 1 and 3 are still at $3.44$–$3.46\\,\\text{V}$ under load: a third of their charge is lost.\n3. When charging, the same cell reaches $4.25\\,\\text{V}$ first: balancing cannot compensate a missing capacity.'
        ),
        components: ['18650 de remplacement, même référence'],
      },
      {
        id: 'bm5-fet',
        pageRef: 'Ex. 5.2',
        title: t('MOSFET de charge en court-circuit', 'ترانزستور الشحن في قصر', 'Charge MOSFET Shorted'),
        summary: t(
          'Écart de $20\\,\\%$, sans équilibrage : la cellule 1 dépasse $4{,}25\\,\\text{V}$ sans que la charge soit coupée, et monte jusqu’à $4{,}35\\,\\text{V}$ après $1\\,\\text{h}\\,19$ — le fusible commandé saute.',
          'فارق $20\\,\\%$ دون موازنة: تتجاوز الخلية 1 ‏$4.25\\,\\text{V}$ دون قطع الشحن وتصعد حتى $4.35\\,\\text{V}$ بعد $1\\,\\text{h}\\,19$ — فينصهر المصهر المتحكَّم فيه.',
          '$20\\,\\%$ gap, no balancing: cell 1 exceeds $4.25\\,\\text{V}$ without the charge being cut, and climbs to $4.35\\,\\text{V}$ after $1\\,\\text{h}\\,19$ — the controlled fuse blows.'
        ),
        howItWorks: t(
          '1. Sonde « Cellules » : la courbe rouge traverse la ligne OV et continue de monter.\n2. L’AFE a bien détecté la surtension et commandé l’ouverture du MOSFET CHG, mais celui-ci est en court-circuit.\n3. En mode diode, le MOSFET CHG mesure $\\approx 0\\,\\text{V}$ dans les deux sens : le remplacer, puis remplacer le fusible et vérifier la cellule 1.',
          '1. مسبار «الخلايا»: يعبر المنحنى الأحمر خطّ OV ويواصل الصعود.\n2. كشف AFE فرط الجهد وأمر بفتح ترانزستور CHG لكنه في قصر.\n3. في وضع الدايود يقيس ترانزستور CHG نحو $0\\,\\text{V}$ في الاتجاهين: استبدلوه ثم استبدلوا المصهر وافحصوا الخلية 1.',
          '1. “Cells” probe: the red curve crosses the OV line and keeps rising.\n2. The AFE did detect the overvoltage and commanded the CHG MOSFET to open, but it is shorted.\n3. In diode mode, the CHG MOSFET reads $\\approx 0\\,\\text{V}$ both ways: replace it, then replace the fuse and check cell 1.'
        ),
        components: ['MOSFET CHG', 'Fusible commandé (protection secondaire)'],
      },
      {
        id: 'bm5-stuck',
        pageRef: 'Ex. 5.3',
        title: t('Équilibrage bloqué sur la cellule 3', 'موازنة عالقة على الخلية 3', 'Balancing Stuck on Cell 3'),
        summary: t(
          'Le MOSFET d’équilibrage de la cellule 3 reste passant : $95$ à $108\\,\\text{mA}$ en permanence. À $2\\,\\text{A}$, c’est elle qui coupe ; au repos, elle se viderait en $\\approx 32\\,\\text{h}$.',
          'يبقى MOSFET موازنة الخلية 3 في التوصيل: ‏$95$ إلى $108\\,\\text{mA}$ باستمرار. عند $2\\,\\text{A}$ هي التي تفعّل القطع؛ وفي الراحة ستفرغ في نحو $32\\,\\text{h}$.',
          'Cell 3’s balancing MOSFET stays on: $95$–$108\\,\\text{mA}$ permanently. At $2\\,\\text{A}$, it is the one that trips; at rest, it would empty in $\\approx 32\\,\\text{h}$.'
        ),
        howItWorks: t(
          '1. Sonde « Cellules » : la courbe verte (cellule 3) descend plus vite que les autres et touche $2{,}80\\,\\text{V}$ après $1\\,\\text{h}\\,26$.\n2. À ce moment, les cellules 1 et 2 sont à $3{,}18$ et $3{,}07\\,\\text{V}$.\n3. Symptôme typique : un pack « qui se vide tout seul » dans un tiroir, toujours par la même cellule ; sa résistance d’équilibrage est tiède au repos.',
          '1. مسبار «الخلايا»: ينزل المنحنى الأخضر (الخلية 3) أسرع من الأخرى ويلمس $2.80\\,\\text{V}$ بعد $1\\,\\text{h}\\,26$.\n2. في تلك اللحظة تكون الخليتان 1 و2 عند $3.18$ و$3.07\\,\\text{V}$.\n3. العرض المعتاد: حزمة «تفرغ وحدها» في درج، دائماً عبر الخلية نفسها؛ ومقاومة موازنتها دافئة في الراحة.',
          '1. “Cells” probe: the green curve (cell 3) falls faster than the others and reaches $2.80\\,\\text{V}$ after $1\\,\\text{h}\\,26$.\n2. At that moment, cells 1 and 2 are at $3.18$ and $3.07\\,\\text{V}$.\n3. Typical symptom: a pack that “empties itself” in a drawer, always through the same cell; its balancing resistor is warm at rest.'
        ),
        components: ['MOSFET d’équilibrage', 'R 39 Ω'],
      },
    ],
    prediction: {
      question: t(
        'En mode diode, le MOSFET de charge d’un BMS affiche $0{,}003\\,\\text{V}$ dans les deux sens. Conclusion ?',
        'في وضع الدايود يُظهر ترانزستور الشحن في BMS ‏$0.003\\,\\text{V}$ في الاتجاهين. الاستنتاج؟',
        'In diode mode, a BMS charge MOSFET reads $0.003\\,\\text{V}$ both ways. Conclusion?'
      ),
      options: [
        t('il est sain et passant', 'سليم وفي التوصيل', 'it is healthy and on'),
        t('il est en court-circuit : la protection de surtension est perdue', 'في قصر: فُقدت حماية فرط الجهد', 'it is shorted: overvoltage protection is lost'),
        t('il est coupé : le pack ne peut plus se décharger', 'مقطوع: لم تعد الحزمة قادرة على التفريغ', 'it is open: the pack can no longer discharge'),
      ],
      correctIndex: 1,
      explanation: t(
        'Hors tension, un MOSFET sain montre sa diode interne ($\\approx 0{,}5\\,\\text{V}$) dans un sens et rien dans l’autre. $0\\,\\text{V}$ dans les deux sens : court-circuit drain-source. Le pack fonctionne normalement… jusqu’au jour où il faudrait couper la charge.',
        'دون جهد يُظهر MOSFET السليم دايوده الداخلي (نحو $0.5\\,\\text{V}$) في اتجاه ولا شيء في الآخر. ‏$0\\,\\text{V}$ في الاتجاهين: قصر بين المصرف والمنبع. تعمل الحزمة عادياً… إلى يوم يلزم فيه قطع الشحن.',
        'Unpowered, a healthy MOSFET shows its body diode ($\\approx 0.5\\,\\text{V}$) one way and nothing the other. $0\\,\\text{V}$ both ways: drain-source short. The pack works normally… until the day the charge must be cut.'
      ),
    },
    teacherNote: t(
      'Sécurité : une cellule Li-ion surchargée ou en court-circuit peut s’enflammer. Travailler sur des cellules isolées, avec des pinces isolées, et ne jamais court-circuiter un connecteur d’équilibrage.',
      'السلامة: قد تشتعل خلية ليثيوم أيون مشحونة زيادةً أو في قصر. اعملوا على خلايا معزولة بملاقط معزولة ولا تقصروا أبداً موصل موازنة.',
      'Safety: an overcharged or shorted Li-ion cell can catch fire. Work on isolated cells, with insulated tools, and never short a balance connector.'
    ),
  },
];
