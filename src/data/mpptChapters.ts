import { BiText, ChapterDef } from '../types';
import { createDefaultMpParams, MpSimParams } from '../utils/mpptPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « chargeur solaire MPPT ». */
export function buildMpParams(chapterId: number, exampleId?: string): MpSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<MpSimParams> = {}) => createDefaultMpParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'mp1-hot') return d(ex, { tc: 60 });
      if (ex === 'mp1-cloud') return d(ex, { g: 200, probe: 'iv' });
      return d('mp1-mpp', { probe: 'pv' });
    case 2:
      if (ex === 'mp2-buck') return d(ex, { probe: 'buck' });
      if (ex === 'mp2-cold') return d(ex, { tc: 0 });
      return d('mp2-pwm', { algo: 'pwm' });
    case 3:
      if (ex === 'mp3-big') return d(ex, { step: 1, probe: 'track' });
      if (ex === 'mp3-small') return d(ex, { step: 0.05, probe: 'track' });
      return d('mp3-po', { probe: 'track' });
    case 4:
      if (ex === 'mp4-abs') return d(ex, { vbat: 14.1, probe: 'track' });
      if (ex === 'mp4-dawn') return d(ex, { g: 20 });
      return d('mp4-loss', { probe: 'buck' });
    case 5:
      if (ex === 'mp5-esr') return d(ex, { fault: 'cap-esr', probe: 'buck' });
      if (ex === 'mp5-short') return d(ex, { fault: 'fet-short', vbat: 14.3 });
      return d('mp5-shade', { fault: 'shade', probe: 'pv' });
    default:
      return d('mp1-mpp', { probe: 'pv' });
  }
}

const VARS = [
  { symbol: '$V_{oc}$', meaning: t('Tension à vide des deux panneaux en série', 'جهد الدارة المفتوحة للوحين على التسلسل', 'Open-circuit voltage of the two series panels'), unit: '$44\\,\\text{V}$ à $25\\,°\\text{C}$' },
  { symbol: '$V_{mp}, I_{mp}$', meaning: t('Tension et courant au point de puissance maximale', 'الجهد والتيار عند نقطة القدرة القصوى', 'Voltage and current at the maximum power point'), unit: '$35{,}9\\,\\text{V}$, $5{,}44\\,\\text{A}$' },
  { symbol: '$D$', meaning: t('Rapport cyclique de l’abaisseur', 'نسبة دور الخافض', 'Buck duty cycle'), unit: '$V_{bat} / V_{pv}$' },
  { symbol: '$L, f_{sw}$', meaning: t('Inductance et fréquence de découpage', 'المحاثة وتردد التقطيع', 'Inductance and switching frequency'), unit: '$47\\,\\mu\\text{H}$, $40\\,\\text{kHz}$' },
  { symbol: '$\\Delta V$', meaning: t('Pas de l’algorithme P&O', 'خطوة خوارزمية P&O', 'P&O algorithm step'), unit: '$0{,}05 \\dots 1\\,\\text{V}$' },
];

export const MP_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Le panneau
  {
    id: 1,
    slug: 'mppt-panel',
    pageRef: 'Cas 1 · Le panneau',
    title: t('Le panneau et son point de puissance maximale', 'اللوح ونقطة قدرته القصوى', 'The Panel and Its Maximum Power Point'),
    subtitle: t(
      'Deux panneaux de $100\\,\\text{W}$ en série chargent une batterie $12\\,\\text{V}$. Avant de parler d’électronique, il faut comprendre la source : un panneau n’est ni une source de tension, ni une source de courant.',
      'لوحان بقدرة $100\\,\\text{W}$ على التسلسل يشحنان بطارية $12\\,\\text{V}$. قبل الحديث عن الإلكترونيك يجب فهم المصدر: اللوح ليس مصدر جهد ولا مصدر تيار.',
      'Two $100\\,\\text{W}$ panels in series charge a $12\\,\\text{V}$ battery. Before talking about electronics, we must understand the source: a panel is neither a voltage source nor a current source.'
    ),
    analogyTitle: t('Le moulin et la meule', 'الطاحونة والرحى', 'The Mill and the Millstone'),
    analogyText: t(
      'Un moulin à eau entraîne une meule.\n\n- Sans meule, la roue tourne très vite mais ne fait aucun travail (tension à vide).\n- Avec une meule bloquée, l’eau pousse fort mais rien ne tourne (court-circuit).\n- Entre les deux, il existe une charge idéale où la roue donne le plus de travail : c’est le point de puissance maximale.',
      'تُدير طاحونة مائية رحى.\n\n- دون رحى تدور العجلة بسرعة كبيرة لكنها لا تؤدّي أيّ عمل (جهد الدارة المفتوحة).\n- مع رحى عالقة يدفع الماء بقوّة لكن لا شيء يدور (قصر).\n- بين الحالتين يوجد حمل مثالي تعطي فيه العجلة أكبر عمل: إنها نقطة القدرة القصوى.',
      'A water mill drives a millstone.\n\n- With no millstone, the wheel spins very fast but does no work (open-circuit voltage).\n- With a jammed millstone, the water pushes hard but nothing turns (short circuit).\n- In between there is an ideal load where the wheel gives the most work: the maximum power point.'
    ),
    theory: [
      {
        fr: "### La courbe I-V\nChaque cellule est une grande diode éclairée. La lumière crée un courant $I_{ph}$ proportionnel à l’éclairement ; la diode en reprend une partie quand la tension monte :\n\n$I = I_{ph} - I_0 \\left(e^{V/(n V_T)} - 1\\right)$\n\n- À basse tension, le courant reste presque égal à $I_{sc} = 5{,}8\\,\\text{A}$.\n- Près de $V_{oc} = 44\\,\\text{V}$ (72 cellules), la diode avale tout le courant.\n- Le produit $P = V I$ passe par un maximum : $195\\,\\text{W}$ à $35{,}9\\,\\text{V}$ et $5{,}44\\,\\text{A}$.\n\n[À retenir : le MPP se trouve à $\\approx 80\\,\\%$ de $V_{oc}$ et $\\approx 94\\,\\%$ de $I_{sc}$.]",
        ar: "### منحنى I-V\nكل خلية دايود كبير مُضاء. يولّد الضوء تياراً $I_{ph}$ متناسباً مع الإشعاع؛ ويستعيد الدايود جزءاً منه حين يرتفع الجهد:\n\n$I = I_{ph} - I_0 \\left(e^{V/(n V_T)} - 1\\right)$\n\n- عند جهد منخفض يبقى التيار مساوياً تقريباً لـ $I_{sc} = 5.8\\,\\text{A}$.\n- قرب $V_{oc} = 44\\,\\text{V}$ (72 خلية) يبتلع الدايود كلّ التيار.\n- يمرّ الجداء $P = V I$ بقيمة قصوى: ‏$195\\,\\text{W}$ عند $35.9\\,\\text{V}$ و$5.44\\,\\text{A}$.\n\n[للتذكّر : توجد MPP عند نحو $80\\,\\%$ من $V_{oc}$ ونحو $94\\,\\%$ من $I_{sc}$.]",
        en: "### The I-V curve\nEach cell is a large illuminated diode. Light creates a current $I_{ph}$ proportional to irradiance; the diode takes part of it back as voltage rises:\n\n$I = I_{ph} - I_0 \\left(e^{V/(n V_T)} - 1\\right)$\n\n- At low voltage, current stays almost equal to $I_{sc} = 5.8\\,\\text{A}$.\n- Near $V_{oc} = 44\\,\\text{V}$ (72 cells), the diode swallows all the current.\n- The product $P = V I$ has a maximum: $195\\,\\text{W}$ at $35.9\\,\\text{V}$ and $5.44\\,\\text{A}$.\n\n[Key point : the MPP sits at $\\approx 80\\,\\%$ of $V_{oc}$ and $\\approx 94\\,\\%$ of $I_{sc}$.]",
      },
      {
        fr: "### Lumière et chaleur\nLes deux grandeurs déplacent le MPP différemment.\n\n- **Éclairement** : $I_{ph}$ lui est proportionnel. À $200\\,\\text{W/m}^2$, le courant est divisé par cinq, mais $V_{mp}$ ne baisse que de $2\\,\\text{V}$.\n- **Température** : $V_{oc}$ perd $0{,}33\\,\\%$ par kelvin. Une cellule à $60\\,°\\text{C}$, courante en plein été, perd $15\\,\\%$ de puissance.\n- **Froid** : par $0\\,°\\text{C}$, $V_{oc}$ monte à $47{,}6\\,\\text{V}$. C’est cette valeur qui fixe la tenue en tension des MOSFET et des condensateurs.\n\n[À retenir : le MPP bouge en permanence ; il faut un algorithme pour le suivre.]",
        ar: "### الضوء والحرارة\nتُزيح الكمّيتان MPP بشكل مختلف.\n\n- **الإشعاع**: يتناسب معه $I_{ph}$. عند $200\\,\\text{W/m}^2$ يُقسم التيار على خمسة، لكن $V_{mp}$ لا تنخفض إلا بـ $2\\,\\text{V}$.\n- **الحرارة**: تفقد $V_{oc}$ ‏$0.33\\,\\%$ لكل كلفن. خلية عند $60\\,°\\text{C}$، وهي حالة شائعة صيفاً، تفقد $15\\,\\%$ من القدرة.\n- **البرد**: عند $0\\,°\\text{C}$ تصعد $V_{oc}$ إلى $47.6\\,\\text{V}$. هذه القيمة هي التي تحدّد تحمّل الجهد في MOSFET والمكثّفات.\n\n[للتذكّر : تتحرّك MPP باستمرار؛ يلزم خوارزمية لتتبّعها.]",
        en: "### Light and heat\nThe two quantities move the MPP differently.\n\n- **Irradiance**: $I_{ph}$ is proportional to it. At $200\\,\\text{W/m}^2$, current is divided by five, but $V_{mp}$ only drops by $2\\,\\text{V}$.\n- **Temperature**: $V_{oc}$ loses $0.33\\,\\%$ per kelvin. A cell at $60\\,°\\text{C}$, common in summer, loses $15\\,\\%$ of its power.\n- **Cold**: at $0\\,°\\text{C}$, $V_{oc}$ rises to $47.6\\,\\text{V}$. This value sets the voltage rating of the MOSFETs and capacitors.\n\n[Key point : the MPP moves all the time; an algorithm is needed to follow it.]",
      },
    ],
    formula: '$P_{mp} = V_{mp}\\,I_{mp}, \\qquad V_{oc}(T) = V_{oc,25}\\,(1 - 0{,}0033\\,\\Delta T)$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mp1-mpp',
        pageRef: 'Ex. 1.1',
        title: t('Plein soleil : 195 W', 'شمس كاملة: 195 W', 'Full Sun: 195 W'),
        summary: t(
          'À $1000\\,\\text{W/m}^2$ et $25\\,°\\text{C}$, le sommet de la courbe P-V est à $35{,}9\\,\\text{V}$ : $195\\,\\text{W}$.',
          'عند $1000\\,\\text{W/m}^2$ و$25\\,°\\text{C}$ تقع قمّة منحنى P-V عند $35.9\\,\\text{V}$: ‏$195\\,\\text{W}$.',
          'At $1000\\,\\text{W/m}^2$ and $25\\,°\\text{C}$, the top of the P-V curve is at $35.9\\,\\text{V}$: $195\\,\\text{W}$.'
        ),
        howItWorks: t(
          '1. Sonde « P-V » : la courbe monte presque linéairement, culmine, puis plonge vers $V_{oc} = 44\\,\\text{V}$.\n2. $35{,}9 \\times 5{,}44 = 195\\,\\text{W}$ ; facteur de forme $195 / (44 \\times 5{,}8) = 0{,}77$.\n3. Le trait orange marque le point où le chargeur maintient le panneau : il est sur le sommet.',
          '1. مسبار «P-V»: يصعد المنحنى خطّياً تقريباً ثم يبلغ ذروته ثم يهوي نحو $V_{oc} = 44\\,\\text{V}$.\n2. ‏$35.9 \\times 5.44 = 195\\,\\text{W}$؛ معامل الشكل $195 / (44 \\times 5.8) = 0.77$.\n3. يدلّ الخط البرتقالي على النقطة التي يُبقي فيها الشاحن اللوح: إنها على القمّة.',
          '1. “P-V” probe: the curve rises almost linearly, peaks, then plunges toward $V_{oc} = 44\\,\\text{V}$.\n2. $35.9 \\times 5.44 = 195\\,\\text{W}$; fill factor $195 / (44 \\times 5.8) = 0.77$.\n3. The orange line marks where the charger holds the panel: right on the peak.'
        ),
        components: ['2 × panneau 100 W', '72 cellules'],
      },
      {
        id: 'mp1-hot',
        pageRef: 'Ex. 1.2',
        title: t('Cellules à 60 °C : −15 %', 'خلايا عند 60 °C: ‏−15 %', 'Cells at 60 °C: −15 %'),
        summary: t(
          'À $60\\,°\\text{C}$, $V_{oc}$ tombe à $38{,}9\\,\\text{V}$ et le MPP à $167\\,\\text{W}$ sous $30{,}7\\,\\text{V}$.',
          'عند $60\\,°\\text{C}$ تنخفض $V_{oc}$ إلى $38.9\\,\\text{V}$ وMPP إلى $167\\,\\text{W}$ تحت $30.7\\,\\text{V}$.',
          'At $60\\,°\\text{C}$, $V_{oc}$ falls to $38.9\\,\\text{V}$ and the MPP to $167\\,\\text{W}$ at $30.7\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. $44 \\times (1 - 0{,}0033 \\times 35) = 38{,}9\\,\\text{V}$.\n2. Le courant ne gagne que $1{,}75\\,\\%$ : la perte de tension l’emporte, $167 / 195 = 0{,}855$.\n3. Le MPPT suit : le panneau passe de $35{,}9$ à $30{,}7\\,\\text{V}$ sans intervention.',
          '1. ‏$44 \\times (1 - 0.0033 \\times 35) = 38.9\\,\\text{V}$.\n2. لا يربح التيار إلا $1.75\\,\\%$: تغلب خسارة الجهد، ‏$167 / 195 = 0.855$.\n3. يتبع MPPT: ينتقل اللوح من $35.9$ إلى $30.7\\,\\text{V}$ دون تدخّل.',
          '1. $44 \\times (1 - 0.0033 \\times 35) = 38.9\\,\\text{V}$.\n2. Current only gains $1.75\\,\\%$: the voltage loss wins, $167 / 195 = 0.855$.\n3. The MPPT follows: the panel moves from $35.9$ to $30.7\\,\\text{V}$ with no intervention.'
        ),
        components: ['Capteur de température'],
      },
      {
        id: 'mp1-cloud',
        pageRef: 'Ex. 1.3',
        title: t('Nuages : 200 W/m²', 'غيوم: 200 W/m²', 'Clouds: 200 W/m²'),
        summary: t(
          'À $200\\,\\text{W/m}^2$, le MPP tombe à $36{,}9\\,\\text{W}$ : $1{,}09\\,\\text{A}$ sous $33{,}9\\,\\text{V}$.',
          'عند $200\\,\\text{W/m}^2$ تنخفض MPP إلى $36.9\\,\\text{W}$: ‏$1.09\\,\\text{A}$ تحت $33.9\\,\\text{V}$.',
          'At $200\\,\\text{W/m}^2$, the MPP drops to $36.9\\,\\text{W}$: $1.09\\,\\text{A}$ at $33.9\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Sonde « I-V » : la courbe garde la même forme, mais son palier descend à $1{,}16\\,\\text{A}$.\n2. $V_{mp}$ ne recule que de $2\\,\\text{V}$ : la tension dépend du logarithme du courant.\n3. C’est pourquoi un régulateur à tension fixe ($\\approx 80\\,\\%$ de $V_{oc}$) fonctionne déjà assez bien… tant qu’il n’y a pas d’ombrage partiel.',
          '1. مسبار «I-V»: يحافظ المنحنى على الشكل نفسه لكن هضبته تنخفض إلى $1.16\\,\\text{A}$.\n2. لا تتراجع $V_{mp}$ إلا بـ $2\\,\\text{V}$: يتعلّق الجهد بلوغاريتم التيار.\n3. لهذا يعمل منظّم بجهد ثابت (نحو $80\\,\\%$ من $V_{oc}$) جيداً إلى حدّ ما… ما دام لا يوجد تظليل جزئي.',
          '1. “I-V” probe: the curve keeps its shape, but its plateau drops to $1.16\\,\\text{A}$.\n2. $V_{mp}$ only moves back $2\\,\\text{V}$: voltage depends on the logarithm of current.\n3. That is why a fixed-voltage regulator ($\\approx 80\\,\\%$ of $V_{oc}$) already works fairly well… as long as there is no partial shading.'
        ),
        components: ['Pyranomètre'],
      },
    ],
    prediction: {
      question: t(
        'Un matin d’hiver, ensoleillé et à $0\\,°\\text{C}$. Par rapport à un après-midi d’été à $60\\,°\\text{C}$, le panneau fournit…',
        'صباح شتوي مشمس عند $0\\,°\\text{C}$. مقارنة بعصر صيفي عند $60\\,°\\text{C}$، يقدّم اللوح…',
        'A sunny winter morning at $0\\,°\\text{C}$. Compared with a summer afternoon at $60\\,°\\text{C}$, the panel delivers…'
      ),
      options: [t('moins de puissance', 'قدرة أقلّ', 'less power'), t('la même puissance', 'القدرة نفسها', 'the same power'), t('environ 30 % de plus', 'نحو 30 % أكثر', 'about 30 % more')],
      correctIndex: 2,
      explanation: t(
        'À éclairement égal, $216\\,\\text{W}$ à $0\\,°\\text{C}$ contre $167\\,\\text{W}$ à $60\\,°\\text{C}$ : $+29\\,\\%$. Les panneaux préfèrent le froid lumineux.',
        'بإشعاع متساوٍ: ‏$216\\,\\text{W}$ عند $0\\,°\\text{C}$ مقابل $167\\,\\text{W}$ عند $60\\,°\\text{C}$: ‏$+29\\,\\%$. تفضّل الألواح البرد المضيء.',
        'At equal irradiance, $216\\,\\text{W}$ at $0\\,°\\text{C}$ versus $167\\,\\text{W}$ at $60\\,°\\text{C}$: $+29\\,\\%$. Panels prefer bright cold.'
      ),
    },
    teacherNote: t(
      'Faire relever $V_{oc}$ et $I_{sc}$ au multimètre sur un vrai panneau, puis placer le MPP à $0{,}8\\,V_{oc}$ et $0{,}94\\,I_{sc}$ : l’erreur est de quelques pourcents.',
      'اجعلوا الطلبة يقيسون $V_{oc}$ و$I_{sc}$ بالمقياس المتعدّد على لوح حقيقي، ثم يضعون MPP عند $0.8\\,V_{oc}$ و$0.94\\,I_{sc}$: الخطأ بضعة في المئة.',
      'Have students read $V_{oc}$ and $I_{sc}$ with a multimeter on a real panel, then place the MPP at $0.8\\,V_{oc}$ and $0.94\\,I_{sc}$: the error is a few percent.'
    ),
  },

  // ------------------------------------------------------------------ 2 · Pourquoi un abaisseur
  {
    id: 2,
    slug: 'mppt-buck',
    pageRef: 'Cas 2 · L’abaisseur',
    title: t('MPPT contre PWM : le rôle de l’abaisseur', 'MPPT مقابل PWM: دور الخافض', 'MPPT versus PWM: the Buck’s Role'),
    subtitle: t(
      'Un régulateur PWM relie le panneau à la batterie : le panneau travaille à $13\\,\\text{V}$. Un MPPT insère un abaisseur synchrone qui laisse le panneau à $36\\,\\text{V}$ et convertit la puissance en courant de charge.',
      'يصل منظّم PWM اللوح بالبطارية: يعمل اللوح عند $13\\,\\text{V}$. أمّا MPPT فيُدرج خافضاً متزامناً يترك اللوح عند $36\\,\\text{V}$ ويحوّل القدرة إلى تيار شحن.',
      'A PWM regulator ties the panel to the battery: the panel works at $13\\,\\text{V}$. An MPPT inserts a synchronous buck that leaves the panel at $36\\,\\text{V}$ and converts the power into charge current.'
    ),
    analogyTitle: t('La boîte de vitesses', 'علبة السرعات', 'The Gearbox'),
    analogyText: t(
      'Un cycliste a son meilleur rendement à $90$ tours de pédale par minute.\n\n- Sans boîte de vitesses (PWM), la cadence est imposée par la roue : trop lente, il force et fournit peu.\n- Avec une boîte (l’abaisseur), il garde $90\\,\\text{tr/min}$ et le rapport adapte la vitesse de la roue.\n- Le rapport cyclique $D$ joue le rôle du braquet.',
      'لراكب الدرّاجة أفضل مردود عند $90$ دورة تبديل في الدقيقة.\n\n- دون علبة سرعات (PWM) تفرض العجلة الوتيرة: إن كانت بطيئة جداً يجهد ويقدّم القليل.\n- مع علبة (الخافض) يحافظ على $90\\,\\text{tr/min}$ وتكيّف النسبة سرعة العجلة.\n- تلعب نسبة الدور $D$ دور النسبة.',
      'A cyclist is most efficient at $90$ pedal rpm.\n\n- Without a gearbox (PWM), the wheel imposes the cadence: too slow, they strain and deliver little.\n- With a gearbox (the buck), they keep $90\\,\\text{rpm}$ and the ratio adapts the wheel speed.\n- The duty cycle $D$ plays the role of the gear ratio.'
    ),
    theory: [
      {
        fr: "### Le régulateur PWM\nLe plus simple des chargeurs ferme un interrupteur entre panneau et batterie. Le panneau est alors forcé à la tension de la batterie, $\\approx 12{,}8\\,\\text{V}$ :\n\n- il fournit son courant de court-circuit ou presque, $5{,}8\\,\\text{A}$ ;\n- la puissance vaut $12{,}8 \\times 5{,}8 = 74\\,\\text{W}$ sur $195\\,\\text{W}$ possibles.\n\nAvec un seul panneau $36$ cellules ($V_{mp} \\approx 18\\,\\text{V}$), la perte n’est que de $20$ à $30\\,\\%$. Avec deux panneaux en série, elle dépasse $60\\,\\%$.\n\n[À retenir : PWM pour un petit panneau adapté à la batterie ; MPPT dès que les tensions diffèrent.]",
        ar: "### منظّم PWM\nأبسط الشواحن يغلق قاطعاً بين اللوح والبطارية. يُجبر اللوح حينها على جهد البطارية $\\approx 12.8\\,\\text{V}$:\n\n- يقدّم تيار القصر أو ما يقاربه، ‏$5.8\\,\\text{A}$؛\n- القدرة $12.8 \\times 5.8 = 74\\,\\text{W}$ من $195\\,\\text{W}$ ممكنة.\n\nمع لوح واحد بـ $36$ خلية ($V_{mp} \\approx 18\\,\\text{V}$) لا تتجاوز الخسارة $20$ إلى $30\\,\\%$. ومع لوحين على التسلسل تتجاوز $60\\,\\%$.\n\n[للتذكّر : PWM للوح صغير ملائم للبطارية؛ وMPPT ما إن تختلف الجهود.]",
        en: "### The PWM regulator\nThe simplest charger closes a switch between panel and battery. The panel is then forced to battery voltage, $\\approx 12.8\\,\\text{V}$:\n\n- it delivers its short-circuit current or close to it, $5.8\\,\\text{A}$;\n- the power is $12.8 \\times 5.8 = 74\\,\\text{W}$ out of $195\\,\\text{W}$ possible.\n\nWith a single 36-cell panel ($V_{mp} \\approx 18\\,\\text{V}$), the loss is only $20$ to $30\\,\\%$. With two panels in series, it exceeds $60\\,\\%$.\n\n[Key point : PWM for a small panel matched to the battery; MPPT as soon as the voltages differ.]",
      },
      {
        fr: "### L’abaisseur synchrone\nQ1 (haut) et Q2 (bas), deux IRF3205, hachent la tension du panneau à $40\\,\\text{kHz}$ ; l’inductance de $47\\,\\mu\\text{H}$ lisse le courant vers la batterie.\n\n$V_{bat} = D \\cdot V_{pv}, \\qquad I_{bat} \\approx \\dfrac{\\eta \\, P_{pv}}{V_{bat}}$\n\n- En imposant $D$, le microcontrôleur impose la tension du panneau : $V_{pv} = V_{bat} / D$.\n- Le courant de charge dépasse le courant du panneau : $14{,}5\\,\\text{A}$ pour $5{,}46\\,\\text{A}$.\n- L’ondulation de l’inductance vaut $\\Delta I = V_{bat}(1 - D) / (L f_{sw})$.\n\n[À retenir : un abaisseur est un transformateur continu ; le MPPT règle son « rapport ».]",
        ar: "### الخافض المتزامن\nيقطّع Q1 (علوي) وQ2 (سفلي)، وهما IRF3205، جهد اللوح عند $40\\,\\text{kHz}$؛ وتُنعّم الوشيعة $47\\,\\mu\\text{H}$ التيار نحو البطارية.\n\n$V_{bat} = D \\cdot V_{pv}, \\qquad I_{bat} \\approx \\dfrac{\\eta \\, P_{pv}}{V_{bat}}$\n\n- بفرض $D$ يفرض المتحكّم جهد اللوح: ‏$V_{pv} = V_{bat} / D$.\n- يتجاوز تيار الشحن تيار اللوح: ‏$14.5\\,\\text{A}$ مقابل $5.46\\,\\text{A}$.\n- تموّج الوشيعة $\\Delta I = V_{bat}(1 - D) / (L f_{sw})$.\n\n[للتذكّر : الخافض محوّل للتيار المستمر؛ يضبط MPPT «نسبته».]",
        en: "### The synchronous buck\nQ1 (high) and Q2 (low), two IRF3205s, chop the panel voltage at $40\\,\\text{kHz}$; the $47\\,\\mu\\text{H}$ inductor smooths the current to the battery.\n\n$V_{bat} = D \\cdot V_{pv}, \\qquad I_{bat} \\approx \\dfrac{\\eta \\, P_{pv}}{V_{bat}}$\n\n- By setting $D$, the microcontroller sets the panel voltage: $V_{pv} = V_{bat} / D$.\n- Charge current exceeds panel current: $14.5\\,\\text{A}$ for $5.46\\,\\text{A}$.\n- Inductor ripple is $\\Delta I = V_{bat}(1 - D) / (L f_{sw})$.\n\n[Key point : a buck is a DC transformer; the MPPT sets its “ratio”.]",
      },
    ],
    formula: '$V_{pv} = \\dfrac{V_{bat}}{D}, \\qquad \\Delta I = \\dfrac{V_{bat}(1-D)}{L\\,f_{sw}}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mp2-pwm',
        pageRef: 'Ex. 2.1',
        title: t('Régulateur PWM : 74 W', 'منظّم PWM: ‏74 W', 'PWM Regulator: 74 W'),
        summary: t(
          'Panneau relié à la batterie : $12{,}8\\,\\text{V}$, $5{,}8\\,\\text{A}$, $74\\,\\text{W}$. Le MPPT en tirerait $189\\,\\text{W}$ en sortie.',
          'لوح موصول بالبطارية: ‏$12.8\\,\\text{V}$ و$5.8\\,\\text{A}$ و$74\\,\\text{W}$. يستخرج MPPT ‏$189\\,\\text{W}$ في المخرج.',
          'Panel tied to the battery: $12.8\\,\\text{V}$, $5.8\\,\\text{A}$, $74\\,\\text{W}$. The MPPT would get $189\\,\\text{W}$ out.'
        ),
        howItWorks: t(
          '1. Sonde « P-V » : le trait orange est tout à gauche, sur la partie montante de la courbe.\n2. Rendement du « convertisseur » : $99\\,\\%$… mais il ne récupère que $38\\,\\%$ du MPP.\n3. Passer en algorithme « P&O » : $+155\\,\\%$ de courant de charge.',
          '1. مسبار «P-V»: الخط البرتقالي في أقصى اليسار على الجزء الصاعد من المنحنى.\n2. مردود «المحوّل»: ‏$99\\,\\%$… لكنه لا يسترجع إلا $38\\,\\%$ من MPP.\n3. انتقلوا إلى خوارزمية «P&O»: ‏$+155\\,\\%$ من تيار الشحن.',
          '1. “P-V” probe: the orange line is far left, on the rising part of the curve.\n2. “Converter” efficiency: $99\\,\\%$… but it only recovers $38\\,\\%$ of the MPP.\n3. Switch to the “P&O” algorithm: $+155\\,\\%$ charge current.'
        ),
        components: ['Interrupteur MOSFET'],
      },
      {
        id: 'mp2-buck',
        pageRef: 'Ex. 2.2',
        title: t('D = 36 % : 14,5 A de charge', 'D = 36 %: شحن 14.5 A', 'D = 36 %: 14.5 A of Charge'),
        summary: t(
          'L’abaisseur tient le panneau à $35{,}8\\,\\text{V}$ et pousse $14{,}5\\,\\text{A}$ dans la batterie ; l’inductance ondule de $4{,}4\\,\\text{A}$.',
          'يُبقي الخافض اللوح عند $35.8\\,\\text{V}$ ويدفع $14.5\\,\\text{A}$ في البطارية؛ وتتموّج الوشيعة بـ $4.4\\,\\text{A}$.',
          'The buck holds the panel at $35.8\\,\\text{V}$ and pushes $14.5\\,\\text{A}$ into the battery; the inductor ripples by $4.4\\,\\text{A}$.'
        ),
        howItWorks: t(
          '1. $D = 13{,}03 / 35{,}8 = 0{,}364$.\n2. Sonde « Découpage » : $v_{sw}$ saute entre $0$ et $35{,}8\\,\\text{V}$ ; $i_L$ forme un triangle autour de $14{,}5\\,\\text{A}$.\n3. $\\Delta I = 13{,}03 \\times 0{,}636 / (47\\,\\mu\\text{H} \\times 40\\,\\text{kHz}) = 4{,}4\\,\\text{A}$.',
          '1. ‏$D = 13.03 / 35.8 = 0.364$.\n2. مسبار «التقطيع»: يقفز $v_{sw}$ بين $0$ و$35.8\\,\\text{V}$؛ ويرسم $i_L$ مثلّثاً حول $14.5\\,\\text{A}$.\n3. ‏$\\Delta I = 13.03 \\times 0.636 / (47\\,\\mu\\text{H} \\times 40\\,\\text{kHz}) = 4.4\\,\\text{A}$.',
          '1. $D = 13.03 / 35.8 = 0.364$.\n2. “Switching” probe: $v_{sw}$ jumps between $0$ and $35.8\\,\\text{V}$; $i_L$ forms a triangle around $14.5\\,\\text{A}$.\n3. $\\Delta I = 13.03 \\times 0.636 / (47\\,\\mu\\text{H} \\times 40\\,\\text{kHz}) = 4.4\\,\\text{A}$.'
        ),
        components: ['2 × IRF3205', 'IR2104', 'L1 47 µH'],
      },
      {
        id: 'mp2-cold',
        pageRef: 'Ex. 2.3',
        title: t('Froid : 47,6 V à vide', 'برد: ‏47.6 V في الفراغ', 'Cold: 47.6 V Open Circuit'),
        summary: t(
          'Par $0\\,°\\text{C}$, $V_{oc} = 47{,}6\\,\\text{V}$ et le MPP atteint $216\\,\\text{W}$ : les IRF3205 ($55\\,\\text{V}$) n’ont plus que $7\\,\\text{V}$ de marge.',
          'عند $0\\,°\\text{C}$ تكون $V_{oc} = 47.6\\,\\text{V}$ وتبلغ MPP ‏$216\\,\\text{W}$: لم يبقَ لـ IRF3205 ‏($55\\,\\text{V}$) إلا $7\\,\\text{V}$ من الهامش.',
          'At $0\\,°\\text{C}$, $V_{oc} = 47.6\\,\\text{V}$ and the MPP reaches $216\\,\\text{W}$: the IRF3205s ($55\\,\\text{V}$) have only $7\\,\\text{V}$ of margin left.'
        ),
        howItWorks: t(
          '1. Au réveil, le convertisseur est arrêté : le panneau est à $V_{oc}$, et Q1 voit toute cette tension.\n2. Par $-10\\,°\\text{C}$, on dépasserait $49\\,\\text{V}$ ; avec les surtensions de commutation, $55\\,\\text{V}$ devient serré.\n3. Règle de conception : $V_{DS} \\ge 1{,}25 \\times V_{oc}$ au froid extrême. Trois panneaux en série exigeraient des MOSFET de $100\\,\\text{V}$.',
          '1. عند الاستيقاظ يكون المحوّل متوقّفاً: اللوح عند $V_{oc}$ ويرى Q1 كلّ هذا الجهد.\n2. عند $-10\\,°\\text{C}$ نتجاوز $49\\,\\text{V}$؛ ومع فوق جهود التبديل يصير $55\\,\\text{V}$ ضيّقاً.\n3. قاعدة التصميم: ‏$V_{DS} \\ge 1.25 \\times V_{oc}$ في البرد الأقصى. ثلاثة ألواح على التسلسل تتطلّب MOSFET بـ $100\\,\\text{V}$.',
          '1. At wake-up, the converter is off: the panel sits at $V_{oc}$, and Q1 sees all of it.\n2. At $-10\\,°\\text{C}$, it would exceed $49\\,\\text{V}$; with switching overshoot, $55\\,\\text{V}$ gets tight.\n3. Design rule: $V_{DS} \\ge 1.25 \\times V_{oc}$ at the coldest. Three panels in series would need $100\\,\\text{V}$ MOSFETs.'
        ),
        components: ['IRF3205 55 V'],
      },
    ],
    prediction: {
      question: t(
        'Avec un seul panneau $36$ cellules ($V_{mp} = 18\\,\\text{V}$), le gain d’un MPPT sur un PWM est…',
        'مع لوح واحد بـ $36$ خلية ($V_{mp} = 18\\,\\text{V}$)، ربح MPPT على PWM…',
        'With a single 36-cell panel ($V_{mp} = 18\\,\\text{V}$), the gain of an MPPT over a PWM regulator is…'
      ),
      options: [t('nul', 'معدوم', 'zero'), t('de l’ordre de 20 à 30 %', 'من رتبة 20 إلى 30 %', 'around 20 to 30 %'), t('plus de 150 %', 'أكثر من 150 %', 'more than 150 %')],
      correctIndex: 1,
      explanation: t(
        'Le PWM tire le panneau à $\\approx 13\\,\\text{V}$ au lieu de $18\\,\\text{V}$ : il perd $\\approx 1 - 13/18 = 28\\,\\%$, moins les pertes du MPPT. Le gain de $155\\,\\%$ ne vaut que pour deux panneaux en série.',
        'يسحب PWM اللوح إلى نحو $13\\,\\text{V}$ بدل $18\\,\\text{V}$: يخسر نحو $1 - 13/18 = 28\\,\\%$ ناقص ضياعات MPPT. ربح $155\\,\\%$ لا يصحّ إلا للوحين على التسلسل.',
        'PWM pulls the panel to $\\approx 13\\,\\text{V}$ instead of $18\\,\\text{V}$: it loses $\\approx 1 - 13/18 = 28\\,\\%$, minus the MPPT’s losses. The $155\\,\\%$ gain only applies to two panels in series.'
      ),
    },
    teacherNote: t(
      'Faire calculer le courant de charge à partir de la puissance, pas du courant du panneau : l’erreur « le chargeur ne peut pas donner plus que $I_{sc}$ » est fréquente.',
      'اجعلوا الطلبة يحسبون تيار الشحن انطلاقاً من القدرة لا من تيار اللوح: خطأ «لا يعطي الشاحن أكثر من $I_{sc}$» شائع.',
      'Have students compute charge current from power, not from panel current: the mistake “the charger cannot give more than $I_{sc}$” is common.'
    ),
  },

  // ------------------------------------------------------------------ 3 · Perturbe et observe
  {
    id: 3,
    slug: 'mppt-po',
    pageRef: 'Cas 3 · Perturbe et observe',
    title: t('L’algorithme « perturbe et observe »', 'خوارزمية «اضطرب وراقب»', 'The “Perturb and Observe” Algorithm'),
    subtitle: t(
      'Le microcontrôleur ne connaît pas la courbe du panneau. Toutes les $100\\,\\text{ms}$, il déplace un peu la tension et regarde si la puissance a augmenté.',
      'لا يعرف المتحكّم الدقيق منحنى اللوح. كل $100\\,\\text{ms}$ يُزيح الجهد قليلاً ويراقب هل ارتفعت القدرة.',
      'The microcontroller does not know the panel curve. Every $100\\,\\text{ms}$, it nudges the voltage a little and checks whether power went up.'
    ),
    analogyTitle: t('Le randonneur dans le brouillard', 'المتجوّل في الضباب', 'The Hiker in the Fog'),
    analogyText: t(
      'Un randonneur cherche un sommet dans le brouillard, sans carte.\n\n- Il fait un pas : s’il monte, il continue dans la même direction.\n- S’il descend, il fait demi-tour.\n- Arrivé en haut, il oscille d’un pas autour du sommet.\n- Mais s’il y a deux collines, il peut s’arrêter sur la plus petite.',
      'يبحث متجوّل عن قمّة في الضباب دون خريطة.\n\n- يخطو خطوة: إن صعد واصل في الاتجاه نفسه.\n- إن نزل استدار.\n- عند القمّة يتأرجح خطوة حولها.\n- لكن إن وُجدت تلّتان قد يتوقّف على الصغرى.',
      'A hiker looks for a summit in the fog, with no map.\n\n- They take a step: if they go up, they keep the same direction.\n- If they go down, they turn around.\n- At the top, they oscillate one step around the summit.\n- But if there are two hills, they may stop on the smaller one.'
    ),
    theory: [
      {
        fr: "### L’algorithme\nÀ chaque itération (toutes les $100\\,\\text{ms}$) :\n\n1. mesurer $V_{pv}$ et $I_{pv}$, calculer $P$ ;\n2. si $P$ a baissé depuis la dernière fois, inverser le sens ;\n3. déplacer la consigne de tension d’un pas $\\Delta V$ dans ce sens.\n\nLe chargeur démarre à $V_{oc}$ et descend vers le MPP. Une fois arrivé, il oscille entre trois points autour du sommet.\n\n[À retenir : P&O n’a besoin que de deux mesures et d’une comparaison : il tient dans n’importe quel microcontrôleur.]",
        ar: "### الخوارزمية\nعند كل تكرار (كل $100\\,\\text{ms}$):\n\n1. قياس $V_{pv}$ و$I_{pv}$ وحساب $P$؛\n2. إن انخفضت $P$ منذ المرّة السابقة، عكس الاتجاه؛\n3. إزاحة الجهد المرجعي بخطوة $\\Delta V$ في هذا الاتجاه.\n\nيبدأ الشاحن عند $V_{oc}$ وينزل نحو MPP. حين يصل يتأرجح بين ثلاث نقاط حول القمّة.\n\n[للتذكّر : لا تحتاج P&O إلا إلى قياسين ومقارنة: تتّسع لها أيّ متحكّم دقيق.]",
        en: "### The algorithm\nAt each iteration (every $100\\,\\text{ms}$):\n\n1. measure $V_{pv}$ and $I_{pv}$, compute $P$;\n2. if $P$ dropped since last time, reverse direction;\n3. move the voltage setpoint by one step $\\Delta V$ in that direction.\n\nThe charger starts at $V_{oc}$ and walks down to the MPP. Once there, it oscillates between three points around the peak.\n\n[Key point : P&O needs only two measurements and a comparison: it fits in any microcontroller.]",
      },
      {
        fr: "### Le choix du pas\nLe pas $\\Delta V$ est un compromis.\n\n- **Grand pas** : convergence rapide, mais l’oscillation permanente s’éloigne du sommet. Près du MPP, la perte varie comme $\\Delta V^2$.\n- **Petit pas** : oscillation négligeable, mais il faut longtemps pour atteindre le MPP, et un nuage qui passe déplace le sommet plus vite que l’algorithme ne le suit.\n\nAvec $44\\,\\text{V}$ à parcourir, $0{,}2\\,\\text{V}$ par pas est un bon compromis : MPP atteint en $2{,}9\\,\\text{s}$, et $99{,}98\\,\\%$ de poursuite ensuite.\n\n[À retenir : certains chargeurs adaptent le pas : grand loin du sommet, petit près de lui.]",
        ar: "### اختيار الخطوة\nالخطوة $\\Delta V$ تسوية.\n\n- **خطوة كبيرة**: تقارب سريع، لكن التأرجح الدائم يبتعد عن القمّة. قرب MPP تتغيّر الخسارة كـ $\\Delta V^2$.\n- **خطوة صغيرة**: تأرجح مهمل، لكن بلوغ MPP يستغرق وقتاً طويلاً، وسحابة عابرة تُزيح القمّة أسرع ممّا تتبعها الخوارزمية.\n\nمع $44\\,\\text{V}$ للاجتياز تكون $0.2\\,\\text{V}$ لكل خطوة تسوية جيدة: تُبلغ MPP في $2.9\\,\\text{s}$ ثم تتبّع بنسبة $99.98\\,\\%$.\n\n[للتذكّر : تكيّف بعض الشواحن الخطوة: كبيرة بعيداً عن القمّة وصغيرة قربها.]",
        en: "### Choosing the step\nThe step $\\Delta V$ is a trade-off.\n\n- **Large step**: fast convergence, but the permanent oscillation strays from the peak. Near the MPP, the loss goes as $\\Delta V^2$.\n- **Small step**: negligible oscillation, but reaching the MPP takes long, and a passing cloud moves the peak faster than the algorithm follows.\n\nWith $44\\,\\text{V}$ to cover, $0.2\\,\\text{V}$ per step is a good compromise: MPP reached in $2.9\\,\\text{s}$, then $99.98\\,\\%$ tracking.\n\n[Key point : some chargers adapt the step: large far from the peak, small near it.]",
      },
    ],
    formula: '$\\text{si } P_k < P_{k-1} : \\; s \\leftarrow -s, \\qquad V_{k+1} = V_k + s\\,\\Delta V$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mp3-po',
        pageRef: 'Ex. 3.1',
        title: t('Pas de 0,2 V : 2,9 s', 'خطوة 0.2 V: ‏2.9 s', '0.2 V Step: 2.9 s'),
        summary: t(
          'Parti de $44\\,\\text{V}$, l’algorithme atteint $97\\,\\%$ du MPP en $2{,}9\\,\\text{s}$ puis oscille autour de $35{,}8\\,\\text{V}$.',
          'انطلاقاً من $44\\,\\text{V}$ تبلغ الخوارزمية $97\\,\\%$ من MPP في $2.9\\,\\text{s}$ ثم تتأرجح حول $35.8\\,\\text{V}$.',
          'Starting from $44\\,\\text{V}$, the algorithm reaches $97\\,\\%$ of the MPP in $2.9\\,\\text{s}$, then oscillates around $35.8\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Sonde « Poursuite » : $V_{pv}$ descend en escalier de $0{,}2\\,\\text{V}$ par $100\\,\\text{ms}$.\n2. La puissance monte vite au début (pente raide près de $V_{oc}$), puis s’aplatit.\n3. Au sommet, $V_{pv}$ fait des allers-retours de $\\pm 0{,}2\\,\\text{V}$ : la perte est de $0{,}02\\,\\%$.',
          '1. مسبار «التتبّع»: تنزل $V_{pv}$ درجاً بـ $0.2\\,\\text{V}$ كل $100\\,\\text{ms}$.\n2. تصعد القدرة بسرعة في البداية (ميل حادّ قرب $V_{oc}$) ثم تتسطّح.\n3. عند القمّة تذهب $V_{pv}$ وتعود بـ $\\pm 0.2\\,\\text{V}$: الخسارة $0.02\\,\\%$.',
          '1. “Tracking” probe: $V_{pv}$ steps down by $0.2\\,\\text{V}$ every $100\\,\\text{ms}$.\n2. Power rises quickly at first (steep slope near $V_{oc}$), then flattens.\n3. At the peak, $V_{pv}$ goes back and forth by $\\pm 0.2\\,\\text{V}$: the loss is $0.02\\,\\%$.'
        ),
        components: ['MCU', 'Diviseur de tension', 'Shunt'],
      },
      {
        id: 'mp3-big',
        pageRef: 'Ex. 3.2',
        title: t('Pas de 1 V : rapide mais imprécis', 'خطوة 1 V: سريعة لكن غير دقيقة', '1 V Step: Fast but Coarse'),
        summary: t(
          'Le MPP est atteint en $0{,}5\\,\\text{s}$, mais l’oscillation coûte $0{,}3\\,\\%$ ($0{,}6\\,\\text{W}$) en permanence.',
          'تُبلغ MPP في $0.5\\,\\text{s}$ لكن التأرجح يكلّف $0.3\\,\\%$ ($0.6\\,\\text{W}$) باستمرار.',
          'The MPP is reached in $0.5\\,\\text{s}$, but the oscillation costs $0.3\\,\\%$ ($0.6\\,\\text{W}$) all the time.'
        ),
        howItWorks: t(
          '1. Cinq fois moins d’itérations pour descendre de $V_{oc}$ au MPP.\n2. Au sommet, le point saute de $\\pm 1\\,\\text{V}$ : $194{,}8\\,\\text{W}$ en moyenne au lieu de $195{,}4$.\n3. Le pas de $0{,}2\\,\\text{V}$ ne perdait que $0{,}04\\,\\text{W}$ : la perte croît beaucoup plus vite que le pas.',
          '1. تكرارات أقلّ بخمس مرّات للنزول من $V_{oc}$ إلى MPP.\n2. عند القمّة تقفز النقطة بـ $\\pm 1\\,\\text{V}$: ‏$194.8\\,\\text{W}$ في المتوسّط بدل $195.4$.\n3. لم تكن خطوة $0.2\\,\\text{V}$ تخسر إلا $0.04\\,\\text{W}$: تنمو الخسارة أسرع بكثير من الخطوة.',
          '1. Five times fewer iterations to walk from $V_{oc}$ to the MPP.\n2. At the peak, the point jumps by $\\pm 1\\,\\text{V}$: $194.8\\,\\text{W}$ on average instead of $195.4$.\n3. The $0.2\\,\\text{V}$ step only lost $0.04\\,\\text{W}$: the loss grows much faster than the step.'
        ),
        components: ['ΔV = 1 V'],
      },
      {
        id: 'mp3-small',
        pageRef: 'Ex. 3.3',
        title: t('Pas de 0,05 V : trop lent', 'خطوة 0.05 V: بطيئة جداً', '0.05 V Step: Too Slow'),
        summary: t(
          'Après $9\\,\\text{s}$, le panneau est encore à $39{,}7\\,\\text{V}$ et ne fournit que $166\\,\\text{W}$, $85\\,\\%$ du MPP.',
          'بعد $9\\,\\text{s}$ ما يزال اللوح عند $39.7\\,\\text{V}$ ولا يقدّم إلا $166\\,\\text{W}$ أي $85\\,\\%$ من MPP.',
          'After $9\\,\\text{s}$, the panel is still at $39.7\\,\\text{V}$ and delivers only $166\\,\\text{W}$, $85\\,\\%$ of the MPP.'
        ),
        howItWorks: t(
          '1. $44 - 35{,}9 = 8{,}1\\,\\text{V}$ à parcourir à $0{,}05\\,\\text{V}$ par $100\\,\\text{ms}$ : $16\\,\\text{s}$.\n2. Un matin nuageux, l’éclairement change en quelques secondes : l’algorithme ne rattrape jamais le sommet.\n3. Un pas adaptatif ($\\Delta V \\propto |dP/dV|$) combine vitesse et précision.',
          '1. ‏$44 - 35.9 = 8.1\\,\\text{V}$ للاجتياز بـ $0.05\\,\\text{V}$ كل $100\\,\\text{ms}$: ‏$16\\,\\text{s}$.\n2. في صباح غائم يتغيّر الإشعاع في بضع ثوانٍ: لا تلحق الخوارزمية بالقمّة أبداً.\n3. تجمع خطوة متكيّفة ($\\Delta V \\propto |dP/dV|$) بين السرعة والدقّة.',
          '1. $44 - 35.9 = 8.1\\,\\text{V}$ to cover at $0.05\\,\\text{V}$ per $100\\,\\text{ms}$: $16\\,\\text{s}$.\n2. On a cloudy morning, irradiance changes within seconds: the algorithm never catches the peak.\n3. An adaptive step ($\\Delta V \\propto |dP/dV|$) combines speed and accuracy.'
        ),
        components: ['ΔV = 0,05 V'],
      },
    ],
    prediction: {
      question: t(
        'On divise le pas P&O par deux. La perte d’oscillation au sommet est divisée par…',
        'نقسم خطوة P&O على اثنين. تُقسم خسارة التأرجح عند القمّة على…',
        'The P&O step is halved. The oscillation loss at the peak is divided by…'
      ),
      options: [t('2', '2', '2'), t('4', '4', '4'), t('elle ne change pas', 'لا تتغيّر', 'it does not change')],
      correctIndex: 1,
      explanation: t(
        'Près du sommet, $P(V) \\approx P_{mp} - k (V - V_{mp})^2$ : l’écart de puissance varie comme le carré de l’écart de tension. Pas divisé par 2, perte divisée par 4.',
        'قرب القمّة $P(V) \\approx P_{mp} - k (V - V_{mp})^2$: يتغيّر فرق القدرة كمربّع فرق الجهد. الخطوة مقسومة على 2، والخسارة على 4.',
        'Near the peak, $P(V) \\approx P_{mp} - k (V - V_{mp})^2$: the power error goes as the square of the voltage error. Step halved, loss divided by 4.'
      ),
    },
    teacherNote: t(
      'Faire dérouler l’algorithme à la main sur la courbe P-V imprimée, avec trois pas différents : la notion de compromis devient évidente.',
      'اجعلوا الطلبة ينفّذون الخوارزمية يدوياً على منحنى P-V مطبوع بثلاث خطوات مختلفة: تصير فكرة التسوية بديهية.',
      'Have students run the algorithm by hand on a printed P-V curve with three different steps: the idea of a trade-off becomes obvious.'
    ),
  },

  // ------------------------------------------------------------------ 4 · Charge et pertes
  {
    id: 4,
    slug: 'mppt-charge',
    pageRef: 'Cas 4 · Charge et pertes',
    title: t('Pertes, régulation de charge et petit matin', 'الضياعات وتنظيم الشحن والصباح الباكر', 'Losses, Charge Regulation and Dawn'),
    subtitle: t(
      'Un chargeur ne poursuit pas le MPP à tout prix : il doit protéger la batterie à $14{,}4\\,\\text{V}$, et son propre rendement s’effondre quand il y a peu de lumière.',
      'لا يتتبّع الشاحن MPP بأيّ ثمن: يجب أن يحمي البطارية عند $14.4\\,\\text{V}$، ومردوده نفسه ينهار حين يكون الضوء قليلاً.',
      'A charger does not chase the MPP at all costs: it must protect the battery at $14.4\\,\\text{V}$, and its own efficiency collapses when light is scarce.'
    ),
    analogyTitle: t('Le réservoir presque plein', 'الخزّان شبه الممتلئ', 'The Nearly Full Tank'),
    analogyText: t(
      'On remplit un réservoir avec une pompe.\n\n- Tant qu’il est vide, on pompe à fond.\n- Près du bord, on ralentit pour ne pas déborder, même si la pompe pourrait donner plus.\n- Et une pompe a un coût fixe : pour un filet d’eau, elle consomme presque autant qu’elle fournit.',
      'نملأ خزّاناً بمضخّة.\n\n- ما دام فارغاً نضخّ بأقصى قوّة.\n- قرب الحافة نبطئ كي لا يفيض، حتى لو استطاعت المضخّة إعطاء المزيد.\n- وللمضخّة كلفة ثابتة: لخيط ماء تستهلك تقريباً بقدر ما تقدّم.',
      'A tank is filled with a pump.\n\n- While it is empty, you pump flat out.\n- Near the brim, you slow down so it does not overflow, even if the pump could give more.\n- And a pump has a fixed cost: for a trickle, it uses almost as much as it delivers.'
    ),
    theory: [
      {
        fr: "### Le bilan des pertes\nÀ $195\\,\\text{W}$ et $14{,}5\\,\\text{A}$ de charge, le convertisseur perd $6{,}7\\,\\text{W}$ :\n\n- conduction des deux IRF3205 : $I^2 R_{DS(on)} = 1{,}9\\,\\text{W}$ ;\n- commutation de Q1 : $\\tfrac{1}{2} V I \\, t_{sw} \\cdot 2 f_{sw} = 1{,}2\\,\\text{W}$ ;\n- cuivre de l’inductance ($15\\,\\text{m}\\Omega$) : $3{,}2\\,\\text{W}$, le premier poste ;\n- microcontrôleur et pilote : $0{,}35\\,\\text{W}$.\n\nRendement : $96{,}6\\,\\%$. Le courant de charge élevé, côté $12\\,\\text{V}$, fait de l’inductance la pièce la plus chaude.\n\n[À retenir : dans un abaisseur à forte réduction, c’est le côté basse tension qui concentre les pertes.]",
        ar: "### حصيلة الضياعات\nعند $195\\,\\text{W}$ وشحن $14.5\\,\\text{A}$ يخسر المحوّل $6.7\\,\\text{W}$:\n\n- توصيل IRF3205 الاثنين: ‏$I^2 R_{DS(on)} = 1.9\\,\\text{W}$؛\n- تبديل Q1: ‏$\\tfrac{1}{2} V I \\, t_{sw} \\cdot 2 f_{sw} = 1.2\\,\\text{W}$؛\n- نحاس الوشيعة ($15\\,\\text{m}\\Omega$): ‏$3.2\\,\\text{W}$، البند الأوّل؛\n- المتحكّم والمشغّل: ‏$0.35\\,\\text{W}$.\n\nالمردود: ‏$96.6\\,\\%$. يجعل تيار الشحن المرتفع في جهة $12\\,\\text{V}$ الوشيعة أسخن قطعة.\n\n[للتذكّر : في خافض بتخفيض كبير تتركّز الضياعات في جهة الجهد المنخفض.]",
        en: "### The loss budget\nAt $195\\,\\text{W}$ and $14.5\\,\\text{A}$ of charge, the converter loses $6.7\\,\\text{W}$:\n\n- conduction of the two IRF3205s: $I^2 R_{DS(on)} = 1.9\\,\\text{W}$;\n- Q1 switching: $\\tfrac{1}{2} V I \\, t_{sw} \\cdot 2 f_{sw} = 1.2\\,\\text{W}$;\n- inductor copper ($15\\,\\text{m}\\Omega$): $3.2\\,\\text{W}$, the largest item;\n- microcontroller and driver: $0.35\\,\\text{W}$.\n\nEfficiency: $96.6\\,\\%$. The high charge current on the $12\\,\\text{V}$ side makes the inductor the hottest part.\n\n[Key point : in a high-ratio buck, the low-voltage side concentrates the losses.]",
      },
      {
        fr: "### La régulation de charge\nUne batterie au plomb ne doit pas dépasser $14{,}4\\,\\text{V}$ en absorption (au-delà, elle dégaze). Le chargeur limite aussi le courant à $20\\,\\text{A}$.\n\nQuand l’une des deux limites est atteinte, l’algorithme P&O est suspendu : la consigne de tension du panneau **monte**, ce qui déplace le panneau à droite du MPP et réduit la puissance. On choisit la droite car la courbe y est raide : une petite correction suffit.\n\n[À retenir : un MPPT est d’abord un chargeur ; poursuivre le MPP n’est que sa stratégie quand la batterie peut tout absorber.]",
        ar: "### تنظيم الشحن\nيجب ألّا تتجاوز بطارية الرصاص $14.4\\,\\text{V}$ في الامتصاص (وإلا أطلقت غازات). ويحدّ الشاحن أيضاً التيار عند $20\\,\\text{A}$.\n\nحين يُبلغ أحد الحدّين تُعلَّق خوارزمية P&O: **يرتفع** الجهد المرجعي للّوح، ما يزيح اللوح إلى يمين MPP ويخفّض القدرة. نختار اليمين لأنّ المنحنى حادّ هناك: يكفي تصحيح صغير.\n\n[للتذكّر : MPPT شاحن أولاً؛ وتتبّع MPP ليس إلا استراتيجيته حين تستطيع البطارية امتصاص كلّ شيء.]",
        en: "### Charge regulation\nA lead-acid battery must not exceed $14.4\\,\\text{V}$ in absorption (beyond that, it gasses). The charger also limits current to $20\\,\\text{A}$.\n\nWhen either limit is reached, the P&O algorithm is suspended: the panel voltage setpoint **rises**, which moves the panel to the right of the MPP and reduces power. The right side is chosen because the curve is steep there: a small correction is enough.\n\n[Key point : an MPPT is a charger first; tracking the MPP is only its strategy when the battery can absorb everything.]",
      },
    ],
    formula: '$\\eta = \\dfrac{P_{pv} - P_{pertes}}{P_{pv}}, \\qquad V_{bat} \\le 14{,}4\\,\\text{V}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mp4-loss',
        pageRef: 'Ex. 4.1',
        title: t('6,7 W de pertes à 195 W', 'ضياعات 6.7 W عند 195 W', '6.7 W of Losses at 195 W'),
        summary: t(
          '$195\\,\\text{W}$ entrent, $188{,}7\\,\\text{W}$ chargent la batterie : rendement $96{,}6\\,\\%$.',
          'تدخل $195\\,\\text{W}$ وتشحن $188.7\\,\\text{W}$ البطارية: المردود $96.6\\,\\%$.',
          '$195\\,\\text{W}$ in, $188.7\\,\\text{W}$ into the battery: $96.6\\,\\%$ efficiency.'
        ),
        howItWorks: t(
          '1. Courant efficace de l’inductance : $\\sqrt{14{,}5^2 + 4{,}4^2/12} = 14{,}5\\,\\text{A}$.\n2. $14{,}5^2 \\times 15\\,\\text{m}\\Omega = 3{,}2\\,\\text{W}$ : diviser sa résistance par deux gagnerait près d’un point de rendement.\n3. Les MOSFET, sur un radiateur de $6\\,\\text{K/W}$, restent à $44\\,°\\text{C}$.',
          '1. التيار الفعّال للوشيعة: ‏$\\sqrt{14.5^2 + 4.4^2/12} = 14.5\\,\\text{A}$.\n2. ‏$14.5^2 \\times 15\\,\\text{m}\\Omega = 3.2\\,\\text{W}$: قسمة مقاومتها على اثنين تربح نحو نقطة مردود.\n3. تبقى MOSFET على مشتّت $6\\,\\text{K/W}$ عند $44\\,°\\text{C}$.',
          '1. Inductor RMS current: $\\sqrt{14.5^2 + 4.4^2/12} = 14.5\\,\\text{A}$.\n2. $14.5^2 \\times 15\\,\\text{m}\\Omega = 3.2\\,\\text{W}$: halving its resistance would gain almost one point of efficiency.\n3. The MOSFETs, on a $6\\,\\text{K/W}$ heatsink, stay at $44\\,°\\text{C}$.'
        ),
        components: ['L1 47 µH / 15 mΩ', 'Radiateur 6 K/W'],
      },
      {
        id: 'mp4-abs',
        pageRef: 'Ex. 4.2',
        title: t('Batterie presque pleine : 10 A', 'بطارية شبه ممتلئة: ‏10 A', 'Nearly Full Battery: 10 A'),
        summary: t(
          'Batterie à $14{,}1\\,\\text{V}$ au repos : le chargeur limite à $14{,}4\\,\\text{V}$ et $10\\,\\text{A}$ ; le panneau remonte à $40{,}5\\,\\text{V}$ et ne donne plus que $148\\,\\text{W}$.',
          'بطارية عند $14.1\\,\\text{V}$ في الراحة: يحدّ الشاحن عند $14.4\\,\\text{V}$ و$10\\,\\text{A}$؛ يصعد اللوح إلى $40.5\\,\\text{V}$ ولا يعطي إلا $148\\,\\text{W}$.',
          'Battery at $14.1\\,\\text{V}$ at rest: the charger limits at $14.4\\,\\text{V}$ and $10\\,\\text{A}$; the panel climbs to $40.5\\,\\text{V}$ and gives only $148\\,\\text{W}$.'
        ),
        howItWorks: t(
          '1. $(14{,}4 - 14{,}1) / 0{,}03\\,\\Omega = 10\\,\\text{A}$ : c’est tout ce que la batterie accepte sous $14{,}4\\,\\text{V}$.\n2. Sonde « Poursuite » : la tension descend vers le MPP, puis remonte dès que la batterie touche $14{,}4\\,\\text{V}$.\n3. La « perte » de poursuite ($24\\,\\%$) est voulue : l’énergie restante n’a nulle part où aller.',
          '1. ‏$(14.4 - 14.1) / 0.03\\,\\Omega = 10\\,\\text{A}$: هذا كلّ ما تقبله البطارية تحت $14.4\\,\\text{V}$.\n2. مسبار «التتبّع»: ينزل الجهد نحو MPP ثم يصعد ما إن تلمس البطارية $14.4\\,\\text{V}$.\n3. «خسارة» التتبّع ($24\\,\\%$) مقصودة: لا مكان تذهب إليه الطاقة المتبقّية.',
          '1. $(14.4 - 14.1) / 0.03\\,\\Omega = 10\\,\\text{A}$: that is all the battery accepts below $14.4\\,\\text{V}$.\n2. “Tracking” probe: voltage walks down to the MPP, then climbs back as soon as the battery touches $14.4\\,\\text{V}$.\n3. The tracking “loss” ($24\\,\\%$) is intended: the remaining energy has nowhere to go.'
        ),
        components: ['Batterie plomb 12 V'],
      },
      {
        id: 'mp4-dawn',
        pageRef: 'Ex. 4.3',
        title: t('Petit matin : 88 %', 'الصباح الباكر: ‏88 %', 'Dawn: 88 %'),
        summary: t(
          'À $20\\,\\text{W/m}^2$, le panneau donne $3{,}2\\,\\text{W}$ ; les $0{,}35\\,\\text{W}$ fixes du chargeur font tomber le rendement à $88\\,\\%$.',
          'عند $20\\,\\text{W/m}^2$ يعطي اللوح $3.2\\,\\text{W}$؛ وتُسقط $0.35\\,\\text{W}$ الثابتة للشاحن المردود إلى $88\\,\\%$.',
          'At $20\\,\\text{W/m}^2$, the panel gives $3.2\\,\\text{W}$; the charger’s fixed $0.35\\,\\text{W}$ drags efficiency down to $88\\,\\%$.'
        ),
        howItWorks: t(
          '1. $V_{oc}$ vaut encore $35\\,\\text{V}$ : il y a de la tension, mais presque pas de courant ($0{,}11\\,\\text{A}$).\n2. Les pertes variables sont négligeables ; la consommation fixe domine.\n3. En dessous de $V_{bat} + 0{,}5\\,\\text{V}$ à vide, le chargeur se met en veille : inutile de dépenser plus que ce que l’on récolte.',
          '1. ما تزال $V_{oc}$ تساوي $35\\,\\text{V}$: يوجد جهد لكن لا تيار تقريباً ($0.11\\,\\text{A}$).\n2. الضياعات المتغيّرة مهملة؛ ويطغى الاستهلاك الثابت.\n3. تحت $V_{bat} + 0.5\\,\\text{V}$ في الفراغ يدخل الشاحن في الاستعداد: لا فائدة من إنفاق أكثر ممّا نحصد.',
          '1. $V_{oc}$ is still $35\\,\\text{V}$: there is voltage, but almost no current ($0.11\\,\\text{A}$).\n2. Variable losses are negligible; the fixed consumption dominates.\n3. Below $V_{bat} + 0.5\\,\\text{V}$ open circuit, the charger goes to sleep: no point spending more than is harvested.'
        ),
        components: ['Mode veille'],
      },
    ],
    prediction: {
      question: t(
        'Pourquoi le chargeur réduit-il la puissance en déplaçant le panneau à **droite** du MPP plutôt qu’à gauche ?',
        'لماذا يخفّض الشاحن القدرة بإزاحة اللوح إلى **يمين** MPP بدل يساره؟',
        'Why does the charger reduce power by moving the panel to the **right** of the MPP rather than the left?'
      ),
      options: [
        t('À droite, le courant est plus faible : moins de pertes et une pente raide', 'في اليمين التيار أضعف: ضياعات أقلّ وميل حادّ', 'On the right, current is lower: fewer losses and a steep slope'),
        t('Par habitude, cela ne change rien', 'بحكم العادة ولا يغيّر شيئاً', 'Out of habit; it makes no difference'),
        t('À gauche, le panneau serait en court-circuit', 'في اليسار يكون اللوح في قصر', 'On the left, the panel would be shorted'),
      ],
      correctIndex: 0,
      explanation: t(
        'À puissance égale, le point de droite a une tension élevée et un courant faible : moins de pertes $I^2 R$, et une petite variation de tension suffit à régler la puissance. À gauche, la courbe est plate : la régulation serait molle.',
        'بالقدرة نفسها تكون للنقطة اليمنى جهد مرتفع وتيار ضعيف: ضياعات $I^2 R$ أقلّ، ويكفي تغيّر صغير في الجهد لضبط القدرة. في اليسار المنحنى مسطّح: يكون التنظيم رخواً.',
        'At equal power, the right-hand point has high voltage and low current: fewer $I^2 R$ losses, and a small voltage change is enough to adjust the power. On the left, the curve is flat: regulation would be sluggish.'
      ),
    },
    teacherNote: t(
      'Rappeler les trois phases de charge du plomb (bulk, absorption, floating) : le MPPT ne travaille au MPP que pendant la première.',
      'ذكّروا بمراحل شحن الرصاص الثلاث (bulk وabsorption وfloating): لا يعمل MPPT عند MPP إلا خلال الأولى.',
      'Recall the three lead-acid charge stages (bulk, absorption, float): the MPPT only works at the MPP during the first one.'
    ),
  },

  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'mppt-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Ombrage, condensateur et MOSFET claqué', 'التظليل والمكثّف وMOSFET المعطوب', 'Shading, Capacitor and Blown MOSFET'),
    subtitle: t(
      'Une ombre partielle qui piège l’algorithme, un condensateur d’entrée fatigué, un MOSFET en court-circuit : trois situations où le chargeur charge mal, ou trop.',
      'ظلّ جزئي يوقع الخوارزمية في الفخّ، ومكثّف مدخل متعب، وMOSFET في قصر: ثلاث حالات يشحن فيها الشاحن بشكل سيّئ أو أكثر من اللازم.',
      'A partial shadow that traps the algorithm, a tired input capacitor, a shorted MOSFET: three situations where the charger charges badly, or too much.'
    ),
    analogyTitle: t('Les deux collines', 'التلّتان', 'The Two Hills'),
    analogyText: t(
      'Retour au randonneur dans le brouillard.\n\n- Une ombre crée une seconde colline : il s’arrête sur la première qu’il rencontre, même si elle est petite.\n- Un sol mou (le condensateur) le fait tanguer autour du sommet.\n- Un pont cassé (le MOSFET) le force à rester au fond de la vallée.',
      'نعود إلى المتجوّل في الضباب.\n\n- يخلق ظلّ تلّة ثانية: يتوقّف على أوّل تلّة يصادفها ولو كانت صغيرة.\n- أرض رخوة (المكثّف) تجعله يتمايل حول القمّة.\n- جسر مكسور (MOSFET) يجبره على البقاء في قاع الوادي.',
      'Back to the hiker in the fog.\n\n- A shadow creates a second hill: they stop on the first one they meet, even if it is small.\n- Soft ground (the capacitor) makes them sway around the summit.\n- A broken bridge (the MOSFET) forces them to stay at the bottom of the valley.'
    ),
    theory: [
      {
        fr: "### Ombrage partiel et diodes de dérivation\nChaque panneau contient deux chaînes de $18$ cellules, chacune protégée par une diode de dérivation.\n\n- Si une chaîne est à l’ombre, elle ne peut plus porter le courant des autres. Sans diode, elle serait polarisée en inverse et chaufferait (point chaud).\n- La diode conduit et court-circuite la chaîne ombrée : on perd ses $\\approx 10\\,\\text{V}$, mais le courant continue.\n- La courbe P-V présente alors **deux bosses** : une à forte tension et faible courant (toutes les chaînes, courant de la chaîne ombrée), une à tension plus basse et plein courant (chaîne ombrée court-circuitée).\n\nP&O, parti de $V_{oc}$, s’arrête sur la première bosse. Un **balayage** périodique de toute la plage trouve le maximum global.\n\n[À retenir : avec ombrage, la courbe n’a plus un seul sommet ; P&O seul ne suffit plus.]",
        ar: "### التظليل الجزئي ودايودات التحويل\nيحتوي كل لوح على سلسلتين من $18$ خلية، كلّ منهما محميّة بدايود تحويل.\n\n- إن كانت سلسلة في الظلّ لم تعد تستطيع حمل تيار الأخريات. دون دايود تُستقطب عكسياً وتسخن (نقطة ساخنة).\n- يوصل الدايود ويقصر السلسلة المظلّلة: نخسر نحو $10\\,\\text{V}$ لكن التيار يستمرّ.\n- يصير لمنحنى P-V **سنامان**: واحد بجهد مرتفع وتيار ضعيف (كل السلاسل بتيار السلسلة المظلّلة)، وآخر بجهد أقلّ وتيار كامل (السلسلة المظلّلة مقصورة).\n\nتتوقّف P&O المنطلقة من $V_{oc}$ عند السنام الأول. أمّا **المسح** الدوري لكامل المجال فيجد القيمة القصوى الشاملة.\n\n[للتذكّر : مع التظليل لا يبقى للمنحنى قمّة واحدة؛ ولا تكفي P&O وحدها.]",
        en: "### Partial shading and bypass diodes\nEach panel contains two strings of $18$ cells, each protected by a bypass diode.\n\n- If one string is shaded, it can no longer carry the others’ current. Without a diode, it would be reverse-biased and heat up (hot spot).\n- The diode conducts and shorts the shaded string: its $\\approx 10\\,\\text{V}$ is lost, but current keeps flowing.\n- The P-V curve then has **two humps**: one at high voltage and low current (all strings, at the shaded string’s current), one at lower voltage and full current (shaded string bypassed).\n\nP&O, starting from $V_{oc}$, stops on the first hump. A periodic **sweep** of the whole range finds the global maximum.\n\n[Key point : with shading, the curve no longer has a single peak; P&O alone is no longer enough.]",
      },
      {
        fr: "### Condensateur d’entrée et MOSFET claqué\nLe condensateur d’entrée ($3 \\times 470\\,\\mu\\text{F}$) fournit le courant haché de Q1 : $I \\sqrt{D(1-D)} = 7\\,\\text{A}$ efficaces. Desséché, son ESR monte à $0{,}5\\,\\Omega$ :\n\n- la tension du panneau ondule de plusieurs volts à $40\\,\\text{kHz}$ ;\n- le panneau quitte son sommet pendant une partie de chaque période ;\n- le condensateur dissipe plus de $20\\,\\text{W}$ et finit par gonfler.\n\nUn MOSFET Q1 en court-circuit relie le panneau directement à la batterie : le chargeur devient un régulateur PWM… **sans interrupteur**. Plus de MPPT, et plus aucun moyen d’arrêter la charge à $14{,}4\\,\\text{V}$.\n\n[À retenir : un MOSFET haut claqué est la panne la plus dangereuse : elle surcharge la batterie en silence.]",
        ar: "### مكثّف المدخل وMOSFET المعطوب\nيقدّم مكثّف المدخل ($3 \\times 470\\,\\mu\\text{F}$) التيار المقطّع لـ Q1: ‏$I \\sqrt{D(1-D)} = 7\\,\\text{A}$ فعّالة. حين يجفّ ترتفع ESR إلى $0.5\\,\\Omega$:\n\n- يتموّج جهد اللوح ببضعة فولطات عند $40\\,\\text{kHz}$؛\n- يغادر اللوح قمّته خلال جزء من كل دور؛\n- يبدّد المكثّف أكثر من $20\\,\\text{W}$ وينتفخ في النهاية.\n\nيصل MOSFET ‏Q1 في قصر اللوحَ مباشرة بالبطارية: يصير الشاحن منظّم PWM… **دون قاطع**. لا MPPT بعد الآن، ولا وسيلة لإيقاف الشحن عند $14.4\\,\\text{V}$.\n\n[للتذكّر : MOSFET علوي معطوب أخطر الأعطال: يُفرط في شحن البطارية بصمت.]",
        en: "### Input capacitor and blown MOSFET\nThe input capacitor ($3 \\times 470\\,\\mu\\text{F}$) supplies Q1’s chopped current: $I \\sqrt{D(1-D)} = 7\\,\\text{A}$ RMS. Dried out, its ESR rises to $0.5\\,\\Omega$:\n\n- the panel voltage ripples by several volts at $40\\,\\text{kHz}$;\n- the panel leaves its peak for part of every period;\n- the capacitor dissipates over $20\\,\\text{W}$ and ends up bulging.\n\nA shorted Q1 ties the panel straight to the battery: the charger becomes a PWM regulator… **with no switch**. No more MPPT, and no way left to stop charging at $14.4\\,\\text{V}$.\n\n[Key point : a blown high-side MOSFET is the most dangerous fault: it overcharges the battery silently.]",
      },
    ],
    formula: '$I_{C,in} = I_{bat}\\sqrt{D(1-D)}, \\qquad \\Delta V_{pv} \\approx I_{bat}\\,(ESR \\parallel r_{pv})$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mp5-shade',
        pageRef: 'Ex. 5.1',
        title: t('Ombre sur une chaîne : 57 W au lieu de 142 W', 'ظلّ على سلسلة: ‏57 W بدل 142 W', 'Shade on One String: 57 W Instead of 142 W'),
        summary: t(
          'Une chaîne à $25\\,\\%$ de lumière : P&O s’arrête à $39{,}8\\,\\text{V}$ ($57\\,\\text{W}$) alors que le maximum global est à $26{,}1\\,\\text{V}$ ($142\\,\\text{W}$).',
          'سلسلة عند $25\\,\\%$ من الضوء: تتوقّف P&O عند $39.8\\,\\text{V}$ ($57\\,\\text{W}$) بينما القيمة القصوى الشاملة عند $26.1\\,\\text{V}$ ($142\\,\\text{W}$).',
          'One string at $25\\,\\%$ light: P&O stops at $39.8\\,\\text{V}$ ($57\\,\\text{W}$) while the global maximum is at $26.1\\,\\text{V}$ ($142\\,\\text{W}$).'
        ),
        howItWorks: t(
          '1. Sonde « P-V » : deux bosses ; le trait orange est sur la petite, à droite.\n2. Bosse de droite : les quatre chaînes limitées à $1{,}45\\,\\text{A}$. Bosse de gauche : trois chaînes à $5{,}4\\,\\text{A}$, la quatrième dérivée.\n3. Passer l’algorithme en « Balayage » : $142\\,\\text{W}$ en $2{,}4\\,\\text{s}$. Même le régulateur PWM ($74\\,\\text{W}$) fait mieux que P&O piégé.',
          '1. مسبار «P-V»: سنامان؛ الخط البرتقالي على الصغير في اليمين.\n2. السنام الأيمن: السلاسل الأربع محدودة بـ $1.45\\,\\text{A}$. السنام الأيسر: ثلاث سلاسل عند $5.4\\,\\text{A}$ والرابعة محوَّلة.\n3. انقلوا الخوارزمية إلى «المسح»: ‏$142\\,\\text{W}$ في $2.4\\,\\text{s}$. حتى منظّم PWM ‏($74\\,\\text{W}$) أفضل من P&O العالقة.',
          '1. “P-V” probe: two humps; the orange line sits on the small one, on the right.\n2. Right hump: all four strings limited to $1.45\\,\\text{A}$. Left hump: three strings at $5.4\\,\\text{A}$, the fourth bypassed.\n3. Switch the algorithm to “Sweep”: $142\\,\\text{W}$ in $2.4\\,\\text{s}$. Even the PWM regulator ($74\\,\\text{W}$) beats trapped P&O.'
        ),
        components: ['Diode de dérivation 10SQ050', 'Balayage périodique'],
      },
      {
        id: 'mp5-esr',
        pageRef: 'Ex. 5.2',
        title: t('Condensateur d’entrée desséché', 'مكثّف مدخل جافّ', 'Dried-Out Input Capacitor'),
        summary: t(
          'ESR $0{,}5\\,\\Omega$ : le panneau ondule de $6{,}7\\,\\text{V}$, la poursuite tombe à $97{,}6\\,\\%$ et le condensateur dissipe $23\\,\\text{W}$.',
          'ESR ‏$0.5\\,\\Omega$: يتموّج اللوح بـ $6.7\\,\\text{V}$ وتنخفض فعالية التتبّع إلى $97.6\\,\\%$ ويبدّد المكثّف $23\\,\\text{W}$.',
          'ESR $0.5\\,\\Omega$: the panel ripples by $6.7\\,\\text{V}$, tracking drops to $97.6\\,\\%$ and the capacitor dissipates $23\\,\\text{W}$.'
        ),
        howItWorks: t(
          '1. Le courant haché ($14\\,\\text{A}$) se partage entre l’ESR et la résistance dynamique du panneau ($\\approx 6\\,\\Omega$) : $\\Delta V \\approx 14 \\times 0{,}46 = 6{,}5\\,\\text{V}$.\n2. Le panneau parcourt $\\pm 3{,}4\\,\\text{V}$ autour de son sommet : $4{,}6\\,\\text{W}$ perdus.\n3. $P_C = 6{,}8^2 \\times 0{,}5 = 23\\,\\text{W}$ : le condensateur ne survivra pas. Mesure : ESR-mètre, ou oscilloscope sur l’entrée.',
          '1. يتقاسم التيار المقطّع ($14\\,\\text{A}$) ESR والمقاومة الديناميكية للّوح (نحو $6\\,\\Omega$): ‏$\\Delta V \\approx 14 \\times 0.46 = 6.5\\,\\text{V}$.\n2. يجوب اللوح $\\pm 3.4\\,\\text{V}$ حول قمّته: تضيع $4.6\\,\\text{W}$.\n3. ‏$P_C = 6.8^2 \\times 0.5 = 23\\,\\text{W}$: لن يصمد المكثّف. القياس: مقياس ESR أو راسم الإشارة على المدخل.',
          '1. The chopped current ($14\\,\\text{A}$) is shared between the ESR and the panel’s dynamic resistance ($\\approx 6\\,\\Omega$): $\\Delta V \\approx 14 \\times 0.46 = 6.5\\,\\text{V}$.\n2. The panel sweeps $\\pm 3.4\\,\\text{V}$ around its peak: $4.6\\,\\text{W}$ lost.\n3. $P_C = 6.8^2 \\times 0.5 = 23\\,\\text{W}$: the capacitor will not survive. Measurement: an ESR meter, or a scope on the input.'
        ),
        components: ['3 × 470 µF / 63 V'],
      },
      {
        id: 'mp5-short',
        pageRef: 'Ex. 5.3',
        title: t('Q1 en court-circuit : surcharge', 'Q1 في قصر: شحن زائد', 'Q1 Shorted: Overcharge'),
        summary: t(
          'Batterie presque pleine ($14{,}3\\,\\text{V}$) : le panneau, relié en direct, pousse $5{,}8\\,\\text{A}$ et la batterie monte à $14{,}47\\,\\text{V}$, au-delà de la limite.',
          'بطارية شبه ممتلئة ($14.3\\,\\text{V}$): يدفع اللوح الموصول مباشرة $5.8\\,\\text{A}$ وتصعد البطارية إلى $14.47\\,\\text{V}$ فوق الحدّ.',
          'Nearly full battery ($14.3\\,\\text{V}$): the panel, connected directly, pushes $5.8\\,\\text{A}$ and the battery rises to $14.47\\,\\text{V}$, beyond the limit.'
        ),
        howItWorks: t(
          '1. Le panneau est collé à $14{,}5\\,\\text{V}$ : $84\\,\\text{W}$ sur $195\\,\\text{W}$ possibles.\n2. Le microcontrôleur voit la surtension mais ne peut plus rien couper : D n’agit plus.\n3. Diagnostic hors tension : mode diode entre l’entrée panneau et la sortie batterie, $\\approx 0\\,\\text{V}$ dans les deux sens. Une protection série (MOSFET ou relais de déconnexion) est la seule parade.',
          '1. اللوح ملتصق عند $14.5\\,\\text{V}$: ‏$84\\,\\text{W}$ من $195\\,\\text{W}$ ممكنة.\n2. يرى المتحكّم فوق الجهد لكنه لم يعد يستطيع قطع شيء: لم تعد D تؤثّر.\n3. التشخيص دون تغذية: نمط الدايود بين مدخل اللوح ومخرج البطارية $\\approx 0\\,\\text{V}$ في الاتجاهين. الحماية الوحيدة حماية تسلسلية (MOSFET أو مرحّل فصل).',
          '1. The panel is stuck at $14.5\\,\\text{V}$: $84\\,\\text{W}$ out of $195\\,\\text{W}$ possible.\n2. The microcontroller sees the overvoltage but can no longer cut anything: D has no effect.\n3. Power-off diagnosis: diode mode between panel input and battery output, $\\approx 0\\,\\text{V}$ both ways. A series protection (MOSFET or disconnect relay) is the only remedy.'
        ),
        components: ['IRF3205', 'Relais de déconnexion'],
      },
    ],
    prediction: {
      question: t(
        'Une cheminée ombre une partie du champ chaque après-midi et la production chute de moitié. Première action ?',
        'تظلّل مدخنة جزءاً من الحقل كل عصر وينخفض الإنتاج إلى النصف. الإجراء الأوّل؟',
        'A chimney shades part of the array every afternoon and output halves. First action?'
      ),
      options: [
        t('Remplacer le chargeur par un modèle plus puissant', 'استبدال الشاحن بنموذج أقوى', 'Replace the charger with a bigger one'),
        t('Activer le balayage global de la courbe P-V', 'تفعيل المسح الشامل لمنحنى P-V', 'Enable the global P-V sweep'),
        t('Ajouter un condensateur d’entrée', 'إضافة مكثّف مدخل', 'Add an input capacitor'),
      ],
      correctIndex: 1,
      explanation: t(
        'Avec une ombre, P&O se piège sur la bosse de droite. Un balayage toutes les quelques minutes retrouve le maximum global ; dans l’exemple, la puissance passe de $57$ à $142\\,\\text{W}$.',
        'مع الظلّ تقع P&O في فخّ السنام الأيمن. يجد مسح كل بضع دقائق القيمة القصوى الشاملة؛ في المثال تنتقل القدرة من $57$ إلى $142\\,\\text{W}$.',
        'With a shadow, P&O gets trapped on the right hump. A sweep every few minutes finds the global maximum again; in the example, power goes from $57$ to $142\\,\\text{W}$.'
      ),
    },
    teacherNote: t(
      'Masquer une partie d’un vrai panneau avec un carton et tracer sa courbe à la charge électronique : les deux bosses apparaissent en quelques minutes.',
      'اخفوا جزءاً من لوح حقيقي بورقة مقوّاة وارسموا منحناه بحمل إلكتروني: يظهر السنامان في بضع دقائق.',
      'Cover part of a real panel with cardboard and trace its curve with an electronic load: the two humps appear within minutes.'
    ),
  },
];
