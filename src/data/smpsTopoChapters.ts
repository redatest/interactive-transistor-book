import { BiText, ChapterDef } from '../types';
import { createDefaultTopoParams, TOPO_CHAPTER, TopoSimParams } from '../utils/topologyPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc « topologies » pour chaque exemple des chapitres 6 à 10. */
export function buildTopoParams(chapterId: number, exampleId?: string): TopoSimParams {
  const topo = TOPO_CHAPTER[chapterId] ?? 'flyback';
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<TopoSimParams> = {}) => createDefaultTopoParams(topo, { chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 6:
      if (ex === 'fly6-lowline') return d(ex, { vin: 120, probe: 'pri' });
      if (ex === 'fly6-clamp') return d(ex, { fault: 'clamp-open', probe: 'sw' });
      return d('fly6-nominal', { probe: 'sw' });
    case 7:
      if (ex === 'fwd-lowline') return d(ex, { vin: 200, probe: 'sec' });
      if (ex === 'fwd-reset') return d(ex, { fault: 'reset-open', probe: 'sw' });
      return d('fwd-nominal', { probe: 'sw' });
    case 8:
      if (ex === 'pp-range') return d(ex, { vin: 36, probe: 'sw' });
      if (ex === 'pp-imbalance') return d(ex, { fault: 'imbalance', probe: 'sw' });
      return d('pp-nominal', { probe: 'pri' });
    case 9:
      if (ex === 'hb-light') return d(ex, { iout: 0.5, probe: 'sec' });
      if (ex === 'hb-shoot') return d(ex, { fault: 'no-deadtime', probe: 'sw' });
      return d('hb-nominal', { probe: 'pri' });
    case 10:
      if (ex === 'fbr-freq') return d(ex, { f: 250e3, probe: 'out' });
      if (ex === 'fbr-diode') return d(ex, { fault: 'diode-open', probe: 'sec' });
      return d('fbr-nominal', { probe: 'pri' });
    default:
      return d('fly6-nominal');
  }
}

const COMMON_VARS = [
  { symbol: '$V_{in}$', meaning: t('Tension d’entrée (bus continu)', 'جهد الدخل (الخط المستمر)', 'Input voltage (DC bus)'), unit: '$\\text{V}$' },
  { symbol: '$n$', meaning: t('Rapport de spires $N_p / N_s$', 'نسبة اللفّات $N_p / N_s$', 'Turns ratio $N_p / N_s$'), unit: '—' },
  { symbol: '$D$', meaning: t('Rapport cyclique d’un interrupteur', 'نسبة دورة المفتاح', 'Duty cycle of one switch'), unit: '$\\%$' },
  { symbol: "$V_o'$", meaning: t('$V_{OUT} + V_F$ (diode de sortie)', '$V_{OUT} + V_F$ (دايود المخرج)', '$V_{OUT} + V_F$ (output diode)'), unit: '$\\text{V}$' },
];

export const TOPO_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 6 · Flyback
  {
    id: 6,
    slug: 'smps-topo-flyback',
    pageRef: 'Cas 6 · Topologie flyback',
    title: t('Topologie flyback à fréquence fixe', 'طوبولوجيا flyback بتردد ثابت', 'Fixed-Frequency Flyback Topology'),
    subtitle: t(
      'Un seul interrupteur, un transformateur qui **stocke** l’énergie pendant la conduction et la **rend** pendant le blocage. C’est la topologie la plus simple et la moins chère, reine des chargeurs et des alimentations auxiliaires sous $100\\,\\text{W}$.',
      'مفتاح واحد ومحوّل **يخزّن** الطاقة أثناء التوصيل و**يعيدها** أثناء الحجب. إنها أبسط طوبولوجيا وأرخصها، وهي سيّدة الشواحن والتغذيات المساعدة تحت $100\\,\\text{W}$.',
      'One switch, and a transformer that **stores** energy while conducting and **releases** it while blocked. It is the simplest and cheapest topology, the king of chargers and auxiliary supplies below $100\\,\\text{W}$.'
    ),
    analogyTitle: t('L’arc et la flèche', 'القوس والسهم', 'The Bow and Arrow'),
    analogyText: t(
      'L’archer **bande** l’arc (Q1 fermé : le courant monte dans $L_m$, rien ne part vers la sortie), puis **lâche** la corde (Q1 ouvert : toute l’énergie part d’un coup vers le secondaire).\n\n- On ne tire jamais en bandant : stockage et livraison sont séparés dans le temps.\n- Plus on bande fort (courant crête), plus la flèche porte loin : la puissance est $\\frac{1}{2} L_m I_{pk}^2 f$.\n- Si la corde lâche « à vide », l’arc vibre violemment : c’est la pointe de tension que le clamp doit absorber.',
      '**يشدّ** الرامي القوس (Q1 مغلق: يصعد التيار في $L_m$ ولا شيء يذهب إلى المخرج)، ثم **يُطلق** الوتر (Q1 مفتوح: تنطلق الطاقة كلها دفعة واحدة إلى الثانوي).\n\n- لا نرمي أثناء الشدّ: التخزين والتسليم منفصلان في الزمن.\n- كلما اشتدّ الشدّ (التيار الأقصى) ذهب السهم أبعد: القدرة هي $\\frac{1}{2} L_m I_{pk}^2 f$.\n- إذا أُطلق الوتر «فارغاً» اهتزّ القوس بعنف: إنها قمّة الجهد التي يجب أن يمتصّها المثبّت.',
      'The archer **draws** the bow (Q1 closed: current rises in $L_m$, nothing goes to the output), then **looses** the string (Q1 open: all the energy leaves at once towards the secondary).\n\n- You never shoot while drawing: storage and delivery are separated in time.\n- The harder you draw (peak current), the further the arrow flies: power is $\\frac{1}{2} L_m I_{pk}^2 f$.\n- If the string is loosed “dry”, the bow shakes violently: that is the voltage spike the clamp must absorb.'
    ),
    theory: [
      {
        fr: "### Deux temps, jamais en même temps\nLe flyback est un **buck-boost isolé**. Les points de polarité des enroulements sont opposés : quand Q1 conduit, la diode de sortie est bloquée.\n\n1. **Q1 fermé** ($D \\cdot T$) : $V_{in}$ est appliqué à $L_m$, le courant monte jusqu’à $I_{pk}$ ; la sortie vit sur son condensateur.\n2. **Q1 ouvert** : le flux ne peut pas s’arrêter, l’énergie bascule au secondaire, la diode conduit et recharge $C_o$.\n\nEn conduction continue (CCM) : $V_o' = V_{in} \\dfrac{D}{n(1-D)}$.\n\n[Exemple : sur le banc, $325\\,\\text{V}$, $n = 8$, $12\\,\\text{V} \\times 3\\,\\text{A}$ : le courant s’annule avant la fin de période (DCM), $D = 21\\,\\%$, $I_{pk} = 1{,}16\\,\\text{A}$.]\n\n[À retenir : le « transformateur » d’un flyback est en réalité une **inductance couplée** avec entrefer.]",
        ar: "### زمنان لا يتزامنان أبداً\nflyback هو **buck-boost معزول**. نقاط قطبية الملفّين متعاكسة: حين يوصل Q1 يكون دايود المخرج محجوباً.\n\n1. **Q1 مغلق** ($D \\cdot T$): يُطبَّق $V_{in}$ على $L_m$ ويصعد التيار حتى $I_{pk}$؛ ويعيش المخرج على مكثّفه.\n2. **Q1 مفتوح**: لا يمكن للتدفّق أن يتوقّف، فتنتقل الطاقة إلى الثانوي ويوصل الدايود ويعيد شحن $C_o$.\n\nفي التوصيل المستمر (CCM): $V_o' = V_{in} \\dfrac{D}{n(1-D)}$.\n\n[مثال : على المنصّة، $325\\,\\text{V}$ و$n = 8$ و$12\\,\\text{V} \\times 3\\,\\text{A}$: ينعدم التيار قبل نهاية الدور (DCM)، $D = 21\\,\\%$ و$I_{pk} = 1.16\\,\\text{A}$.]\n\n[للتذكّر : «محوّل» flyback هو في الحقيقة **وشيعة مقترنة** بفجوة هوائية.]",
        en: "### Two strokes, never at the same time\nThe flyback is an **isolated buck-boost**. The winding dots are opposite: while Q1 conducts, the output diode is blocked.\n\n1. **Q1 closed** ($D \\cdot T$): $V_{in}$ is applied to $L_m$, current ramps to $I_{pk}$; the output lives on its capacitor.\n2. **Q1 open**: the flux cannot stop, energy flips to the secondary, the diode conducts and recharges $C_o$.\n\nIn continuous conduction (CCM): $V_o' = V_{in} \\dfrac{D}{n(1-D)}$.\n\n[Example : on the bench, $325\\,\\text{V}$, $n = 8$, $12\\,\\text{V} \\times 3\\,\\text{A}$: the current reaches zero before the period ends (DCM), $D = 21\\,\\%$, $I_{pk} = 1.16\\,\\text{A}$.]\n\n[Key point : a flyback “transformer” is really a gapped **coupled inductor**.]",
      },
      {
        fr: "### Tension sur Q1 et clamp RCD\nÀ l’ouverture, le drain monte à $V_{in} + V_{OR}$, avec $V_{OR} = n \\cdot V_o'$ la tension **réfléchie**. L’inductance de fuite $L_{lk}$, elle, n’est couplée à rien : son énergie $\\frac{1}{2} L_{lk} I_{pk}^2$ produit une pointe.\n\nLe **clamp RCD** (diode + condensateur + résistance) écrête cette pointe vers $\\approx 2 V_{OR}$ et dissipe l’énergie en chaleur.\n\n[Exemple : $325 + 2 \\times 100 = 525\\,\\text{V}$ pour un MOSFET de $650\\,\\text{V}$. Sans clamp, la pointe atteint $I_{pk}\\sqrt{L_{lk}/C_{oss}} \\approx 345\\,\\text{V}$ de plus : $770\\,\\text{V}$, le MOSFET claque.]\n\n[À retenir : augmenter $n$ réduit $D$ mais augmente $V_{OR}$ et donc la contrainte sur Q1.]",
        ar: "### الجهد على Q1 والمثبّت RCD\nعند الفتح يصعد المصرف إلى $V_{in} + V_{OR}$، حيث $V_{OR} = n \\cdot V_o'$ هو الجهد **المنعكس**. أما محاثة التسرّب $L_{lk}$ فليست مقترنة بشيء: طاقتها $\\frac{1}{2} L_{lk} I_{pk}^2$ تُنتج قمّة.\n\nيقصّ **المثبّت RCD** (دايود + مكثّف + مقاومة) هذه القمّة نحو $\\approx 2 V_{OR}$ ويبدّد الطاقة حرارةً.\n\n[مثال : $325 + 2 \\times 100 = 525\\,\\text{V}$ لـ MOSFET بـ $650\\,\\text{V}$. دون مثبّت تبلغ القمّة $I_{pk}\\sqrt{L_{lk}/C_{oss}} \\approx 345\\,\\text{V}$ إضافية: $770\\,\\text{V}$ وينهار MOSFET.]\n\n[للتذكّر : زيادة $n$ تُنقص $D$ لكنها ترفع $V_{OR}$ وبالتالي الإجهاد على Q1.]",
        en: "### Voltage on Q1 and the RCD clamp\nAt turn-off the drain rises to $V_{in} + V_{OR}$, where $V_{OR} = n \\cdot V_o'$ is the **reflected** voltage. The leakage inductance $L_{lk}$ is coupled to nothing: its energy $\\frac{1}{2} L_{lk} I_{pk}^2$ creates a spike.\n\nThe **RCD clamp** (diode + capacitor + resistor) clips this spike to $\\approx 2 V_{OR}$ and burns the energy as heat.\n\n[Example : $325 + 2 \\times 100 = 525\\,\\text{V}$ on a $650\\,\\text{V}$ MOSFET. Without the clamp, the spike adds $I_{pk}\\sqrt{L_{lk}/C_{oss}} \\approx 345\\,\\text{V}$: $770\\,\\text{V}$, the MOSFET fails.]\n\n[Key point : raising $n$ lowers $D$ but raises $V_{OR}$, and so the stress on Q1.]",
      },
      {
        fr: "### Forces et limites\n- **+** Un seul interrupteur, pas de self de sortie, sorties multiples faciles, très large plage d’entrée.\n- **−** Le noyau ne travaille que dans un sens (excursion de flux **unipolaire**) et doit stocker toute l’énergie : il grossit vite avec la puissance.\n- **−** Courants pulsés au secondaire : forte ondulation, condensateurs à faible ESR obligatoires.\n\n[Exemple : sur le banc, « utilisation des interrupteurs » $U = P_{out} / (V_{DS} I_{pk}) \\approx 6\\,\\%$ contre $\\approx 15\\,\\%$ pour un pont complet.]\n\n[À retenir : flyback jusqu’à $\\approx 100\\,\\text{W}$ ; au-delà, on passe aux dérivés du buck.]",
        ar: "### نقاط القوة والحدود\n- **+** مفتاح واحد، لا وشيعة مخرج، مخارج متعدّدة بسهولة، ومجال دخل واسع جداً.\n- **−** لا تعمل النواة إلا في اتجاه واحد (تأرجح تدفّق **أحادي القطب**) ويجب أن تخزّن كل الطاقة: يكبر حجمها بسرعة مع القدرة.\n- **−** تيارات نبضية في الثانوي: تموّج قوي ومكثّفات بـ ESR ضعيف ضرورية.\n\n[مثال : على المنصّة «استغلال المفاتيح» $U = P_{out} / (V_{DS} I_{pk}) \\approx 6\\,\\%$ مقابل $\\approx 15\\,\\%$ للجسر الكامل.]\n\n[للتذكّر : flyback حتى $\\approx 100\\,\\text{W}$؛ وما فوق ذلك ننتقل إلى مشتقّات buck.]",
        en: "### Strengths and limits\n- **+** A single switch, no output inductor, easy multiple outputs, very wide input range.\n- **−** The core works in one direction only (**unipolar** flux swing) and must store all the energy: it grows fast with power.\n- **−** Pulsed secondary currents: high ripple, low-ESR capacitors are mandatory.\n\n[Example : on the bench, “switch utilisation” $U = P_{out} / (V_{DS} I_{pk}) \\approx 6\\,\\%$ against $\\approx 15\\,\\%$ for a full-bridge.]\n\n[Key point : flyback up to $\\approx 100\\,\\text{W}$; above that, move to buck-derived topologies.]",
      },
    ],
    formula: "$V_o' = V_{in} \\dfrac{D}{n(1-D)} \\quad \\cdot \\quad V_{DS} = V_{in} + n V_o' + V_{spike}$",
    formulaVars: [...COMMON_VARS, { symbol: '$L_m$', meaning: t('Inductance magnétisante', 'محاثة المغنطة', 'Magnetising inductance'), unit: '$600\\,\\mu\\text{H}$' }],
    examples: [
      {
        id: 'fly6-nominal',
        pageRef: 'Ex. 6.1',
        title: t('36 W sous 325 V', '36 W تحت 325 V', '36 W from 325 V'),
        summary: t(
          '$12\\,\\text{V} \\times 3\\,\\text{A}$ à $100\\,\\text{kHz}$ : conduction discontinue, $D = 21\\,\\%$, $I_{pk} = 1{,}16\\,\\text{A}$, $V_{DS} = 525\\,\\text{V}$, $\\eta \\approx 89\\,\\%$.',
          '$12\\,\\text{V} \\times 3\\,\\text{A}$ عند $100\\,\\text{kHz}$: توصيل متقطّع، $D = 21\\,\\%$ و$I_{pk} = 1.16\\,\\text{A}$ و$V_{DS} = 525\\,\\text{V}$ و$\\eta \\approx 89\\,\\%$.',
          '$12\\,\\text{V} \\times 3\\,\\text{A}$ at $100\\,\\text{kHz}$: discontinuous conduction, $D = 21\\,\\%$, $I_{pk} = 1.16\\,\\text{A}$, $V_{DS} = 525\\,\\text{V}$, $\\eta \\approx 89\\,\\%$.'
        ),
        howItWorks: t(
          '1. Q1 conduit $2{,}1\\,\\mu\\text{s}$ : le courant monte en rampe de $0$ à $1{,}16\\,\\text{A}$.\n2. Q1 s’ouvre : le drain saute à $525\\,\\text{V}$ (clamp), puis se pose à $V_{in} + V_{OR} = 425\\,\\text{V}$.\n3. La diode de sortie démarre à $n \\cdot I_{pk} = 9{,}3\\,\\text{A}$ et décroît jusqu’à zéro.\n4. Temps mort : $L_m$ résonne avec $C_{oss}$ autour de $V_{in}$.\n\nPassez en sonde « Sortie » : l’ondulation de $\\approx 140\\,\\text{mV}$ vient surtout de l’ESR ($9{,}3\\,\\text{A} \\times 15\\,\\text{m}\\Omega$).',
          '1. يوصل Q1 مدة $2.1\\,\\mu\\text{s}$: يصعد التيار خطياً من $0$ إلى $1.16\\,\\text{A}$.\n2. ينفتح Q1: يقفز المصرف إلى $525\\,\\text{V}$ (المثبّت) ثم يستقر عند $V_{in} + V_{OR} = 425\\,\\text{V}$.\n3. يبدأ دايود المخرج بـ $n \\cdot I_{pk} = 9.3\\,\\text{A}$ وينخفض حتى الصفر.\n4. زمن ميت: ترنّ $L_m$ مع $C_{oss}$ حول $V_{in}$.\n\nانتقل إلى مسبار «المخرج»: التموّج بنحو $140\\,\\text{mV}$ يأتي أساساً من ESR ‏($9.3\\,\\text{A} \\times 15\\,\\text{m}\\Omega$).',
          '1. Q1 conducts for $2.1\\,\\mu\\text{s}$: current ramps from $0$ to $1.16\\,\\text{A}$.\n2. Q1 opens: the drain jumps to $525\\,\\text{V}$ (clamp), then settles at $V_{in} + V_{OR} = 425\\,\\text{V}$.\n3. The output diode starts at $n \\cdot I_{pk} = 9.3\\,\\text{A}$ and falls to zero.\n4. Dead time: $L_m$ rings with $C_{oss}$ around $V_{in}$.\n\nSwitch to the “Output” probe: the $\\approx 140\\,\\text{mV}$ ripple comes mostly from the ESR ($9.3\\,\\text{A} \\times 15\\,\\text{m}\\Omega$).'
        ),
        components: ['MOSFET 650 V', 'L_m 600 µH', 'n = 8', 'Clamp RCD', 'Schottky'],
      },
      {
        id: 'fly6-lowline',
        pageRef: 'Ex. 6.2',
        title: t('Entrée basse : 120 V, puis 90 V', 'دخل منخفض: 120 V ثم 90 V', 'Low Input: 120 V, then 90 V'),
        summary: t(
          'À $120\\,\\text{V}$, le flyback passe en conduction continue avec $D = 45\\,\\%$. À $90\\,\\text{V}$, il faudrait $53\\,\\%$ : le contrôleur plafonne à $50\\,\\%$ et $V_{OUT}$ tombe à $10{,}75\\,\\text{V}$.',
          'عند $120\\,\\text{V}$ ينتقل flyback إلى التوصيل المستمر بـ $D = 45\\,\\%$. وعند $90\\,\\text{V}$ يلزم $53\\,\\%$: يتوقّف المتحكّم عند $50\\,\\%$ وينخفض $V_{OUT}$ إلى $10.75\\,\\text{V}$.',
          'At $120\\,\\text{V}$ the flyback moves into continuous conduction with $D = 45\\,\\%$. At $90\\,\\text{V}$ it would need $53\\,\\%$: the controller caps at $50\\,\\%$ and $V_{OUT}$ falls to $10.75\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Même puissance, mais moins de tension pour charger $L_m$ : la rampe est plus lente, le courant ne retombe plus à zéro ($I_v = 0{,}28\\,\\text{A}$, $I_{pk} = 1{,}19\\,\\text{A}$).\n- $V_{DS}$ baisse à $320\\,\\text{V}$ : l’entrée basse soulage Q1 en tension mais le charge en courant.\n- Limite de régulation : $V_{in,min} = n V_o\' (1 - D_{max}) / D_{max} = 100\\,\\text{V}$. Descendez le curseur sous $100\\,\\text{V}$ pour voir le décrochage.',
          '- القدرة نفسها لكن بجهد أقل لشحن $L_m$: يصبح الصعود أبطأ ولا يعود التيار إلى الصفر ($I_v = 0.28\\,\\text{A}$ و$I_{pk} = 1.19\\,\\text{A}$).\n- ينخفض $V_{DS}$ إلى $320\\,\\text{V}$: الدخل المنخفض يريح Q1 في الجهد لكنه يحمّله في التيار.\n- حدّ التنظيم: $V_{in,min} = n V_o\' (1 - D_{max}) / D_{max} = 100\\,\\text{V}$. أنزل المؤشّر تحت $100\\,\\text{V}$ لترى فقدان التنظيم.',
          '- Same power, but less voltage to charge $L_m$: the ramp is slower, the current no longer returns to zero ($I_v = 0.28\\,\\text{A}$, $I_{pk} = 1.19\\,\\text{A}$).\n- $V_{DS}$ falls to $320\\,\\text{V}$: low input relieves Q1 in voltage but loads it in current.\n- Regulation limit: $V_{in,min} = n V_o\' (1 - D_{max}) / D_{max} = 100\\,\\text{V}$. Move the slider below $100\\,\\text{V}$ to see dropout.'
        ),
        components: ['CCM', 'D_max = 50 %', 'V_in,min = 100 V'],
      },
      {
        id: 'fly6-clamp',
        pageRef: 'Ex. 6.3',
        title: t('Panne : clamp RCD absent', 'عطل: المثبّت RCD غائب', 'Fault: RCD Clamp Missing'),
        summary: t(
          'Sans clamp, la fuite de $9\\,\\mu\\text{H}$ résonne avec $C_{oss}$ : à $3\\,\\text{A}$, $V_{DS} = 770\\,\\text{V}$ et le MOSFET de $650\\,\\text{V}$ claque. À $1\\,\\text{A}$, il survit de justesse à $628\\,\\text{V}$.',
          'دون مثبّت ترنّ محاثة التسرّب $9\\,\\mu\\text{H}$ مع $C_{oss}$: عند $3\\,\\text{A}$ يبلغ $V_{DS} = 770\\,\\text{V}$ وينهار MOSFET بـ $650\\,\\text{V}$. وعند $1\\,\\text{A}$ ينجو بصعوبة عند $628\\,\\text{V}$.',
          'Without a clamp, the $9\\,\\mu\\text{H}$ leakage rings with $C_{oss}$: at $3\\,\\text{A}$, $V_{DS} = 770\\,\\text{V}$ and the $650\\,\\text{V}$ MOSFET fails. At $1\\,\\text{A}$ it barely survives at $628\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Pointe : $\\Delta V = I_{pk} \\sqrt{L_{lk} / C_{oss}} = 1{,}15 \\times 300 \\approx 345\\,\\text{V}$ au-dessus de $V_{in} + V_{OR}$.\n- Elle croît avec le courant crête, donc avec la charge.\n- Diagnostic : un MOSFET de flyback en court-circuit (D–S à $0\\,\\Omega$) impose de contrôler la diode du clamp (souvent une rapide type UF4007) et sa résistance avant de remettre sous tension.\n\nBaissez la charge à $1\\,\\text{A}$ : le montage repart, avec moins de $4\\,\\%$ de marge.',
          '- القمّة: $\\Delta V = I_{pk} \\sqrt{L_{lk} / C_{oss}} = 1.15 \\times 300 \\approx 345\\,\\text{V}$ فوق $V_{in} + V_{OR}$.\n- تكبر مع التيار الأقصى، أي مع الحمل.\n- التشخيص: MOSFET flyback في قصر (D–S عند $0\\,\\Omega$) يفرض فحص دايود المثبّت (غالباً سريع من نوع UF4007) ومقاومته قبل إعادة الجهد.\n\nأنقص الحمل إلى $1\\,\\text{A}$: يعود التركيب للعمل بهامش أقل من $4\\,\\%$.',
          '- Spike: $\\Delta V = I_{pk} \\sqrt{L_{lk} / C_{oss}} = 1.15 \\times 300 \\approx 345\\,\\text{V}$ above $V_{in} + V_{OR}$.\n- It grows with peak current, so with load.\n- Diagnosis: a shorted flyback MOSFET (D–S at $0\\,\\Omega$) means checking the clamp diode (often a fast UF4007-type) and its resistor before powering up again.\n\nDrop the load to $1\\,\\text{A}$: the circuit runs again, with under $4\\,\\%$ margin.'
        ),
        components: ['L_lk 9 µH', 'C_oss 100 pF', 'UF4007'],
      },
    ],
    prediction: {
      question: t(
        'Flyback à $325\\,\\text{V}$, $12\\,\\text{V} \\times 3\\,\\text{A}$, MOSFET de $650\\,\\text{V}$. On retire le clamp RCD. Que se passe-t-il ?',
        'flyback عند $325\\,\\text{V}$ و$12\\,\\text{V} \\times 3\\,\\text{A}$ وMOSFET بـ $650\\,\\text{V}$. ننزع المثبّت RCD. ماذا يحدث؟',
        'Flyback at $325\\,\\text{V}$, $12\\,\\text{V} \\times 3\\,\\text{A}$, $650\\,\\text{V}$ MOSFET. The RCD clamp is removed. What happens?'
      ),
      options: [
        t('Rien : le clamp ne sert qu’à améliorer le rendement', 'لا شيء: المثبّت لا يفيد إلا في تحسين المردود', 'Nothing: the clamp only improves efficiency'),
        t('La tension de sortie double', 'يتضاعف جهد المخرج', 'The output voltage doubles'),
        t('La pointe de fuite dépasse 650 V et le MOSFET claque', 'تتجاوز قمّة التسرّب 650 V وينهار MOSFET', 'The leakage spike exceeds 650 V and the MOSFET fails'),
        t('Le flyback passe en conduction continue', 'ينتقل flyback إلى التوصيل المستمر', 'The flyback moves to continuous conduction'),
      ],
      correctIndex: 2,
      explanation: t(
        'L’énergie de $L_{lk}$ n’a plus d’exutoire : $V_{DS} \\approx 425 + 345 = 770\\,\\text{V}$. Le clamp ne sert pas au rendement (il dissipe même $\\approx 1{,}2\\,\\text{W}$), il protège Q1.',
        'لم يعد لطاقة $L_{lk}$ منفذ: $V_{DS} \\approx 425 + 345 = 770\\,\\text{V}$. لا يفيد المثبّت المردود (بل يبدّد $\\approx 1.2\\,\\text{W}$)، إنه يحمي Q1.',
        'The $L_{lk}$ energy has nowhere to go: $V_{DS} \\approx 425 + 345 = 770\\,\\text{V}$. The clamp is not about efficiency (it even burns $\\approx 1.2\\,\\text{W}$), it protects Q1.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Comparez ce flyback PWM (fréquence fixe, contrôleur) au RCC des chapitres 1 à 5 (fréquence variable, auto-oscillant) : même principe de stockage, commande différente.',
      '**نصيحة تربوية.** قارن flyback PWM هذا (تردد ثابت ومتحكّم) بـ RCC في الفصول 1 إلى 5 (تردد متغيّر وذاتي الاهتزاز): مبدأ التخزين نفسه وتحكّم مختلف.',
      '**Teaching tip.** Compare this PWM flyback (fixed frequency, controller) with the RCC of chapters 1 to 5 (variable frequency, self-oscillating): same storage principle, different control.'
    ),
  },
  // ------------------------------------------------------------------ 7 · Forward
  {
    id: 7,
    slug: 'smps-topo-forward',
    pageRef: 'Cas 7 · Topologie forward',
    title: t('Topologie forward', 'طوبولوجيا forward', 'Forward Topology'),
    subtitle: t(
      'Ici le transformateur **transmet** l’énergie au moment même où Q1 conduit, et une self de sortie la lisse : c’est un **buck isolé**. Il faut en revanche **démagnétiser** le noyau à chaque période, ce qui limite $D$ à $50\\,\\%$.',
      'هنا **ينقل** المحوّل الطاقة في اللحظة نفسها التي يوصل فيها Q1، وتنعّمها وشيعة المخرج: إنه **buck معزول**. لكن يجب **إزالة مغنطة** النواة في كل دور، مما يحدّ $D$ بـ $50\\,\\%$.',
      'Here the transformer **passes** energy on while Q1 conducts, and an output inductor smooths it: it is an **isolated buck**. The core, however, must be **reset** every period, which limits $D$ to $50\\,\\%$.'
    ),
    analogyTitle: t('Le soufflet de forge', 'منفاخ الحدّاد', 'The Forge Bellows'),
    analogyText: t(
      'Quand on **appuie** sur le soufflet (Q1 fermé), l’air part directement vers le feu : la transmission est immédiate.\n\n- Avant d’appuyer à nouveau, il faut **rouvrir** le soufflet (démagnétisation) : cela prend autant de temps que l’appui.\n- On ne peut donc souffler plus de la moitié du temps : $D_{max} = 50\\,\\%$.\n- Si le soufflet ne se rouvre plus (enroulement de démagnétisation coupé), il éclate au coup suivant.',
      'حين **نضغط** على المنفاخ (Q1 مغلق) يذهب الهواء مباشرةً إلى النار: النقل فوري.\n\n- قبل الضغط مجدداً يجب **إعادة فتح** المنفاخ (إزالة المغنطة): يستغرق ذلك الزمن نفسه الذي استغرقه الضغط.\n- لا يمكن إذن النفخ أكثر من نصف الوقت: $D_{max} = 50\\,\\%$.\n- إذا لم يعد المنفاخ ينفتح (ملف إزالة المغنطة مقطوع) ينفجر في الضربة التالية.',
      'When you **press** the bellows (Q1 closed), air goes straight to the fire: transfer is immediate.\n\n- Before pressing again you must **reopen** the bellows (reset): it takes as long as the press.\n- So you cannot blow more than half the time: $D_{max} = 50\\,\\%$.\n- If the bellows no longer reopens (reset winding open), it bursts on the next stroke.'
    ),
    theory: [
      {
        fr: "### Un buck derrière un transformateur\nLes points des enroulements sont **dans le même sens** : quand Q1 conduit, la diode D1 conduit aussi et le secondaire envoie $V_{in}/n$ vers la self $L_o$. Quand Q1 s’ouvre, D2 (roue libre) prend le relais et $L_o$ continue d’alimenter la sortie.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot D$\n\n[Exemple : $325\\,\\text{V}$, $n = 9$, $V_o' = 12{,}5\\,\\text{V}$ : $D = 12{,}5 / 36{,}1 = 34{,}6\\,\\%$.]\n\n[À retenir : le transformateur d’un forward ne stocke (presque) rien : pas d’entrefer, $L_m$ élevée.]",
        ar: "### buck خلف محوّل\nنقاط الملفّات **في الاتجاه نفسه**: حين يوصل Q1 يوصل الدايود D1 أيضاً ويرسل الثانوي $V_{in}/n$ نحو الوشيعة $L_o$. وحين ينفتح Q1 يتولّى D2 (العجلة الحرّة) المهمّة وتواصل $L_o$ تغذية المخرج.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot D$\n\n[مثال : $325\\,\\text{V}$ و$n = 9$ و$V_o' = 12.5\\,\\text{V}$: ‏$D = 12.5 / 36.1 = 34.6\\,\\%$.]\n\n[للتذكّر : محوّل forward لا يخزّن شيئاً (تقريباً): لا فجوة هوائية و$L_m$ مرتفعة.]",
        en: "### A buck behind a transformer\nThe winding dots point **the same way**: when Q1 conducts, diode D1 conducts too and the secondary sends $V_{in}/n$ to inductor $L_o$. When Q1 opens, D2 (freewheel) takes over and $L_o$ keeps feeding the output.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot D$\n\n[Example : $325\\,\\text{V}$, $n = 9$, $V_o' = 12.5\\,\\text{V}$: $D = 12.5 / 36.1 = 34.6\\,\\%$.]\n\n[Key point : a forward transformer stores (almost) nothing: no gap, high $L_m$.]",
      },
      {
        fr: "### La démagnétisation et ses conséquences\nPendant la conduction, le courant magnétisant $I_m = V_{in} D / (L_m f)$ s’installe dans le noyau. Il faut le ramener à zéro avant la période suivante, sinon le flux « escalade » jusqu’à saturation.\n\nLa solution classique : un **enroulement de démagnétisation** $N_r = N_p$ et une diode D3. Pendant le blocage, il impose $-V_{in}$ au primaire pendant une durée égale à $t_{on}$.\n\n- Conséquence 1 : $D_{max} = \\dfrac{1}{1 + N_r/N_p} = 50\\,\\%$.\n- Conséquence 2 : Q1 voit $V_{DS} = 2 V_{in}$ pendant la démagnétisation.\n\n[Exemple : $2 \\times 325 \\times 1{,}08 = 702\\,\\text{V}$ : il faut un MOSFET de $800$ à $900\\,\\text{V}$. À $400\\,\\text{V}$ d’entrée, on atteint $864\\,\\text{V}$.]\n\n[À retenir : le forward à deux interrupteurs (deux MOSFET + deux diodes) ramène la contrainte à $V_{in}$.]",
        ar: "### إزالة المغنطة ونتائجها\nأثناء التوصيل يستقرّ تيار المغنطة $I_m = V_{in} D / (L_m f)$ في النواة. يجب إعادته إلى الصفر قبل الدور التالي، وإلا «تسلّق» التدفّق حتى التشبّع.\n\nالحل الكلاسيكي: **ملف إزالة مغنطة** $N_r = N_p$ ودايود D3. أثناء الحجب يفرض $-V_{in}$ على الابتدائي مدة تساوي $t_{on}$.\n\n- النتيجة 1: $D_{max} = \\dfrac{1}{1 + N_r/N_p} = 50\\,\\%$.\n- النتيجة 2: يرى Q1 جهد $V_{DS} = 2 V_{in}$ أثناء إزالة المغنطة.\n\n[مثال : $2 \\times 325 \\times 1.08 = 702\\,\\text{V}$: يلزم MOSFET بـ $800$ إلى $900\\,\\text{V}$. وعند دخل $400\\,\\text{V}$ نبلغ $864\\,\\text{V}$.]\n\n[للتذكّر : forward ذو المفتاحين (MOSFET اثنان + دايودان) يعيد الإجهاد إلى $V_{in}$.]",
        en: "### Reset and its consequences\nWhile conducting, the magnetising current $I_m = V_{in} D / (L_m f)$ builds up in the core. It must return to zero before the next period, otherwise the flux “staircases” into saturation.\n\nThe classic fix: a **reset winding** $N_r = N_p$ with diode D3. During the off-time it applies $-V_{in}$ to the primary for a time equal to $t_{on}$.\n\n- Consequence 1: $D_{max} = \\dfrac{1}{1 + N_r/N_p} = 50\\,\\%$.\n- Consequence 2: Q1 sees $V_{DS} = 2 V_{in}$ during reset.\n\n[Example : $2 \\times 325 \\times 1.08 = 702\\,\\text{V}$: an $800$ to $900\\,\\text{V}$ MOSFET is needed. At $400\\,\\text{V}$ input, it reaches $864\\,\\text{V}$.]\n\n[Key point : the two-switch forward (two MOSFETs + two diodes) brings the stress back to $V_{in}$.]",
      },
      {
        fr: "### Forces et limites\n- **+** Courant de sortie **lissé** par $L_o$ : ondulation faible, condensateurs moins sollicités qu’en flyback.\n- **+** Transformateur sans entrefer, plus petit à puissance égale.\n- **−** Une self de plus, $D \\le 50\\,\\%$, $V_{DS} = 2V_{in}$.\n- **−** Excursion de flux toujours **unipolaire** : la moitié du cycle B–H reste inutilisée.\n\n[Exemple : $120\\,\\text{W}$ sur le banc avec $\\eta \\approx 92\\,\\%$ et $37\\,\\text{mV}$ d’ondulation, contre $139\\,\\text{mV}$ pour le flyback à $36\\,\\text{W}$.]\n\n[À retenir : forward = $50$ à $300\\,\\text{W}$, sortie basse tension et fort courant.]",
        ar: "### نقاط القوة والحدود\n- **+** تيار مخرج **منعَّم** بـ $L_o$: تموّج ضعيف ومكثّفات أقل إجهاداً مما في flyback.\n- **+** محوّل دون فجوة هوائية وأصغر عند القدرة نفسها.\n- **−** وشيعة إضافية، $D \\le 50\\,\\%$ و$V_{DS} = 2V_{in}$.\n- **−** تأرجح التدفّق ما زال **أحادي القطب**: نصف دورة B–H يبقى غير مستغلّ.\n\n[مثال : $120\\,\\text{W}$ على المنصّة بـ $\\eta \\approx 92\\,\\%$ وتموّج $37\\,\\text{mV}$، مقابل $139\\,\\text{mV}$ لـ flyback عند $36\\,\\text{W}$.]\n\n[للتذكّر : forward = من $50$ إلى $300\\,\\text{W}$، مخرج بجهد منخفض وتيار قوي.]",
        en: "### Strengths and limits\n- **+** Output current **smoothed** by $L_o$: low ripple, capacitors less stressed than in a flyback.\n- **+** Ungapped transformer, smaller for the same power.\n- **−** One more inductor, $D \\le 50\\,\\%$, $V_{DS} = 2V_{in}$.\n- **−** Flux swing still **unipolar**: half of the B–H loop is unused.\n\n[Example : $120\\,\\text{W}$ on the bench with $\\eta \\approx 92\\,\\%$ and $37\\,\\text{mV}$ ripple, against $139\\,\\text{mV}$ for the $36\\,\\text{W}$ flyback.]\n\n[Key point : forward = $50$ to $300\\,\\text{W}$, low-voltage high-current output.]",
      },
    ],
    formula: "$V_o' = \\dfrac{V_{in}}{n} D \\quad \\cdot \\quad D_{max} = \\dfrac{1}{1 + N_r/N_p} \\quad \\cdot \\quad V_{DS} = 2V_{in}$",
    formulaVars: [...COMMON_VARS, { symbol: '$L_o$', meaning: t('Self de sortie', 'وشيعة المخرج', 'Output inductor'), unit: '$33\\,\\mu\\text{H}$' }],
    examples: [
      {
        id: 'fwd-nominal',
        pageRef: 'Ex. 7.1',
        title: t('120 W sous 325 V', '120 W تحت 325 V', '120 W from 325 V'),
        summary: t(
          '$12\\,\\text{V} \\times 10\\,\\text{A}$ : $D = 34{,}6\\,\\%$, $V_{DS} = 702\\,\\text{V}$ sur un MOSFET de $900\\,\\text{V}$, $I_{pk} = 1{,}62\\,\\text{A}$, $\\eta \\approx 92\\,\\%$.',
          '$12\\,\\text{V} \\times 10\\,\\text{A}$: ‏$D = 34.6\\,\\%$ و$V_{DS} = 702\\,\\text{V}$ على MOSFET بـ $900\\,\\text{V}$ و$I_{pk} = 1.62\\,\\text{A}$ و$\\eta \\approx 92\\,\\%$.',
          '$12\\,\\text{V} \\times 10\\,\\text{A}$: $D = 34.6\\,\\%$, $V_{DS} = 702\\,\\text{V}$ on a $900\\,\\text{V}$ MOSFET, $I_{pk} = 1.62\\,\\text{A}$, $\\eta \\approx 92\\,\\%$.'
        ),
        howItWorks: t(
          '1. Q1 conduit $3{,}5\\,\\mu\\text{s}$ : courant = courant de la self ramené ($0{,}97$ à $1{,}25\\,\\text{A}$) + magnétisant ($0$ à $0{,}38\\,\\text{A}$).\n2. Q1 s’ouvre : l’enroulement de démagnétisation conduit, $V_{DS} = 2V_{in}$ pendant encore $3{,}5\\,\\mu\\text{s}$.\n3. Le noyau est vide : $V_{DS}$ redescend à $V_{in}$ jusqu’à la période suivante.\n4. Au secondaire, la self ondule de $\\Delta I_L = 2{,}5\\,\\text{A}$ autour de $10\\,\\text{A}$.',
          '1. يوصل Q1 مدة $3.5\\,\\mu\\text{s}$: التيار = تيار الوشيعة المنعكس ($0.97$ إلى $1.25\\,\\text{A}$) + تيار المغنطة ($0$ إلى $0.38\\,\\text{A}$).\n2. ينفتح Q1: يوصل ملف إزالة المغنطة و$V_{DS} = 2V_{in}$ مدة $3.5\\,\\mu\\text{s}$ أخرى.\n3. تفرغ النواة: ينزل $V_{DS}$ إلى $V_{in}$ حتى الدور التالي.\n4. في الثانوي تتموّج الوشيعة بـ $\\Delta I_L = 2.5\\,\\text{A}$ حول $10\\,\\text{A}$.',
          '1. Q1 conducts for $3.5\\,\\mu\\text{s}$: current = reflected inductor current ($0.97$ to $1.25\\,\\text{A}$) + magnetising current ($0$ to $0.38\\,\\text{A}$).\n2. Q1 opens: the reset winding conducts, $V_{DS} = 2V_{in}$ for another $3.5\\,\\mu\\text{s}$.\n3. The core is empty: $V_{DS}$ drops back to $V_{in}$ until the next period.\n4. On the secondary, the inductor ripples by $\\Delta I_L = 2.5\\,\\text{A}$ around $10\\,\\text{A}$.'
        ),
        components: ['MOSFET 900 V', 'N_r = N_p', 'L_o 33 µH', 'D1/D2 Schottky'],
      },
      {
        id: 'fwd-lowline',
        pageRef: 'Ex. 7.2',
        title: t('Bus à 200 V : le mur des 50 %', 'خط عند 200 V: جدار 50 %', '200 V Bus: the 50 % Wall'),
        summary: t(
          'Il faudrait $D = 56\\,\\%$ ; la démagnétisation l’interdit. $D$ reste à $50\\,\\%$ et $V_{OUT}$ tombe à $10{,}6\\,\\text{V}$. Le forward ne régule qu’au-dessus de $225\\,\\text{V}$.',
          'يلزم $D = 56\\,\\%$؛ وإزالة المغنطة تمنع ذلك. يبقى $D$ عند $50\\,\\%$ وينخفض $V_{OUT}$ إلى $10.6\\,\\text{V}$. لا ينظّم forward إلا فوق $225\\,\\text{V}$.',
          '$D = 56\\,\\%$ would be needed; the reset forbids it. $D$ stays at $50\\,\\%$ and $V_{OUT}$ drops to $10.6\\,\\text{V}$. The forward only regulates above $225\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- $V_{in,min} = n V_o\' / D_{max} = 9 \\times 12{,}5 / 0{,}5 = 225\\,\\text{V}$.\n- Comparez au flyback : avec $D_{max}$ identique, il régule jusqu’à $100\\,\\text{V}$. Le forward a une plage d’entrée plus étroite.\n- Remède : baisser $n$ (essayez $n = 7$) au prix d’une tension plus élevée au secondaire et sur les diodes.',
          '- $V_{in,min} = n V_o\' / D_{max} = 9 \\times 12.5 / 0.5 = 225\\,\\text{V}$.\n- قارن بـ flyback: بـ $D_{max}$ نفسه ينظّم حتى $100\\,\\text{V}$. لـ forward مجال دخل أضيق.\n- العلاج: خفض $n$ (جرّب $n = 7$) على حساب جهد أعلى في الثانوي وعلى الدايودات.',
          '- $V_{in,min} = n V_o\' / D_{max} = 9 \\times 12.5 / 0.5 = 225\\,\\text{V}$.\n- Compare with the flyback: with the same $D_{max}$ it regulates down to $100\\,\\text{V}$. The forward has a narrower input range.\n- Remedy: lower $n$ (try $n = 7$) at the cost of higher voltage on the secondary and the diodes.'
        ),
        components: ['D_max = 50 %', 'V_in,min = 225 V'],
      },
      {
        id: 'fwd-reset',
        pageRef: 'Ex. 7.3',
        title: t('Panne : enroulement de démagnétisation coupé', 'عطل: ملف إزالة المغنطة مقطوع', 'Fault: Reset Winding Open'),
        summary: t(
          'Le courant magnétisant ($0{,}38\\,\\text{A}$) n’a plus de chemin : il charge seulement $C_{oss}$ et la tension s’envole bien au-delà de $900\\,\\text{V}$. Q1 claque dès le premier cycle.',
          'لم يعد لتيار المغنطة ($0.38\\,\\text{A}$) مسار: يشحن $C_{oss}$ وحده فيرتفع الجهد إلى ما بعد $900\\,\\text{V}$ بكثير. ينهار Q1 منذ الدورة الأولى.',
          'The magnetising current ($0.38\\,\\text{A}$) has no path left: it only charges $C_{oss}$ and the voltage soars far beyond $900\\,\\text{V}$. Q1 fails on the first cycle.'
        ),
        howItWorks: t(
          '- Ordre de grandeur : $I_m \\sqrt{L_m / C_{oss}} = 0{,}38 \\times 7\\,750 \\approx 2\\,900\\,\\text{V}$ (en réalité, le MOSFET part en avalanche bien avant).\n- Au contrôle : enroulement N_r ouvert à l’ohmmètre, ou diode D3 coupée en mode diode (OL dans les deux sens).\n- Leçon : dans un forward, la démagnétisation n’est pas un détail, c’est une condition de survie.',
          '- رتبة المقدار: $I_m \\sqrt{L_m / C_{oss}} = 0.38 \\times 7\\,750 \\approx 2\\,900\\,\\text{V}$ (في الواقع ينهار MOSFET بالانهيار الجليدي قبل ذلك بكثير).\n- عند الفحص: الملف N_r مفتوح بالأومتر، أو الدايود D3 مقطوع في وضع الدايود (OL في الاتجاهين).\n- الدرس: في forward ليست إزالة المغنطة تفصيلاً، إنها شرط للبقاء.',
          '- Order of magnitude: $I_m \\sqrt{L_m / C_{oss}} = 0.38 \\times 7{,}750 \\approx 2{,}900\\,\\text{V}$ (in reality the MOSFET avalanches long before).\n- On test: N_r winding open on the ohmmeter, or diode D3 open in diode mode (OL both ways).\n- Lesson: in a forward, reset is not a detail, it is a survival condition.'
        ),
        components: ['N_r', 'D3', 'L_m 3 mH'],
      },
    ],
    prediction: {
      question: t(
        'Forward avec $N_r = N_p$. Pourquoi le contrôleur limite-t-il $D$ à $50\\,\\%$ ?',
        'forward مع $N_r = N_p$. لماذا يحدّ المتحكّم $D$ بـ $50\\,\\%$؟',
        'Forward with $N_r = N_p$. Why does the controller limit $D$ to $50\\,\\%$?'
      ),
      options: [
        t('Pour laisser au noyau le temps de se démagnétiser', 'لترك الوقت للنواة كي تُزال مغنطتها', 'To give the core time to reset'),
        t('Pour que la self de sortie ne sature pas', 'كي لا تتشبّع وشيعة المخرج', 'So the output inductor does not saturate'),
        t('Parce que la diode de sortie ne tient que 50 %', 'لأن دايود المخرج لا يتحمّل إلا 50 %', 'Because the output diode only handles 50 %'),
        t('Pour diviser les pertes par deux', 'لقسمة الضياعات على اثنين', 'To halve the losses'),
      ],
      correctIndex: 0,
      explanation: t(
        'La démagnétisation applique $-V_{in}$ et dure autant que $t_{on}$ : $t_{on} + t_{reset} \\le T$ impose $D \\le 50\\,\\%$.',
        'تطبّق إزالة المغنطة $-V_{in}$ وتدوم بقدر $t_{on}$: ‏$t_{on} + t_{reset} \\le T$ يفرض $D \\le 50\\,\\%$.',
        'The reset applies $-V_{in}$ and lasts as long as $t_{on}$: $t_{on} + t_{reset} \\le T$ forces $D \\le 50\\,\\%$.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites comparer les sondes « Q1 » du flyback et du forward : même interrupteur unique, mais un plateau à $V_{in} + V_{OR}$ d’un côté et à $2V_{in}$ puis $V_{in}$ de l’autre.',
      '**نصيحة تربوية.** اطلب مقارنة مسباري «Q1» في flyback وforward: المفتاح الوحيد نفسه، لكن هضبة عند $V_{in} + V_{OR}$ من جهة، وعند $2V_{in}$ ثم $V_{in}$ من الجهة الأخرى.',
      '**Teaching tip.** Have students compare the “Q1” probes of the flyback and the forward: the same single switch, but a plateau at $V_{in} + V_{OR}$ on one side and at $2V_{in}$ then $V_{in}$ on the other.'
    ),
  },
  // ------------------------------------------------------------------ 8 · Push-pull
  {
    id: 8,
    slug: 'smps-topo-pushpull',
    pageRef: 'Cas 8 · Topologie push-pull',
    title: t('Topologie push-pull', 'طوبولوجيا push-pull', 'Push-Pull Topology'),
    subtitle: t(
      'Deux interrupteurs reliés à la masse attaquent un primaire à **point milieu**, chacun à son tour. Le flux devient **bipolaire** : le noyau est enfin utilisé dans les deux sens. Idéal pour les entrées basse tension ($12$, $24$, $48\\,\\text{V}$).',
      'مفتاحان موصولان بالأرضي يغذّيان ابتدائياً ذا **نقطة وسطى**، كلٌّ بدوره. يصبح التدفّق **ثنائي القطب**: تُستغلّ النواة أخيراً في الاتجاهين. مثالي لمداخل الجهد المنخفض ($12$ و$24$ و$48\\,\\text{V}$).',
      'Two ground-referenced switches drive a **centre-tapped** primary, one at a time. The flux becomes **bipolar**: the core is finally used in both directions. Ideal for low-voltage inputs ($12$, $24$, $48\\,\\text{V}$).'
    ),
    analogyTitle: t('La scie passe-partout', 'منشار الحطّابَين', 'The Two-Man Saw'),
    analogyText: t(
      'Deux bûcherons tirent **à tour de rôle** sur la même lame.\n\n- Chacun tire seul ; quand l’un tire, l’autre se laisse entraîner et voit la lame filer à double course : c’est le $2 V_{in}$ sur l’interrupteur bloqué.\n- Si l’un tire toujours un peu plus longtemps que l’autre, la lame dérive d’un côté jusqu’à se coincer : c’est la **saturation** par déséquilibre.\n- Un bref repos entre deux tirages (temps mort) évite qu’ils tirent en même temps.',
      'يسحب حطّابان المنشار نفسه **بالتناوب**.\n\n- كلٌّ يسحب وحده؛ وحين يسحب أحدهما ينجرّ الآخر ويرى النصل يمرّ بشوط مضاعف: إنه $2 V_{in}$ على المفتاح المحجوب.\n- إذا سحب أحدهما دائماً أطول قليلاً من الآخر ينحرف النصل نحو جهة حتى ينحشر: إنه **التشبّع** بسبب عدم التوازن.\n- راحة قصيرة بين سحبتين (زمن ميت) تمنع أن يسحبا معاً.',
      'Two lumberjacks pull **in turn** on the same blade.\n\n- Each pulls alone; while one pulls, the other is dragged along and sees the blade travel a double stroke: that is the $2 V_{in}$ on the blocked switch.\n- If one always pulls slightly longer than the other, the blade drifts to one side until it jams: that is **saturation** from imbalance.\n- A short rest between pulls (dead time) stops them pulling together.'
    ),
    theory: [
      {
        fr: "### Deux demi-primaires, une seule sortie\nQ1 applique $+V_{in}$ sur la première moitié du primaire, puis Q2 applique $-V_{in}$ (en flux) sur la seconde. Le secondaire à point milieu, avec D1 et D2, redresse **les deux** alternances : la self $L_o$ reçoit deux impulsions par période, à $2f$.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D$, avec $D \\le 45\\,\\%$ par interrupteur (temps morts).\n\n[Exemple : $48\\,\\text{V}$, $n = 2{,}5$, $V_o' = 12{,}5\\,\\text{V}$ : $D = 12{,}5 / (2 \\times 19{,}2) = 32{,}6\\,\\%$.]\n\n[À retenir : fréquence de la self = double de la fréquence de découpage : $L_o$ et $C_o$ plus petits.]",
        ar: "### نصفا ابتدائي ومخرج واحد\nيطبّق Q1 جهد $+V_{in}$ على النصف الأول من الابتدائي، ثم يطبّق Q2 جهد $-V_{in}$ (من حيث التدفّق) على النصف الثاني. يقوّم الثانوي ذو النقطة الوسطى مع D1 وD2 **كلا** نصفي الموجة: تتلقّى الوشيعة $L_o$ نبضتين في الدور، بتردد $2f$.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D$، مع $D \\le 45\\,\\%$ لكل مفتاح (الأزمنة الميتة).\n\n[مثال : $48\\,\\text{V}$ و$n = 2.5$ و$V_o' = 12.5\\,\\text{V}$: ‏$D = 12.5 / (2 \\times 19.2) = 32.6\\,\\%$.]\n\n[للتذكّر : تردد الوشيعة = ضعف تردد التقطيع: $L_o$ و$C_o$ أصغر.]",
        en: "### Two half-primaries, one output\nQ1 applies $+V_{in}$ across the first half of the primary, then Q2 applies $-V_{in}$ (in flux terms) across the second. The centre-tapped secondary, with D1 and D2, rectifies **both** half-cycles: inductor $L_o$ receives two pulses per period, at $2f$.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D$, with $D \\le 45\\,\\%$ per switch (dead times).\n\n[Example : $48\\,\\text{V}$, $n = 2.5$, $V_o' = 12.5\\,\\text{V}$: $D = 12.5 / (2 \\times 19.2) = 32.6\\,\\%$.]\n\n[Key point : inductor frequency = twice the switching frequency: smaller $L_o$ and $C_o$.]",
      },
      {
        fr: "### Le prix : $2V_{in}$ et le déséquilibre de flux\n- Quand Q2 conduit, l’autre demi-primaire induit $V_{in}$ en série avec le bus : Q1 bloqué voit $V_{DS} = 2V_{in}$, plus la pointe de fuite entre les deux moitiés.\n- Si Q1 conduit un peu plus longtemps que Q2 (tolérances de commande, de $R_{DS(on)}$), le flux ne revient pas exactement au départ : il **dérive** d’une période à l’autre jusqu’à saturer le noyau.\n\n[Exemple : à $48\\,\\text{V}$, $V_{DS} = 2 \\times 48 \\times 1{,}15 = 110\\,\\text{V}$ : MOSFET de $150\\,\\text{V}$. À $72\\,\\text{V}$, $166\\,\\text{V}$ : il claque.]\n\n[À retenir : un push-pull se commande de préférence en **mode courant**, qui coupe chaque interrupteur au même courant crête et rééquilibre le flux.]",
        ar: "### الثمن: $2V_{in}$ وعدم توازن التدفّق\n- حين يوصل Q2 يُحدث نصف الابتدائي الآخر $V_{in}$ على التوالي مع الخط: يرى Q1 المحجوب $V_{DS} = 2V_{in}$، إضافة إلى قمّة التسرّب بين النصفين.\n- إذا وصل Q1 أطول قليلاً من Q2 (تفاوت التحكّم و$R_{DS(on)}$) لا يعود التدفّق تماماً إلى نقطة البداية: إنه **ينحرف** من دور إلى آخر حتى تتشبّع النواة.\n\n[مثال : عند $48\\,\\text{V}$ يكون $V_{DS} = 2 \\times 48 \\times 1.15 = 110\\,\\text{V}$: MOSFET بـ $150\\,\\text{V}$. وعند $72\\,\\text{V}$ يصبح $166\\,\\text{V}$: ينهار.]\n\n[للتذكّر : يُفضَّل التحكّم في push-pull **بنمط التيار**، الذي يقطع كل مفتاح عند التيار الأقصى نفسه ويعيد توازن التدفّق.]",
        en: "### The price: $2V_{in}$ and flux imbalance\n- When Q2 conducts, the other half-primary induces $V_{in}$ in series with the bus: blocked Q1 sees $V_{DS} = 2V_{in}$, plus the leakage spike between the two halves.\n- If Q1 conducts slightly longer than Q2 (drive or $R_{DS(on)}$ tolerances), the flux does not return exactly to its start: it **walks** from period to period until the core saturates.\n\n[Example : at $48\\,\\text{V}$, $V_{DS} = 2 \\times 48 \\times 1.15 = 110\\,\\text{V}$: a $150\\,\\text{V}$ MOSFET. At $72\\,\\text{V}$, $166\\,\\text{V}$: it fails.]\n\n[Key point : a push-pull is best run in **current mode**, which turns each switch off at the same peak current and rebalances the flux.]",
      },
      {
        fr: "### Où le trouve-t-on ?\n- Convertisseurs **12 V → 230 V** (onduleurs de voiture), télécoms $48\\,\\text{V}$, alimentations isolées de drivers.\n- Les deux MOSFET sont référencés à la masse : commande simple, sans driver flottant.\n- À haute tension d’entrée, le $2V_{in}$ le disqualifie : on lui préfère le demi-pont.\n\n[Exemple : utilisation des interrupteurs sur le banc $\\approx 11\\,\\%$, contre $\\approx 6\\,\\%$ pour le flyback.]\n\n[À retenir : push-pull = basse tension d’entrée, fort courant, noyau bipolaire.]",
        ar: "### أين نجده؟\n- محوّلات **12 V ← 230 V** (عواكس السيارات)، والاتصالات $48\\,\\text{V}$، والتغذيات المعزولة للمشغّلات.\n- الـ MOSFET الاثنان مرجعهما الأرضي: تحكّم بسيط دون مشغّل عائم.\n- عند جهد دخل مرتفع يُقصيه $2V_{in}$: نفضّل عليه نصف الجسر.\n\n[مثال : استغلال المفاتيح على المنصّة $\\approx 11\\,\\%$ مقابل $\\approx 6\\,\\%$ لـ flyback.]\n\n[للتذكّر : push-pull = جهد دخل منخفض وتيار قوي ونواة ثنائية القطب.]",
        en: "### Where is it used?\n- **12 V → 230 V** converters (car inverters), $48\\,\\text{V}$ telecom, isolated gate-driver supplies.\n- Both MOSFETs are ground-referenced: simple drive, no floating driver.\n- At high input voltage the $2V_{in}$ rules it out: the half-bridge is preferred.\n\n[Example : switch utilisation on the bench $\\approx 11\\,\\%$, against $\\approx 6\\,\\%$ for the flyback.]\n\n[Key point : push-pull = low input voltage, high current, bipolar core.]",
      },
    ],
    formula: "$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D \\quad \\cdot \\quad V_{DS} = 2V_{in} \\quad \\cdot \\quad f_{L_o} = 2f$",
    formulaVars: [...COMMON_VARS, { symbol: '$f$', meaning: t('Fréquence de chaque interrupteur', 'تردد كل مفتاح', 'Frequency of each switch'), unit: '$100\\,\\text{kHz}$' }],
    examples: [
      {
        id: 'pp-nominal',
        pageRef: 'Ex. 8.1',
        title: t('48 V → 12 V / 10 A', '48 V ← 12 V / 10 A', '48 V → 12 V / 10 A'),
        summary: t(
          '$D = 32{,}6\\,\\%$ par interrupteur, primaire alterné $\\pm 48\\,\\text{V}$, $I_{pk} = 4{,}8\\,\\text{A}$, $V_{DS} = 110\\,\\text{V}$, $\\eta \\approx 92\\,\\%$.',
          '$D = 32.6\\,\\%$ لكل مفتاح، ابتدائي متناوب $\\pm 48\\,\\text{V}$ و$I_{pk} = 4.8\\,\\text{A}$ و$V_{DS} = 110\\,\\text{V}$ و$\\eta \\approx 92\\,\\%$.',
          '$D = 32.6\\,\\%$ per switch, alternating $\\pm 48\\,\\text{V}$ primary, $I_{pk} = 4.8\\,\\text{A}$, $V_{DS} = 110\\,\\text{V}$, $\\eta \\approx 92\\,\\%$.'
        ),
        howItWorks: t(
          '1. Q1 conduit $3{,}3\\,\\mu\\text{s}$ : $+48\\,\\text{V}$ sur le primaire, D1 alimente $L_o$.\n2. Temps mort : les deux diodes partagent le courant de roue libre.\n3. Q2 conduit à son tour : $-48\\,\\text{V}$, D2 prend le relais, Q1 voit $\\approx 2V_{in}$.\n4. Le courant magnétisant oscille entre $\\pm 0{,}39\\,\\text{A}$ : le flux est **centré**.\n\nSonde « Primaire » : la tension carrée alternée est la signature d’un convertisseur symétrique.',
          '1. يوصل Q1 مدة $3.3\\,\\mu\\text{s}$: ‏$+48\\,\\text{V}$ على الابتدائي ويغذّي D1 الوشيعة $L_o$.\n2. زمن ميت: يتقاسم الدايودان تيار العجلة الحرّة.\n3. يوصل Q2 بدوره: ‏$-48\\,\\text{V}$ ويتولّى D2 ويرى Q1 نحو $2V_{in}$.\n4. يتأرجح تيار المغنطة بين $\\pm 0.39\\,\\text{A}$: التدفّق **متمركز**.\n\nمسبار «الابتدائي»: الجهد المربّع المتناوب هو بصمة المحوّل المتناظر.',
          '1. Q1 conducts for $3.3\\,\\mu\\text{s}$: $+48\\,\\text{V}$ on the primary, D1 feeds $L_o$.\n2. Dead time: both diodes share the freewheel current.\n3. Q2 conducts in turn: $-48\\,\\text{V}$, D2 takes over, Q1 sees $\\approx 2V_{in}$.\n4. The magnetising current swings between $\\pm 0.39\\,\\text{A}$: the flux is **centred**.\n\n“Primary” probe: the alternating square wave is the signature of a symmetrical converter.'
        ),
        components: ['MOSFET 150 V × 2', 'Primaire à point milieu', 'D1/D2', 'L_o 10 µH'],
      },
      {
        id: 'pp-range',
        pageRef: 'Ex. 8.2',
        title: t('Batterie à 36 V, puis 30 V et 72 V', 'بطارية عند 36 V ثم 30 V و72 V', 'Battery at 36 V, then 30 V and 72 V'),
        summary: t(
          'À $36\\,\\text{V}$, $D = 43\\,\\%$ : on frôle la limite de $45\\,\\%$. À $30\\,\\text{V}$, décrochage à $10{,}3\\,\\text{V}$. À $72\\,\\text{V}$, $V_{DS} = 166\\,\\text{V}$ : le MOSFET de $150\\,\\text{V}$ claque.',
          'عند $36\\,\\text{V}$ يكون $D = 43\\,\\%$: نقترب من حدّ $45\\,\\%$. وعند $30\\,\\text{V}$ يفقد التنظيم عند $10.3\\,\\text{V}$. وعند $72\\,\\text{V}$ يكون $V_{DS} = 166\\,\\text{V}$: ينهار MOSFET بـ $150\\,\\text{V}$.',
          'At $36\\,\\text{V}$, $D = 43\\,\\%$: close to the $45\\,\\%$ limit. At $30\\,\\text{V}$, dropout to $10.3\\,\\text{V}$. At $72\\,\\text{V}$, $V_{DS} = 166\\,\\text{V}$: the $150\\,\\text{V}$ MOSFET fails.'
        ),
        howItWorks: t(
          '- $V_{in,min} = n V_o\' / (2 D_{max}) = 2{,}5 \\times 12{,}5 / 0{,}9 \\approx 35\\,\\text{V}$.\n- Côté haut, c’est la tenue des MOSFET qui limite : $2V_{in} \\times 1{,}15 \\le 150\\,\\text{V}$ donne $V_{in} \\le 65\\,\\text{V}$.\n- Une plage télécom $36$–$75\\,\\text{V}$ impose donc des MOSFET de $200\\,\\text{V}$.',
          '- $V_{in,min} = n V_o\' / (2 D_{max}) = 2.5 \\times 12.5 / 0.9 \\approx 35\\,\\text{V}$.\n- من الجهة العليا يحدّ تحمّل MOSFET: ‏$2V_{in} \\times 1.15 \\le 150\\,\\text{V}$ يعطي $V_{in} \\le 65\\,\\text{V}$.\n- مجال اتصالات $36$–$75\\,\\text{V}$ يفرض إذن MOSFET بـ $200\\,\\text{V}$.',
          '- $V_{in,min} = n V_o\' / (2 D_{max}) = 2.5 \\times 12.5 / 0.9 \\approx 35\\,\\text{V}$.\n- At the top end, the MOSFET rating limits: $2V_{in} \\times 1.15 \\le 150\\,\\text{V}$ gives $V_{in} \\le 65\\,\\text{V}$.\n- A $36$–$75\\,\\text{V}$ telecom range therefore needs $200\\,\\text{V}$ MOSFETs.'
        ),
        components: ['V_in,min ≈ 35 V', 'V_DS = 2·V_in'],
      },
      {
        id: 'pp-imbalance',
        pageRef: 'Ex. 8.3',
        title: t('Panne : Q1 conduit 2 % de plus', 'عطل: يوصل Q1 أكثر بـ 2 %', 'Fault: Q1 Conducts 2 % Longer'),
        summary: t(
          'La sortie reste à $12\\,\\text{V}$, mais le flux dérive : le noyau sature en fin de conduction de Q1 et le courant crête triple ($14{,}5\\,\\text{A}$). Q1 chauffe et finira par claquer.',
          'يبقى المخرج عند $12\\,\\text{V}$ لكن التدفّق ينحرف: تتشبّع النواة في نهاية توصيل Q1 ويتضاعف التيار الأقصى ثلاث مرات ($14.5\\,\\text{A}$). يسخن Q1 وسينهار في النهاية.',
          'The output stays at $12\\,\\text{V}$, but the flux walks: the core saturates at the end of Q1’s conduction and the peak current triples ($14.5\\,\\text{A}$). Q1 heats up and will eventually fail.'
        ),
        howItWorks: t(
          '- Sonde Q1 : la rampe de courant se termine par un « crochet » vertical, signe de saturation.\n- Le rendement baisse ($92{,}4 \\to 90{,}7\\,\\%$) : la panne est sournoise, la tension de sortie ne la trahit pas.\n- Remèdes : commande en mode courant, condensateur de blocage impossible ici (point milieu), ou entrefer léger dans le noyau.',
          '- مسبار Q1: ينتهي صعود التيار بـ «خطّاف» عمودي، علامة التشبّع.\n- ينخفض المردود ($92.4 \\to 90.7\\,\\%$): العطل خفيّ، وجهد المخرج لا يكشفه.\n- العلاجات: التحكّم بنمط التيار، أو فجوة هوائية خفيفة في النواة (مكثّف الحجز غير ممكن هنا بسبب النقطة الوسطى).',
          '- Q1 probe: the current ramp ends in a vertical “hook”, the sign of saturation.\n- Efficiency drops ($92.4 \\to 90.7\\,\\%$): the fault is sneaky, the output voltage does not reveal it.\n- Remedies: current-mode control, or a slight gap in the core (a DC-blocking capacitor is impossible here because of the centre tap).'
        ),
        components: ['Mode courant', 'Saturation'],
      },
    ],
    prediction: {
      question: t(
        'Push-pull alimenté en $48\\,\\text{V}$. Quelle tension voit un MOSFET bloqué pendant que l’autre conduit ?',
        'push-pull مغذّى بـ $48\\,\\text{V}$. ما الجهد الذي يراه MOSFET المحجوب بينما يوصل الآخر؟',
        'Push-pull fed from $48\\,\\text{V}$. What voltage does a blocked MOSFET see while the other conducts?'
      ),
      options: [
        t('24 V', '24 V', '24 V'),
        t('48 V', '48 V', '48 V'),
        t('Environ 2 × 48 V, plus la pointe de fuite', 'نحو 2 × 48 V مع قمّة التسرّب', 'About 2 × 48 V, plus the leakage spike'),
        t('0 V : les deux sont à la masse', '0 V: كلاهما موصول بالأرضي', '0 V: both are grounded'),
      ],
      correctIndex: 2,
      explanation: t(
        'Le demi-primaire en conduction induit $V_{in}$ dans l’autre moitié, en série avec le bus : $2V_{in} \\approx 96\\,\\text{V}$, $\\approx 110\\,\\text{V}$ avec la fuite.',
        'يُحدث نصف الابتدائي الموصِل $V_{in}$ في النصف الآخر على التوالي مع الخط: ‏$2V_{in} \\approx 96\\,\\text{V}$، و$\\approx 110\\,\\text{V}$ مع التسرّب.',
        'The conducting half-primary induces $V_{in}$ in the other half, in series with the bus: $2V_{in} \\approx 96\\,\\text{V}$, $\\approx 110\\,\\text{V}$ with leakage.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Montrez le courant magnétisant sur la sonde « Primaire » : symétrique autour de zéro en fonctionnement normal, puis décentré avec la panne de déséquilibre.',
      '**نصيحة تربوية.** اعرض تيار المغنطة على مسبار «الابتدائي»: متناظر حول الصفر في العمل العادي، ثم منزاح مع عطل عدم التوازن.',
      '**Teaching tip.** Show the magnetising current on the “Primary” probe: symmetrical about zero in normal operation, then off-centre with the imbalance fault.'
    ),
  },
  // ------------------------------------------------------------------ 9 · Half-bridge
  {
    id: 9,
    slug: 'smps-topo-halfbridge',
    pageRef: 'Cas 9 · Topologie demi-pont',
    title: t('Topologie demi-pont', 'طوبولوجيا نصف الجسر', 'Half-Bridge Topology'),
    subtitle: t(
      'Deux interrupteurs en série sur le bus et deux condensateurs qui créent un point milieu à $V_{in}/2$ : le primaire voit $\\pm V_{in}/2$. Chaque MOSFET ne tient que $V_{in}$ : c’est la topologie symétrique des alimentations secteur de $200$ à $1\\,000\\,\\text{W}$.',
      'مفتاحان على التوالي على الخط ومكثّفان يصنعان نقطة وسطى عند $V_{in}/2$: يرى الابتدائي $\\pm V_{in}/2$. لا يتحمّل كل MOSFET إلا $V_{in}$: إنها الطوبولوجيا المتناظرة لتغذيات الشبكة من $200$ إلى $1\\,000\\,\\text{W}$.',
      'Two switches in series across the bus and two capacitors creating a mid-point at $V_{in}/2$: the primary sees $\\pm V_{in}/2$. Each MOSFET only blocks $V_{in}$: it is the symmetrical topology of $200$ to $1{,}000\\,\\text{W}$ mains supplies.'
    ),
    analogyTitle: t('La balançoire entre deux réservoirs', 'الأرجوحة بين خزّانين', 'The Swing Between Two Tanks'),
    analogyText: t(
      'Un réservoir haut et un réservoir bas, reliés par un bassin à **mi-hauteur** (le point milieu des condensateurs).\n\n- La turbine (le primaire) est branchée entre le bassin du milieu et une vanne qui la relie tantôt au réservoir haut (Q1), tantôt au bas (Q2).\n- L’eau traverse la turbine dans un sens puis dans l’autre, avec la **moitié** de la hauteur totale.\n- Ouvrir les deux vannes à la fois vide le réservoir haut dans le bas sans passer par la turbine : c’est la **conduction croisée**.',
      'خزّان علوي وخزّان سفلي يربطهما حوض في **منتصف الارتفاع** (النقطة الوسطى للمكثّفين).\n\n- التوربين (الابتدائي) موصول بين الحوض الأوسط وصمام يربطه حيناً بالخزّان العلوي (Q1) وحيناً بالسفلي (Q2).\n- يمرّ الماء عبر التوربين في اتجاه ثم في الآخر، بـ **نصف** الارتفاع الكلّي.\n- فتح الصمامين معاً يفرغ الخزّان العلوي في السفلي دون المرور بالتوربين: إنه **التوصيل المتقاطع**.',
      'A high tank and a low tank, linked by a pool at **mid-height** (the capacitor mid-point).\n\n- The turbine (the primary) sits between the middle pool and a valve that connects it either to the high tank (Q1) or to the low one (Q2).\n- Water crosses the turbine one way then the other, with **half** the total head.\n- Opening both valves at once dumps the high tank into the low one without passing the turbine: that is **shoot-through**.'
    ),
    theory: [
      {
        fr: "### Un bras, un diviseur capacitif\nQ1 (haut) et Q2 (bas) forment un **bras** ; C1 et C2 en série forment le diviseur. Le primaire est branché entre le milieu du bras et le milieu des condensateurs.\n\n- Q1 conduit : primaire à $+V_{in}/2$.\n- Q2 conduit : primaire à $-V_{in}/2$.\n- Le secondaire à point milieu redresse les deux alternances, comme en push-pull.\n\n$V_o' = \\dfrac{V_{in}}{2n} \\cdot 2D = \\dfrac{V_{in}}{n} D$\n\n[Exemple : $325\\,\\text{V}$, $n = 9$ : $D = 12{,}5 \\times 9 / 325 = 34{,}6\\,\\%$ par interrupteur.]\n\n[À retenir : le primaire ne reçoit que la moitié du bus, d’où un courant primaire double de celui d’un pont complet de même puissance.]",
        ar: "### ذراع ومقسّم سعوي\nيشكّل Q1 (العلوي) وQ2 (السفلي) **ذراعاً**؛ ويشكّل C1 وC2 على التوالي المقسّم. الابتدائي موصول بين منتصف الذراع ومنتصف المكثّفين.\n\n- يوصل Q1: الابتدائي عند $+V_{in}/2$.\n- يوصل Q2: الابتدائي عند $-V_{in}/2$.\n- يقوّم الثانوي ذو النقطة الوسطى نصفي الموجة كما في push-pull.\n\n$V_o' = \\dfrac{V_{in}}{2n} \\cdot 2D = \\dfrac{V_{in}}{n} D$\n\n[مثال : $325\\,\\text{V}$ و$n = 9$: ‏$D = 12.5 \\times 9 / 325 = 34.6\\,\\%$ لكل مفتاح.]\n\n[للتذكّر : لا يتلقّى الابتدائي إلا نصف الخط، ومن هنا تيار ابتدائي مضاعف مقارنة بجسر كامل بالقدرة نفسها.]",
        en: "### One leg, one capacitive divider\nQ1 (high side) and Q2 (low side) form a **leg**; C1 and C2 in series form the divider. The primary connects between the middle of the leg and the middle of the capacitors.\n\n- Q1 conducts: primary at $+V_{in}/2$.\n- Q2 conducts: primary at $-V_{in}/2$.\n- The centre-tapped secondary rectifies both half-cycles, as in a push-pull.\n\n$V_o' = \\dfrac{V_{in}}{2n} \\cdot 2D = \\dfrac{V_{in}}{n} D$\n\n[Example : $325\\,\\text{V}$, $n = 9$: $D = 12.5 \\times 9 / 325 = 34.6\\,\\%$ per switch.]\n\n[Key point : the primary only gets half the bus, so its current is twice that of a full-bridge of the same power.]",
      },
      {
        fr: "### Avantages sur le push-pull\n- **$V_{DS} = V_{in}$** seulement : un MOSFET de $500\\,\\text{V}$ suffit sur un bus de $325$–$400\\,\\text{V}$.\n- **Équilibre naturel** : si un interrupteur conduit plus longtemps, le point milieu des condensateurs se déplace et compense. Pas de dérive de flux.\n- Prix à payer : Q1 a sa source **flottante** : il faut un driver bootstrap ou un transformateur d’impulsions.\n\n[Exemple : sur le banc, $V_{DS} = 341\\,\\text{V}$ pour $240\\,\\text{W}$, utilisation des interrupteurs $\\approx 15\\,\\%$ contre $\\approx 10\\,\\%$ pour le forward.]\n\n[À retenir : demi-pont = topologie symétrique « secteur » par excellence.]",
        ar: "### مزاياه على push-pull\n- **$V_{DS} = V_{in}$** فقط: يكفي MOSFET بـ $500\\,\\text{V}$ على خط $325$–$400\\,\\text{V}$.\n- **توازن طبيعي**: إذا وصل مفتاح أطول تنزاح النقطة الوسطى للمكثّفين وتعوّض. لا انحراف للتدفّق.\n- الثمن: منبع Q1 **عائم**: يلزم مشغّل bootstrap أو محوّل نبضات.\n\n[مثال : على المنصّة $V_{DS} = 341\\,\\text{V}$ لـ $240\\,\\text{W}$، واستغلال المفاتيح $\\approx 15\\,\\%$ مقابل $\\approx 10\\,\\%$ لـ forward.]\n\n[للتذكّر : نصف الجسر هو الطوبولوجيا المتناظرة «للشبكة» بامتياز.]",
        en: "### Advantages over the push-pull\n- **$V_{DS} = V_{in}$** only: a $500\\,\\text{V}$ MOSFET is enough on a $325$–$400\\,\\text{V}$ bus.\n- **Natural balance**: if one switch conducts longer, the capacitor mid-point shifts and compensates. No flux walking.\n- The price: Q1 has a **floating** source: a bootstrap driver or a gate-drive transformer is needed.\n\n[Example : on the bench, $V_{DS} = 341\\,\\text{V}$ for $240\\,\\text{W}$, switch utilisation $\\approx 15\\,\\%$ against $\\approx 10\\,\\%$ for the forward.]\n\n[Key point : the half-bridge is the symmetrical “mains” topology par excellence.]",
      },
      {
        fr: "### Le danger du bras : la conduction croisée\nQ1 et Q2 sont en série sur le bus. S’ils conduisent **ensemble**, même $100\\,\\text{ns}$, rien ne limite le courant que leurs $R_{DS(on)}$ : c’est la **conduction croisée** (*shoot-through*).\n\nLe contrôleur insère donc un **temps mort** entre l’ouverture de l’un et la fermeture de l’autre, d’où $D_{max} \\approx 45\\,\\%$.\n\n[Exemple : $325\\,\\text{V} / (2 \\times 0{,}19\\,\\Omega) \\approx 850\\,\\text{A}$ théoriques : les MOSFET et le fusible lâchent instantanément.]\n\n[À retenir : tout bras de pont exige un temps mort ; c’est la première chose à vérifier après un claquage double.]",
        ar: "### خطر الذراع: التوصيل المتقاطع\nQ1 وQ2 على التوالي على الخط. إذا وصلا **معاً** ولو $100\\,\\text{ns}$ لا يحدّ التيار إلا $R_{DS(on)}$: إنه **التوصيل المتقاطع** (*shoot-through*).\n\nلذلك يُدرج المتحكّم **زمناً ميتاً** بين فتح أحدهما وغلق الآخر، ومن هنا $D_{max} \\approx 45\\,\\%$.\n\n[مثال : $325\\,\\text{V} / (2 \\times 0.19\\,\\Omega) \\approx 850\\,\\text{A}$ نظرياً: تنهار MOSFET والمصهر فوراً.]\n\n[للتذكّر : كل ذراع جسر يفرض زمناً ميتاً؛ إنه أول ما يُفحص بعد انهيار مزدوج.]",
        en: "### The danger of a leg: shoot-through\nQ1 and Q2 are in series across the bus. If they conduct **together**, even for $100\\,\\text{ns}$, nothing but their $R_{DS(on)}$ limits the current: that is **shoot-through**.\n\nThe controller therefore inserts a **dead time** between one turning off and the other turning on, hence $D_{max} \\approx 45\\,\\%$.\n\n[Example : $325\\,\\text{V} / (2 \\times 0.19\\,\\Omega) \\approx 850\\,\\text{A}$ in theory: the MOSFETs and the fuse fail instantly.]\n\n[Key point : every bridge leg needs a dead time; it is the first thing to check after a double failure.]",
      },
    ],
    formula: "$V_o' = \\dfrac{V_{in}}{2n} \\cdot 2D \\quad \\cdot \\quad V_{DS} = V_{in} \\quad \\cdot \\quad v_{pri} = \\pm \\dfrac{V_{in}}{2}$",
    formulaVars: [...COMMON_VARS, { symbol: '$C_1, C_2$', meaning: t('Diviseur capacitif (point milieu)', 'المقسّم السعوي (النقطة الوسطى)', 'Capacitive divider (mid-point)'), unit: '$\\mu\\text{F}$' }],
    examples: [
      {
        id: 'hb-nominal',
        pageRef: 'Ex. 9.1',
        title: t('240 W sous 325 V', '240 W تحت 325 V', '240 W from 325 V'),
        summary: t(
          '$12\\,\\text{V} \\times 20\\,\\text{A}$ : $D = 34{,}6\\,\\%$ par interrupteur, primaire $\\pm 162\\,\\text{V}$, $V_{DS} = 341\\,\\text{V}$, $I_{pk} = 2{,}4\\,\\text{A}$, $\\eta \\approx 93\\,\\%$.',
          '$12\\,\\text{V} \\times 20\\,\\text{A}$: ‏$D = 34.6\\,\\%$ لكل مفتاح، ابتدائي $\\pm 162\\,\\text{V}$ و$V_{DS} = 341\\,\\text{V}$ و$I_{pk} = 2.4\\,\\text{A}$ و$\\eta \\approx 93\\,\\%$.',
          '$12\\,\\text{V} \\times 20\\,\\text{A}$: $D = 34.6\\,\\%$ per switch, $\\pm 162\\,\\text{V}$ primary, $V_{DS} = 341\\,\\text{V}$, $I_{pk} = 2.4\\,\\text{A}$, $\\eta \\approx 93\\,\\%$.'
        ),
        howItWorks: t(
          '1. Q1 conduit : le primaire reçoit $+162\\,\\text{V}$, D1 alimente la self.\n2. Temps mort : le nœud du bras flotte vers $V_{in}/2$, les deux diodes de sortie partagent la roue libre.\n3. Q2 conduit : $-162\\,\\text{V}$, D2 prend le relais.\n4. La self de $15\\,\\mu\\text{H}$ voit $200\\,\\text{kHz}$ : $\\Delta I_L = 1{,}3\\,\\text{A}$ seulement.',
          '1. يوصل Q1: يتلقّى الابتدائي $+162\\,\\text{V}$ ويغذّي D1 الوشيعة.\n2. زمن ميت: تعوم عقدة الذراع نحو $V_{in}/2$ ويتقاسم دايودا المخرج العجلة الحرّة.\n3. يوصل Q2: ‏$-162\\,\\text{V}$ ويتولّى D2.\n4. ترى الوشيعة $15\\,\\mu\\text{H}$ تردد $200\\,\\text{kHz}$: ‏$\\Delta I_L = 1.3\\,\\text{A}$ فقط.',
          '1. Q1 conducts: the primary gets $+162\\,\\text{V}$, D1 feeds the inductor.\n2. Dead time: the leg node floats towards $V_{in}/2$, both output diodes share the freewheel.\n3. Q2 conducts: $-162\\,\\text{V}$, D2 takes over.\n4. The $15\\,\\mu\\text{H}$ inductor sees $200\\,\\text{kHz}$: only $\\Delta I_L = 1.3\\,\\text{A}$.'
        ),
        components: ['MOSFET 500 V × 2', 'C1/C2', 'Driver bootstrap', 'L_o 15 µH'],
      },
      {
        id: 'hb-light',
        pageRef: 'Ex. 9.2',
        title: t('Charge légère : 0,5 A', 'حمل خفيف: 0,5 A', 'Light Load: 0.5 A'),
        summary: t(
          'Le courant de self retombe à zéro à chaque cycle (DCM) : $D$ descend à $30{,}6\\,\\%$ et le rendement chute à $77\\,\\%$, car les pertes fixes de commutation pèsent sur $6\\,\\text{W}$ seulement.',
          'يعود تيار الوشيعة إلى الصفر في كل دورة (DCM): ينخفض $D$ إلى $30.6\\,\\%$ ويهبط المردود إلى $77\\,\\%$، لأن ضياعات التبديل الثابتة تثقل على $6\\,\\text{W}$ فقط.',
          'The inductor current falls to zero each cycle (DCM): $D$ drops to $30.6\\,\\%$ and efficiency falls to $77\\,\\%$, because fixed switching losses weigh on only $6\\,\\text{W}$.'
        ),
        howItWorks: t(
          '- Seuil CCM/DCM : $I_{out} = \\Delta I_L / 2 \\approx 0{,}64\\,\\text{A}$.\n- En DCM, la relation $V_o\' = V_s D_{eff}$ ne tient plus : le contrôleur réduit $D$ pour ne pas laisser monter $V_{OUT}$.\n- Les pertes $C_{oss}$ et de commutation ($\\approx 1\\,\\text{W}$) restent : à vide, une grosse alimentation passe souvent en mode **rafale** (*burst*) pour les éviter.',
          '- عتبة CCM/DCM: ‏$I_{out} = \\Delta I_L / 2 \\approx 0.64\\,\\text{A}$.\n- في DCM لا تعود العلاقة $V_o\' = V_s D_{eff}$ صالحة: يُنقص المتحكّم $D$ كي لا يرتفع $V_{OUT}$.\n- تبقى ضياعات $C_{oss}$ والتبديل ($\\approx 1\\,\\text{W}$): في الفراغ تنتقل التغذية الكبيرة غالباً إلى نمط **الدفعات** (*burst*) لتجنّبها.',
          '- CCM/DCM threshold: $I_{out} = \\Delta I_L / 2 \\approx 0.64\\,\\text{A}$.\n- In DCM, $V_o\' = V_s D_{eff}$ no longer holds: the controller cuts $D$ to stop $V_{OUT}$ rising.\n- $C_{oss}$ and switching losses ($\\approx 1\\,\\text{W}$) remain: at no load, a large supply often goes into **burst** mode to avoid them.'
        ),
        components: ['DCM', 'Mode rafale'],
      },
      {
        id: 'hb-shoot',
        pageRef: 'Ex. 9.3',
        title: t('Panne : temps mort nul', 'عطل: زمن ميت منعدم', 'Fault: Zero Dead Time'),
        summary: t(
          'Q1 et Q2 se recouvrent à chaque commutation : le bus est court-circuité à travers le bras. Les deux MOSFET et le fusible lâchent.',
          'يتداخل Q1 وQ2 في كل تبديل: يُقصَّر الخط عبر الذراع. تنهار MOSFET الاثنان والمصهر.',
          'Q1 and Q2 overlap at every transition: the bus is shorted through the leg. Both MOSFETs and the fuse fail.'
        ),
        howItWorks: t(
          '- Symptôme typique : fusible noirci, Q1 **et** Q2 en court-circuit D–S, parfois le driver aussi.\n- Avant de remplacer, contrôler la résistance de grille et le driver (une grille qui se décharge lentement allonge la conduction).\n- Remettre sous tension à travers une **lampe série** ou une alimentation de labo limitée en courant.',
          '- عرَض نموذجي: مصهر متفحّم وQ1 **و**Q2 في قصر D–S، وأحياناً المشغّل أيضاً.\n- قبل الاستبدال افحص مقاومة البوابة والمشغّل (بوابة تتفرّغ ببطء تطيل التوصيل).\n- أعد الجهد عبر **مصباح على التوالي** أو تغذية مخبرية محدودة التيار.',
          '- Typical symptom: blackened fuse, Q1 **and** Q2 shorted D–S, sometimes the driver too.\n- Before replacing, check the gate resistor and the driver (a slowly discharging gate stretches conduction).\n- Power up again through a **series lamp** or a current-limited bench supply.'
        ),
        components: ['Temps mort', 'Lampe série'],
      },
    ],
    prediction: {
      question: t(
        'Dans un demi-pont sur un bus de $325\\,\\text{V}$, quelle tension voit l’enroulement primaire quand Q1 conduit ?',
        'في نصف جسر على خط $325\\,\\text{V}$، ما الجهد الذي يراه الملف الابتدائي حين يوصل Q1؟',
        'In a half-bridge on a $325\\,\\text{V}$ bus, what voltage does the primary winding see while Q1 conducts?'
      ),
      options: [
        t('325 V', '325 V', '325 V'),
        t('≈ 162 V (la moitié du bus)', '≈ 162 V (نصف الخط)', '≈ 162 V (half the bus)'),
        t('650 V', '650 V', '650 V'),
        t('0 V', '0 V', '0 V'),
      ],
      correctIndex: 1,
      explanation: t(
        'Le primaire est branché entre le nœud du bras (à $V_{in}$) et le point milieu des condensateurs (à $V_{in}/2$) : il voit $V_{in}/2$.',
        'الابتدائي موصول بين عقدة الذراع (عند $V_{in}$) والنقطة الوسطى للمكثّفين (عند $V_{in}/2$): يرى $V_{in}/2$.',
        'The primary sits between the leg node (at $V_{in}$) and the capacitor mid-point (at $V_{in}/2$): it sees $V_{in}/2$.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites calculer le courant de conduction croisée avec $R_{DS(on)}$ : l’ordre de grandeur (des centaines d’ampères) convainc mieux qu’un long discours sur les temps morts.',
      '**نصيحة تربوية.** اطلب حساب تيار التوصيل المتقاطع بـ $R_{DS(on)}$: رتبة المقدار (مئات الأمبيرات) أقنع من خطاب طويل عن الأزمنة الميتة.',
      '**Teaching tip.** Have students compute the shoot-through current with $R_{DS(on)}$: the order of magnitude (hundreds of amps) convinces better than a long speech about dead times.'
    ),
  },
  // ------------------------------------------------------------------ 10 · Full-bridge
  {
    id: 10,
    slug: 'smps-topo-fullbridge',
    pageRef: 'Cas 10 · Topologie pont complet',
    title: t('Topologie pont complet', 'طوبولوجيا الجسر الكامل', 'Full-Bridge Topology'),
    subtitle: t(
      'Quatre interrupteurs en H appliquent $\\pm V_{in}$ entier au primaire. À courant d’interrupteur égal, il transmet **deux fois** la puissance du demi-pont : c’est la topologie des alimentations de plus de $500\\,\\text{W}$, des chargeurs de véhicules et des postes à souder.',
      'أربعة مفاتيح على شكل H تطبّق $\\pm V_{in}$ كاملاً على الابتدائي. عند تيار المفتاح نفسه ينقل **ضعف** قدرة نصف الجسر: إنها طوبولوجيا التغذيات فوق $500\\,\\text{W}$ وشواحن المركبات وأجهزة اللحام.',
      'Four switches in an H apply the full $\\pm V_{in}$ to the primary. At equal switch current it delivers **twice** the power of a half-bridge: it is the topology of supplies above $500\\,\\text{W}$, vehicle chargers and welders.'
    ),
    analogyTitle: t('L’aiguillage à quatre vannes', 'المحوّل بأربعة صمامات', 'The Four-Valve Switchyard'),
    analogyText: t(
      'La turbine (le primaire) est au centre d’un carré de quatre vannes.\n\n- On ouvre deux vannes **en diagonale** (Q1 + Q4) : l’eau traverse la turbine de gauche à droite avec **toute** la hauteur du réservoir.\n- On ouvre l’autre diagonale (Q2 + Q3) : elle la traverse de droite à gauche.\n- Jamais deux vannes du même côté à la fois : ce serait un court-circuit direct, comme dans le demi-pont.',
      'التوربين (الابتدائي) في وسط مربّع من أربعة صمامات.\n\n- نفتح صمامين **قطرياً** (Q1 + Q4): يمرّ الماء عبر التوربين من اليسار إلى اليمين بـ **كامل** ارتفاع الخزّان.\n- نفتح القطر الآخر (Q2 + Q3): يمرّ من اليمين إلى اليسار.\n- لا يُفتح أبداً صمامان من الجهة نفسها معاً: سيكون ذلك قصراً مباشراً كما في نصف الجسر.',
      'The turbine (the primary) sits in the middle of a square of four valves.\n\n- Open two valves **diagonally** (Q1 + Q4): water crosses the turbine left to right with the **full** head of the tank.\n- Open the other diagonal (Q2 + Q3): it crosses right to left.\n- Never two valves on the same side at once: that would be a direct short, as in the half-bridge.'
    ),
    theory: [
      {
        fr: "### Deux bras, toute la tension\nLe primaire est branché entre les milieux de **deux bras**. Les diagonales conduisent à tour de rôle :\n\n- Q1 + Q4 : $v_{pri} = +V_{in}$.\n- Q2 + Q3 : $v_{pri} = -V_{in}$.\n- Temps mort : $v_{pri} \\approx 0$, roue libre au secondaire.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D$\n\n[Exemple : $325\\,\\text{V}$, $n = 18$ : $D = 12{,}5 / (2 \\times 18{,}06) = 34{,}6\\,\\%$.]\n\n[À retenir : même tenue en tension que le demi-pont ($V_{DS} = V_{in}$), mais deux fois plus de volts au primaire.]",
        ar: "### ذراعان وكل الجهد\nالابتدائي موصول بين منتصفي **ذراعين**. توصل الأقطار بالتناوب:\n\n- Q1 + Q4: ‏$v_{pri} = +V_{in}$.\n- Q2 + Q3: ‏$v_{pri} = -V_{in}$.\n- زمن ميت: $v_{pri} \\approx 0$ وعجلة حرّة في الثانوي.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D$\n\n[مثال : $325\\,\\text{V}$ و$n = 18$: ‏$D = 12.5 / (2 \\times 18.06) = 34.6\\,\\%$.]\n\n[للتذكّر : تحمّل الجهد نفسه لنصف الجسر ($V_{DS} = V_{in}$) لكن ضعف الفولتات على الابتدائي.]",
        en: "### Two legs, the whole voltage\nThe primary connects between the mid-points of **two legs**. The diagonals conduct in turn:\n\n- Q1 + Q4: $v_{pri} = +V_{in}$.\n- Q2 + Q3: $v_{pri} = -V_{in}$.\n- Dead time: $v_{pri} \\approx 0$, freewheeling on the secondary.\n\n$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D$\n\n[Example : $325\\,\\text{V}$, $n = 18$: $D = 12.5 / (2 \\times 18.06) = 34.6\\,\\%$.]\n\n[Key point : same voltage rating as the half-bridge ($V_{DS} = V_{in}$), but twice the volts on the primary.]",
      },
      {
        fr: "### Deux fois la puissance, au même courant\nAvec $n$ doublé ($18$ au lieu de $9$), le pont complet sort $480\\,\\text{W}$ avec un courant crête d’interrupteur de $2{,}4\\,\\text{A}$, exactement comme le demi-pont à $240\\,\\text{W}$.\n\n| | Demi-pont | Pont complet |\n|---|---|---|\n| Interrupteurs | 2 | 4 |\n| $V_{DS}$ | $V_{in}$ | $V_{in}$ |\n| $v_{pri}$ | $\\pm V_{in}/2$ | $\\pm V_{in}$ |\n| Puissance à $I_{pk}$ égal | $P$ | $2P$ |\n\n[Exemple : sur le banc, utilisation des interrupteurs $\\approx 15\\,\\%$, la meilleure des cinq topologies, à égalité avec le demi-pont.]\n\n[À retenir : au-delà de $\\approx 1\\,\\text{kW}$, le pont complet s’impose ; souvent en **déphasage** (*phase-shift*) pour commuter à tension nulle (ZVS).]",
        ar: "### ضعف القدرة عند التيار نفسه\nمع $n$ مضاعف ($18$ بدل $9$) يُخرج الجسر الكامل $480\\,\\text{W}$ بتيار أقصى للمفتاح $2.4\\,\\text{A}$، تماماً كنصف الجسر عند $240\\,\\text{W}$.\n\n| | نصف جسر | جسر كامل |\n|---|---|---|\n| المفاتيح | 2 | 4 |\n| $V_{DS}$ | $V_{in}$ | $V_{in}$ |\n| $v_{pri}$ | $\\pm V_{in}/2$ | $\\pm V_{in}$ |\n| القدرة عند $I_{pk}$ نفسه | $P$ | $2P$ |\n\n[مثال : على المنصّة، استغلال المفاتيح $\\approx 15\\,\\%$، الأفضل بين الطوبولوجيات الخمس، بالتساوي مع نصف الجسر.]\n\n[للتذكّر : فوق $\\approx 1\\,\\text{kW}$ يفرض الجسر الكامل نفسه؛ وغالباً **بإزاحة الطور** (*phase-shift*) للتبديل عند جهد منعدم (ZVS).]",
        en: "### Twice the power at the same current\nWith $n$ doubled ($18$ instead of $9$), the full-bridge delivers $480\\,\\text{W}$ with a switch peak current of $2.4\\,\\text{A}$, exactly like the half-bridge at $240\\,\\text{W}$.\n\n| | Half-bridge | Full-bridge |\n|---|---|---|\n| Switches | 2 | 4 |\n| $V_{DS}$ | $V_{in}$ | $V_{in}$ |\n| $v_{pri}$ | $\\pm V_{in}/2$ | $\\pm V_{in}$ |\n| Power at equal $I_{pk}$ | $P$ | $2P$ |\n\n[Example : on the bench, switch utilisation $\\approx 15\\,\\%$, the best of the five topologies, level with the half-bridge.]\n\n[Key point : above $\\approx 1\\,\\text{kW}$ the full-bridge takes over; often **phase-shifted** to switch at zero voltage (ZVS).]",
      },
      {
        fr: "### Choisir la fréquence\nMonter la fréquence réduit $L_o$, $C_o$ et le transformateur, mais chaque commutation coûte $\\frac{1}{2} V I t_{sw}$ et $\\frac{1}{2} C_{oss} V^2$ :\n\n$P_{sw} \\approx N \\cdot f \\left( \\tfrac{1}{2} V_{in} (I_{on} + I_{off}) t_{sw} + \\tfrac{1}{2} C_{oss} V_{in}^2 \\right)$\n\n[Exemple : pont complet à $50\\,\\text{kHz}$ : $4{,}6\\,\\text{W}$ de commutation, $72\\,\\text{mV}$ d’ondulation ; à $250\\,\\text{kHz}$ : $22\\,\\text{W}$ et $14\\,\\text{mV}$.]\n\n[À retenir : en commutation dure, $50$ à $150\\,\\text{kHz}$ ; au-delà, il faut une commutation douce (ZVS, résonant LLC).]",
        ar: "### اختيار التردد\nرفع التردد يُصغّر $L_o$ و$C_o$ والمحوّل، لكن كل تبديل يكلّف $\\frac{1}{2} V I t_{sw}$ و$\\frac{1}{2} C_{oss} V^2$:\n\n$P_{sw} \\approx N \\cdot f \\left( \\tfrac{1}{2} V_{in} (I_{on} + I_{off}) t_{sw} + \\tfrac{1}{2} C_{oss} V_{in}^2 \\right)$\n\n[مثال : جسر كامل عند $50\\,\\text{kHz}$: ‏$4.6\\,\\text{W}$ تبديل وتموّج $72\\,\\text{mV}$؛ وعند $250\\,\\text{kHz}$: ‏$22\\,\\text{W}$ و$14\\,\\text{mV}$.]\n\n[للتذكّر : في التبديل الصلب من $50$ إلى $150\\,\\text{kHz}$؛ وما فوق يلزم تبديل ليّن (ZVS، رنّان LLC).]",
        en: "### Choosing the frequency\nRaising the frequency shrinks $L_o$, $C_o$ and the transformer, but every transition costs $\\frac{1}{2} V I t_{sw}$ and $\\frac{1}{2} C_{oss} V^2$:\n\n$P_{sw} \\approx N \\cdot f \\left( \\tfrac{1}{2} V_{in} (I_{on} + I_{off}) t_{sw} + \\tfrac{1}{2} C_{oss} V_{in}^2 \\right)$\n\n[Example : full-bridge at $50\\,\\text{kHz}$: $4.6\\,\\text{W}$ of switching loss, $72\\,\\text{mV}$ ripple; at $250\\,\\text{kHz}$: $22\\,\\text{W}$ and $14\\,\\text{mV}$.]\n\n[Key point : with hard switching, $50$ to $150\\,\\text{kHz}$; beyond that, soft switching is needed (ZVS, LLC resonant).]",
      },
    ],
    formula: "$V_o' = \\dfrac{V_{in}}{n} \\cdot 2D \\quad \\cdot \\quad V_{DS} = V_{in} \\quad \\cdot \\quad v_{pri} = \\pm V_{in}$",
    formulaVars: [...COMMON_VARS, { symbol: '$t_{sw}$', meaning: t('Durée d’une transition', 'مدة الانتقال', 'Transition time'), unit: '$25\\,\\text{ns}$' }],
    examples: [
      {
        id: 'fbr-nominal',
        pageRef: 'Ex. 10.1',
        title: t('480 W sous 325 V', '480 W تحت 325 V', '480 W from 325 V'),
        summary: t(
          '$12\\,\\text{V} \\times 40\\,\\text{A}$ : $D = 34{,}6\\,\\%$, primaire $\\pm 325\\,\\text{V}$, $I_{pk} = 2{,}4\\,\\text{A}$ par interrupteur, $\\eta \\approx 92\\,\\%$.',
          '$12\\,\\text{V} \\times 40\\,\\text{A}$: ‏$D = 34.6\\,\\%$، ابتدائي $\\pm 325\\,\\text{V}$ و$I_{pk} = 2.4\\,\\text{A}$ لكل مفتاح و$\\eta \\approx 92\\,\\%$.',
          '$12\\,\\text{V} \\times 40\\,\\text{A}$: $D = 34.6\\,\\%$, $\\pm 325\\,\\text{V}$ primary, $I_{pk} = 2.4\\,\\text{A}$ per switch, $\\eta \\approx 92\\,\\%$.'
        ),
        howItWorks: t(
          '1. Q1 + Q4 conduisent $3{,}5\\,\\mu\\text{s}$ : $+325\\,\\text{V}$ au primaire.\n2. Temps mort, puis Q2 + Q3 : $-325\\,\\text{V}$.\n3. Les diodes de sortie ($20\\,\\text{W}$ à elles seules) dominent les pertes : à $40\\,\\text{A}$, on passe au **redressement synchrone** (MOSFET à la place des diodes).\n4. Comparez au demi-pont (chap. 9) : même $I_{pk}$, puissance doublée.',
          '1. يوصل Q1 + Q4 مدة $3.5\\,\\mu\\text{s}$: ‏$+325\\,\\text{V}$ على الابتدائي.\n2. زمن ميت ثم Q2 + Q3: ‏$-325\\,\\text{V}$.\n3. تهيمن دايودات المخرج ($20\\,\\text{W}$ وحدها) على الضياعات: عند $40\\,\\text{A}$ ننتقل إلى **التقويم المتزامن** (MOSFET مكان الدايودات).\n4. قارن بنصف الجسر (الفصل 9): $I_{pk}$ نفسه وقدرة مضاعفة.',
          '1. Q1 + Q4 conduct for $3.5\\,\\mu\\text{s}$: $+325\\,\\text{V}$ on the primary.\n2. Dead time, then Q2 + Q3: $-325\\,\\text{V}$.\n3. The output diodes ($20\\,\\text{W}$ on their own) dominate the losses: at $40\\,\\text{A}$, one moves to **synchronous rectification** (MOSFETs instead of diodes).\n4. Compare with the half-bridge (ch. 9): same $I_{pk}$, doubled power.'
        ),
        components: ['MOSFET 500 V × 4', 'n = 18', 'L_o 8 µH', 'Redressement synchrone'],
      },
      {
        id: 'fbr-freq',
        pageRef: 'Ex. 10.2',
        title: t('Monter à 250 kHz', 'الصعود إلى 250 kHz', 'Going up to 250 kHz'),
        summary: t(
          'L’ondulation tombe de $36$ à $14\\,\\text{mV}$, mais les pertes de commutation passent de $9$ à $22\\,\\text{W}$ : $\\eta$ recule de $92{,}2$ à $89{,}9\\,\\%$.',
          'ينخفض التموّج من $36$ إلى $14\\,\\text{mV}$، لكن ضياعات التبديل ترتفع من $9$ إلى $22\\,\\text{W}$: يتراجع $\\eta$ من $92.2$ إلى $89.9\\,\\%$.',
          'Ripple drops from $36$ to $14\\,\\text{mV}$, but switching losses rise from $9$ to $22\\,\\text{W}$: $\\eta$ falls from $92.2$ to $89.9\\,\\%$.'
        ),
        howItWorks: t(
          '- Les pertes de commutation sont proportionnelles à $f$ : $\\times 2{,}5$ en fréquence, $\\times 2{,}5$ en pertes.\n- À l’inverse, à $50\\,\\text{kHz}$ : $\\eta = 93\\,\\%$ mais $72\\,\\text{mV}$ d’ondulation et des magnétiques deux fois plus gros.\n- Le bon compromis dépend du cahier des charges : volume, rendement, CEM.',
          '- ضياعات التبديل متناسبة مع $f$: ‏$\\times 2.5$ في التردد، $\\times 2.5$ في الضياعات.\n- بالعكس عند $50\\,\\text{kHz}$: ‏$\\eta = 93\\,\\%$ لكن تموّج $72\\,\\text{mV}$ ومكوّنات مغناطيسية أكبر بمرتين.\n- يتعلّق الحلّ الوسط الجيد بدفتر الشروط: الحجم والمردود والتوافق الكهرومغناطيسي.',
          '- Switching losses are proportional to $f$: $\\times 2.5$ in frequency, $\\times 2.5$ in losses.\n- Conversely, at $50\\,\\text{kHz}$: $\\eta = 93\\,\\%$ but $72\\,\\text{mV}$ ripple and magnetics twice as large.\n- The right trade-off depends on the specification: volume, efficiency, EMC.'
        ),
        components: ['250 kHz', 'P_sw ∝ f'],
      },
      {
        id: 'fbr-diode',
        pageRef: 'Ex. 10.3',
        title: t('Panne : une diode de sortie coupée', 'عطل: دايود مخرج مقطوع', 'Fault: One Output Diode Open'),
        summary: t(
          'Une seule alternance sur deux arrive à la self : il faudrait $D = 69\\,\\%$, impossible. $D$ reste à $45\\,\\%$ et $V_{OUT}$ tombe à $7{,}6\\,\\text{V}$.',
          'لا يصل إلى الوشيعة إلا نصف واحد من كل نصفين: يلزم $D = 69\\,\\%$ وهو مستحيل. يبقى $D$ عند $45\\,\\%$ وينخفض $V_{OUT}$ إلى $7.6\\,\\text{V}$.',
          'Only one half-cycle in two reaches the inductor: $D = 69\\,\\%$ would be needed, which is impossible. $D$ stays at $45\\,\\%$ and $V_{OUT}$ falls to $7.6\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Sonde « Secondaire » : une impulsion sur deux manque, la self ne voit plus que $100\\,\\text{kHz}$ et son ondulation passe de $2{,}4$ à $5{,}6\\,\\text{A}$.\n- $V_{OUT,max} = (V_{in}/n) \\cdot D_{max} - V_F = 18{,}06 \\times 0{,}45 - 0{,}5 = 7{,}6\\,\\text{V}$.\n- Diagnostic : en mode diode, la diode saine affiche $\\approx 0{,}3\\,\\text{V}$ (Schottky), la diode coupée OL dans les deux sens.',
          '- مسبار «الثانوي»: تغيب نبضة من كل اثنتين، فلا ترى الوشيعة إلا $100\\,\\text{kHz}$ ويرتفع تموّجها من $2.4$ إلى $5.6\\,\\text{A}$.\n- $V_{OUT,max} = (V_{in}/n) \\cdot D_{max} - V_F = 18.06 \\times 0.45 - 0.5 = 7.6\\,\\text{V}$.\n- التشخيص: في وضع الدايود يعطي الدايود السليم $\\approx 0.3\\,\\text{V}$ (Schottky) والمقطوع OL في الاتجاهين.',
          '- “Secondary” probe: every other pulse is missing, the inductor only sees $100\\,\\text{kHz}$ and its ripple grows from $2.4$ to $5.6\\,\\text{A}$.\n- $V_{OUT,max} = (V_{in}/n) \\cdot D_{max} - V_F = 18.06 \\times 0.45 - 0.5 = 7.6\\,\\text{V}$.\n- Diagnosis: in diode mode, the healthy diode reads $\\approx 0.3\\,\\text{V}$ (Schottky), the open one OL both ways.'
        ),
        components: ['D1 ouverte', 'Décrochage'],
      },
    ],
    prediction: {
      question: t(
        'Demi-pont et pont complet sur le même bus, avec le même courant crête par interrupteur. Combien de puissance le pont complet peut-il transmettre ?',
        'نصف جسر وجسر كامل على الخط نفسه وبالتيار الأقصى نفسه لكل مفتاح. ما القدرة التي يستطيع الجسر الكامل نقلها؟',
        'A half-bridge and a full-bridge on the same bus, with the same peak current per switch. How much power can the full-bridge deliver?'
      ),
      options: [
        t('La même', 'القدرة نفسها', 'The same'),
        t('Deux fois plus', 'ضعفها', 'Twice as much'),
        t('Quatre fois plus', 'أربعة أضعافها', 'Four times as much'),
        t('La moitié', 'نصفها', 'Half'),
      ],
      correctIndex: 1,
      explanation: t(
        'Le primaire reçoit $V_{in}$ au lieu de $V_{in}/2$ : à courant égal, la puissance double. Il faut quatre interrupteurs au lieu de deux.',
        'يتلقّى الابتدائي $V_{in}$ بدل $V_{in}/2$: عند التيار نفسه تتضاعف القدرة. ويلزم أربعة مفاتيح بدل اثنين.',
        'The primary gets $V_{in}$ instead of $V_{in}/2$: at equal current the power doubles. It takes four switches instead of two.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Terminez par l’onglet « Comparatif » : faire classer les cinq topologies par puissance, contrainte en tension et nombre d’interrupteurs fixe la grille de choix.',
      '**نصيحة تربوية.** اختم بتبويب «المقارنة»: ترتيب الطوبولوجيات الخمس حسب القدرة وإجهاد الجهد وعدد المفاتيح يثبّت شبكة الاختيار.',
      '**Teaching tip.** Finish with the “Comparison” tab: ranking the five topologies by power, voltage stress and switch count fixes the selection grid.'
    ),
  },
];
