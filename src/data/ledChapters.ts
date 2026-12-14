import { BiText, ChapterDef } from '../types';
import { createDefaultLdParams, LdSimParams } from '../utils/ledPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « driver LED à courant constant ». */
export function buildLdParams(chapterId: number, exampleId?: string): LdSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<LdSimParams> = {}) => createDefaultLdParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'ld1-vin') return d(ex, { vin: 30, probe: 'il' });
      if (ex === 'ld1-hot') return d(ex, { rth: 12, probe: 'iv' });
      return d('ld1-iv', { probe: 'iv' });
    case 2:
      if (ex === 'ld2-l22') return d(ex, { l: 22e-6, probe: 'il' });
      if (ex === 'ld2-drop') return d(ex, { vin: 9.5, probe: 'il' });
      return d('ld2-band', { probe: 'il' });
    case 3:
      if (ex === 'ld3-analog') return d(ex, { dim: 0.3, dimMode: 'analog', probe: 'il' });
      if (ex === 'ld3-deep') return d(ex, { dim: 0.05, dimMode: 'analog', probe: 'il' });
      return d('ld3-pwm', { dim: 0.3, dimMode: 'pwm', probe: 'dim' });
    case 4:
      if (ex === 'ld4-big') return d(ex, { rth: 3, probe: 'temp' });
      if (ex === 'ld4-small') return d(ex, { rth: 20, probe: 'temp' });
      return d('ld4-eff', { probe: 'temp' });
    case 5:
      if (ex === 'ld5-rs') return d(ex, { fault: 'rs-low', probe: 'il' });
      if (ex === 'ld5-sat') return d(ex, { fault: 'l-sat', probe: 'il' });
      return d('ld5-short', { fault: 'led-short', probe: 'iv' });
    default:
      return d('ld1-iv', { probe: 'iv' });
  }
}

const VARS = [
  { symbol: '$R_S$', meaning: t('Résistance de mesure du courant', 'مقاومة قياس التيار', 'Current-sense resistor'), unit: '$0{,}1\\,\\Omega$' },
  { symbol: '$I_{lo}, I_{hi}$', meaning: t('Seuils bas et haut du comparateur', 'العتبتان الدنيا والعليا للمقارن', 'Comparator low and high thresholds'), unit: '$85$ et $115\\,\\text{mV}/R_S$' },
  { symbol: '$L$', meaning: t('Inductance de lissage', 'وشيعة التنعيم', 'Smoothing inductor'), unit: '$22 \\dots 220\\,\\mu\\text{H}$' },
  { symbol: '$V_{LED}$', meaning: t('Tension de la chaîne de LED', 'جهد سلسلة الصمامات', 'LED string voltage'), unit: '$\\approx 9{,}2\\,\\text{V}$ à $1\\,\\text{A}$' },
  { symbol: '$R_{th}$', meaning: t('Résistance thermique du radiateur', 'المقاومة الحرارية للمبدّد', 'Heatsink thermal resistance'), unit: '$\\text{K/W}$' },
];

export const LD_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · La LED
  {
    id: 1,
    slug: 'led-diode',
    pageRef: 'Cas 1 · La LED',
    title: t('Pourquoi une LED se pilote en courant', 'لماذا يُقاد الصمام الضوئي بالتيار', 'Why an LED Is Driven by Current'),
    subtitle: t(
      'Trois LED blanches de puissance en série ($\\approx 10\\,\\text{W}$) sont alimentées depuis $24\\,\\text{V}$. Leur caractéristique est si raide qu’une source de tension serait inutilisable.',
      'ثلاثة صمامات ضوئية بيضاء للقدرة على التسلسل (نحو $10\\,\\text{W}$) تُغذّى من $24\\,\\text{V}$. خاصيتها حادّة إلى درجة أن مصدر جهد يصير غير صالح.',
      'Three white power LEDs in series ($\\approx 10\\,\\text{W}$) are supplied from $24\\,\\text{V}$. Their characteristic is so steep that a voltage source would be unusable.'
    ),
    analogyTitle: t('Le robinet au bord du seuil', 'الصنبور عند العتبة', 'The Tap at the Threshold'),
    analogyText: t(
      'Imaginez un réservoir dont l’eau ne déborde qu’au-dessus d’un seuil.\n\n- Sous le seuil, rien ne coule.\n- Juste au-dessus, quelques millimètres de plus font passer d’un filet à un torrent.\n- Régler la hauteur d’eau au millimètre est impossible ; il vaut mieux régler directement le débit. C’est ce que fait un driver à courant constant.',
      'تخيّلوا خزّاناً لا يفيض ماؤه إلا فوق عتبة.\n\n- تحت العتبة لا يسيل شيء.\n- فوقها مباشرة تكفي بضعة مليمترات للانتقال من خيط ماء إلى سيل.\n- يستحيل ضبط ارتفاع الماء بالمليمتر؛ الأفضل ضبط التدفّق مباشرة. هذا ما يفعله مشغّل التيار الثابت.',
      'Picture a tank whose water only spills above a threshold.\n\n- Below the threshold, nothing flows.\n- Just above it, a few more millimetres turn a trickle into a torrent.\n- Setting the water level to the millimetre is impossible; it is better to set the flow directly. That is what a constant-current driver does.'
    ),
    theory: [
      {
        fr: "### Une diode très raide\nUne LED blanche de puissance suit la loi de la diode, plus une petite résistance interne :\n\n$V = n V_T \\ln\\!\\left(1 + \\dfrac{I}{I_s}\\right) + R_d\\, I$\n\n- À $10\\,\\text{mA}$, la LED présente $2{,}67\\,\\text{V}$ ; à $1\\,\\text{A}$, $3{,}15\\,\\text{V}$.\n- Cent fois plus de courant pour $0{,}5\\,\\text{V}$ de plus : $\\pm 3\\,\\%$ de tension font varier le courant du simple au double.\n- Une simple résistance série gaspille de la puissance et laisse le courant suivre l’alimentation.\n\n[À retenir : on impose le courant, la tension s’en déduit.]",
        ar: "### دايود حادّ جداً\nيتبع الصمام الأبيض للقدرة قانون الدايود مع مقاومة داخلية صغيرة:\n\n$V = n V_T \\ln\\!\\left(1 + \\dfrac{I}{I_s}\\right) + R_d\\, I$\n\n- عند $10\\,\\text{mA}$ يُظهر الصمام $2.67\\,\\text{V}$؛ وعند $1\\,\\text{A}$ ‏$3.15\\,\\text{V}$.\n- تيار أكبر مئة مرّة مقابل $0.5\\,\\text{V}$ إضافية فقط: تغيّر الجهد بـ $\\pm 3\\,\\%$ يضاعف التيار.\n- المقاومة التسلسلية البسيطة تهدر القدرة وتترك التيار يتبع التغذية.\n\n[للتذكّر : نفرض التيار، والجهد ينتج عنه.]",
        en: "### A very steep diode\nA white power LED follows the diode law, plus a small internal resistance:\n\n$V = n V_T \\ln\\!\\left(1 + \\dfrac{I}{I_s}\\right) + R_d\\, I$\n\n- At $10\\,\\text{mA}$ the LED shows $2.67\\,\\text{V}$; at $1\\,\\text{A}$, $3.15\\,\\text{V}$.\n- A hundred times more current for only $0.5\\,\\text{V}$ more: $\\pm 3\\,\\%$ of voltage changes the current twofold.\n- A plain series resistor wastes power and lets the current follow the supply.\n\n[Key point : you impose the current; the voltage follows.]",
      },
      {
        fr: "### La chaleur fait baisser la tension\nLa tension de seuil d’une LED diminue d’environ $2\\,\\text{mV/K}$.\n\n- À $1\\,\\text{A}$ et $85\\,°\\text{C}$, une LED ne présente plus que $3{,}03\\,\\text{V}$.\n- Alimentée en tension, une LED chaude tirerait plus de courant, chaufferait davantage : c’est l’emballement thermique.\n- Avec un régulateur de courant, la tension de la chaîne descend simplement de $9{,}45\\,\\text{V}$ (froide) à $9{,}16\\,\\text{V}$ (jonction à $73\\,°\\text{C}$).\n\n[À retenir : la tension mesurée aux bornes des LED renseigne sur leur température.]",
        ar: "### الحرارة تُخفض الجهد\nينخفض جهد عتبة الصمام بنحو $2\\,\\text{mV/K}$.\n\n- عند $1\\,\\text{A}$ و$85\\,°\\text{C}$ لا يُظهر الصمام إلا $3.03\\,\\text{V}$.\n- لو غُذّي بالجهد لسحب الصمام الساخن تياراً أكبر فيسخن أكثر: إنه الانفلات الحراري.\n- مع منظّم تيار ينخفض جهد السلسلة ببساطة من $9.45\\,\\text{V}$ (باردة) إلى $9.16\\,\\text{V}$ (وصلة عند $73\\,°\\text{C}$).\n\n[للتذكّر : الجهد المقاس على أطراف الصمامات يدلّ على حرارتها.]",
        en: "### Heat lowers the voltage\nAn LED's threshold voltage falls by about $2\\,\\text{mV/K}$.\n\n- At $1\\,\\text{A}$ and $85\\,°\\text{C}$, an LED only shows $3.03\\,\\text{V}$.\n- Fed from a voltage, a hot LED would draw more current and heat further: thermal runaway.\n- With a current regulator, the string voltage simply drops from $9.45\\,\\text{V}$ (cold) to $9.16\\,\\text{V}$ (junction at $73\\,°\\text{C}$).\n\n[Key point : the voltage across the LEDs tells you their temperature.]",
      },
    ],
    formula: '$I_{LED} = \\dfrac{100\\,\\text{mV}}{R_S} = 1\\,\\text{A}, \\qquad V_{LED} \\approx 3 \\times 3{,}15\\,\\text{V}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ld1-iv',
        pageRef: 'Ex. 1.1',
        title: t('La courbe I-V de la chaîne', 'منحنى I-V للسلسلة', 'The String I-V Curve'),
        summary: t(
          'La chaîne de trois LED conduit à peine sous $8\\,\\text{V}$, puis le courant monte presque verticalement jusqu’à $1\\,\\text{A}$ vers $9{,}2\\,\\text{V}$.',
          'لا تكاد سلسلة الصمامات الثلاثة توصل تحت $8\\,\\text{V}$، ثم يصعد التيار عمودياً تقريباً حتى $1\\,\\text{A}$ نحو $9.2\\,\\text{V}$.',
          'The three-LED string barely conducts below $8\\,\\text{V}$, then current rises almost vertically to $1\\,\\text{A}$ around $9.2\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Sonde « I-V » : courbe bleue à $25\\,°\\text{C}$, courbe rouge pointillée à $85\\,°\\text{C}$, décalée de $0{,}36\\,\\text{V}$ vers la gauche.\n2. Le trait orange marque le point imposé par le régulateur : $1{,}0\\,\\text{A}$ sous $9{,}16\\,\\text{V}$.\n3. Une alimentation fixe de $9{,}45\\,\\text{V}$ donnerait $1\\,\\text{A}$ à froid… puis bien plus une fois les LED chaudes.',
          '1. مسبار «I-V»: المنحنى الأزرق عند $25\\,°\\text{C}$ والأحمر المنقّط عند $85\\,°\\text{C}$، مُزاح بـ $0.36\\,\\text{V}$ نحو اليسار.\n2. يدلّ الخط البرتقالي على النقطة التي يفرضها المنظّم: ‏$1.0\\,\\text{A}$ تحت $9.16\\,\\text{V}$.\n3. تغذية ثابتة بـ $9.45\\,\\text{V}$ تعطي $1\\,\\text{A}$ والصمامات باردة… ثم أكثر بكثير حين تسخن.',
          '1. “I-V” probe: blue curve at $25\\,°\\text{C}$, red dotted curve at $85\\,°\\text{C}$, shifted $0.36\\,\\text{V}$ to the left.\n2. The orange line marks the point imposed by the regulator: $1.0\\,\\text{A}$ at $9.16\\,\\text{V}$.\n3. A fixed $9.45\\,\\text{V}$ supply would give $1\\,\\text{A}$ cold… then much more once the LEDs are hot.'
        ),
        components: ['3 × LED blanche 3 W', 'R_S 0,1 Ω'],
      },
      {
        id: 'ld1-vin',
        pageRef: 'Ex. 1.2',
        title: t('Alimentation à 30 V : le courant ne bouge pas', 'تغذية 30 V: التيار لا يتحرّك', '30 V Supply: The Current Does Not Move'),
        summary: t(
          'De $24$ à $30\\,\\text{V}$, le courant des LED passe de $1{,}005$ à $1{,}014\\,\\text{A}$ : moins de $1\\,\\%$.',
          'من $24$ إلى $30\\,\\text{V}$ ينتقل تيار الصمامات من $1.005$ إلى $1.014\\,\\text{A}$: أقلّ من $1\\,\\%$.',
          'From $24$ to $30\\,\\text{V}$, LED current goes from $1.005$ to $1.014\\,\\text{A}$: less than $1\\,\\%$.'
        ),
        howItWorks: t(
          '1. Le régulateur mesure le courant sur $R_S$ et coupe le MOSFET dès qu’il atteint $1{,}15\\,\\text{A}$.\n2. À $30\\,\\text{V}$, le courant monte plus vite : le rapport cyclique tombe de $41$ à $33\\,\\%$.\n3. Le léger excès vient du retard du comparateur ($200\\,\\text{ns}$) : plus la pente est forte, plus le courant dépasse le seuil avant la coupure.',
          '1. يقيس المنظّم التيار على $R_S$ ويقطع MOSFET بمجرّد بلوغه $1.15\\,\\text{A}$.\n2. عند $30\\,\\text{V}$ يصعد التيار أسرع: تنخفض نسبة الدور من $41$ إلى $33\\,\\%$.\n3. الزيادة الطفيفة سببها تأخّر المقارن ($200\\,\\text{ns}$): كلّما اشتدّ الميل تجاوز التيار العتبة أكثر قبل القطع.',
          '1. The regulator measures current on $R_S$ and turns the MOSFET off as soon as it reaches $1.15\\,\\text{A}$.\n2. At $30\\,\\text{V}$, current rises faster: the duty cycle falls from $41$ to $33\\,\\%$.\n3. The slight excess comes from the comparator delay ($200\\,\\text{ns}$): the steeper the slope, the more current overshoots the threshold before turn-off.'
        ),
        components: ['Régulateur type PT4115'],
      },
      {
        id: 'ld1-hot',
        pageRef: 'Ex. 1.3',
        title: t('Radiateur trop petit : les LED à 107 °C', 'مبدّد صغير جداً: الصمامات عند 107 °C', 'Heatsink Too Small: LEDs at 107 °C'),
        summary: t(
          'Avec un radiateur de $12\\,\\text{K/W}$, la jonction monte à $107\\,°\\text{C}$ et la chaîne ne présente plus que $8{,}96\\,\\text{V}$.',
          'مع مبدّد $12\\,\\text{K/W}$ ترتفع الوصلة إلى $107\\,°\\text{C}$ ولا تُظهر السلسلة إلا $8.96\\,\\text{V}$.',
          'With a $12\\,\\text{K/W}$ heatsink, the junction reaches $107\\,°\\text{C}$ and the string only shows $8.96\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Environ $65\\,\\%$ de la puissance électrique des LED devient chaleur : $5{,}9\\,\\text{W}$ à évacuer.\n2. $25 + 5{,}9 \\times 12 = 95\\,°\\text{C}$ au radiateur, plus $12\\,\\text{K}$ entre jonction et radiateur.\n3. Le courant reste à $1{,}0\\,\\text{A}$ : sans régulation, la même LED aurait dérivé vers l’emballement.',
          '1. نحو $65\\,\\%$ من القدرة الكهربائية للصمامات تصير حرارة: ‏$5.9\\,\\text{W}$ يجب تصريفها.\n2. ‏$25 + 5.9 \\times 12 = 95\\,°\\text{C}$ عند المبدّد، يضاف إليها $12\\,\\text{K}$ بين الوصلة والمبدّد.\n3. يبقى التيار عند $1.0\\,\\text{A}$: دون تنظيم كان الصمام نفسه سينجرف نحو الانفلات.',
          '1. About $65\\,\\%$ of the LEDs\' electrical power becomes heat: $5.9\\,\\text{W}$ to remove.\n2. $25 + 5.9 \\times 12 = 95\\,°\\text{C}$ at the heatsink, plus $12\\,\\text{K}$ between junction and heatsink.\n3. Current stays at $1.0\\,\\text{A}$: without regulation, the same LED would have drifted towards runaway.'
        ),
        components: ['Radiateur aluminium'],
      },
    ],
    prediction: {
      question: t(
        'On branche les trois LED directement sur une alimentation de laboratoire réglée à $9{,}45\\,\\text{V}$ (soit $1\\,\\text{A}$ à froid). Au bout de dix minutes…',
        'نوصل الصمامات الثلاثة مباشرة بتغذية مخبرية مضبوطة على $9.45\\,\\text{V}$ (أي $1\\,\\text{A}$ والصمامات باردة). بعد عشر دقائق…',
        'The three LEDs are wired straight to a bench supply set to $9.45\\,\\text{V}$ ($1\\,\\text{A}$ when cold). After ten minutes…'
      ),
      options: [t('le courant a baissé', 'انخفض التيار', 'the current has dropped'), t('le courant n’a pas changé', 'لم يتغيّر التيار', 'the current has not changed'), t('le courant a nettement augmenté', 'ارتفع التيار بوضوح', 'the current has clearly risen')],
      correctIndex: 2,
      explanation: t(
        'En chauffant, chaque LED perd $\\approx 2\\,\\text{mV/K}$ : à tension fixe, le courant grimpe, la chaleur aussi. C’est pour cela qu’on pilote les LED en courant.',
        'حين يسخن كلّ صمام يفقد نحو $2\\,\\text{mV/K}$: عند جهد ثابت يرتفع التيار وترتفع معه الحرارة. لهذا تُقاد الصمامات بالتيار.',
        'As it heats, each LED loses $\\approx 2\\,\\text{mV/K}$: at fixed voltage, current climbs, and so does the heat. That is why LEDs are driven by current.'
      ),
    },
    teacherNote: t(
      'Tracer la courbe I-V d’une LED avec une alimentation limitée en courant et un multimètre, puis souffler de l’air chaud dessus à tension constante : le courant affiché monte visiblement.',
      'ارسموا منحنى I-V لصمام بتغذية محدودة التيار ومقياس متعدّد، ثم انفخوا عليه هواء ساخناً عند جهد ثابت: يرتفع التيار المعروض بوضوح.',
      'Plot an LED’s I-V curve with a current-limited supply and a multimeter, then blow hot air on it at constant voltage: the displayed current visibly rises.'
    ),
  },

  // ------------------------------------------------------------------ 2 · L'abaisseur à hystérésis
  {
    id: 2,
    slug: 'led-hysteretic',
    pageRef: 'Cas 2 · L’hystérésis',
    title: t('L’abaisseur à hystérésis', 'الخافض ذو التخلّف', 'The Hysteretic Buck'),
    subtitle: t(
      'Le régulateur ne calcule aucun rapport cyclique : il ferme le MOSFET quand le courant est trop bas et l’ouvre quand il est trop haut. La fréquence en découle.',
      'لا يحسب المنظّم أيّ نسبة دور: يغلق MOSFET حين يكون التيار منخفضاً جداً ويفتحه حين يكون مرتفعاً جداً. والتردد ينتج عن ذلك.',
      'The regulator computes no duty cycle: it turns the MOSFET on when current is too low and off when it is too high. The frequency follows from that.'
    ),
    analogyTitle: t('Le thermostat du courant', 'منظّم حرارة التيار', 'The Current Thermostat'),
    analogyText: t(
      'Un thermostat de radiateur allume le chauffage à $19\\,°\\text{C}$ et l’éteint à $21\\,°\\text{C}$.\n\n- La température oscille entre les deux seuils.\n- Le rythme marche/arrêt dépend du froid dehors et de la puissance du radiateur, pas du thermostat.\n- Le régulateur LED fait pareil avec le courant, entre $0{,}85$ et $1{,}15\\,\\text{A}$, des centaines de milliers de fois par seconde.',
      'يُشعل منظّم حرارة المدفأة التسخين عند $19\\,°\\text{C}$ ويطفئه عند $21\\,°\\text{C}$.\n\n- تتأرجح الحرارة بين العتبتين.\n- إيقاع التشغيل والإطفاء يتعلّق ببرودة الخارج وبقدرة المدفأة، لا بالمنظّم.\n- يفعل منظّم الصمامات الشيء نفسه مع التيار بين $0.85$ و$1.15\\,\\text{A}$، مئات آلاف المرّات في الثانية.',
      'A radiator thermostat switches heating on at $19\\,°\\text{C}$ and off at $21\\,°\\text{C}$.\n\n- Temperature swings between the two thresholds.\n- The on/off rhythm depends on how cold it is outside and on the radiator’s power, not on the thermostat.\n- The LED regulator does the same with current, between $0.85$ and $1.15\\,\\text{A}$, hundreds of thousands of times a second.'
    ),
    theory: [
      {
        fr: "### Deux pentes, deux seuils\nLa chaîne de LED, $R_S$ et $L$ sont en série entre $V_{IN}$ et le MOSFET interne ; une diode Schottky renvoie le courant vers $V_{IN}$ quand le MOSFET s’ouvre.\n\n- **MOSFET fermé** : $\\dfrac{di}{dt} = \\dfrac{V_{IN} - V_{LED} - R\\,I}{L} \\approx 206\\,\\text{mA}/\\mu\\text{s}$ à $24\\,\\text{V}$.\n- **MOSFET ouvert** : $\\dfrac{di}{dt} = -\\dfrac{V_{LED} + V_D}{L} \\approx -145\\,\\text{mA}/\\mu\\text{s}$.\n- Seuils : $85\\,\\text{mV}/R_S = 0{,}85\\,\\text{A}$ et $115\\,\\text{mV}/R_S = 1{,}15\\,\\text{A}$. Le retard de $200\\,\\text{ns}$ élargit la fourchette réelle à $0{,}82 \\dots 1{,}19\\,\\text{A}$.\n\n[À retenir : la moyenne vaut $100\\,\\text{mV}/R_S$, quelle que soit $V_{IN}$.]",
        ar: "### ميلان وعتبتان\nسلسلة الصمامات و$R_S$ و$L$ على التسلسل بين $V_{IN}$ وMOSFET الداخلي؛ ويُعيد دايود شوتكي التيار نحو $V_{IN}$ حين ينفتح MOSFET.\n\n- **MOSFET مغلق**: ‏$\\dfrac{di}{dt} = \\dfrac{V_{IN} - V_{LED} - R\\,I}{L} \\approx 206\\,\\text{mA}/\\mu\\text{s}$ عند $24\\,\\text{V}$.\n- **MOSFET مفتوح**: ‏$\\dfrac{di}{dt} = -\\dfrac{V_{LED} + V_D}{L} \\approx -145\\,\\text{mA}/\\mu\\text{s}$.\n- العتبتان: ‏$85\\,\\text{mV}/R_S = 0.85\\,\\text{A}$ و$115\\,\\text{mV}/R_S = 1.15\\,\\text{A}$. التأخّر $200\\,\\text{ns}$ يوسّع النطاق الفعلي إلى $0.82 \\dots 1.19\\,\\text{A}$.\n\n[للتذكّر : المتوسّط يساوي $100\\,\\text{mV}/R_S$ مهما كانت $V_{IN}$.]",
        en: "### Two slopes, two thresholds\nThe LED string, $R_S$ and $L$ are in series between $V_{IN}$ and the internal MOSFET; a Schottky diode returns the current to $V_{IN}$ when the MOSFET opens.\n\n- **MOSFET on**: $\\dfrac{di}{dt} = \\dfrac{V_{IN} - V_{LED} - R\\,I}{L} \\approx 206\\,\\text{mA}/\\mu\\text{s}$ at $24\\,\\text{V}$.\n- **MOSFET off**: $\\dfrac{di}{dt} = -\\dfrac{V_{LED} + V_D}{L} \\approx -145\\,\\text{mA}/\\mu\\text{s}$.\n- Thresholds: $85\\,\\text{mV}/R_S = 0.85\\,\\text{A}$ and $115\\,\\text{mV}/R_S = 1.15\\,\\text{A}$. The $200\\,\\text{ns}$ delay widens the actual band to $0.82 \\dots 1.19\\,\\text{A}$.\n\n[Key point : the average is $100\\,\\text{mV}/R_S$, whatever $V_{IN}$.]",
      },
      {
        fr: "### Une fréquence qui varie\nLa durée de chaque phase vaut $\\Delta I$ divisé par la pente :\n\n$f = \\dfrac{1}{\\Delta I \\left( \\dfrac{1}{s_{on}} + \\dfrac{1}{s_{off}} \\right)}$\n\n- Avec $68\\,\\mu\\text{H}$ à $24\\,\\text{V}$ : $233\\,\\text{kHz}$, $D = 41\\,\\%$.\n- La fréquence croît avec $V_{IN}$ ($254\\,\\text{kHz}$ à $30\\,\\text{V}$) et s’effondre quand $V_{IN}$ s’approche de $V_{LED}$ : $74\\,\\text{kHz}$ à $12\\,\\text{V}$, $40\\,\\text{kHz}$ à $11\\,\\text{V}$.\n- Sous $\\approx 10\\,\\text{V}$, le MOSFET ne s’ouvre plus jamais : le courant n’est plus régulé (décrochage).\n\n[À retenir : $L$ fixe la fréquence, $R_S$ fixe le courant.]",
        ar: "### تردد متغيّر\nمدّة كل طور تساوي $\\Delta I$ مقسوماً على الميل:\n\n$f = \\dfrac{1}{\\Delta I \\left( \\dfrac{1}{s_{on}} + \\dfrac{1}{s_{off}} \\right)}$\n\n- مع $68\\,\\mu\\text{H}$ عند $24\\,\\text{V}$: ‏$233\\,\\text{kHz}$ و$D = 41\\,\\%$.\n- يزداد التردد مع $V_{IN}$ ‏($254\\,\\text{kHz}$ عند $30\\,\\text{V}$) وينهار حين تقترب $V_{IN}$ من $V_{LED}$: ‏$74\\,\\text{kHz}$ عند $12\\,\\text{V}$ و$40\\,\\text{kHz}$ عند $11\\,\\text{V}$.\n- تحت نحو $10\\,\\text{V}$ لا ينفتح MOSFET أبداً: لم يعد التيار منظَّماً (انفلات).\n\n[للتذكّر : ‏$L$ تحدّد التردد و$R_S$ تحدّد التيار.]",
        en: "### A frequency that varies\nEach phase lasts $\\Delta I$ divided by the slope:\n\n$f = \\dfrac{1}{\\Delta I \\left( \\dfrac{1}{s_{on}} + \\dfrac{1}{s_{off}} \\right)}$\n\n- With $68\\,\\mu\\text{H}$ at $24\\,\\text{V}$: $233\\,\\text{kHz}$, $D = 41\\,\\%$.\n- Frequency rises with $V_{IN}$ ($254\\,\\text{kHz}$ at $30\\,\\text{V}$) and collapses as $V_{IN}$ approaches $V_{LED}$: $74\\,\\text{kHz}$ at $12\\,\\text{V}$, $40\\,\\text{kHz}$ at $11\\,\\text{V}$.\n- Below $\\approx 10\\,\\text{V}$, the MOSFET never opens: current is no longer regulated (dropout).\n\n[Key point : $L$ sets the frequency, $R_S$ sets the current.]",
      },
    ],
    formula: '$s_{on} = \\dfrac{V_{IN} - V_{LED}}{L}, \\quad s_{off} = -\\dfrac{V_{LED} + V_D}{L}, \\quad \\bar I = \\dfrac{100\\,\\text{mV}}{R_S}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ld2-band',
        pageRef: 'Ex. 2.1',
        title: t('Le courant dans sa fourchette', 'التيار داخل نطاقه', 'Current Inside Its Band'),
        summary: t(
          'À $24\\,\\text{V}$, le courant oscille entre $0{,}82$ et $1{,}19\\,\\text{A}$ à $233\\,\\text{kHz}$ ; moyenne $1{,}005\\,\\text{A}$.',
          'عند $24\\,\\text{V}$ يتأرجح التيار بين $0.82$ و$1.19\\,\\text{A}$ عند $233\\,\\text{kHz}$؛ المتوسّط $1.005\\,\\text{A}$.',
          'At $24\\,\\text{V}$, current swings between $0.82$ and $1.19\\,\\text{A}$ at $233\\,\\text{kHz}$; average $1.005\\,\\text{A}$.'
        ),
        howItWorks: t(
          '1. Sonde « Découpage » : le triangle bleu touche les pointillés rouge ($I_{hi}$) et vert ($I_{lo}$), puis les dépasse un peu.\n2. Le dépassement vaut pente × retard : $206\\,\\text{mA}/\\mu\\text{s} \\times 0{,}2\\,\\mu\\text{s} = 41\\,\\text{mA}$ en haut.\n3. Le nœud SW (orange) est à $\\approx 0{,}6\\,\\text{V}$ quand le MOSFET conduit et à $V_{IN} + V_D = 24{,}4\\,\\text{V}$ en roue libre.',
          '1. مسبار «التقطيع»: يلمس المثلّث الأزرق الخطّين المنقّطين الأحمر ($I_{hi}$) والأخضر ($I_{lo}$) ثم يتجاوزهما قليلاً.\n2. التجاوز يساوي الميل × التأخّر: ‏$206\\,\\text{mA}/\\mu\\text{s} \\times 0.2\\,\\mu\\text{s} = 41\\,\\text{mA}$ في الأعلى.\n3. العقدة SW (برتقالي) عند نحو $0.6\\,\\text{V}$ حين يوصل MOSFET وعند $V_{IN} + V_D = 24.4\\,\\text{V}$ في العجلة الحرّة.',
          '1. “Switching” probe: the blue triangle touches the red ($I_{hi}$) and green ($I_{lo}$) dotted lines, then slightly overshoots them.\n2. The overshoot equals slope × delay: $206\\,\\text{mA}/\\mu\\text{s} \\times 0.2\\,\\mu\\text{s} = 41\\,\\text{mA}$ at the top.\n3. The SW node (orange) sits at $\\approx 0.6\\,\\text{V}$ while the MOSFET conducts and at $V_{IN} + V_D = 24.4\\,\\text{V}$ during freewheeling.'
        ),
        components: ['L 68 µH', 'Schottky SS34'],
      },
      {
        id: 'ld2-l22',
        pageRef: 'Ex. 2.2',
        title: t('Inductance de 22 µH : 519 kHz', 'وشيعة 22 µH: ‏519 kHz', '22 µH Inductor: 519 kHz'),
        summary: t(
          'Avec trois fois moins d’inductance, la fréquence passe à $519\\,\\text{kHz}$ et la fourchette réelle s’élargit à $0{,}76 \\dots 1{,}29\\,\\text{A}$.',
          'بمحاثة أقلّ بثلاث مرّات يصير التردد $519\\,\\text{kHz}$ ويتّسع النطاق الفعلي إلى $0.76 \\dots 1.29\\,\\text{A}$.',
          'With three times less inductance, frequency rises to $519\\,\\text{kHz}$ and the actual band widens to $0.76 \\dots 1.29\\,\\text{A}$.'
        ),
        howItWorks: t(
          '1. Les pentes sont trois fois plus raides : le dépassement pendant les $200\\,\\text{ns}$ triple aussi.\n2. Les pertes de commutation suivent la fréquence : $0{,}25\\,\\text{W}$ au lieu de $0{,}11\\,\\text{W}$, rendement $89{,}8\\,\\%$.\n3. Le courant moyen dérive à $1{,}018\\,\\text{A}$ : une petite inductance dégrade la précision.',
          '1. الميلان أحدّ بثلاث مرّات: يتضاعف التجاوز خلال $200\\,\\text{ns}$ ثلاث مرّات أيضاً.\n2. ضياعات التبديل تتبع التردد: ‏$0.25\\,\\text{W}$ بدل $0.11\\,\\text{W}$، والمردود $89.8\\,\\%$.\n3. ينجرف التيار المتوسّط إلى $1.018\\,\\text{A}$: الوشيعة الصغيرة تُضعف الدقّة.',
          '1. Slopes are three times steeper: the overshoot during the $200\\,\\text{ns}$ triples too.\n2. Switching losses follow frequency: $0.25\\,\\text{W}$ instead of $0.11\\,\\text{W}$, efficiency $89.8\\,\\%$.\n3. Average current drifts to $1.018\\,\\text{A}$: a small inductor worsens accuracy.'
        ),
        components: ['L 22 µH'],
      },
      {
        id: 'ld2-drop',
        pageRef: 'Ex. 2.3',
        title: t('9,5 V : décrochage', '9,5 V: انفلات', '9.5 V: Dropout'),
        summary: t(
          'À $9{,}5\\,\\text{V}$, il ne reste pas assez de marge : le MOSFET reste fermé et le courant tombe à $0{,}66\\,\\text{A}$.',
          'عند $9.5\\,\\text{V}$ لا يبقى هامش كافٍ: يبقى MOSFET مغلقاً وينخفض التيار إلى $0.66\\,\\text{A}$.',
          'At $9.5\\,\\text{V}$ there is not enough headroom: the MOSFET stays on and current drops to $0.66\\,\\text{A}$.'
        ),
        howItWorks: t(
          '1. Le courant ne peut plus atteindre $1{,}15\\,\\text{A}$ : il se stabilise là où $V_{IN} = V_{LED}(I) + I\\,(R_S + R_{DS} + R_L)$.\n2. Avec $0{,}85\\,\\Omega$ de résistances série, il faudrait $\\approx 10\\,\\text{V}$ pour garder $1\\,\\text{A}$.\n3. Typique d’une batterie 3S Li-ion presque vide ($9\\,\\text{V}$) : la lumière baisse avec elle.',
          '1. لم يعد التيار قادراً على بلوغ $1.15\\,\\text{A}$: يستقرّ حيث $V_{IN} = V_{LED}(I) + I\\,(R_S + R_{DS} + R_L)$.\n2. مع $0.85\\,\\Omega$ من المقاومات التسلسلية يلزم نحو $10\\,\\text{V}$ للحفاظ على $1\\,\\text{A}$.\n3. حالة نموذجية لبطارية Li-ion ‏3S شبه فارغة ($9\\,\\text{V}$): ينخفض الضوء معها.',
          '1. Current can no longer reach $1.15\\,\\text{A}$: it settles where $V_{IN} = V_{LED}(I) + I\\,(R_S + R_{DS} + R_L)$.\n2. With $0.85\\,\\Omega$ of series resistance, about $10\\,\\text{V}$ is needed to keep $1\\,\\text{A}$.\n3. Typical of a nearly empty 3S Li-ion battery ($9\\,\\text{V}$): the light fades with it.'
        ),
        components: ['Batterie 3S'],
      },
    ],
    prediction: {
      question: t(
        'On remplace $R_S = 0{,}1\\,\\Omega$ par $0{,}2\\,\\Omega$. Que se passe-t-il ?',
        'نستبدل $R_S = 0.1\\,\\Omega$ بـ $0.2\\,\\Omega$. ماذا يحدث؟',
        'We replace $R_S = 0.1\\,\\Omega$ with $0.2\\,\\Omega$. What happens?'
      ),
      options: [t('Le courant double', 'يتضاعف التيار', 'Current doubles'), t('Le courant est divisé par deux', 'يُقسم التيار على اثنين', 'Current is halved'), t('Seule la fréquence change', 'يتغيّر التردد فقط', 'Only the frequency changes')],
      correctIndex: 1,
      explanation: t(
        'Les seuils sont des tensions ($85$ et $115\\,\\text{mV}$) : avec $0{,}2\\,\\Omega$, ils correspondent à $0{,}43$ et $0{,}58\\,\\text{A}$. Le courant moyen tombe à $0{,}5\\,\\text{A}$.',
        'العتبتان جهدان ($85$ و$115\\,\\text{mV}$): مع $0.2\\,\\Omega$ تقابلان $0.43$ و$0.58\\,\\text{A}$. ينخفض التيار المتوسّط إلى $0.5\\,\\text{A}$.',
        'The thresholds are voltages ($85$ and $115\\,\\text{mV}$): with $0.2\\,\\Omega$ they correspond to $0.43$ and $0.58\\,\\text{A}$. Average current drops to $0.5\\,\\text{A}$.'
      ),
    },
    teacherNote: t(
      'À l’oscilloscope, mesurer la tension aux bornes de $R_S$ (sonde différentielle ou deux voies en mode A−B) : on voit directement le triangle entre $85$ et $115\\,\\text{mV}$.',
      'بواسطة راسم الإشارة، قيسوا الجهد على أطراف $R_S$ (مسبار تفاضلي أو قناتان بوضع A−B): يظهر المثلّث مباشرة بين $85$ و$115\\,\\text{mV}$.',
      'On the oscilloscope, measure the voltage across $R_S$ (differential probe or two channels in A−B mode): the triangle between $85$ and $115\\,\\text{mV}$ shows up directly.'
    ),
  },

  // ------------------------------------------------------------------ 3 · La gradation
  {
    id: 3,
    slug: 'led-dimming',
    pageRef: 'Cas 3 · Gradation',
    title: t('Gradation PWM ou analogique', 'الإعتام بـ PWM أو تناظرياً', 'PWM or Analog Dimming'),
    subtitle: t(
      'La broche DIM permet de réduire la lumière de deux façons : hacher le courant à basse fréquence, ou abaisser les seuils du comparateur.',
      'يسمح الطرف DIM بتخفيض الضوء بطريقتين: تقطيع التيار بتردد منخفض أو خفض عتبتي المقارن.',
      'The DIM pin reduces light in two ways: chopping the current at low frequency, or lowering the comparator thresholds.'
    ),
    analogyTitle: t('Le robinet et l’interrupteur', 'الصنبور والقاطع', 'The Tap and the Switch'),
    analogyText: t(
      'Pour remplir un seau à moitié en une minute, on peut :\n\n- ouvrir le robinet en grand pendant trente secondes, puis le fermer (PWM) ;\n- ou l’ouvrir à moitié pendant une minute (analogique).\n\nLa quantité d’eau est la même, mais le débit instantané, et donc la couleur d’une LED, ne l’est pas.',
      'لملء دلو إلى النصف في دقيقة يمكن:\n\n- فتح الصنبور كاملاً ثلاثين ثانية ثم غلقه (PWM)؛\n- أو فتحه إلى النصف طوال دقيقة (تناظري).\n\nكمّية الماء نفسها، لكن التدفّق اللحظي، ومن ثمّ لون الصمام، ليس نفسه.',
      'To half-fill a bucket in one minute you can:\n\n- open the tap fully for thirty seconds, then close it (PWM);\n- or open it halfway for the whole minute (analog).\n\nThe amount of water is the same, but the instantaneous flow, and therefore an LED’s colour, is not.'
    ),
    theory: [
      {
        fr: "### Gradation PWM\nLe signal DIM ($500\\,\\text{Hz}$) autorise ou bloque le régulateur.\n\n- Pendant la conduction, le courant vaut toujours $1\\,\\text{A}$ : la couleur des LED ne change pas.\n- La moyenne suit le rapport cyclique : $30\\,\\%$ donnent $0{,}30\\,\\text{A}$.\n- À chaque front, le courant doit remonter de $0$ à $0{,}85\\,\\text{A}$ ($\\approx 4\\,\\mu\\text{s}$) : sur $2\\,\\text{ms}$, l’erreur reste négligeable.\n- $500\\,\\text{Hz}$ est invisible à l’œil, mais peut produire un effet stroboscopique sur une caméra.\n\n[À retenir : PWM = linéaire et précis jusqu’à quelques pourcents.]",
        ar: "### الإعتام بـ PWM\nتسمح إشارة DIM ‏($500\\,\\text{Hz}$) بعمل المنظّم أو تمنعه.\n\n- أثناء التوصيل يبقى التيار دائماً $1\\,\\text{A}$: لا يتغيّر لون الصمامات.\n- يتبع المتوسّط نسبة الدور: ‏$30\\,\\%$ تعطي $0.30\\,\\text{A}$.\n- عند كلّ جبهة يجب أن يصعد التيار من $0$ إلى $0.85\\,\\text{A}$ (نحو $4\\,\\mu\\text{s}$): على $2\\,\\text{ms}$ يبقى الخطأ مهملاً.\n- ‏$500\\,\\text{Hz}$ غير مرئية للعين، لكنها قد تُحدث أثراً وامضاً أمام الكاميرا.\n\n[للتذكّر : ‏PWM = خطّي ودقيق حتى بضعة في المئة.]",
        en: "### PWM dimming\nThe DIM signal ($500\\,\\text{Hz}$) enables or blocks the regulator.\n\n- While on, current is always $1\\,\\text{A}$: the LED colour does not change.\n- The average follows the duty cycle: $30\\,\\%$ gives $0.30\\,\\text{A}$.\n- At each edge, current must climb from $0$ to $0.85\\,\\text{A}$ ($\\approx 4\\,\\mu\\text{s}$): over $2\\,\\text{ms}$, the error is negligible.\n- $500\\,\\text{Hz}$ is invisible to the eye, but can cause a strobe effect on a camera.\n\n[Key point : PWM = linear and accurate down to a few percent.]",
      },
      {
        fr: "### Gradation analogique\nLes deux seuils sont multipliés par le niveau demandé.\n\n- À $30\\,\\%$ : fourchette $0{,}26 \\dots 0{,}35\\,\\text{A}$, courant réel $0{,}309\\,\\text{A}$ ($+2{,}8\\,\\%$).\n- Les LED sont plus efficaces à faible courant et plus froides : $319\\,\\text{lm}$ contre $276\\,\\text{lm}$ en PWM pour la même consigne.\n- Mais la fourchette rétrécit alors que le dépassement dû au retard reste le même : à $5\\,\\%$, l’erreur atteint $+20\\,\\%$ et la fréquence frôle $1\\,\\text{MHz}$.\n\n[À retenir : analogique = meilleur rendement lumineux, précision médiocre en bas de plage.]",
        ar: "### الإعتام التناظري\nتُضرب العتبتان في المستوى المطلوب.\n\n- عند $30\\,\\%$: النطاق $0.26 \\dots 0.35\\,\\text{A}$ والتيار الفعلي $0.309\\,\\text{A}$ ‏($+2.8\\,\\%$).\n- الصمامات أكثر فعالية عند تيار منخفض وأبرد: ‏$319\\,\\text{lm}$ مقابل $276\\,\\text{lm}$ بـ PWM للقيمة المرجعية نفسها.\n- لكن النطاق يضيق بينما يبقى التجاوز الناتج عن التأخّر نفسه: عند $5\\,\\%$ يبلغ الخطأ $+20\\,\\%$ ويقترب التردد من $1\\,\\text{MHz}$.\n\n[للتذكّر : التناظري = مردود ضوئي أفضل ودقّة ضعيفة في أسفل المدى.]",
        en: "### Analog dimming\nBoth thresholds are multiplied by the requested level.\n\n- At $30\\,\\%$: band $0.26 \\dots 0.35\\,\\text{A}$, actual current $0.309\\,\\text{A}$ ($+2.8\\,\\%$).\n- LEDs are more efficient at low current and cooler: $319\\,\\text{lm}$ versus $276\\,\\text{lm}$ with PWM for the same set point.\n- But the band shrinks while the delay-induced overshoot stays the same: at $5\\,\\%$, the error reaches $+20\\,\\%$ and frequency nears $1\\,\\text{MHz}$.\n\n[Key point : analog = better light output, poor accuracy at the bottom of the range.]",
      },
    ],
    formula: '$\\bar I_{PWM} = D_{DIM}\\,\\dfrac{100\\,\\text{mV}}{R_S}, \\qquad \\bar I_{ana} = k\\,\\dfrac{100\\,\\text{mV}}{R_S} + \\text{dépassement}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ld3-pwm',
        pageRef: 'Ex. 3.1',
        title: t('PWM à 30 %', 'PWM عند 30 %', 'PWM at 30 %'),
        summary: t(
          'Le courant vaut $1{,}0\\,\\text{A}$ pendant $0{,}6\\,\\text{ms}$ puis $0$ pendant $1{,}4\\,\\text{ms}$ : moyenne $0{,}30\\,\\text{A}$, $276\\,\\text{lm}$.',
          'يساوي التيار $1.0\\,\\text{A}$ خلال $0.6\\,\\text{ms}$ ثم $0$ خلال $1.4\\,\\text{ms}$: المتوسّط $0.30\\,\\text{A}$ و$276\\,\\text{lm}$.',
          'Current is $1.0\\,\\text{A}$ for $0.6\\,\\text{ms}$, then $0$ for $1.4\\,\\text{ms}$: average $0.30\\,\\text{A}$, $276\\,\\text{lm}$.'
        ),
        howItWorks: t(
          '1. Sonde « Gradation » : le signal DIM (violet) et le courant (orange) ont la même forme.\n2. La jonction ne monte qu’à $40\\,°\\text{C}$ : $2{,}8\\,\\text{W}$ dans les LED au lieu de $9{,}2\\,\\text{W}$.\n3. Le rendement du convertisseur reste $91\\,\\%$ : pendant chaque impulsion, il travaille exactement comme à pleine puissance.',
          '1. مسبار «الإعتام»: لإشارة DIM (بنفسجي) والتيار (برتقالي) الشكل نفسه.\n2. لا ترتفع الوصلة إلا إلى $40\\,°\\text{C}$: ‏$2.8\\,\\text{W}$ في الصمامات بدل $9.2\\,\\text{W}$.\n3. يبقى مردود المحوّل $91\\,\\%$: خلال كلّ نبضة يعمل تماماً كما في القدرة الكاملة.',
          '1. “Dimming” probe: the DIM signal (violet) and the current (orange) have the same shape.\n2. The junction only reaches $40\\,°\\text{C}$: $2.8\\,\\text{W}$ in the LEDs instead of $9.2\\,\\text{W}$.\n3. Converter efficiency stays at $91\\,\\%$: during each pulse it works exactly as at full power.'
        ),
        components: ['Microcontrôleur (DIM)'],
      },
      {
        id: 'ld3-analog',
        pageRef: 'Ex. 3.2',
        title: t('Analogique à 30 %', 'تناظري عند 30 %', 'Analog at 30 %'),
        summary: t(
          'Courant continu de $0{,}309\\,\\text{A}$ à $522\\,\\text{kHz}$ : $319\\,\\text{lm}$, soit $16\\,\\%$ de plus qu’en PWM.',
          'تيار مستمرّ بـ $0.309\\,\\text{A}$ عند $522\\,\\text{kHz}$: ‏$319\\,\\text{lm}$، أي $16\\,\\%$ أكثر من PWM.',
          'Continuous $0.309\\,\\text{A}$ at $522\\,\\text{kHz}$: $319\\,\\text{lm}$, $16\\,\\%$ more than PWM.'
        ),
        howItWorks: t(
          '1. Sonde « Découpage » : le triangle est plus petit ($\\pm 80\\,\\text{mA}$) et plus rapide.\n2. Le flux d’une LED croît moins vite que le courant ($\\Phi \\propto I^{0{,}9}$) : faible courant = meilleure efficacité.\n3. Inconvénient : la couleur des LED blanches dérive légèrement avec le courant.',
          '1. مسبار «التقطيع»: المثلّث أصغر ($\\pm 80\\,\\text{mA}$) وأسرع.\n2. ينمو تدفّق الصمام أبطأ من التيار ($\\Phi \\propto I^{0.9}$): تيار منخفض = فعالية أفضل.\n3. العيب: ينجرف لون الصمامات البيضاء قليلاً مع التيار.',
          '1. “Switching” probe: the triangle is smaller ($\\pm 80\\,\\text{mA}$) and faster.\n2. LED flux grows more slowly than current ($\\Phi \\propto I^{0.9}$): low current = better efficacy.\n3. Drawback: the colour of white LEDs drifts slightly with current.'
        ),
        components: ['Tension DIM'],
      },
      {
        id: 'ld3-deep',
        pageRef: 'Ex. 3.3',
        title: t('Analogique à 5 % : +20 % d’erreur', 'تناظري عند 5 %: خطأ +20 %', 'Analog at 5 %: +20 % Error'),
        summary: t(
          'Consigne $50\\,\\text{mA}$, courant réel $60\\,\\text{mA}$ à $956\\,\\text{kHz}$ : le retard du comparateur domine.',
          'القيمة المرجعية $50\\,\\text{mA}$ والتيار الفعلي $60\\,\\text{mA}$ عند $956\\,\\text{kHz}$: يهيمن تأخّر المقارن.',
          'Set point $50\\,\\text{mA}$, actual current $60\\,\\text{mA}$ at $956\\,\\text{kHz}$: the comparator delay dominates.'
        ),
        howItWorks: t(
          '1. La fourchette théorique ne fait plus que $\\pm 7{,}5\\,\\text{mA}$.\n2. Pendant $200\\,\\text{ns}$, la pente de montée ajoute $\\approx 45\\,\\text{mA}$ : la crête atteint $103\\,\\text{mA}$, le creux $17\\,\\text{mA}$.\n3. La descente ne compense pas le dépassement de la montée : moyenne $+20\\,\\%$. En PWM à $5\\,\\%$, l’erreur est de $-2\\,\\%$.',
          '1. لم يعد النطاق النظري إلا $\\pm 7.5\\,\\text{mA}$.\n2. خلال $200\\,\\text{ns}$ يضيف ميل الصعود نحو $45\\,\\text{mA}$: تبلغ الذروة $103\\,\\text{mA}$ والقاع $17\\,\\text{mA}$.\n3. لا يعوّض الهبوط تجاوز الصعود: المتوسّط $+20\\,\\%$. بـ PWM عند $5\\,\\%$ الخطأ $-2\\,\\%$.',
          '1. The theoretical band is only $\\pm 7.5\\,\\text{mA}$.\n2. During $200\\,\\text{ns}$, the rising slope adds $\\approx 45\\,\\text{mA}$: the peak reaches $103\\,\\text{mA}$, the valley $17\\,\\text{mA}$.\n3. The fall does not compensate the rise overshoot: average $+20\\,\\%$. With PWM at $5\\,\\%$, the error is $-2\\,\\%$.'
        ),
        components: ['Tension DIM'],
      },
    ],
    prediction: {
      question: t(
        'Pour une veilleuse à $2\\,\\%$ de luminosité qui doit être identique sur 50 lampes, quelle gradation choisir ?',
        'لإنارة ليلية عند $2\\,\\%$ من السطوع يجب أن تكون متطابقة في 50 مصباحاً، أيّ إعتام نختار؟',
        'For a night light at $2\\,\\%$ brightness that must look identical across 50 lamps, which dimming should be used?'
      ),
      options: [t('Analogique', 'تناظري', 'Analog'), t('PWM', 'PWM', 'PWM'), t('Aucune différence', 'لا فرق', 'No difference')],
      correctIndex: 1,
      explanation: t(
        'En analogique, l’erreur dépend du retard de chaque circuit et de la tension d’entrée : très dispersée en bas de plage. En PWM, le courant de chaque impulsion reste celui de la pleine puissance.',
        'في التناظري يتعلّق الخطأ بتأخّر كل دارة وبجهد المدخل: متشتّت جداً في أسفل المدى. في PWM يبقى تيار كلّ نبضة هو تيار القدرة الكاملة.',
        'With analog dimming, the error depends on each circuit’s delay and on the input voltage: widely scattered at the bottom of the range. With PWM, each pulse keeps the full-power current.'
      ),
    },
    teacherNote: t(
      'Filmer les deux lampes au ralenti avec un téléphone : la lampe en PWM à $500\\,\\text{Hz}$ montre des bandes noires, la lampe analogique non.',
      'صوّروا المصباحين بالحركة البطيئة بالهاتف: يُظهر المصباح بـ PWM عند $500\\,\\text{Hz}$ أشرطة سوداء، والمصباح التناظري لا.',
      'Film both lamps in slow motion with a phone: the $500\\,\\text{Hz}$ PWM lamp shows dark bands, the analog lamp does not.'
    ),
  },

  // ------------------------------------------------------------------ 4 · Rendement et thermique
  {
    id: 4,
    slug: 'led-thermal',
    pageRef: 'Cas 4 · Thermique',
    title: t('Rendement et refroidissement', 'المردود والتبريد', 'Efficiency and Cooling'),
    subtitle: t(
      'Le convertisseur perd moins d’un watt, mais les LED transforment près des deux tiers de leur puissance en chaleur. Le radiateur décide de leur flux et de leur durée de vie.',
      'يفقد المحوّل أقلّ من واط، لكن الصمامات تحوّل نحو ثلثي قدرتها إلى حرارة. المبدّد هو الذي يحدّد تدفّقها وعمرها.',
      'The converter loses less than a watt, but the LEDs turn almost two thirds of their power into heat. The heatsink decides their flux and lifetime.'
    ),
    analogyTitle: t('Le coureur et la chaleur', 'العدّاء والحرارة', 'The Runner and the Heat'),
    analogyText: t(
      'Un coureur produit surtout de la chaleur, très peu de mouvement utile.\n\n- À l’ombre et au vent, il garde son allure.\n- En plein soleil sans eau, il ralentit puis s’épuise.\n- Une LED est pareille : plus sa jonction chauffe, moins elle éclaire, et plus vite elle vieillit.',
      'العدّاء يُنتج حرارة أساساً وقليلاً من الحركة المفيدة.\n\n- في الظلّ ومع الريح يحافظ على سرعته.\n- تحت الشمس ودون ماء يتباطأ ثم يُنهك.\n- الصمام مثله: كلّما سخنت وصلته قلّت إضاءته وأسرع شيخوخته.',
      'A runner mostly produces heat and very little useful motion.\n\n- In the shade and the wind, they keep their pace.\n- In full sun without water, they slow down and then wear out.\n- An LED is the same: the hotter its junction, the less it lights and the faster it ages.'
    ),
    theory: [
      {
        fr: "### Les pertes du convertisseur\nÀ $24\\,\\text{V}$ et $1\\,\\text{A}$, le bilan est d’environ $0{,}9\\,\\text{W}$ :\n\n- MOSFET interne : $I^2 R_{DS}\\,D = 0{,}25\\,\\text{W}$ ($R_{DS} = 0{,}6\\,\\Omega$).\n- Diode Schottky : $V_D\\,I\\,(1 - D) = 0{,}28\\,\\text{W}$.\n- $R_S$ et résistance de l’inductance : $0{,}25\\,\\text{W}$.\n- Commutation : $V_{IN}\\,I\\,t_{sw}\\,f = 0{,}11\\,\\text{W}$.\n\nRendement $91\\,\\%$. Une plus grosse inductance ($220\\,\\mu\\text{H}$) réduit la fréquence à $83\\,\\text{kHz}$ et gagne $0{,}7$ point.\n\n[À retenir : la diode et le MOSFET pèsent chacun un tiers des pertes.]",
        ar: "### ضياعات المحوّل\nعند $24\\,\\text{V}$ و$1\\,\\text{A}$ تبلغ الحصيلة نحو $0.9\\,\\text{W}$:\n\n- MOSFET الداخلي: ‏$I^2 R_{DS}\\,D = 0.25\\,\\text{W}$ ‏($R_{DS} = 0.6\\,\\Omega$).\n- دايود شوتكي: ‏$V_D\\,I\\,(1 - D) = 0.28\\,\\text{W}$.\n- ‏$R_S$ ومقاومة الوشيعة: ‏$0.25\\,\\text{W}$.\n- التبديل: ‏$V_{IN}\\,I\\,t_{sw}\\,f = 0.11\\,\\text{W}$.\n\nالمردود $91\\,\\%$. وشيعة أكبر ($220\\,\\mu\\text{H}$) تُخفض التردد إلى $83\\,\\text{kHz}$ وتربح $0.7$ نقطة.\n\n[للتذكّر : يمثّل الدايود وMOSFET كلّ منهما ثلث الضياعات.]",
        en: "### Converter losses\nAt $24\\,\\text{V}$ and $1\\,\\text{A}$, the total is about $0.9\\,\\text{W}$:\n\n- Internal MOSFET: $I^2 R_{DS}\\,D = 0.25\\,\\text{W}$ ($R_{DS} = 0.6\\,\\Omega$).\n- Schottky diode: $V_D\\,I\\,(1 - D) = 0.28\\,\\text{W}$.\n- $R_S$ and inductor resistance: $0.25\\,\\text{W}$.\n- Switching: $V_{IN}\\,I\\,t_{sw}\\,f = 0.11\\,\\text{W}$.\n\nEfficiency $91\\,\\%$. A bigger inductor ($220\\,\\mu\\text{H}$) lowers the frequency to $83\\,\\text{kHz}$ and gains $0.7$ point.\n\n[Key point : the diode and the MOSFET each account for a third of the losses.]",
      },
      {
        fr: "### La chaîne thermique\nLa chaleur traverse deux résistances thermiques en série :\n\n$T_j = T_a + P_{th}\\,R_{th,rad} + \\dfrac{P_{th}}{3}\\,R_{th,j}$\n\n- $P_{th} \\approx 0{,}65\\,P_{LED} = 6\\,\\text{W}$ ; $R_{th,j} = 6\\,\\text{K/W}$ par LED (jonction → étoile).\n- Radiateur de $6\\,\\text{K/W}$ : $T_j = 73\\,°\\text{C}$, $825\\,\\text{lm}$.\n- Le flux baisse d’environ $0{,}3\\,\\%$ par kelvin ; la durée de vie chute fortement au-delà de $T_j \\approx 85\\,°\\text{C}$.\n- Le radiateur met plusieurs minutes à chauffer ($\\tau \\approx 150\\,\\text{s}$) : une lampe s’assombrit lentement après l’allumage.\n\n[À retenir : un bon radiateur donne plus de lumière avec le même courant.]",
        ar: "### السلسلة الحرارية\nتعبر الحرارة مقاومتين حراريتين على التسلسل:\n\n$T_j = T_a + P_{th}\\,R_{th,rad} + \\dfrac{P_{th}}{3}\\,R_{th,j}$\n\n- ‏$P_{th} \\approx 0.65\\,P_{LED} = 6\\,\\text{W}$؛ ‏$R_{th,j} = 6\\,\\text{K/W}$ لكل صمام (وصلة ← نجمة).\n- مبدّد $6\\,\\text{K/W}$: ‏$T_j = 73\\,°\\text{C}$ و$825\\,\\text{lm}$.\n- ينخفض التدفّق بنحو $0.3\\,\\%$ لكل كلفن؛ وينهار العمر بقوّة فوق $T_j \\approx 85\\,°\\text{C}$.\n- يحتاج المبدّد بضع دقائق ليسخن ($\\tau \\approx 150\\,\\text{s}$): يخفت المصباح ببطء بعد التشغيل.\n\n[للتذكّر : المبدّد الجيّد يعطي ضوءاً أكثر بالتيار نفسه.]",
        en: "### The thermal chain\nHeat flows through two thermal resistances in series:\n\n$T_j = T_a + P_{th}\\,R_{th,rad} + \\dfrac{P_{th}}{3}\\,R_{th,j}$\n\n- $P_{th} \\approx 0.65\\,P_{LED} = 6\\,\\text{W}$; $R_{th,j} = 6\\,\\text{K/W}$ per LED (junction → star).\n- $6\\,\\text{K/W}$ heatsink: $T_j = 73\\,°\\text{C}$, $825\\,\\text{lm}$.\n- Flux drops by about $0.3\\,\\%$ per kelvin; lifetime falls sharply above $T_j \\approx 85\\,°\\text{C}$.\n- The heatsink takes several minutes to warm up ($\\tau \\approx 150\\,\\text{s}$): a lamp slowly dims after switch-on.\n\n[Key point : a good heatsink gives more light with the same current.]",
      },
    ],
    formula: '$\\eta = \\dfrac{P_{LED}}{P_{LED} + P_{pertes}}, \\qquad T_j = T_a + P_{th}\\,(R_{th,rad} + R_{th,j}/3)$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ld4-eff',
        pageRef: 'Ex. 4.1',
        title: t('91 % et 73 °C', '91 % و73 °C', '91 % and 73 °C'),
        summary: t(
          '$9{,}2\\,\\text{W}$ dans les LED, $0{,}9\\,\\text{W}$ de pertes ; jonction à $73\\,°\\text{C}$ avec un radiateur de $6\\,\\text{K/W}$.',
          '‏$9.2\\,\\text{W}$ في الصمامات و$0.9\\,\\text{W}$ ضياعات؛ الوصلة عند $73\\,°\\text{C}$ مع مبدّد $6\\,\\text{K/W}$.',
          '$9.2\\,\\text{W}$ in the LEDs, $0.9\\,\\text{W}$ of losses; junction at $73\\,°\\text{C}$ with a $6\\,\\text{K/W}$ heatsink.'
        ),
        howItWorks: t(
          '1. Sonde « Thermique » : $T_j$ (rouge) saute de $12\\,\\text{K}$ à l’allumage, puis suit le radiateur pendant dix minutes.\n2. Le flux (orange) part de $100\\,\\%$ et se stabilise à $86\\,\\%$.\n3. $25 + 6 \\times 6 = 61\\,°\\text{C}$ au radiateur, $+12\\,\\text{K}$ jusqu’à la jonction.',
          '1. مسبار «الحرارة»: تقفز $T_j$ (أحمر) بـ $12\\,\\text{K}$ عند التشغيل ثم تتبع المبدّد عشر دقائق.\n2. ينطلق التدفّق (برتقالي) من $100\\,\\%$ ويستقرّ عند $86\\,\\%$.\n3. ‏$25 + 6 \\times 6 = 61\\,°\\text{C}$ عند المبدّد، و$+12\\,\\text{K}$ حتى الوصلة.',
          '1. “Thermal” probe: $T_j$ (red) jumps $12\\,\\text{K}$ at switch-on, then follows the heatsink for ten minutes.\n2. Flux (orange) starts at $100\\,\\%$ and settles at $86\\,\\%$.\n3. $25 + 6 \\times 6 = 61\\,°\\text{C}$ at the heatsink, $+12\\,\\text{K}$ to the junction.'
        ),
        components: ['Radiateur 6 K/W'],
      },
      {
        id: 'ld4-big',
        pageRef: 'Ex. 4.2',
        title: t('Gros radiateur : 876 lm', 'مبدّد كبير: ‏876 lm', 'Big Heatsink: 876 lm'),
        summary: t(
          'Avec $3\\,\\text{K/W}$, la jonction reste à $55\\,°\\text{C}$ et le flux gagne $6\\,\\%$ : $876\\,\\text{lm}$.',
          'مع $3\\,\\text{K/W}$ تبقى الوصلة عند $55\\,°\\text{C}$ ويربح التدفّق $6\\,\\%$: ‏$876\\,\\text{lm}$.',
          'With $3\\,\\text{K/W}$, the junction stays at $55\\,°\\text{C}$ and flux gains $6\\,\\%$: $876\\,\\text{lm}$.'
        ),
        howItWorks: t(
          '1. Le courant est identique ($1{,}0\\,\\text{A}$) : seule la température change.\n2. À $55\\,°\\text{C}$ de jonction, les LED dureront bien au-delà de $50\\,000\\,\\text{h}$.\n3. La tension de la chaîne remonte à $9{,}27\\,\\text{V}$ : elle trahit la jonction plus froide.',
          '1. التيار نفسه ($1.0\\,\\text{A}$): الحرارة وحدها تتغيّر.\n2. عند $55\\,°\\text{C}$ للوصلة يتجاوز عمر الصمامات بكثير $50\\,000\\,\\text{h}$.\n3. يرتفع جهد السلسلة إلى $9.27\\,\\text{V}$: يكشف الوصلة الأبرد.',
          '1. Current is the same ($1.0\\,\\text{A}$): only temperature changes.\n2. With a $55\\,°\\text{C}$ junction, the LEDs will last well beyond $50\\,000\\,\\text{h}$.\n3. String voltage rises back to $9.27\\,\\text{V}$: it betrays the cooler junction.'
        ),
        components: ['Radiateur 3 K/W'],
      },
      {
        id: 'ld4-small',
        pageRef: 'Ex. 4.3',
        title: t('Radiateur de 20 K/W : 150 °C', 'مبدّد 20 K/W: ‏150 °C', '20 K/W Heatsink: 150 °C'),
        summary: t(
          'Un radiateur trop petit porte la jonction à $150\\,°\\text{C}$ : flux $602\\,\\text{lm}$ ($-27\\,\\%$) et vieillissement accéléré.',
          'مبدّد صغير جداً يرفع الوصلة إلى $150\\,°\\text{C}$: التدفّق $602\\,\\text{lm}$ ‏($-27\\,\\%$) وشيخوخة متسارعة.',
          'A heatsink that is too small takes the junction to $150\\,°\\text{C}$: flux $602\\,\\text{lm}$ ($-27\\,\\%$) and accelerated ageing.'
        ),
        howItWorks: t(
          '1. $5{,}7\\,\\text{W} \\times 20\\,\\text{K/W} = 114\\,\\text{K}$ au-dessus de l’ambiante pour le seul radiateur.\n2. On dépasse la limite de $125\\,°\\text{C}$ : le luminophore jaunit, le flux s’effondre en quelques milliers d’heures.\n3. Remède : radiateur plus grand, ou courant réduit (gradation à $60\\,\\%$).',
          '1. ‏$5.7\\,\\text{W} \\times 20\\,\\text{K/W} = 114\\,\\text{K}$ فوق المحيط للمبدّد وحده.\n2. نتجاوز حدّ $125\\,°\\text{C}$: يصفرّ الفوسفور وينهار التدفّق في بضعة آلاف من الساعات.\n3. العلاج: مبدّد أكبر أو تيار مخفّض (إعتام عند $60\\,\\%$).',
          '1. $5.7\\,\\text{W} \\times 20\\,\\text{K/W} = 114\\,\\text{K}$ above ambient for the heatsink alone.\n2. The $125\\,°\\text{C}$ limit is exceeded: the phosphor yellows and flux collapses within a few thousand hours.\n3. Remedy: a bigger heatsink, or reduced current (dimming to $60\\,\\%$).'
        ),
        components: ['Radiateur 20 K/W'],
      },
    ],
    prediction: {
      question: t(
        'Une lampe LED semble plus lumineuse à l’allumage qu’au bout de dix minutes. La cause la plus probable ?',
        'يبدو مصباح LED أكثر سطوعاً عند التشغيل منه بعد عشر دقائق. السبب الأرجح؟',
        'An LED lamp looks brighter at switch-on than after ten minutes. Most likely cause?'
      ),
      options: [t('Le driver réduit le courant', 'يُخفض المشغّل التيار', 'The driver reduces the current'), t('La jonction s’échauffe', 'تسخن الوصلة', 'The junction heats up'), t('La tension secteur baisse', 'ينخفض جهد الشبكة', 'Mains voltage drops')],
      correctIndex: 1,
      explanation: t(
        'Le courant est régulé ; c’est la température de jonction qui monte avec le radiateur et réduit le flux d’environ $0{,}3\\,\\%$ par kelvin.',
        'التيار منظَّم؛ حرارة الوصلة هي التي ترتفع مع المبدّد وتُخفض التدفّق بنحو $0.3\\,\\%$ لكل كلفن.',
        'The current is regulated; it is the junction temperature that rises with the heatsink and cuts flux by about $0.3\\,\\%$ per kelvin.'
      ),
    },
    teacherNote: t(
      'Coller un thermocouple sur l’étoile d’une LED et relever sa température toutes les 30 s après l’allumage : la courbe exponentielle donne directement $\\tau$ et $R_{th}$.',
      'ألصقوا مزدوجة حرارية على نجمة صمام وسجّلوا حرارتها كلّ 30 s بعد التشغيل: يعطي المنحنى الأسّي مباشرة $\\tau$ و$R_{th}$.',
      'Stick a thermocouple on an LED’s star board and log its temperature every 30 s after switch-on: the exponential curve gives $\\tau$ and $R_{th}$ directly.'
    ),
  },

  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'led-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Diagnostiquer trois pannes', 'تشخيص ثلاثة أعطال', 'Diagnosing Three Faults'),
    subtitle: t(
      'Une LED en court-circuit, une résistance de mesure mal remplacée et une inductance qui sature : trois défauts courants, trois signatures différentes.',
      'صمام في قصر ومقاومة قياس مستبدلة خطأً ووشيعة تتشبّع: ثلاثة أعطال شائعة وثلاث بصمات مختلفة.',
      'A shorted LED, a wrongly replaced sense resistor and a saturating inductor: three common faults, three different signatures.'
    ),
    analogyTitle: t('Le médecin et les constantes', 'الطبيب والمؤشّرات الحيوية', 'The Doctor and the Vital Signs'),
    analogyText: t(
      'Un médecin ne devine pas : il prend la température, le pouls, la tension.\n\n- Pour un driver LED, les constantes sont la tension de la chaîne, la tension sur $R_S$ et la forme du courant dans l’inductance.\n- Chaque panne déplace une constante différente.',
      'لا يخمّن الطبيب: يقيس الحرارة والنبض والضغط.\n\n- في مشغّل LED المؤشّرات هي جهد السلسلة والجهد على $R_S$ وشكل التيار في الوشيعة.\n- كل عطل يُزيح مؤشّراً مختلفاً.',
      'A doctor does not guess: they take the temperature, the pulse, the blood pressure.\n\n- For an LED driver, the vital signs are the string voltage, the voltage on $R_S$ and the shape of the inductor current.\n- Each fault moves a different sign.'
    ),
    theory: [
      {
        fr: "### Méthode de mesure\nTrois mesures suffisent dans la plupart des cas :\n\n- **Tension de la chaîne** sous tension : $\\approx 3{,}05\\,\\text{V}$ par LED à $1\\,\\text{A}$ (chaude). Un saut de $3\\,\\text{V}$ signale une LED en court-circuit.\n- **Tension sur $R_S$** au multimètre : $100\\,\\text{mV}$ en moyenne. Si elle est juste mais que le courant est faux, la valeur de $R_S$ est fausse.\n- **Hors tension, mode diode** sur chaque LED : $\\approx 2{,}5\\,\\text{V}$ si le multimètre fournit assez de tension (la LED s’allume faiblement) ; $0\\,\\text{V}$ = court-circuit ; OL dans les deux sens = LED ouverte.\n\n[À retenir : un driver à courant constant masque une LED en court-circuit.]",
        ar: "### طريقة القياس\nتكفي ثلاثة قياسات في معظم الحالات:\n\n- **جهد السلسلة** تحت التغذية: نحو $3.05\\,\\text{V}$ لكل صمام عند $1\\,\\text{A}$ (ساخن). قفزة بـ $3\\,\\text{V}$ تدلّ على صمام في قصر.\n- **الجهد على $R_S$** بالمقياس المتعدّد: ‏$100\\,\\text{mV}$ في المتوسّط. إن كان صحيحاً والتيار خاطئاً فقيمة $R_S$ خاطئة.\n- **دون تغذية، وضع الدايود** على كلّ صمام: نحو $2.5\\,\\text{V}$ إن وفّر المقياس جهداً كافياً (يضيء الصمام بخفوت)؛ ‏$0\\,\\text{V}$ = قصر؛ OL في الاتجاهين = صمام مفتوح.\n\n[للتذكّر : مشغّل التيار الثابت يُخفي صماماً في قصر.]",
        en: "### Measurement method\nThree measurements are enough in most cases:\n\n- **String voltage** powered: $\\approx 3.05\\,\\text{V}$ per LED at $1\\,\\text{A}$ (hot). A $3\\,\\text{V}$ step signals a shorted LED.\n- **Voltage on $R_S$** with a multimeter: $100\\,\\text{mV}$ on average. If it is right but the current is wrong, the value of $R_S$ is wrong.\n- **Unpowered, diode mode** on each LED: $\\approx 2.5\\,\\text{V}$ if the meter supplies enough voltage (the LED glows faintly); $0\\,\\text{V}$ = short; OL both ways = open LED.\n\n[Key point : a constant-current driver hides a shorted LED.]",
      },
      {
        fr: "### Quand l’inductance sature\nUne inductance n’a sa valeur nominale que sous son courant de saturation $I_{sat}$.\n\n- Au-delà, le noyau ne stocke plus d’énergie : $L$ chute (ici à $25\\,\\%$) et la pente du courant quadruple.\n- Le comparateur réagit avec le même retard : la crête dépasse largement le seuil, la fréquence grimpe, les pertes de commutation et le bruit aussi.\n- Une inductance de remplacement doit avoir $I_{sat} > I_{crête}$ avec marge : ici $\\geq 1{,}5\\,\\text{A}$ pour $1{,}2\\,\\text{A}$ de crête.\n\n[À retenir : à l’oscilloscope, une saturation se voit comme une pente qui se redresse brusquement en haut du triangle.]",
        ar: "### حين تتشبّع الوشيعة\nلا تحافظ الوشيعة على قيمتها الاسمية إلا تحت تيار التشبّع $I_{sat}$.\n\n- فوقه لا تخزّن النواة طاقة: تنخفض $L$ (هنا إلى $25\\,\\%$) ويتضاعف ميل التيار أربع مرّات.\n- يتفاعل المقارن بالتأخّر نفسه: تتجاوز الذروة العتبة كثيراً ويرتفع التردد وترتفع ضياعات التبديل والضجيج.\n- يجب أن يكون للوشيعة البديلة $I_{sat} > I_{ذروة}$ مع هامش: هنا $\\geq 1.5\\,\\text{A}$ لذروة $1.2\\,\\text{A}$.\n\n[للتذكّر : يظهر التشبّع على راسم الإشارة كميل يشتدّ فجأة في أعلى المثلّث.]",
        en: "### When the inductor saturates\nAn inductor only has its rated value below its saturation current $I_{sat}$.\n\n- Above it, the core stores no more energy: $L$ drops (here to $25\\,\\%$) and the current slope quadruples.\n- The comparator reacts with the same delay: the peak overshoots the threshold widely, frequency climbs, and so do switching losses and noise.\n- A replacement inductor must have $I_{sat} > I_{peak}$ with margin: here $\\geq 1.5\\,\\text{A}$ for a $1.2\\,\\text{A}$ peak.\n\n[Key point : on the oscilloscope, saturation shows as a slope that suddenly steepens at the top of the triangle.]",
      },
    ],
    formula: '$I = \\dfrac{100\\,\\text{mV}}{R_S}, \\qquad L(I > I_{sat}) \\approx 0{,}25\\,L_0$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ld5-short',
        pageRef: 'Ex. 5.1',
        title: t('Une LED en court-circuit', 'صمام في قصر', 'One Shorted LED'),
        summary: t(
          'La chaîne tombe à $6{,}16\\,\\text{V}$ mais le courant reste $1{,}01\\,\\text{A}$ : il ne reste que $576\\,\\text{lm}$.',
          'ينخفض جهد السلسلة إلى $6.16\\,\\text{V}$ لكن التيار يبقى $1.01\\,\\text{A}$: لا يبقى إلا $576\\,\\text{lm}$.',
          'The string drops to $6.16\\,\\text{V}$ but current stays at $1.01\\,\\text{A}$: only $576\\,\\text{lm}$ remain.'
        ),
        howItWorks: t(
          '1. Sonde « I-V » : le point de fonctionnement s’est déplacé d’un tiers vers la gauche.\n2. Les deux LED restantes travaillent comme avant ; le rendement baisse à $87{,}7\\,\\%$ car les pertes du convertisseur restent les mêmes pour moins de puissance utile.\n3. Diagnostic : mesurer chaque LED sous tension ; celle qui affiche $\\approx 0\\,\\text{V}$ est en court-circuit. Remplacer par une LED du même lot (même tension et même teinte).',
          '1. مسبار «I-V»: انتقلت نقطة التشغيل بالثلث نحو اليسار.\n2. يعمل الصمامان الباقيان كما قبل؛ ينخفض المردود إلى $87.7\\,\\%$ لأن ضياعات المحوّل تبقى نفسها مقابل قدرة مفيدة أقلّ.\n3. التشخيص: قيسوا كلّ صمام تحت التغذية؛ الذي يُظهر نحو $0\\,\\text{V}$ في قصر. استبدلوه بصمام من الدفعة نفسها (الجهد نفسه واللون نفسه).',
          '1. “I-V” probe: the operating point has moved a third to the left.\n2. The two remaining LEDs work as before; efficiency drops to $87.7\\,\\%$ because the converter losses stay the same for less useful power.\n3. Diagnosis: measure each LED while powered; the one reading $\\approx 0\\,\\text{V}$ is shorted. Replace it with an LED from the same batch (same voltage and same tint).'
        ),
        components: ['LED 3 W'],
      },
      {
        id: 'ld5-rs',
        pageRef: 'Ex. 5.2',
        title: t('R068 au lieu de R100', 'R068 بدل R100', 'R068 Instead of R100'),
        summary: t(
          'Une résistance de $0{,}068\\,\\Omega$ soudée à la place de $0{,}1\\,\\Omega$ : $1{,}46\\,\\text{A}$ dans les LED, jonction à $96\\,°\\text{C}$, l’inductance commence à saturer.',
          'مقاومة $0.068\\,\\Omega$ لُحمت مكان $0.1\\,\\Omega$: ‏$1.46\\,\\text{A}$ في الصمامات، الوصلة عند $96\\,°\\text{C}$، والوشيعة تبدأ بالتشبّع.',
          'A $0.068\\,\\Omega$ resistor soldered in place of $0.1\\,\\Omega$: $1.46\\,\\text{A}$ in the LEDs, junction at $96\\,°\\text{C}$, and the inductor starts to saturate.'
        ),
        howItWorks: t(
          '1. La tension moyenne sur $R_S$ vaut toujours $100\\,\\text{mV}$ : le régulateur fonctionne parfaitement… autour de la mauvaise résistance.\n2. Crête $1{,}79\\,\\text{A}$ au-dessus des $1{,}5\\,\\text{A}$ de l’inductance : le haut du triangle se redresse.\n3. Les LED de $3\\,\\text{W}$ sont souvent spécifiées à $1\\,\\text{A}$ maximum : à $1{,}46\\,\\text{A}$, elles reçoivent $13{,}7\\,\\text{W}$ et vieillissent vite. Lire le marquage (R100 = $0{,}100\\,\\Omega$) avant de souder.',
          '1. يبقى الجهد المتوسّط على $R_S$ ‏$100\\,\\text{mV}$: يعمل المنظّم تماماً… حول المقاومة الخاطئة.\n2. الذروة $1.79\\,\\text{A}$ فوق $1.5\\,\\text{A}$ للوشيعة: يشتدّ أعلى المثلّث.\n3. غالباً ما تُحدَّد صمامات $3\\,\\text{W}$ عند $1\\,\\text{A}$ كحدّ أقصى: عند $1.46\\,\\text{A}$ تتلقّى $13.7\\,\\text{W}$ وتشيخ بسرعة. اقرؤوا الرمز (R100 = $0.100\\,\\Omega$) قبل اللحام.',
          '1. The average voltage on $R_S$ is still $100\\,\\text{mV}$: the regulator works perfectly… around the wrong resistor.\n2. Peak $1.79\\,\\text{A}$ above the inductor’s $1.5\\,\\text{A}$: the top of the triangle steepens.\n3. $3\\,\\text{W}$ LEDs are often rated $1\\,\\text{A}$ maximum: at $1.46\\,\\text{A}$ they receive $13.7\\,\\text{W}$ and age fast. Read the marking (R100 = $0.100\\,\\Omega$) before soldering.'
        ),
        components: ['R_S 0,1 Ω 1206'],
      },
      {
        id: 'ld5-sat',
        pageRef: 'Ex. 5.3',
        title: t('Inductance trop petite en courant', 'وشيعة صغيرة التيار', 'Inductor Too Small in Current'),
        summary: t(
          'Une inductance de $68\\,\\mu\\text{H}$ mais $I_{sat} = 0{,}9\\,\\text{A}$ : crête $1{,}29\\,\\text{A}$, fréquence $405\\,\\text{kHz}$, rendement $90{,}3\\,\\%$.',
          'وشيعة $68\\,\\mu\\text{H}$ لكن $I_{sat} = 0.9\\,\\text{A}$: الذروة $1.29\\,\\text{A}$ والتردد $405\\,\\text{kHz}$ والمردود $90.3\\,\\%$.',
          'A $68\\,\\mu\\text{H}$ inductor but $I_{sat} = 0.9\\,\\text{A}$: peak $1.29\\,\\text{A}$, frequency $405\\,\\text{kHz}$, efficiency $90.3\\,\\%$.'
        ),
        howItWorks: t(
          '1. Sonde « Découpage » : au-dessus de $0{,}9\\,\\text{A}$, le triangle se transforme en pointe.\n2. Le courant moyen reste correct ($1{,}00\\,\\text{A}$) : à l’œil, la lampe paraît normale.\n3. Indices : sifflement, inductance chaude, rayonnement parasite. La valeur en µH au pont de mesure est bonne : il faut lire $I_{sat}$ sur la fiche technique.',
          '1. مسبار «التقطيع»: فوق $0.9\\,\\text{A}$ يتحوّل المثلّث إلى سنّ.\n2. يبقى التيار المتوسّط صحيحاً ($1.00\\,\\text{A}$): يبدو المصباح طبيعياً للعين.\n3. القرائن: صفير ووشيعة ساخنة وإشعاع طفيلي. القيمة بالـ µH على جسر القياس صحيحة: يجب قراءة $I_{sat}$ في ورقة البيانات.',
          '1. “Switching” probe: above $0.9\\,\\text{A}$, the triangle turns into a spike.\n2. The average current stays correct ($1.00\\,\\text{A}$): to the eye, the lamp looks normal.\n3. Clues: whine, hot inductor, stray radiation. The µH value on an LCR meter is fine: $I_{sat}$ must be read from the datasheet.'
        ),
        components: ['L 68 µH (I_sat 0,9 A)'],
      },
    ],
    prediction: {
      question: t(
        'Une lampe à trois LED est moins lumineuse que sa jumelle, mais le courant mesuré est identique ($1\\,\\text{A}$). Que mesurer en premier ?',
        'مصباح بثلاثة صمامات أقلّ سطوعاً من توأمه، لكن التيار المقاس متطابق ($1\\,\\text{A}$). ماذا نقيس أوّلاً؟',
        'A three-LED lamp is dimmer than its twin, but the measured current is identical ($1\\,\\text{A}$). What should be measured first?'
      ),
      options: [t('La tension sur R_S', 'الجهد على R_S', 'The voltage on R_S'), t('La tension de chaque LED', 'جهد كلّ صمام', 'The voltage of each LED'), t('La fréquence de découpage', 'تردد التقطيع', 'The switching frequency')],
      correctIndex: 1,
      explanation: t(
        'Le courant est juste, donc $R_S$ et le régulateur fonctionnent. Une LED en court-circuit ne change pas le courant mais enlève un tiers de la lumière : elle affiche $\\approx 0\\,\\text{V}$.',
        'التيار صحيح، إذن $R_S$ والمنظّم يعملان. صمام في قصر لا يغيّر التيار لكنه يُنقص ثلث الضوء: يُظهر نحو $0\\,\\text{V}$.',
        'The current is right, so $R_S$ and the regulator work. A shorted LED does not change the current but removes a third of the light: it reads $\\approx 0\\,\\text{V}$.'
      ),
    },
    teacherNote: t(
      'Préparer trois cartes piégées (LED pontée, R068, petite inductance CMS) et faire établir aux élèves un tableau mesure → hypothèse → confirmation avant tout dessoudage.',
      'حضّروا ثلاث بطاقات مفخّخة (صمام مجسور، R068، وشيعة صغيرة سطحية) واجعلوا الطلبة يضعون جدول قياس ← فرضية ← تأكيد قبل أيّ فكّ لحام.',
      'Prepare three rigged boards (bridged LED, R068, small SMD inductor) and have students build a measurement → hypothesis → confirmation table before any desoldering.'
    ),
  },
];
