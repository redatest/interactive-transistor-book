import { BiText, ChapterDef } from '../types';
import { createDefaultThParams, ThSimParams } from '../utils/thermostatPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « thermostat à CTN et relais ». */
export function buildThParams(chapterId: number, exampleId?: string): ThSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<ThSimParams> = {}) => createDefaultThParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'th1-25') return d(ex, { tSet: 25, probe: 'ntc' });
      if (ex === 'th1-60') return d(ex, { tSet: 60, probe: 'ntc' });
      return d('th1-ntc', { probe: 'ntc' });
    case 2:
      if (ex === 'th2-narrow') return d(ex, { rf: 2.2e6, probe: 'cycle' });
      if (ex === 'th2-chatter') return d(ex, { rf: 10e6, probe: 'cycle' });
      return d('th2-hyst', { probe: 'hyst' });
    case 3:
      if (ex === 'th3-ops') return d(ex, { probe: 'cycle' });
      if (ex === 'th3-wide') return d(ex, { rf: 100e3, probe: 'cycle' });
      return d('th3-switch', { probe: 'switch' });
    case 4:
      if (ex === 'th4-big') return d(ex, { pHeat: 200, probe: 'cycle' });
      if (ex === 'th4-weak') return d(ex, { pHeat: 30, probe: 'cycle' });
      return d('th4-warm', { probe: 'cycle' });
    case 5:
      if (ex === 'th5-weld') return d(ex, { fault: 'contact-weld', probe: 'cycle' });
      if (ex === 'th5-diode') return d(ex, { fault: 'no-diode', probe: 'switch' });
      return d('th5-ntc', { fault: 'ntc-open', probe: 'cycle' });
    default:
      return d('th1-ntc', { probe: 'ntc' });
  }
}

const VARS = [
  { symbol: '$R_{25}, B$', meaning: t('Résistance de la CTN à 25 °C et constante B', 'مقاومة CTN عند 25 °C والثابت B', 'NTC resistance at 25 °C and B constant'), unit: '$10\\,\\text{k}\\Omega$, $3950\\,\\text{K}$' },
  { symbol: '$R_1$', meaning: t('Résistance du bas du pont', 'مقاومة أسفل القنطرة', 'Bottom divider resistor'), unit: '$10\\,\\text{k}\\Omega$' },
  { symbol: '$R_{in}, R_f$', meaning: t('Résistances de l’hystérésis', 'مقاومتا التخلّف', 'Hysteresis resistors'), unit: '$10\\,\\text{k}\\Omega$, $100\\,\\text{k}\\Omega \\dots 10\\,\\text{M}\\Omega$' },
  { symbol: '$V_{OH}, V_{OL}$', meaning: t('Niveaux de sortie du comparateur', 'مستويا مخرج المقارن', 'Comparator output levels'), unit: '$6{,}35\\,\\text{V}$, $0{,}1\\,\\text{V}$' },
  { symbol: '$R_{th}, C_{th}$', meaning: t('Résistance et capacité thermiques de l’enceinte', 'المقاومة والسعة الحراريتان للحاضنة', 'Enclosure thermal resistance and capacity'), unit: '$0{,}5\\,\\text{K/W}$, $2000\\,\\text{J/K}$' },
];

export const TH_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · La CTN
  {
    id: 1,
    slug: 'thermostat-ntc',
    pageRef: 'Cas 1 · La CTN',
    title: t('Mesurer la température avec une CTN', 'قياس الحرارة بـ CTN', 'Measuring Temperature with an NTC'),
    subtitle: t(
      'Une couveuse doit rester à $37\\,°\\text{C}$. Le capteur est une thermistance CTN de $10\\,\\text{k}\\Omega$ placée en pont diviseur : sa résistance baisse quand la température monte.',
      'يجب أن تبقى الحاضنة عند $37\\,°\\text{C}$. الحسّاس مقاومة حرارية CTN بقيمة $10\\,\\text{k}\\Omega$ في قنطرة مقسّمة: تنخفض مقاومتها حين ترتفع الحرارة.',
      'An incubator must stay at $37\\,°\\text{C}$. The sensor is a $10\\,\\text{k}\\Omega$ NTC thermistor in a voltage divider: its resistance falls as temperature rises.'
    ),
    analogyTitle: t('Le chemin qui dégèle', 'الطريق الذي يذوب جليده', 'The Thawing Path'),
    analogyText: t(
      'Un chemin gelé freine les passants ; quand il dégèle, ils circulent plus facilement.\n\n- Dans une CTN, la chaleur libère des porteurs de charge : le courant passe mieux.\n- L’effet est fort, environ $-4\\,\\%$ par degré, mais pas linéaire : la CTN réagit beaucoup à froid, moins à chaud.',
      'الطريق المتجمّد يبطّئ المارّة؛ وحين يذوب يمرّون بسهولة أكبر.\n\n- في CTN تحرّر الحرارة حاملات شحنة: يمرّ التيار أفضل.\n- الأثر قويّ، نحو $-4\\,\\%$ لكل درجة، لكنه غير خطّي: تتفاعل CTN كثيراً في البرد وأقلّ في الحرّ.',
      'A frozen path slows walkers down; once it thaws, they move more easily.\n\n- In an NTC, heat frees charge carriers: current flows more easily.\n- The effect is strong, about $-4\\,\\%$ per degree, but not linear: the NTC reacts a lot when cold, less when hot.'
    ),
    theory: [
      {
        fr: "### La loi B\nUne CTN suit, avec une bonne précision entre $0$ et $80\\,°\\text{C}$ :\n\n$R(T) = R_{25}\\, e^{B\\left(\\frac{1}{T} - \\frac{1}{298{,}15\\,\\text{K}}\\right)}$\n\n- $R_{25} = 10\\,\\text{k}\\Omega$, $B = 3950\\,\\text{K}$ (températures en kelvins).\n- À $37\\,°\\text{C}$ : $R = 5{,}99\\,\\text{k}\\Omega$. À $60\\,°\\text{C}$ : $2{,}49\\,\\text{k}\\Omega$.\n- Le coefficient vaut $-B/T^2$ : $-4{,}4\\,\\%/\\text{K}$ à $25\\,°\\text{C}$, $-3{,}6\\,\\%/\\text{K}$ à $60\\,°\\text{C}$.\n\n[À retenir : B se lit sur la fiche technique (souvent 3435, 3950 ou 4050 K) ; une erreur de B décale toute l’échelle.]",
        ar: "### قانون B\nتتبع CTN بدقّة جيّدة بين $0$ و$80\\,°\\text{C}$:\n\n$R(T) = R_{25}\\, e^{B\\left(\\frac{1}{T} - \\frac{1}{298.15\\,\\text{K}}\\right)}$\n\n- ‏$R_{25} = 10\\,\\text{k}\\Omega$ و$B = 3950\\,\\text{K}$ (الحرارات بالكلفن).\n- عند $37\\,°\\text{C}$: ‏$R = 5.99\\,\\text{k}\\Omega$. عند $60\\,°\\text{C}$: ‏$2.49\\,\\text{k}\\Omega$.\n- المعامل يساوي $-B/T^2$: ‏$-4.4\\,\\%/\\text{K}$ عند $25\\,°\\text{C}$ و$-3.6\\,\\%/\\text{K}$ عند $60\\,°\\text{C}$.\n\n[للتذكّر : يُقرأ B في ورقة البيانات (غالباً 3435 أو 3950 أو 4050 K)؛ خطأ في B يُزيح السلّم كلّه.]",
        en: "### The B law\nAn NTC follows, with good accuracy between $0$ and $80\\,°\\text{C}$:\n\n$R(T) = R_{25}\\, e^{B\\left(\\frac{1}{T} - \\frac{1}{298.15\\,\\text{K}}\\right)}$\n\n- $R_{25} = 10\\,\\text{k}\\Omega$, $B = 3950\\,\\text{K}$ (temperatures in kelvins).\n- At $37\\,°\\text{C}$: $R = 5.99\\,\\text{k}\\Omega$. At $60\\,°\\text{C}$: $2.49\\,\\text{k}\\Omega$.\n- The coefficient is $-B/T^2$: $-4.4\\,\\%/\\text{K}$ at $25\\,°\\text{C}$, $-3.6\\,\\%/\\text{K}$ at $60\\,°\\text{C}$.\n\n[Key point : B is read from the datasheet (often 3435, 3950 or 4050 K); a wrong B shifts the whole scale.]",
      },
      {
        fr: "### Le pont diviseur\nLa CTN est en haut, $R_1 = 10\\,\\text{k}\\Omega$ en bas, sous $12\\,\\text{V}$ :\n\n$V = 12\\,\\dfrac{R_1}{R_1 + R_{CTN}}$\n\n- La tension monte avec la température : $6{,}00\\,\\text{V}$ à $25\\,°\\text{C}$, $7{,}51\\,\\text{V}$ à $37\\,°\\text{C}$.\n- La sensibilité est maximale quand $R_{CTN} = R_1$ : $133\\,\\text{mV/K}$ à $25\\,°\\text{C}$, encore $115\\,\\text{mV/K}$ à $37\\,°\\text{C}$, mais seulement $68\\,\\text{mV/K}$ à $60\\,°\\text{C}$.\n- Le courant dans la CTN ($\\approx 0{,}75\\,\\text{mA}$, soit $3\\,\\text{mW}$) l’échauffe un peu : on choisit $R_1$ assez grande pour limiter cet auto-échauffement.\n\n[À retenir : choisir $R_1 \\approx R_{CTN}$ à la température de travail.]",
        ar: "### القنطرة المقسّمة\nCTN في الأعلى و$R_1 = 10\\,\\text{k}\\Omega$ في الأسفل تحت $12\\,\\text{V}$:\n\n$V = 12\\,\\dfrac{R_1}{R_1 + R_{CTN}}$\n\n- يرتفع الجهد مع الحرارة: ‏$6.00\\,\\text{V}$ عند $25\\,°\\text{C}$ و$7.51\\,\\text{V}$ عند $37\\,°\\text{C}$.\n- تبلغ الحساسية أقصاها حين $R_{CTN} = R_1$: ‏$133\\,\\text{mV/K}$ عند $25\\,°\\text{C}$، وما زالت $115\\,\\text{mV/K}$ عند $37\\,°\\text{C}$، لكنها $68\\,\\text{mV/K}$ فقط عند $60\\,°\\text{C}$.\n- التيار في CTN (نحو $0.75\\,\\text{mA}$ أي $3\\,\\text{mW}$) يسخّنها قليلاً: نختار $R_1$ كبيرة بما يكفي للحدّ من هذا التسخين الذاتي.\n\n[للتذكّر : اختاروا $R_1 \\approx R_{CTN}$ عند حرارة العمل.]",
        en: "### The divider\nThe NTC is at the top, $R_1 = 10\\,\\text{k}\\Omega$ at the bottom, from $12\\,\\text{V}$:\n\n$V = 12\\,\\dfrac{R_1}{R_1 + R_{CTN}}$\n\n- Voltage rises with temperature: $6.00\\,\\text{V}$ at $25\\,°\\text{C}$, $7.51\\,\\text{V}$ at $37\\,°\\text{C}$.\n- Sensitivity peaks when $R_{CTN} = R_1$: $133\\,\\text{mV/K}$ at $25\\,°\\text{C}$, still $115\\,\\text{mV/K}$ at $37\\,°\\text{C}$, but only $68\\,\\text{mV/K}$ at $60\\,°\\text{C}$.\n- The current in the NTC ($\\approx 0.75\\,\\text{mA}$, i.e. $3\\,\\text{mW}$) warms it slightly: $R_1$ is chosen large enough to limit this self-heating.\n\n[Key point : choose $R_1 \\approx R_{CTN}$ at the working temperature.]",
      },
    ],
    formula: '$R(T) = R_{25}\\,e^{B(1/T - 1/T_{25})}, \\qquad V = 12\\,\\dfrac{R_1}{R_1 + R(T)}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'th1-ntc',
        pageRef: 'Ex. 1.1',
        title: t('Consigne 37 °C : 5,99 kΩ et 7,51 V', 'القيمة المرجعية 37 °C: ‏5,99 kΩ و7,51 V', '37 °C Set Point: 5.99 kΩ and 7.51 V'),
        summary: t(
          'À $37\\,°\\text{C}$, la CTN vaut $5{,}99\\,\\text{k}\\Omega$ et le pont délivre $7{,}51\\,\\text{V}$, avec $115\\,\\text{mV}$ par kelvin.',
          'عند $37\\,°\\text{C}$ تساوي CTN ‏$5.99\\,\\text{k}\\Omega$ وتعطي القنطرة $7.51\\,\\text{V}$ بـ $115\\,\\text{mV}$ لكل كلفن.',
          'At $37\\,°\\text{C}$, the NTC is $5.99\\,\\text{k}\\Omega$ and the divider gives $7.51\\,\\text{V}$, with $115\\,\\text{mV}$ per kelvin.'
        ),
        howItWorks: t(
          '1. Sonde « CTN » : la résistance (bleue) chute exponentiellement, la tension du pont (orange) monte en S.\n2. Les deux pointillés sont les seuils du comparateur, de part et d’autre de $7{,}51\\,\\text{V}$.\n3. $12 \\times 10 / (10 + 5{,}99) = 7{,}505\\,\\text{V}$.',
          '1. مسبار «CTN»: تنخفض المقاومة (أزرق) أسّياً ويصعد جهد القنطرة (برتقالي) على شكل S.\n2. الخطّان المنقّطان عتبتا المقارن، على جانبي $7.51\\,\\text{V}$.\n3. ‏$12 \\times 10 / (10 + 5.99) = 7.505\\,\\text{V}$.',
          '1. “NTC” probe: resistance (blue) drops exponentially, the divider voltage (orange) rises in an S shape.\n2. The two dotted lines are the comparator thresholds, on either side of $7.51\\,\\text{V}$.\n3. $12 \\times 10 / (10 + 5.99) = 7.505\\,\\text{V}$.'
        ),
        components: ['CTN 10 kΩ B3950', 'R1 10 kΩ'],
      },
      {
        id: 'th1-25',
        pageRef: 'Ex. 1.2',
        title: t('Consigne 25 °C : sensibilité maximale', 'القيمة المرجعية 25 °C: حساسية قصوى', '25 °C Set Point: Maximum Sensitivity'),
        summary: t(
          'À $25\\,°\\text{C}$, $R_{CTN} = R_1$ : le pont est à $6{,}00\\,\\text{V}$ et la sensibilité culmine à $133\\,\\text{mV/K}$.',
          'عند $25\\,°\\text{C}$: ‏$R_{CTN} = R_1$: القنطرة عند $6.00\\,\\text{V}$ والحساسية في ذروتها $133\\,\\text{mV/K}$.',
          'At $25\\,°\\text{C}$, $R_{CTN} = R_1$: the divider sits at $6.00\\,\\text{V}$ and sensitivity peaks at $133\\,\\text{mV/K}$.'
        ),
        howItWorks: t(
          '1. Au point milieu du pont, la pente de la courbe orange est la plus forte.\n2. Les mêmes $130\\,\\text{mV}$ d’hystérésis valent ici $0{,}98\\,\\text{K}$ au lieu de $1{,}13\\,\\text{K}$ à $37\\,°\\text{C}$.\n3. Pour une couveuse, une CTN de $6{,}8\\,\\text{k}\\Omega$ en $R_1$ centrerait mieux le pont sur $37\\,°\\text{C}$.',
          '1. في منتصف القنطرة يكون ميل المنحنى البرتقالي الأشدّ.\n2. الـ $130\\,\\text{mV}$ نفسها من التخلّف تساوي هنا $0.98\\,\\text{K}$ بدل $1.13\\,\\text{K}$ عند $37\\,°\\text{C}$.\n3. لحاضنة، مقاومة $R_1$ بقيمة $6.8\\,\\text{k}\\Omega$ تُمركز القنطرة أفضل على $37\\,°\\text{C}$.',
          '1. At the divider midpoint, the orange curve’s slope is steepest.\n2. The same $130\\,\\text{mV}$ of hysteresis is worth $0.98\\,\\text{K}$ here instead of $1.13\\,\\text{K}$ at $37\\,°\\text{C}$.\n3. For an incubator, a $6.8\\,\\text{k}\\Omega$ $R_1$ would centre the divider better on $37\\,°\\text{C}$.'
        ),
        components: ['Potentiomètre de consigne'],
      },
      {
        id: 'th1-60',
        pageRef: 'Ex. 1.3',
        title: t('Consigne 60 °C : pont tassé', 'القيمة المرجعية 60 °C: قنطرة منضغطة', '60 °C Set Point: Squeezed Divider'),
        summary: t(
          'À $60\\,°\\text{C}$, la CTN ne vaut plus que $2{,}49\\,\\text{k}\\Omega$ : $9{,}61\\,\\text{V}$, sensibilité $68\\,\\text{mV/K}$, hystérésis $1{,}91\\,\\text{K}$.',
          'عند $60\\,°\\text{C}$ لا تساوي CTN إلا $2.49\\,\\text{k}\\Omega$: ‏$9.61\\,\\text{V}$ وحساسية $68\\,\\text{mV/K}$ وتخلّف $1.91\\,\\text{K}$.',
          'At $60\\,°\\text{C}$, the NTC is only $2.49\\,\\text{k}\\Omega$: $9.61\\,\\text{V}$, sensitivity $68\\,\\text{mV/K}$, hysteresis $1.91\\,\\text{K}$.'
        ),
        howItWorks: t(
          '1. Le pont approche de $12\\,\\text{V}$ : chaque kelvin y change de moins en moins la tension.\n2. L’hystérésis fixe en volts ($130\\,\\text{mV}$) s’élargit donc en degrés.\n3. Remède : $R_1 \\approx 2{,}5\\,\\text{k}\\Omega$ pour une consigne à $60\\,°\\text{C}$.',
          '1. تقترب القنطرة من $12\\,\\text{V}$: يغيّر كلّ كلفن الجهد أقلّ فأقلّ.\n2. التخلّف الثابت بالفولت ($130\\,\\text{mV}$) يتّسع إذن بالدرجات.\n3. العلاج: ‏$R_1 \\approx 2.5\\,\\text{k}\\Omega$ لقيمة مرجعية عند $60\\,°\\text{C}$.',
          '1. The divider approaches $12\\,\\text{V}$: each kelvin changes the voltage less and less.\n2. The hysteresis, fixed in volts ($130\\,\\text{mV}$), therefore widens in degrees.\n3. Remedy: $R_1 \\approx 2.5\\,\\text{k}\\Omega$ for a $60\\,°\\text{C}$ set point.'
        ),
        components: ['R1 2,7 kΩ (variante)'],
      },
    ],
    prediction: {
      question: t(
        'On remplace la CTN B3950 par une CTN de même $R_{25}$ mais $B = 3435\\,\\text{K}$, sans retoucher la consigne. La couveuse régule…',
        'نستبدل CTN ‏B3950 بأخرى لها $R_{25}$ نفسها لكن $B = 3435\\,\\text{K}$ دون تعديل القيمة المرجعية. تنظّم الحاضنة…',
        'The B3950 NTC is replaced by one with the same $R_{25}$ but $B = 3435\\,\\text{K}$, without touching the set point. The incubator regulates…'
      ),
      options: [t('à 37 °C', 'عند 37 °C', 'at 37 °C'), t('au-dessus de 37 °C', 'فوق 37 °C', 'above 37 °C'), t('en dessous de 37 °C', 'تحت 37 °C', 'below 37 °C')],
      correctIndex: 1,
      explanation: t(
        'Avec un B plus faible, la CTN baisse moins vite : il faut aller plus haut en température pour atteindre les mêmes $5{,}99\\,\\text{k}\\Omega$ ($\\approx 38{,}9\\,°\\text{C}$). Seul $25\\,°\\text{C}$ reste identique.',
        'مع B أضعف تنخفض CTN أبطأ: يلزم الصعود أعلى في الحرارة لبلوغ $5.99\\,\\text{k}\\Omega$ نفسها (نحو $38.9\\,°\\text{C}$). وحدها $25\\,°\\text{C}$ تبقى متطابقة.',
        'With a lower B, the NTC falls more slowly: temperature must go higher to reach the same $5.99\\,\\text{k}\\Omega$ ($\\approx 38.9\\,°\\text{C}$). Only $25\\,°\\text{C}$ stays the same.'
      ),
    },
    teacherNote: t(
      'Mesurer une CTN à l’ohmmètre dans de l’eau à 0 °C (glace fondante), 25 °C et 60 °C, puis calculer B à partir de deux points : $B = \\ln(R_1/R_2) / (1/T_1 - 1/T_2)$.',
      'قيسوا CTN بالأوم متر في ماء عند 0 °C (جليد ذائب) و25 °C و60 °C، ثم احسبوا B من نقطتين: ‏$B = \\ln(R_1/R_2) / (1/T_1 - 1/T_2)$.',
      'Measure an NTC with an ohmmeter in water at 0 °C (melting ice), 25 °C and 60 °C, then compute B from two points: $B = \\ln(R_1/R_2) / (1/T_1 - 1/T_2)$.'
    ),
  },

  // ------------------------------------------------------------------ 2 · Comparateur à hystérésis
  {
    id: 2,
    slug: 'thermostat-hysteresis',
    pageRef: 'Cas 2 · L’hystérésis',
    title: t('Le comparateur à hystérésis', 'المقارن بالتخلّف', 'The Hysteresis Comparator'),
    subtitle: t(
      'Un LM393 compare la tension du pont à la consigne. Une résistance de réaction $R_f$ crée deux seuils distincts : le chauffage s’enclenche sous l’un et se coupe au-dessus de l’autre.',
      'يقارن LM393 جهد القنطرة بالقيمة المرجعية. تنشئ مقاومة ارتداد $R_f$ عتبتين متمايزتين: يشتغل التسخين تحت إحداهما ويتوقّف فوق الأخرى.',
      'An LM393 compares the divider voltage with the set point. A feedback resistor $R_f$ creates two distinct thresholds: heating turns on below one and off above the other.'
    ),
    analogyTitle: t('La porte qui claque', 'الباب الذي يُصفق', 'The Slamming Door'),
    analogyText: t(
      'Une porte poussée par un courant d’air hésite au milieu et bat sans cesse.\n\n- Un aimant de porte la retient : il faut pousser franchement pour l’ouvrir, puis franchement pour la refermer.\n- L’hystérésis est cet aimant : elle empêche le relais de battre quand la température hésite autour de la consigne.',
      'الباب الذي يدفعه تيار هواء يتردّد في الوسط ويُصفق دون توقّف.\n\n- مغناطيس الباب يمسكه: يجب الدفع بحزم لفتحه، ثم بحزم لغلقه.\n- التخلّف هو هذا المغناطيس: يمنع المرحّل من الارتجاف حين تتردّد الحرارة حول القيمة المرجعية.',
      'A door pushed by a draught hesitates in the middle and keeps banging.\n\n- A door magnet holds it: you must push firmly to open it, then firmly to close it.\n- Hysteresis is that magnet: it stops the relay from chattering when temperature hovers around the set point.'
    ),
    theory: [
      {
        fr: "### Deux seuils\nLa tension du pont arrive sur l’entrée inverseuse ; la consigne $V_{ref}$ arrive sur l’entrée non inverseuse par $R_{in} = 10\\,\\text{k}\\Omega$, avec $R_f$ vers la sortie :\n\n$V_+ = V_{ref}\\,\\dfrac{R_f}{R_{in} + R_f} + V_{out}\\,\\dfrac{R_{in}}{R_{in} + R_f}$\n\n- Sortie haute ($V_{OH} = 6{,}35\\,\\text{V}$, chauffage en marche) : seuil haut, le chauffage se coupe quand le pont le dépasse.\n- Sortie basse ($0{,}1\\,\\text{V}$) : seuil bas, le chauffage repart quand le pont redescend dessous.\n- Écart : $\\Delta V = (V_{OH} - V_{OL})\\,R_{in}/(R_{in} + R_f) = 130\\,\\text{mV}$ avec $R_f = 470\\,\\text{k}\\Omega$.\n\n[À retenir : l’hystérésis en degrés vaut $\\Delta V$ divisé par la sensibilité du pont.]",
        ar: "### عتبتان\nيصل جهد القنطرة إلى المدخل العاكس؛ وتصل القيمة المرجعية $V_{ref}$ إلى المدخل غير العاكس عبر $R_{in} = 10\\,\\text{k}\\Omega$، مع $R_f$ نحو المخرج:\n\n$V_+ = V_{ref}\\,\\dfrac{R_f}{R_{in} + R_f} + V_{out}\\,\\dfrac{R_{in}}{R_{in} + R_f}$\n\n- مخرج مرتفع ($V_{OH} = 6.35\\,\\text{V}$، التسخين يعمل): عتبة عليا، يتوقّف التسخين حين تتجاوزها القنطرة.\n- مخرج منخفض ($0.1\\,\\text{V}$): عتبة دنيا، يعود التسخين حين تنزل القنطرة تحتها.\n- الفرق: ‏$\\Delta V = (V_{OH} - V_{OL})\\,R_{in}/(R_{in} + R_f) = 130\\,\\text{mV}$ مع $R_f = 470\\,\\text{k}\\Omega$.\n\n[للتذكّر : التخلّف بالدرجات يساوي $\\Delta V$ مقسوماً على حساسية القنطرة.]",
        en: "### Two thresholds\nThe divider voltage goes to the inverting input; the set point $V_{ref}$ goes to the non-inverting input through $R_{in} = 10\\,\\text{k}\\Omega$, with $R_f$ to the output:\n\n$V_+ = V_{ref}\\,\\dfrac{R_f}{R_{in} + R_f} + V_{out}\\,\\dfrac{R_{in}}{R_{in} + R_f}$\n\n- Output high ($V_{OH} = 6.35\\,\\text{V}$, heater on): high threshold, heating stops when the divider exceeds it.\n- Output low ($0.1\\,\\text{V}$): low threshold, heating restarts when the divider drops below it.\n- Gap: $\\Delta V = (V_{OH} - V_{OL})\\,R_{in}/(R_{in} + R_f) = 130\\,\\text{mV}$ with $R_f = 470\\,\\text{k}\\Omega$.\n\n[Key point : the hysteresis in degrees is $\\Delta V$ divided by the divider sensitivity.]",
      },
      {
        fr: "### Pourquoi $V_{OH} = 6{,}35\\,\\text{V}$\nLe LM393 a une sortie à collecteur ouvert : elle sait tirer vers la masse, pas vers le haut.\n\n- $R_{pu} = 4{,}7\\,\\text{k}\\Omega$ tire la sortie vers $12\\,\\text{V}$, mais $R_b = 4{,}7\\,\\text{k}\\Omega$ et la base de Q1 la chargent.\n- $V_{OH} = 0{,}7 + 11{,}3/2 = 6{,}35\\,\\text{V}$ : c’est cette valeur, pas $12\\,\\text{V}$, qui fixe l’hystérésis.\n- Trop d’hystérésis : la température oscille largement. Trop peu : le bruit ($\\pm 4\\,\\text{mV}$ ici) fait battre le relais.\n\n[À retenir : choisir $\\Delta V$ nettement supérieur au bruit crête-à-crête de la mesure.]",
        ar: "### لماذا $V_{OH} = 6.35\\,\\text{V}$\nلـ LM393 مخرج بمجمّع مفتوح: يستطيع السحب نحو الأرضي لا نحو الأعلى.\n\n- تسحب $R_{pu} = 4.7\\,\\text{k}\\Omega$ المخرج نحو $12\\,\\text{V}$، لكن $R_b = 4.7\\,\\text{k}\\Omega$ وقاعدة Q1 تحمّلانه.\n- ‏$V_{OH} = 0.7 + 11.3/2 = 6.35\\,\\text{V}$: هذه القيمة لا $12\\,\\text{V}$ هي التي تحدّد التخلّف.\n- تخلّف كبير جداً: تتأرجح الحرارة بقوّة. صغير جداً: يجعل الضجيج ($\\pm 4\\,\\text{mV}$ هنا) المرحّل يرتجف.\n\n[للتذكّر : اختاروا $\\Delta V$ أكبر بوضوح من ضجيج القياس من القمّة إلى القمّة.]",
        en: "### Why $V_{OH} = 6.35\\,\\text{V}$\nThe LM393 has an open-collector output: it can pull to ground, not up.\n\n- $R_{pu} = 4.7\\,\\text{k}\\Omega$ pulls the output towards $12\\,\\text{V}$, but $R_b = 4.7\\,\\text{k}\\Omega$ and Q1’s base load it.\n- $V_{OH} = 0.7 + 11.3/2 = 6.35\\,\\text{V}$: this value, not $12\\,\\text{V}$, sets the hysteresis.\n- Too much hysteresis: temperature swings widely. Too little: noise ($\\pm 4\\,\\text{mV}$ here) makes the relay chatter.\n\n[Key point : choose $\\Delta V$ well above the peak-to-peak measurement noise.]",
      },
    ],
    formula: '$\\Delta V = (V_{OH} - V_{OL})\\,\\dfrac{R_{in}}{R_{in} + R_f}, \\qquad \\Delta T \\approx \\dfrac{\\Delta V}{dV/dT}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'th2-hyst',
        pageRef: 'Ex. 2.1',
        title: t('Seuils 36,44 / 37,57 °C', 'العتبتان 36,44 / 37,57 °C', 'Thresholds 36.44 / 37.57 °C'),
        summary: t(
          'Avec $R_f = 470\\,\\text{k}\\Omega$ : $\\Delta V = 130\\,\\text{mV}$, soit $1{,}13\\,\\text{K}$ entre la mise en marche et l’arrêt.',
          'مع $R_f = 470\\,\\text{k}\\Omega$: ‏$\\Delta V = 130\\,\\text{mV}$ أي $1.13\\,\\text{K}$ بين التشغيل والإيقاف.',
          'With $R_f = 470\\,\\text{k}\\Omega$: $\\Delta V = 130\\,\\text{mV}$, i.e. $1.13\\,\\text{K}$ between switch-on and switch-off.'
        ),
        howItWorks: t(
          '1. Sonde « Hystérésis » : en montant (rouge), la sortie bascule à $37{,}57\\,°\\text{C}$ ; en descendant (bleu pointillé), à $36{,}44\\,°\\text{C}$.\n2. $6{,}25\\,\\text{V} \\times 10 / 480 = 130\\,\\text{mV}$ ; $130 / 115 = 1{,}13\\,\\text{K}$.\n3. Le cycle n’est pas tout à fait centré sur $37\\,°\\text{C}$ : la courbe de la CTN n’est pas droite.',
          '1. مسبار «التخلّف»: صعوداً (أحمر) ينقلب المخرج عند $37.57\\,°\\text{C}$؛ ونزولاً (أزرق منقّط) عند $36.44\\,°\\text{C}$.\n2. ‏$6.25\\,\\text{V} \\times 10 / 480 = 130\\,\\text{mV}$؛ ‏$130 / 115 = 1.13\\,\\text{K}$.\n3. الدورة ليست متمركزة تماماً على $37\\,°\\text{C}$: منحنى CTN ليس مستقيماً.',
          '1. “Hysteresis” probe: going up (red), the output flips at $37.57\\,°\\text{C}$; going down (blue dotted), at $36.44\\,°\\text{C}$.\n2. $6.25\\,\\text{V} \\times 10 / 480 = 130\\,\\text{mV}$; $130 / 115 = 1.13\\,\\text{K}$.\n3. The loop is not quite centred on $37\\,°\\text{C}$: the NTC curve is not straight.'
        ),
        components: ['LM393', 'R_f 470 kΩ'],
      },
      {
        id: 'th2-narrow',
        pageRef: 'Ex. 2.2',
        title: t('R_f = 2,2 MΩ : 0,24 K', 'R_f = 2,2 MΩ: ‏0,24 K', 'R_f = 2.2 MΩ: 0.24 K'),
        summary: t(
          'L’hystérésis tombe à $28\\,\\text{mV}$ ($0{,}24\\,\\text{K}$) : l’enceinte reste entre $36{,}6$ et $37{,}6\\,°\\text{C}$, mais le relais commute $44$ fois par heure.',
          'ينخفض التخلّف إلى $28\\,\\text{mV}$ ‏($0.24\\,\\text{K}$): تبقى الحاضنة بين $36.6$ و$37.6\\,°\\text{C}$، لكن المرحّل يبدّل $44$ مرّة في الساعة.',
          'Hysteresis drops to $28\\,\\text{mV}$ ($0.24\\,\\text{K}$): the enclosure stays between $36.6$ and $37.6\\,°\\text{C}$, but the relay switches $44$ times per hour.'
        ),
        howItWorks: t(
          '1. Sonde « Cycle » : les créneaux bleus du relais sont deux fois plus serrés qu’avec $470\\,\\text{k}\\Omega$.\n2. L’amplitude réelle ($1\\,\\text{K}$) dépasse largement l’hystérésis : le capteur a $20\\,\\text{s}$ de retard, l’enceinte continue de chauffer après la coupure.\n3. Moins d’hystérésis ne veut pas dire régulation beaucoup plus fine.',
          '1. مسبار «الدورة»: نبضات المرحّل الزرقاء أكثر تقارباً بمرّتين منها مع $470\\,\\text{k}\\Omega$.\n2. السعة الفعلية ($1\\,\\text{K}$) تتجاوز التخلّف كثيراً: للحسّاس تأخّر $20\\,\\text{s}$ وتواصل الحاضنة التسخين بعد القطع.\n3. تخلّف أقلّ لا يعني تنظيماً أدقّ بكثير.',
          '1. “Cycle” probe: the blue relay pulses are twice as tight as with $470\\,\\text{k}\\Omega$.\n2. The actual swing ($1\\,\\text{K}$) far exceeds the hysteresis: the sensor lags by $20\\,\\text{s}$, and the enclosure keeps heating after switch-off.\n3. Less hysteresis does not mean much finer regulation.'
        ),
        components: ['R_f 2,2 MΩ'],
      },
      {
        id: 'th2-chatter',
        pageRef: 'Ex. 2.3',
        title: t('R_f = 10 MΩ : le relais bat', 'R_f = 10 MΩ: المرحّل يرتجف', 'R_f = 10 MΩ: The Relay Chatters'),
        summary: t(
          '$6\\,\\text{mV}$ d’hystérésis contre $\\pm 4\\,\\text{mV}$ de bruit : $114$ commutations par heure, souvent en rafales à chaque passage de seuil.',
          '‏$6\\,\\text{mV}$ من التخلّف مقابل $\\pm 4\\,\\text{mV}$ من الضجيج: ‏$114$ تبديلاً في الساعة، غالباً على دفعات عند كلّ عبور للعتبة.',
          '$6\\,\\text{mV}$ of hysteresis against $\\pm 4\\,\\text{mV}$ of noise: $114$ switchings per hour, often in bursts at each threshold crossing.'
        ),
        howItWorks: t(
          '1. Le bruit crête-à-crête ($8\\,\\text{mV}$) dépasse l’écart entre les seuils : près du seuil, la sortie bascule au gré du bruit.\n2. À $114$ manœuvres par heure, les $100\\,000$ manœuvres garanties à charge nominale sont atteintes en $37$ jours.\n3. Remède : revenir à $470\\,\\text{k}\\Omega$, et filtrer la mesure par un condensateur de $100\\,\\text{nF}$ sur le pont.',
          '1. يتجاوز الضجيج من القمّة إلى القمّة ($8\\,\\text{mV}$) الفرق بين العتبتين: قرب العتبة ينقلب المخرج تبعاً للضجيج.\n2. عند $114$ مناورة في الساعة تُبلغ $100\\,000$ مناورة المضمونة عند الحمل الاسمي في $37$ يوماً.\n3. العلاج: العودة إلى $470\\,\\text{k}\\Omega$ وترشيح القياس بمكثّف $100\\,\\text{nF}$ على القنطرة.',
          '1. Peak-to-peak noise ($8\\,\\text{mV}$) exceeds the gap between thresholds: near the threshold, the output flips with the noise.\n2. At $114$ operations per hour, the $100{,}000$ operations guaranteed at rated load are reached in $37$ days.\n3. Remedy: go back to $470\\,\\text{k}\\Omega$, and filter the measurement with a $100\\,\\text{nF}$ capacitor on the divider.'
        ),
        components: ['R_f 10 MΩ'],
      },
    ],
    prediction: {
      question: t(
        'On double $R_f$ (de $470\\,\\text{k}\\Omega$ à $940\\,\\text{k}\\Omega$). L’hystérésis en degrés…',
        'نضاعف $R_f$ (من $470\\,\\text{k}\\Omega$ إلى $940\\,\\text{k}\\Omega$). التخلّف بالدرجات…',
        'We double $R_f$ (from $470\\,\\text{k}\\Omega$ to $940\\,\\text{k}\\Omega$). The hysteresis in degrees…'
      ),
      options: [t('double', 'يتضاعف', 'doubles'), t('est divisée par deux environ', 'يُقسم على اثنين تقريباً', 'is roughly halved'), t('ne change pas', 'لا يتغيّر', 'does not change')],
      correctIndex: 1,
      explanation: t(
        '$\\Delta V \\propto R_{in}/(R_{in} + R_f)$ : $10/480$ devient $10/950$, soit $\\approx 0{,}5\\times$. On passe d’environ $1{,}1$ à $0{,}57\\,\\text{K}$.',
        '‏$\\Delta V \\propto R_{in}/(R_{in} + R_f)$: يصير $10/480$ ‏$10/950$ أي نحو $0.5\\times$. ننتقل من نحو $1.1$ إلى $0.57\\,\\text{K}$.',
        '$\\Delta V \\propto R_{in}/(R_{in} + R_f)$: $10/480$ becomes $10/950$, about $0.5\\times$. It goes from about $1.1$ to $0.57\\,\\text{K}$.'
      ),
    },
    teacherNote: t(
      'Remplacer la CTN par un potentiomètre de $10\\,\\text{k}\\Omega$ et le tourner lentement en mesurant les deux tensions de basculement au voltmètre : on retrouve $\\Delta V$ sans attendre que l’enceinte chauffe.',
      'استبدلوا CTN بمقياس جهد $10\\,\\text{k}\\Omega$ وأديروه ببطء مع قياس جهدَي الانقلاب بالفولتمتر: نجد $\\Delta V$ دون انتظار تسخين الحاضنة.',
      'Replace the NTC with a $10\\,\\text{k}\\Omega$ potentiometer and turn it slowly while measuring both switching voltages with a voltmeter: you find $\\Delta V$ without waiting for the enclosure to heat.'
    ),
  },

  // ------------------------------------------------------------------ 3 · Transistor et relais
  {
    id: 3,
    slug: 'thermostat-relay',
    pageRef: 'Cas 3 · Le relais',
    title: t('Commander un relais avec un transistor', 'قيادة مرحّل بترانزستور', 'Driving a Relay with a Transistor'),
    subtitle: t(
      'Le comparateur ne fournit qu’un millampère ; la bobine du relais en demande trente. Un BC337 en commutation fait le lien, protégé par une diode de roue libre.',
      'لا يقدّم المقارن إلا ميلي أمبير؛ ويطلب ملف المرحّل ثلاثين. يربط بينهما BC337 في وضع التبديل، محميّاً بدايود عجلة حرّة.',
      'The comparator only supplies a milliamp; the relay coil needs thirty. A switching BC337 bridges the gap, protected by a freewheel diode.'
    ),
    analogyTitle: t('Le volant d’inertie', 'دولاب القصور', 'The Flywheel'),
    analogyText: t(
      'Une bobine se comporte comme un volant d’inertie pour le courant.\n\n- On peut le lancer progressivement.\n- Mais on ne peut pas l’arrêter net : si on bloque brutalement, toute son énergie part dans l’obstacle.\n- La diode de roue libre laisse le volant ralentir tranquillement en tournant sur lui-même.',
      'يتصرّف الملف كدولاب قصور للتيار.\n\n- يمكن إطلاقه تدريجياً.\n- لكن لا يمكن إيقافه فجأة: إذا سُدّ بعنف ذهبت كلّ طاقته في العائق.\n- يترك دايود العجلة الحرّة الدولاب يتباطأ بهدوء وهو يدور على نفسه.',
      'A coil behaves like a flywheel for current.\n\n- You can spin it up gradually.\n- But you cannot stop it dead: block it abruptly and all its energy goes into the obstacle.\n- The freewheel diode lets the flywheel slow down calmly, spinning on itself.'
    ),
    theory: [
      {
        fr: "### Le transistor en saturation\nLa bobine de $400\\,\\Omega$ sous $12\\,\\text{V}$ tire $I_C = (12 - 0{,}1)/400 = 29{,}8\\,\\text{mA}$.\n\n- Courant de base : $I_B = (12 - 0{,}7)/(R_{pu} + R_b) = 1{,}20\\,\\text{mA}$.\n- Gain forcé $\\beta_F = I_C/I_B = 25$ ; le BC337 en garantit au moins $100$ : il est franchement saturé, $V_{CE} \\approx 0{,}1\\,\\text{V}$.\n- Puissance dissipée : $\\approx 4\\,\\text{mW}$, aucun radiateur.\n\n[À retenir : en commutation, viser un gain forcé de 10 à 30, bien sous le $h_{FE}$ minimal.]",
        ar: "### الترانزستور في التشبّع\nيسحب الملف $400\\,\\Omega$ تحت $12\\,\\text{V}$ ‏$I_C = (12 - 0.1)/400 = 29.8\\,\\text{mA}$.\n\n- تيار القاعدة: ‏$I_B = (12 - 0.7)/(R_{pu} + R_b) = 1.20\\,\\text{mA}$.\n- الربح القسري $\\beta_F = I_C/I_B = 25$؛ ويضمن BC337 ‏$100$ على الأقلّ: إنه مشبَع بوضوح، ‏$V_{CE} \\approx 0.1\\,\\text{V}$.\n- القدرة المبدّدة: نحو $4\\,\\text{mW}$، دون مبدّد.\n\n[للتذكّر : في التبديل استهدفوا ربحاً قسرياً من 10 إلى 30، أقلّ بكثير من $h_{FE}$ الأدنى.]",
        en: "### The transistor in saturation\nThe $400\\,\\Omega$ coil at $12\\,\\text{V}$ draws $I_C = (12 - 0.1)/400 = 29.8\\,\\text{mA}$.\n\n- Base current: $I_B = (12 - 0.7)/(R_{pu} + R_b) = 1.20\\,\\text{mA}$.\n- Forced gain $\\beta_F = I_C/I_B = 25$; the BC337 guarantees at least $100$: it is firmly saturated, $V_{CE} \\approx 0.1\\,\\text{V}$.\n- Dissipation: $\\approx 4\\,\\text{mW}$, no heatsink.\n\n[Key point : when switching, aim for a forced gain of 10 to 30, well below the minimum $h_{FE}$.]",
      },
      {
        fr: "### La diode de roue libre\nQuand Q1 se bloque, la bobine ($L \\approx 0{,}5\\,\\text{H}$, ordre de grandeur) veut garder ses $30\\,\\text{mA}$.\n\n- **Avec diode** (1N4148 en inverse sur la bobine) : le collecteur monte à $12 + 0{,}75 = 12{,}8\\,\\text{V}$, le courant décroît en $\\tau = L/R = 1{,}25\\,\\text{ms}$ ; le relais retombe $2{,}3\\,\\text{ms}$ plus tard.\n- **Sans diode** : la tension monte jusqu’au claquage de Q1 ($\\approx 50\\,\\text{V}$) qui absorbe $\\frac12 L I^2 \\approx 0{,}24\\,\\text{mJ}$ à chaque coupure.\n- La diode ralentit un peu la retombée ; si cela gêne, une Zener en série avec la diode accélère la décroissance.\n\n[À retenir : toute charge inductive commandée par un transistor a besoin d’un chemin pour son courant à la coupure.]",
        ar: "### دايود العجلة الحرّة\nحين ينقطع Q1 يريد الملف ($L \\approx 0.5\\,\\text{H}$، رتبة مقدار) الإبقاء على $30\\,\\text{mA}$.\n\n- **مع دايود** (1N4148 عكسياً على الملف): يصعد المجمّع إلى $12 + 0.75 = 12.8\\,\\text{V}$ ويتناقص التيار بـ $\\tau = L/R = 1.25\\,\\text{ms}$؛ يرتخي المرحّل بعد $2.3\\,\\text{ms}$.\n- **دون دايود**: يصعد الجهد حتى انهيار Q1 (نحو $50\\,\\text{V}$) الذي يمتصّ $\\frac12 L I^2 \\approx 0.24\\,\\text{mJ}$ عند كلّ قطع.\n- يبطّئ الدايود الارتخاء قليلاً؛ وإن أزعج ذلك فإن زينر على التسلسل مع الدايود تسرّع التناقص.\n\n[للتذكّر : كلّ حمل حثّي يقوده ترانزستور يحتاج مساراً لتياره عند القطع.]",
        en: "### The freewheel diode\nWhen Q1 turns off, the coil ($L \\approx 0.5\\,\\text{H}$, order of magnitude) wants to keep its $30\\,\\text{mA}$.\n\n- **With a diode** (1N4148 reversed across the coil): the collector rises to $12 + 0.75 = 12.8\\,\\text{V}$, current decays with $\\tau = L/R = 1.25\\,\\text{ms}$; the relay drops out $2.3\\,\\text{ms}$ later.\n- **Without a diode**: voltage climbs until Q1 breaks down ($\\approx 50\\,\\text{V}$), absorbing $\\frac12 L I^2 \\approx 0.24\\,\\text{mJ}$ at each turn-off.\n- The diode slows the drop-out a little; if that matters, a Zener in series with the diode speeds up the decay.\n\n[Key point : any inductive load driven by a transistor needs a path for its current at turn-off.]",
      },
    ],
    formula: '$I_C = \\dfrac{V_{CC} - V_{CE,sat}}{R_{bob}}, \\quad \\beta_F = \\dfrac{I_C}{I_B}, \\quad E = \\tfrac12 L I_C^2$',
    formulaVars: VARS,
    examples: [
      {
        id: 'th3-switch',
        pageRef: 'Ex. 3.1',
        title: t('Coupure propre : 12,8 V', 'قطع نظيف: ‏12,8 V', 'Clean Turn-Off: 12.8 V'),
        summary: t(
          'À la coupure, la diode limite le collecteur à $12{,}8\\,\\text{V}$ et le courant de bobine décroît en exponentielle ; le relais retombe après $2{,}3\\,\\text{ms}$.',
          'عند القطع يحدّ الدايود المجمّع عند $12.8\\,\\text{V}$ ويتناقص تيار الملف أسّياً؛ يرتخي المرحّل بعد $2.3\\,\\text{ms}$.',
          'At turn-off, the diode limits the collector to $12.8\\,\\text{V}$ and the coil current decays exponentially; the relay drops out after $2.3\\,\\text{ms}$.'
        ),
        howItWorks: t(
          '1. Sonde « Coupure » : $V_{CE}$ passe de $0{,}1$ à $12{,}8\\,\\text{V}$ puis retombe à $12\\,\\text{V}$ quand le courant s’annule.\n2. Le courant suit $30\\,\\text{mA} \\times e^{-t/1{,}25\\,\\text{ms}}$ (un peu plus vite, à cause des $0{,}75\\,\\text{V}$ de la diode).\n3. La retombée est atteinte quand le courant passe sous $3\\,\\text{mA}$ (tension de retombée $1{,}2\\,\\text{V}$).',
          '1. مسبار «القطع»: ينتقل $V_{CE}$ من $0.1$ إلى $12.8\\,\\text{V}$ ثم ينزل إلى $12\\,\\text{V}$ حين ينعدم التيار.\n2. يتبع التيار $30\\,\\text{mA} \\times e^{-t/1.25\\,\\text{ms}}$ (أسرع قليلاً بسبب $0.75\\,\\text{V}$ للدايود).\n3. يتحقّق الارتخاء حين ينزل التيار تحت $3\\,\\text{mA}$ (جهد الارتخاء $1.2\\,\\text{V}$).',
          '1. “Turn-off” probe: $V_{CE}$ goes from $0.1$ to $12.8\\,\\text{V}$, then falls back to $12\\,\\text{V}$ when the current reaches zero.\n2. The current follows $30\\,\\text{mA} \\times e^{-t/1.25\\,\\text{ms}}$ (slightly faster, because of the diode’s $0.75\\,\\text{V}$).\n3. Drop-out happens when current falls below $3\\,\\text{mA}$ (drop-out voltage $1.2\\,\\text{V}$).'
        ),
        components: ['BC337', '1N4148', 'Relais 12 V 400 Ω'],
      },
      {
        id: 'th3-ops',
        pageRef: 'Ex. 3.2',
        title: t('175 000 manœuvres par an', '175 000 مناورة في السنة', '175,000 Operations per Year'),
        summary: t(
          'Le relais commute $20$ fois par heure, soit $175\\,000$ manœuvres par an : la durée de vie électrique du contact devient le vrai sujet.',
          'يبدّل المرحّل $20$ مرّة في الساعة أي $175\\,000$ مناورة في السنة: يصير العمر الكهربائي للتماس هو المسألة الحقيقية.',
          'The relay switches $20$ times per hour, i.e. $175{,}000$ operations per year: the contact’s electrical life becomes the real issue.'
        ),
        howItWorks: t(
          '1. Les relais de ce type sont souvent garantis $\\approx 100\\,000$ manœuvres à leur courant nominal ($10\\,\\text{A}$) ; à $0{,}43\\,\\text{A}$ (chauffage de $100\\,\\text{W}$ sous $230\\,\\text{V}$), la durée de vie est bien plus longue.\n2. Ce sont l’arc et l’échauffement à l’ouverture qui usent les contacts, pas le nombre de manœuvres en soi.\n3. Pour une charge commutée très souvent, on préfère un relais statique (triac) ou un MOSFET.',
          '1. غالباً ما تُضمن مرحّلات هذا النوع نحو $100\\,000$ مناورة عند تيارها الاسمي ($10\\,\\text{A}$)؛ وعند $0.43\\,\\text{A}$ (تسخين $100\\,\\text{W}$ تحت $230\\,\\text{V}$) يكون العمر أطول بكثير.\n2. القوس والتسخين عند الفتح هما ما يُبلي التماسات لا عدد المناورات في حدّ ذاته.\n3. لحمل يُبدَّل كثيراً جداً يُفضَّل مرحّل ساكن (ترياك) أو MOSFET.',
          '1. Relays of this kind are often rated $\\approx 100{,}000$ operations at their nominal current ($10\\,\\text{A}$); at $0.43\\,\\text{A}$ (a $100\\,\\text{W}$ heater on $230\\,\\text{V}$), life is much longer.\n2. It is the arc and heating at opening that wear the contacts, not the number of operations as such.\n3. For a load switched very often, a solid-state relay (triac) or a MOSFET is preferred.'
        ),
        components: ['Relais 10 A 250 V~'],
      },
      {
        id: 'th3-wide',
        pageRef: 'Ex. 3.3',
        title: t('R_f = 100 kΩ : moins de manœuvres', 'R_f = 100 kΩ: مناورات أقلّ', 'R_f = 100 kΩ: Fewer Operations'),
        summary: t(
          '$4{,}9\\,\\text{K}$ d’hystérésis : $7$ cycles par heure seulement, mais l’enceinte oscille entre $34{,}3$ et $40{,}1\\,°\\text{C}$.',
          '‏$4.9\\,\\text{K}$ من التخلّف: ‏$7$ دورات فقط في الساعة، لكن الحاضنة تتأرجح بين $34.3$ و$40.1\\,°\\text{C}$.',
          '$4.9\\,\\text{K}$ of hysteresis: only $7$ cycles per hour, but the enclosure swings between $34.3$ and $40.1\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. $6{,}25 \\times 10/110 = 568\\,\\text{mV}$, soit $4{,}9\\,\\text{K}$.\n2. Trois fois moins de manœuvres qu’avec $470\\,\\text{k}\\Omega$.\n3. Pour des œufs, $\\pm 3\\,\\text{K}$ est inacceptable : le compromis se fait sur la précision exigée, pas sur le relais.',
          '1. ‏$6.25 \\times 10/110 = 568\\,\\text{mV}$ أي $4.9\\,\\text{K}$.\n2. مناورات أقلّ بثلاث مرّات منها مع $470\\,\\text{k}\\Omega$.\n3. للبيض، ‏$\\pm 3\\,\\text{K}$ غير مقبولة: يُعقد الحلّ الوسط على الدقّة المطلوبة لا على المرحّل.',
          '1. $6.25 \\times 10/110 = 568\\,\\text{mV}$, i.e. $4.9\\,\\text{K}$.\n2. Three times fewer operations than with $470\\,\\text{k}\\Omega$.\n3. For eggs, $\\pm 3\\,\\text{K}$ is unacceptable: the trade-off is set by the required accuracy, not by the relay.'
        ),
        components: ['R_f 100 kΩ'],
      },
    ],
    prediction: {
      question: t(
        'On remplace le BC337 par un transistor de $h_{FE}$ minimal $= 20$, sans toucher aux résistances. Que risque-t-on ?',
        'نستبدل BC337 بترانزستور $h_{FE}$ الأدنى له $= 20$ دون لمس المقاومات. ما الخطر؟',
        'The BC337 is replaced by a transistor with minimum $h_{FE} = 20$, keeping the resistors. What is the risk?'
      ),
      options: [t('Rien', 'لا شيء', 'Nothing'), t('Un transistor mal saturé qui chauffe et un relais qui colle mal', 'ترانزستور غير مشبَع جيّداً يسخن ومرحّل لا يلتصق جيّداً', 'A poorly saturated transistor that heats up and a relay that pulls in badly'), t('Un pic de tension plus élevé', 'ذروة جهد أعلى', 'A higher voltage spike')],
      correctIndex: 1,
      explanation: t(
        'Avec $1{,}2\\,\\text{mA}$ de base et $h_{FE} = 20$, le collecteur ne peut tirer que $24\\,\\text{mA}$ : $V_{CE}$ remonte, la bobine ne reçoit plus ses $12\\,\\text{V}$. Il faut un $h_{FE}$ minimal bien supérieur au gain forcé.',
        'بتيار قاعدة $1.2\\,\\text{mA}$ و$h_{FE} = 20$ لا يسحب المجمّع إلا $24\\,\\text{mA}$: يرتفع $V_{CE}$ ولا يتلقّى الملف $12\\,\\text{V}$. يلزم $h_{FE}$ أدنى أكبر بكثير من الربح القسري.',
        'With $1.2\\,\\text{mA}$ of base current and $h_{FE} = 20$, the collector can only draw $24\\,\\text{mA}$: $V_{CE}$ rises and the coil no longer gets its $12\\,\\text{V}$. The minimum $h_{FE}$ must be well above the forced gain.'
      ),
    },
    teacherNote: t(
      'À l’oscilloscope, observer le collecteur de Q1 à la coupure avec puis sans la diode (alimentation limitée en courant) : le pic sans diode est spectaculaire. Ne pas laisser le montage longtemps sans diode.',
      'بواسطة راسم الإشارة، لاحظوا مجمّع Q1 عند القطع مع الدايود ثم دونه (تغذية محدودة التيار): الذروة دون دايود مذهلة. لا تتركوا التركيب طويلاً دون دايود.',
      'On the oscilloscope, watch Q1’s collector at turn-off with and then without the diode (current-limited supply): the spike without the diode is spectacular. Do not leave the circuit long without the diode.'
    ),
  },

  // ------------------------------------------------------------------ 4 · Régulation
  {
    id: 4,
    slug: 'thermostat-loop',
    pageRef: 'Cas 4 · Régulation',
    title: t('La boucle de régulation tout-ou-rien', 'حلقة التنظيم كلّ أو لا شيء', 'The On-Off Control Loop'),
    subtitle: t(
      'L’enceinte stocke la chaleur et en perd vers l’extérieur ; le capteur réagit avec retard. Ensemble, ils fixent l’amplitude réelle des oscillations et le temps de mise en température.',
      'تخزّن الحاضنة الحرارة وتفقد منها نحو الخارج؛ ويتفاعل الحسّاس متأخّراً. معاً يحدّدان السعة الفعلية للتذبذبات وزمن بلوغ الحرارة.',
      'The enclosure stores heat and loses it to the outside; the sensor reacts with a delay. Together, they set the real oscillation swing and the warm-up time.'
    ),
    analogyTitle: t('La douche qui réagit tard', 'الدُّش الذي يتفاعل متأخّراً', 'The Slow Shower'),
    analogyText: t(
      'Dans une douche dont l’eau met dix secondes à arriver, on tourne le robinet, rien ne change, on tourne encore… et on se brûle.\n\n- Le retard entre l’action et la mesure provoque des dépassements.\n- Le thermostat dépasse ses seuils pour la même raison : l’enceinte et le capteur ne réagissent pas instantanément.',
      'في دشّ يحتاج ماؤه عشر ثوانٍ للوصول، ندير الصنبور فلا يتغيّر شيء، ندير أكثر… فنحترق.\n\n- التأخّر بين الفعل والقياس يسبّب تجاوزات.\n- يتجاوز منظّم الحرارة عتبتيه للسبب نفسه: الحاضنة والحسّاس لا يتفاعلان لحظياً.',
      'In a shower whose water takes ten seconds to arrive, you turn the tap, nothing changes, you turn it more… and get scalded.\n\n- The delay between action and measurement causes overshoot.\n- The thermostat overshoots its thresholds for the same reason: the enclosure and the sensor do not react instantly.'
    ),
    theory: [
      {
        fr: "### Le modèle thermique\nL’enceinte a une capacité thermique $C_{th} = 2000\\,\\text{J/K}$ et perd sa chaleur par $R_{th} = 0{,}5\\,\\text{K/W}$ :\n\n$C_{th}\\,\\dfrac{dT}{dt} = P - \\dfrac{T - T_a}{R_{th}}$\n\n- Constante de temps $\\tau = R_{th}\\,C_{th} = 1000\\,\\text{s}$ (environ $17\\,\\text{min}$).\n- Chauffage permanent : $T \\to T_a + P\\,R_{th} = 20 + 100 \\times 0{,}5 = 70\\,°\\text{C}$.\n- À $37\\,°\\text{C}$, les pertes valent $(37 - 20)/0{,}5 = 34\\,\\text{W}$ : le relais doit être fermé $34\\,\\%$ du temps.\n\n[À retenir : le taux de chauffe mesure directement les pertes ; à $5\\,°\\text{C}$ dehors, il passe à $62\\,\\%$.]",
        ar: "### النموذج الحراري\nللحاضنة سعة حرارية $C_{th} = 2000\\,\\text{J/K}$ وتفقد حرارتها عبر $R_{th} = 0.5\\,\\text{K/W}$:\n\n$C_{th}\\,\\dfrac{dT}{dt} = P - \\dfrac{T - T_a}{R_{th}}$\n\n- ثابت الزمن $\\tau = R_{th}\\,C_{th} = 1000\\,\\text{s}$ (نحو $17\\,\\text{min}$).\n- تسخين دائم: ‏$T \\to T_a + P\\,R_{th} = 20 + 100 \\times 0.5 = 70\\,°\\text{C}$.\n- عند $37\\,°\\text{C}$ تبلغ الضياعات $(37 - 20)/0.5 = 34\\,\\text{W}$: يجب أن يكون المرحّل مغلقاً $34\\,\\%$ من الوقت.\n\n[للتذكّر : نسبة التسخين تقيس الضياعات مباشرة؛ عند $5\\,°\\text{C}$ في الخارج تصير $62\\,\\%$.]",
        en: "### The thermal model\nThe enclosure has a heat capacity $C_{th} = 2000\\,\\text{J/K}$ and loses heat through $R_{th} = 0.5\\,\\text{K/W}$:\n\n$C_{th}\\,\\dfrac{dT}{dt} = P - \\dfrac{T - T_a}{R_{th}}$\n\n- Time constant $\\tau = R_{th}\\,C_{th} = 1000\\,\\text{s}$ (about $17\\,\\text{min}$).\n- Heater always on: $T \\to T_a + P\\,R_{th} = 20 + 100 \\times 0.5 = 70\\,°\\text{C}$.\n- At $37\\,°\\text{C}$, losses are $(37 - 20)/0.5 = 34\\,\\text{W}$: the relay must be closed $34\\,\\%$ of the time.\n\n[Key point : the heating duty directly measures the losses; with $5\\,°\\text{C}$ outside, it rises to $62\\,\\%$.]",
      },
      {
        fr: "### Retard du capteur et dépassements\nLe capteur suit l’air de l’enceinte avec une constante de temps de $20\\,\\text{s}$.\n\n- Quand le relais s’ouvre à $37{,}57\\,°\\text{C}$ (mesurés), l’air est déjà plus chaud ; il monte jusqu’à $38{,}2\\,°\\text{C}$.\n- Au refroidissement, même effet en sens inverse : minimum $36{,}1\\,°\\text{C}$.\n- Le dépassement grandit avec la puissance de chauffe : avec $200\\,\\text{W}$, l’enceinte chauffe deux fois plus vite pendant les $20\\,\\text{s}$ de retard.\n\n[À retenir : l’amplitude réelle = hystérésis + dépassements dus aux retards.]",
        ar: "### تأخّر الحسّاس والتجاوزات\nيتبع الحسّاس هواء الحاضنة بثابت زمن $20\\,\\text{s}$.\n\n- حين ينفتح المرحّل عند $37.57\\,°\\text{C}$ (مقاسة) يكون الهواء أسخن مسبقاً؛ فيصعد حتى $38.2\\,°\\text{C}$.\n- عند التبريد الأثر نفسه في الاتجاه المعاكس: الأدنى $36.1\\,°\\text{C}$.\n- يكبر التجاوز مع قدرة التسخين: مع $200\\,\\text{W}$ تسخن الحاضنة أسرع بمرّتين خلال $20\\,\\text{s}$ من التأخّر.\n\n[للتذكّر : السعة الفعلية = التخلّف + التجاوزات الناتجة عن التأخّرات.]",
        en: "### Sensor lag and overshoot\nThe sensor follows the enclosure air with a $20\\,\\text{s}$ time constant.\n\n- When the relay opens at $37.57\\,°\\text{C}$ (measured), the air is already warmer; it climbs to $38.2\\,°\\text{C}$.\n- On cooling, the same effect in reverse: minimum $36.1\\,°\\text{C}$.\n- Overshoot grows with heating power: with $200\\,\\text{W}$, the enclosure heats twice as fast during the $20\\,\\text{s}$ lag.\n\n[Key point : actual swing = hysteresis + overshoots caused by delays.]",
      },
    ],
    formula: '$C_{th}\\,\\dfrac{dT}{dt} = P\\,u(t) - \\dfrac{T - T_a}{R_{th}}, \\qquad \\overline{u} = \\dfrac{T_c - T_a}{P\\,R_{th}}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'th4-warm',
        pageRef: 'Ex. 4.1',
        title: t('Mise en température : 7 minutes', 'بلوغ الحرارة: 7 دقائق', 'Warm-Up: 7 Minutes'),
        summary: t(
          'Partie de $20\\,°\\text{C}$, l’enceinte atteint $36{,}5\\,°\\text{C}$ en $6{,}7\\,\\text{min}$, puis oscille entre $36{,}1$ et $38{,}2\\,°\\text{C}$ avec $34\\,\\%$ de chauffe.',
          'انطلاقاً من $20\\,°\\text{C}$ تبلغ الحاضنة $36.5\\,°\\text{C}$ في $6.7\\,\\text{min}$ ثم تتأرجح بين $36.1$ و$38.2\\,°\\text{C}$ بتسخين $34\\,\\%$.',
          'Starting from $20\\,°\\text{C}$, the enclosure reaches $36.5\\,°\\text{C}$ in $6.7\\,\\text{min}$, then swings between $36.1$ and $38.2\\,°\\text{C}$ with $34\\,\\%$ heating.'
        ),
        howItWorks: t(
          '1. Sonde « Cycle » : la montée suit $70 - 50\\,e^{-t/1000\\,\\text{s}}$ ; $36{,}5\\,°\\text{C}$ est atteint à $t = 1000 \\ln(50/33{,}5) = 400\\,\\text{s}$.\n2. La courbe violette (capteur) traîne derrière la courbe orange (air).\n3. Moyenne $37{,}1\\,°\\text{C}$ : le cycle n’est pas symétrique, car l’enceinte chauffe plus vite qu’elle ne refroidit.',
          '1. مسبار «الدورة»: يتبع الصعود $70 - 50\\,e^{-t/1000\\,\\text{s}}$؛ تُبلغ $36.5\\,°\\text{C}$ عند $t = 1000 \\ln(50/33.5) = 400\\,\\text{s}$.\n2. يتخلّف المنحنى البنفسجي (الحسّاس) عن البرتقالي (الهواء).\n3. المتوسّط $37.1\\,°\\text{C}$: الدورة غير متناظرة لأن الحاضنة تسخن أسرع ممّا تبرد.',
          '1. “Cycle” probe: the rise follows $70 - 50\\,e^{-t/1000\\,\\text{s}}$; $36.5\\,°\\text{C}$ is reached at $t = 1000 \\ln(50/33.5) = 400\\,\\text{s}$.\n2. The violet curve (sensor) lags behind the orange one (air).\n3. Mean $37.1\\,°\\text{C}$: the cycle is asymmetric, because the enclosure heats faster than it cools.'
        ),
        components: ['Résistance chauffante 100 W'],
      },
      {
        id: 'th4-big',
        pageRef: 'Ex. 4.2',
        title: t('200 W : plus vite, plus de dépassement', '200 W: أسرع وتجاوز أكبر', '200 W: Faster, More Overshoot'),
        summary: t(
          'Avec $200\\,\\text{W}$, la consigne est atteinte en $3\\,\\text{min}$, mais l’air monte jusqu’à $38{,}9\\,°\\text{C}$ ; chauffe $18\\,\\%$ du temps.',
          'مع $200\\,\\text{W}$ تُبلغ القيمة المرجعية في $3\\,\\text{min}$، لكن الهواء يصعد حتى $38.9\\,°\\text{C}$؛ تسخين $18\\,\\%$ من الوقت.',
          'With $200\\,\\text{W}$, the set point is reached in $3\\,\\text{min}$, but the air climbs to $38.9\\,°\\text{C}$; heating $18\\,\\%$ of the time.'
        ),
        howItWorks: t(
          '1. Les pertes ne changent pas ($34\\,\\text{W}$) : $34/200 = 17\\,\\%$ de chauffe en moyenne.\n2. Le dépassement passe de $0{,}6$ à $1{,}3\\,\\text{K}$ au-dessus du seuil d’arrêt.\n3. Surdimensionner le chauffage accélère la mise en route mais dégrade la régulation tout-ou-rien.',
          '1. لا تتغيّر الضياعات ($34\\,\\text{W}$): ‏$34/200 = 17\\,\\%$ تسخيناً في المتوسّط.\n2. ينتقل التجاوز من $0.6$ إلى $1.3\\,\\text{K}$ فوق عتبة الإيقاف.\n3. المبالغة في التسخين تسرّع البدء لكنها تُضعف تنظيم كلّ أو لا شيء.',
          '1. Losses do not change ($34\\,\\text{W}$): $34/200 = 17\\,\\%$ heating on average.\n2. Overshoot grows from $0.6$ to $1.3\\,\\text{K}$ above the off threshold.\n3. An oversized heater speeds up warm-up but degrades on-off regulation.'
        ),
        components: ['Résistance chauffante 200 W'],
      },
      {
        id: 'th4-weak',
        pageRef: 'Ex. 4.3',
        title: t('30 W : consigne jamais atteinte', '30 W: القيمة المرجعية لا تُبلغ أبداً', '30 W: Set Point Never Reached'),
        summary: t(
          '$30\\,\\text{W}$ ne peuvent porter l’enceinte qu’à $35\\,°\\text{C}$ : le relais reste collé et la température plafonne sous le seuil.',
          'لا تستطيع $30\\,\\text{W}$ رفع الحاضنة إلا إلى $35\\,°\\text{C}$: يبقى المرحّل ملتصقاً وتقف الحرارة تحت العتبة.',
          '$30\\,\\text{W}$ can only bring the enclosure to $35\\,°\\text{C}$: the relay stays on and temperature plateaus below the threshold.'
        ),
        howItWorks: t(
          '1. $20 + 30 \\times 0{,}5 = 35\\,°\\text{C} < 36{,}44\\,°\\text{C}$.\n2. Au bout d’une heure, l’enceinte n’est qu’à $34{,}6\\,°\\text{C}$ : $\\tau = 17\\,\\text{min}$, il faut environ $3\\tau$ pour approcher l’équilibre.\n3. Le thermostat n’y peut rien : il faut plus de puissance ou une meilleure isolation (plus grande $R_{th}$).',
          '1. ‏$20 + 30 \\times 0.5 = 35\\,°\\text{C} < 36.44\\,°\\text{C}$.\n2. بعد ساعة لا تكون الحاضنة إلا عند $34.6\\,°\\text{C}$: ‏$\\tau = 17\\,\\text{min}$ ويلزم نحو $3\\tau$ للاقتراب من التوازن.\n3. لا حيلة لمنظّم الحرارة: يلزم قدرة أكبر أو عزل أفضل ($R_{th}$ أكبر).',
          '1. $20 + 30 \\times 0.5 = 35\\,°\\text{C} < 36.44\\,°\\text{C}$.\n2. After one hour, the enclosure is only at $34.6\\,°\\text{C}$: $\\tau = 17\\,\\text{min}$, about $3\\tau$ is needed to approach equilibrium.\n3. The thermostat can do nothing: more power or better insulation (larger $R_{th}$) is needed.'
        ),
        components: ['Résistance chauffante 30 W'],
      },
    ],
    prediction: {
      question: t(
        'On double l’isolation de l’enceinte ($R_{th}$ de $0{,}5$ à $1\\,\\text{K/W}$). Le taux de chauffe à $37\\,°\\text{C}$ devient…',
        'نضاعف عزل الحاضنة ($R_{th}$ من $0.5$ إلى $1\\,\\text{K/W}$). تصير نسبة التسخين عند $37\\,°\\text{C}$…',
        'The enclosure insulation is doubled ($R_{th}$ from $0.5$ to $1\\,\\text{K/W}$). The heating duty at $37\\,°\\text{C}$ becomes…'
      ),
      options: [t('68 %', '68 %', '68 %'), t('34 %', '34 %', '34 %'), t('17 %', '17 %', '17 %')],
      correctIndex: 2,
      explanation: t(
        'Les pertes deviennent $(37 - 20)/1 = 17\\,\\text{W}$, soit $17\\,\\%$ de $100\\,\\text{W}$. La consommation est divisée par deux.',
        'تصير الضياعات $(37 - 20)/1 = 17\\,\\text{W}$ أي $17\\,\\%$ من $100\\,\\text{W}$. يُقسم الاستهلاك على اثنين.',
        'Losses become $(37 - 20)/1 = 17\\,\\text{W}$, i.e. $17\\,\\%$ of $100\\,\\text{W}$. Consumption is halved.'
      ),
    },
    teacherNote: t(
      'Relever la température d’une vraie boîte isolée avec une lampe de $40\\,\\text{W}$ : pente initiale $P/C_{th}$, valeur finale $T_a + P\\,R_{th}$, et en déduire les deux paramètres du modèle.',
      'سجّلوا حرارة صندوق معزول حقيقي مع مصباح $40\\,\\text{W}$: الميل الابتدائي $P/C_{th}$ والقيمة النهائية $T_a + P\\,R_{th}$، واستنتجوا منهما معاملَي النموذج.',
      'Log the temperature of a real insulated box with a $40\\,\\text{W}$ lamp: initial slope $P/C_{th}$, final value $T_a + P\\,R_{th}$, and derive the two model parameters from them.'
    ),
  },

  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'thermostat-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Diagnostiquer trois pannes', 'تشخيص ثلاثة أعطال', 'Diagnosing Three Faults'),
    subtitle: t(
      'Une CTN coupée, des contacts soudés, une diode absente : deux pannes rendent la couveuse dangereuse, la troisième la tuera à petit feu.',
      'CTN مقطوعة وتماسات ملحومة ودايود غائب: عطلان يجعلان الحاضنة خطرة، والثالث يقتلها ببطء.',
      'An open NTC, welded contacts, a missing diode: two faults make the incubator dangerous, the third will kill it slowly.'
    ),
    analogyTitle: t('Le détecteur de fumée muet', 'كاشف الدخان الصامت', 'The Silent Smoke Detector'),
    analogyText: t(
      'Un détecteur de fumée dont la pile est morte ne sonne jamais… y compris quand il y a le feu.\n\n- Un bon système de sécurité est conçu pour que sa panne la plus probable déclenche l’alarme, pas le silence.\n- C’est le principe de la sécurité positive.',
      'كاشف دخان بطاريته فارغة لا يرنّ أبداً… حتى حين تشتعل النار.\n\n- يُصمَّم نظام الأمان الجيّد بحيث يُطلق عطله الأكثر احتمالاً الإنذار لا الصمت.\n- هذا مبدأ الأمان الإيجابي.',
      'A smoke detector with a dead battery never sounds… even when there is a fire.\n\n- A good safety system is designed so that its most likely failure triggers the alarm, not silence.\n- That is the fail-safe principle.'
    ),
    theory: [
      {
        fr: "### Lire l’état du circuit\nQuatre mesures au voltmètre, sous tension, localisent presque toute panne :\n\n- **Pont CTN** : $\\approx 7{,}5\\,\\text{V}$ à $37\\,°\\text{C}$. $0\\,\\text{V}$ = CTN coupée ; $12\\,\\text{V}$ = CTN en court-circuit.\n- **Sortie du comparateur** : $6{,}35\\,\\text{V}$ (chauffe demandée) ou $0{,}1\\,\\text{V}$.\n- **Collecteur de Q1** : $0{,}1\\,\\text{V}$ (bobine alimentée) ou $12\\,\\text{V}$.\n- **Charge** : si elle est alimentée alors que le collecteur est à $12\\,\\text{V}$, le contact est soudé.\n\n[À retenir : suivre le signal de la mesure vers la charge, et chercher le premier étage qui contredit le précédent.]",
        ar: "### قراءة حالة الدارة\nأربعة قياسات بالفولتمتر تحت التغذية تحدّد موضع كلّ عطل تقريباً:\n\n- **قنطرة CTN**: نحو $7.5\\,\\text{V}$ عند $37\\,°\\text{C}$. ‏$0\\,\\text{V}$ = CTN مقطوعة؛ ‏$12\\,\\text{V}$ = CTN في قصر.\n- **مخرج المقارن**: ‏$6.35\\,\\text{V}$ (تسخين مطلوب) أو $0.1\\,\\text{V}$.\n- **مجمّع Q1**: ‏$0.1\\,\\text{V}$ (الملف مغذّى) أو $12\\,\\text{V}$.\n- **الحمل**: إن كان مغذّى والمجمّع عند $12\\,\\text{V}$ فالتماس ملحوم.\n\n[للتذكّر : تتبّعوا الإشارة من القياس نحو الحمل وابحثوا عن أوّل طابق يناقض سابقه.]",
        en: "### Reading the circuit state\nFour voltmeter readings, powered, locate almost any fault:\n\n- **NTC divider**: $\\approx 7.5\\,\\text{V}$ at $37\\,°\\text{C}$. $0\\,\\text{V}$ = open NTC; $12\\,\\text{V}$ = shorted NTC.\n- **Comparator output**: $6.35\\,\\text{V}$ (heating requested) or $0.1\\,\\text{V}$.\n- **Q1 collector**: $0.1\\,\\text{V}$ (coil powered) or $12\\,\\text{V}$.\n- **Load**: if it is powered while the collector is at $12\\,\\text{V}$, the contact is welded.\n\n[Key point : follow the signal from the measurement to the load, and look for the first stage that contradicts the previous one.]",
      },
      {
        fr: "### Sécurité positive\nDans ce montage, la CTN est en haut du pont : coupée, elle donne $0\\,\\text{V}$, que le comparateur interprète comme « très froid ».\n\n- La panne la plus fréquente d’un capteur (fil arraché, soudure cassée) provoque donc un chauffage permanent : $70\\,°\\text{C}$ dans l’enceinte.\n- En plaçant la CTN en bas du pont (et en inversant les entrées du comparateur), une coupure donnerait $12\\,\\text{V}$ = « très chaud » : chauffage coupé.\n- Pour les contacts soudés, aucune électronique en amont ne suffit : il faut un thermostat de sécurité indépendant (bilame à réarmement manuel) en série avec la charge.\n\n[À retenir : un appareil chauffant a toujours deux barrières indépendantes contre la surchauffe.]",
        ar: "### الأمان الإيجابي\nفي هذا التركيب CTN في أعلى القنطرة: مقطوعةً تعطي $0\\,\\text{V}$ يفسّرها المقارن «بارداً جداً».\n\n- العطل الأكثر تواتراً للحسّاس (سلك منزوع أو لحام مكسور) يسبّب إذن تسخيناً دائماً: ‏$70\\,°\\text{C}$ في الحاضنة.\n- بوضع CTN أسفل القنطرة (وعكس مدخلَي المقارن) يعطي القطع $12\\,\\text{V}$ = «ساخن جداً»: يُقطع التسخين.\n- للتماسات الملحومة لا تكفي أيّ إلكترونيات قبلها: يلزم منظّم حرارة أمان مستقلّ (ثنائي المعدن بإعادة تسليح يدوية) على التسلسل مع الحمل.\n\n[للتذكّر : لكلّ جهاز تسخين دائماً حاجزان مستقلّان ضدّ فرط التسخين.]",
        en: "### Fail-safe design\nIn this circuit, the NTC is at the top of the divider: open, it gives $0\\,\\text{V}$, which the comparator reads as “very cold”.\n\n- The most common sensor fault (torn wire, cracked joint) therefore causes permanent heating: $70\\,°\\text{C}$ in the enclosure.\n- Placing the NTC at the bottom of the divider (and swapping the comparator inputs), a break would give $12\\,\\text{V}$ = “very hot”: heater off.\n- For welded contacts, no upstream electronics can help: an independent safety thermostat (manual-reset bimetal) in series with the load is needed.\n\n[Key point : a heating appliance always has two independent barriers against overheating.]",
      },
    ],
    formula: '$V_{pont}(R_{CTN} \\to \\infty) = 0\\,\\text{V}, \\qquad T_{max} = T_a + P\\,R_{th} = 70\\,°\\text{C}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'th5-ntc',
        pageRef: 'Ex. 5.1',
        title: t('CTN coupée : chauffage permanent', 'CTN مقطوعة: تسخين دائم', 'Open NTC: Heater Stuck On'),
        summary: t(
          'Le pont tombe à $0\\,\\text{V}$ : le relais reste fermé et l’enceinte atteint $68{,}6\\,°\\text{C}$ en une heure, vers $70\\,°\\text{C}$.',
          'تنخفض القنطرة إلى $0\\,\\text{V}$: يبقى المرحّل مغلقاً وتبلغ الحاضنة $68.6\\,°\\text{C}$ في ساعة، نحو $70\\,°\\text{C}$.',
          'The divider drops to $0\\,\\text{V}$: the relay stays closed and the enclosure reaches $68.6\\,°\\text{C}$ in one hour, heading for $70\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. Sonde « Cycle » : le relais (bleu) ne retombe jamais.\n2. Mesure : $0\\,\\text{V}$ sur l’entrée inverseuse du LM393, $6{,}35\\,\\text{V}$ en sortie.\n3. Hors tension, la CTN mesure « OL » à l’ohmmètre au lieu de $\\approx 10\\,\\text{k}\\Omega$ à l’ambiante. Vérifier le connecteur avant de changer la sonde.',
          '1. مسبار «الدورة»: لا يرتخي المرحّل (أزرق) أبداً.\n2. القياس: ‏$0\\,\\text{V}$ على المدخل العاكس لـ LM393 و$6.35\\,\\text{V}$ في المخرج.\n3. دون تغذية تقيس CTN «OL» بالأوم متر بدل نحو $10\\,\\text{k}\\Omega$ عند حرارة المحيط. تحقّقوا من الموصل قبل تغيير المسبار.',
          '1. “Cycle” probe: the relay (blue) never drops out.\n2. Measurement: $0\\,\\text{V}$ on the LM393 inverting input, $6.35\\,\\text{V}$ at the output.\n3. Unpowered, the NTC reads “OL” on the ohmmeter instead of $\\approx 10\\,\\text{k}\\Omega$ at room temperature. Check the connector before replacing the probe.'
        ),
        components: ['Sonde CTN', 'Connecteur'],
      },
      {
        id: 'th5-weld',
        pageRef: 'Ex. 5.2',
        title: t('Contacts soudés', 'تماسات ملحومة', 'Welded Contacts'),
        summary: t(
          'La régulation coupe la bobine au-dessus de $37{,}6\\,°\\text{C}$, mais le contact reste fermé : même emballement thermique.',
          'يقطع التنظيم الملف فوق $37.6\\,°\\text{C}$، لكن التماس يبقى مغلقاً: الانفلات الحراري نفسه.',
          'The regulator releases the coil above $37.6\\,°\\text{C}$, but the contact stays closed: the same thermal runaway.'
        ),
        howItWorks: t(
          '1. Le collecteur de Q1 est à $12\\,\\text{V}$ (bobine non alimentée) et pourtant la charge reçoit $230\\,\\text{V}$.\n2. Cause typique : fort courant d’appel à la fermeture, ou relais sous-dimensionné ; un léger choc peut parfois décoller le contact, provisoirement.\n3. Remplacer le relais, vérifier son pouvoir de coupure, et ajouter le bilame de sécurité s’il manque.',
          '1. مجمّع Q1 عند $12\\,\\text{V}$ (الملف غير مغذّى) ومع ذلك يتلقّى الحمل $230\\,\\text{V}$.\n2. السبب النموذجي: تيار إقلاع قويّ عند الغلق أو مرحّل أصغر من اللازم؛ قد تفصل صدمة خفيفة التماس أحياناً، مؤقّتاً.\n3. استبدلوا المرحّل وتحقّقوا من قدرة قطعه وأضيفوا ثنائي المعدن للأمان إن غاب.',
          '1. Q1’s collector is at $12\\,\\text{V}$ (coil not powered), yet the load receives $230\\,\\text{V}$.\n2. Typical cause: high inrush current at closing, or an undersized relay; a light knock can sometimes free the contact, temporarily.\n3. Replace the relay, check its breaking capacity, and add the safety bimetal if it is missing.'
        ),
        components: ['Relais', 'Thermostat bilame'],
      },
      {
        id: 'th5-diode',
        pageRef: 'Ex. 5.3',
        title: t('Diode absente : 50 V sur Q1', 'دايود غائب: ‏50 V على Q1', 'Missing Diode: 50 V on Q1'),
        summary: t(
          'Sans diode, chaque coupure envoie le collecteur à $50\\,\\text{V}$ et injecte $0{,}24\\,\\text{mJ}$ dans le BC337. Tout fonctionne… pendant quelque temps.',
          'دون دايود، يرسل كلّ قطع المجمّع إلى $50\\,\\text{V}$ ويحقن $0.24\\,\\text{mJ}$ في BC337. كلّ شيء يعمل… لبعض الوقت.',
          'Without the diode, each turn-off sends the collector to $50\\,\\text{V}$ and dumps $0.24\\,\\text{mJ}$ into the BC337. Everything works… for a while.'
        ),
        howItWorks: t(
          '1. Sonde « Coupure » : plateau à $50\\,\\text{V}$ pendant $0{,}3\\,\\text{ms}$, le temps que la bobine se vide.\n2. Le BC337 est donné pour $45\\,\\text{V}$ entre collecteur et émetteur : chaque coupure le fait travailler en avalanche.\n3. À $20$ coupures par heure, il finit par claquer, souvent en court-circuit : le relais reste collé, comme avec des contacts soudés. Toujours vérifier la présence et le sens de la diode.',
          '1. مسبار «القطع»: هضبة عند $50\\,\\text{V}$ خلال $0.3\\,\\text{ms}$، ريثما يفرغ الملف.\n2. يُعطى BC337 لـ $45\\,\\text{V}$ بين المجمّع والباعث: يجعله كلّ قطع يعمل في الانهيار.\n3. عند $20$ قطعاً في الساعة ينهار في النهاية، غالباً في قصر: يبقى المرحّل ملتصقاً كما مع تماسات ملحومة. تحقّقوا دائماً من وجود الدايود ومن اتجاهه.',
          '1. “Turn-off” probe: plateau at $50\\,\\text{V}$ for $0.3\\,\\text{ms}$, while the coil empties.\n2. The BC337 is rated $45\\,\\text{V}$ collector-to-emitter: each turn-off drives it into avalanche.\n3. At $20$ turn-offs per hour, it eventually fails, often shorted: the relay stays on, just like with welded contacts. Always check the diode is present and the right way round.'
        ),
        components: ['1N4148', 'BC337'],
      },
    ],
    prediction: {
      question: t(
        'La couveuse surchauffe. Le collecteur de Q1 mesure $0{,}1\\,\\text{V}$ et la sortie du LM393 $6{,}35\\,\\text{V}$. Où chercher ?',
        'الحاضنة تسخن أكثر من اللازم. يقيس مجمّع Q1 ‏$0.1\\,\\text{V}$ ومخرج LM393 ‏$6.35\\,\\text{V}$. أين نبحث؟',
        'The incubator overheats. Q1’s collector reads $0.1\\,\\text{V}$ and the LM393 output $6.35\\,\\text{V}$. Where should you look?'
      ),
      options: [t('Le relais', 'المرحّل', 'The relay'), t('La mesure de température (CTN, pont)', 'قياس الحرارة (CTN، القنطرة)', 'The temperature measurement (NTC, divider)'), t('Le transistor', 'الترانزستور', 'The transistor')],
      correctIndex: 1,
      explanation: t(
        'Le comparateur demande la chauffe alors que l’enceinte est chaude : l’erreur est en amont. Mesurer le pont : $0\\,\\text{V}$ signale une CTN coupée.',
        'يطلب المقارن التسخين والحاضنة ساخنة: الخطأ قبله. قيسوا القنطرة: ‏$0\\,\\text{V}$ تدلّ على CTN مقطوعة.',
        'The comparator asks for heat while the enclosure is hot: the error is upstream. Measure the divider: $0\\,\\text{V}$ indicates an open NTC.'
      ),
    },
    teacherNote: t(
      'Faire redessiner le schéma en sécurité positive (CTN en bas, entrées inversées) et vérifier par le calcul qu’une CTN coupée comme une CTN en court-circuit mènent à un état sûr ou détectable.',
      'اجعلوا الطلبة يعيدون رسم المخطط بأمان إيجابي (CTN في الأسفل والمدخلان معكوسان) ويتحقّقون بالحساب أن CTN مقطوعة أو في قصر تؤدّي إلى حالة آمنة أو قابلة للكشف.',
      'Have students redraw the schematic as fail-safe (NTC at the bottom, inputs swapped) and check by calculation that both an open and a shorted NTC lead to a safe or detectable state.'
    ),
  },
];
