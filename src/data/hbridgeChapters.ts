import { BiText, ChapterDef } from '../types';
import { createDefaultHbParams, HbSimParams } from '../utils/hbridgePhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « variateur de moteur DC ». */
export function buildHbParams(chapterId: number, exampleId?: string): HbSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<HbSimParams> = {}) => createDefaultHbParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'mt1-reverse') return d(ex, { cmd: -0.6 });
      if (ex === 'mt1-low') return d(ex, { cmd: 0.2 });
      return d('mt1-nominal');
    case 2:
      if (ex === 'mt2-heavy') return d(ex, { load: 0.4 });
      if (ex === 'mt2-stall') return d(ex, { load: 1.2, cmd: 0.8, probe: 'shunt' });
      return d('mt2-noload', { load: 0 });
    case 3:
      if (ex === 'mt3-2k') return d(ex, { f: 2e3 });
      if (ex === 'mt3-50k') return d(ex, { f: 50e3, probe: 'sw' });
      return d('mt3-20k');
    case 4:
      if (ex === 'mt4-fast') return d(ex, { decay: 'fast', probe: 'shunt' });
      if (ex === 'mt4-regen') return d(ex, { decay: 'fast', load: 0, cmd: 0.3, f: 10e3 });
      return d('mt4-slow', { probe: 'shunt' });
    case 5:
      if (ex === 'mt5-nolimit') return d(ex, { fault: 'limit-off', load: 1.2, cmd: 0.8 });
      if (ex === 'mt5-gate') return d(ex, { fault: 'gate-open' });
      return d('mt5-shoot', { fault: 'no-deadtime', probe: 'gate' });
    default:
      return d('mt1-nominal');
  }
}

const VARS = [
  { symbol: '$V_{bus}$', meaning: t('Tension d’alimentation du pont', 'جهد تغذية الجسر', 'Bridge supply voltage'), unit: '$24\\,\\text{V}$' },
  { symbol: '$D$', meaning: t('Rapport cyclique PWM', 'نسبة دورة PWM', 'PWM duty cycle'), unit: '$\\%$' },
  { symbol: '$k$', meaning: t('Constante de couple = constante de f.c.é.m.', 'ثابت العزم = ثابت القوة الدافعة العكسية', 'Torque constant = back-EMF constant'), unit: '$0{,}055\\,\\text{N·m/A}$' },
  { symbol: '$R_t$', meaning: t('$R_a + 2R_{DS(on)} + R_{shunt}$', '$R_a + 2R_{DS(on)} + R_{shunt}$', '$R_a + 2R_{DS(on)} + R_{shunt}$'), unit: '$1{,}25\\,\\Omega$' },
];

export const HB_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Pont en H
  {
    id: 1,
    slug: 'motor-hbridge',
    pageRef: 'Cas 1 · Pont en H',
    title: t('Pont en H, sens et vitesse', 'جسر H، الاتجاه والسرعة', 'H-Bridge, Direction and Speed'),
    subtitle: t(
      'Quatre MOSFET autour d’un moteur à balais de $24\\,\\text{V}$ : une diagonale le fait tourner dans un sens, l’autre diagonale dans l’autre. Le **rapport cyclique** de la PWM règle la tension moyenne, donc la vitesse.',
      'أربعة MOSFET حول محرّك بفرش $24\\,\\text{V}$: قطر يديره في اتجاه والقطر الآخر في الاتجاه المعاكس. **نسبة الدورة** لإشارة PWM تضبط الجهد المتوسّط، أي السرعة.',
      'Four MOSFETs around a $24\\,\\text{V}$ brushed motor: one diagonal turns it one way, the other diagonal the other way. The PWM **duty cycle** sets the average voltage, and so the speed.'
    ),
    analogyTitle: t('Le robinet qu’on ouvre et ferme très vite', 'الصنبور الذي نفتحه ونغلقه بسرعة', 'The Tap Opened and Closed Very Fast'),
    analogyText: t(
      'Pour remplir un seau à moitié débit, on peut ouvrir le robinet à moitié (pertes dans le robinet) ou l’ouvrir en grand **la moitié du temps**, très vite.\n\n- Le seau (l’inductance du moteur) lisse les à-coups.\n- Le robinet grand ouvert ou fermé ne chauffe pas : c’est tout l’intérêt de la commutation.\n- Pour inverser le sens, on ne change pas de robinet : on échange l’arrivée et la vidange, c’est la seconde diagonale du pont.',
      'لملء دلو بنصف التدفّق يمكن فتح الصنبور نصف فتحة (ضياع في الصنبور) أو فتحه كاملاً **نصف الوقت** وبسرعة كبيرة.\n\n- الدلو (محاثة المحرّك) يليّن الهزّات.\n- الصنبور المفتوح كلياً أو المغلق لا يسخن: هذه فائدة التبديل.\n- لعكس الاتجاه لا نغيّر الصنبور: نبادل المدخل والمصرف، وهو القطر الثاني للجسر.',
      'To fill a bucket at half flow, you can open the tap halfway (losses in the tap) or open it fully **half of the time**, very fast.\n\n- The bucket (the motor inductance) smooths out the jolts.\n- A tap fully open or fully shut does not heat: that is the whole point of switching.\n- To reverse, you don’t change tap: you swap inlet and drain, which is the bridge’s second diagonal.'
    ),
    theory: [
      {
        fr: "### Deux diagonales\nLe pont comporte deux **bras** (Q1/Q2 à gauche, Q3/Q4 à droite) ; le moteur relie leurs milieux A et B.\n\n- **Q1 + Q4 fermés** : A au $+$, B à la masse, le courant traverse le moteur de A vers B (marche avant).\n- **Q3 + Q2 fermés** : le courant circule de B vers A (marche arrière).\n- **Q1 + Q2** (ou Q3 + Q4) fermés ensemble : court-circuit du bus. C’est **interdit**.\n\n[Exemple : sur le banc, la commande $c = +60\\,\\%$ ferme la diagonale Q1 + Q4 pendant $60\\,\\%$ de chaque période de $50\\,\\mu\\text{s}$.]\n\n[À retenir : un pont en H, c’est deux demi-ponts qui ne doivent jamais conduire en même temps sur le même bras.]",
        ar: "### قطران\nللجسر **ذراعان** (Q1/Q2 يساراً وQ3/Q4 يميناً)، ويصل المحرّك بين منتصفيهما A وB.\n\n- **Q1 + Q4 مغلقان**: A على $+$ وB على الأرضي، فيمرّ التيار في المحرّك من A إلى B (سير أمامي).\n- **Q3 + Q2 مغلقان**: يدور التيار من B إلى A (سير خلفي).\n- **Q1 + Q2** (أو Q3 + Q4) مغلقان معاً: قصر للخط. وهذا **ممنوع**.\n\n[مثال : على المنصّة يغلق الأمر $c = +60\\,\\%$ القطر Q1 + Q4 خلال $60\\,\\%$ من كل دور مدّته $50\\,\\mu\\text{s}$.]\n\n[للتذكّر : جسر H هو نصفا جسر لا يجب أن يوصلا أبداً في الوقت نفسه على الذراع نفسها.]",
        en: "### Two diagonals\nThe bridge has two **legs** (Q1/Q2 on the left, Q3/Q4 on the right); the motor connects their midpoints A and B.\n\n- **Q1 + Q4 on**: A at $+$, B at ground, current flows through the motor from A to B (forward).\n- **Q3 + Q2 on**: current flows from B to A (reverse).\n- **Q1 + Q2** (or Q3 + Q4) on together: the bus is shorted. That is **forbidden**.\n\n[Example : on the bench, the command $c = +60\\,\\%$ closes the Q1 + Q4 diagonal for $60\\,\\%$ of each $50\\,\\mu\\text{s}$ period.]\n\n[Key point : an H-bridge is two half-bridges that must never conduct at the same time on the same leg.]",
      },
      {
        fr: "### La PWM règle la tension moyenne\nEn commande **signe-amplitude**, un bras reste fixe et l’autre découpe à $f = 20\\,\\text{kHz}$ :\n\n$V_m = D \\cdot V_{bus}$.\n\nLe moteur ne « voit » pas les créneaux : son inductance $L_a = 1{,}5\\,\\text{mH}$ lisse le courant, et son inertie lisse encore plus la vitesse.\n\n[Exemple : $D = 60\\,\\%$ sous $24\\,\\text{V}$ donne $14{,}4\\,\\text{V}$ moyens et $2\\,059\\,\\text{tr/min}$ sous $0{,}1\\,\\text{N·m}$.]\n\n[À retenir : la vitesse suit la tension, le couple suit le courant.]",
        ar: "### تضبط PWM الجهد المتوسّط\nفي التحكّم **إشارة-مقدار** تبقى ذراع ثابتة وتقطّع الأخرى عند $f = 20\\,\\text{kHz}$:\n\n$V_m = D \\cdot V_{bus}$.\n\nلا «يرى» المحرّك النبضات: محاثته $L_a = 1.5\\,\\text{mH}$ تليّن التيار، وعطالته تليّن السرعة أكثر.\n\n[مثال : $D = 60\\,\\%$ تحت $24\\,\\text{V}$ يعطي $14.4\\,\\text{V}$ متوسّطاً و$2\\,059$ دورة/دقيقة تحت $0.1\\,\\text{N·m}$.]\n\n[للتذكّر : السرعة تتبع الجهد والعزم يتبع التيار.]",
        en: "### PWM sets the average voltage\nIn **sign-magnitude** control, one leg stays fixed and the other switches at $f = 20\\,\\text{kHz}$:\n\n$V_m = D \\cdot V_{bus}$.\n\nThe motor does not “see” the pulses: its inductance $L_a = 1.5\\,\\text{mH}$ smooths the current, and its inertia smooths the speed even more.\n\n[Example : $D = 60\\,\\%$ from $24\\,\\text{V}$ gives $14.4\\,\\text{V}$ average and $2\\,059\\,\\text{rpm}$ at $0.1\\,\\text{N·m}$.]\n\n[Key point : speed follows voltage, torque follows current.]",
      },
    ],
    formula: '$V_m = D \\cdot V_{bus} \\quad \\cdot \\quad \\omega = \\dfrac{V_m - R_t I}{k}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mt1-nominal',
        pageRef: 'Ex. 1.1',
        title: t('Marche avant à 60 %', 'سير أمامي عند 60 %', 'Forward at 60 %'),
        summary: t(
          'Q1 découpe, Q4 reste fermé : $14{,}4\\,\\text{V}$ moyens, $2{,}04\\,\\text{A}$, $2\\,059\\,\\text{tr/min}$.',
          'يقطّع Q1 ويبقى Q4 مغلقاً: $14.4\\,\\text{V}$ متوسّطاً و$2.04\\,\\text{A}$ و$2\\,059$ دورة/دقيقة.',
          'Q1 switches, Q4 stays on: $14.4\\,\\text{V}$ average, $2.04\\,\\text{A}$, $2\\,059\\,\\text{rpm}$.'
        ),
        howItWorks: t(
          '1. Pendant $30\\,\\mu\\text{s}$, Q1 + Q4 appliquent $24\\,\\text{V}$ au moteur : le courant monte.\n2. Pendant $20\\,\\mu\\text{s}$, Q1 s’ouvre et Q2 se ferme : le moteur est court-circuité par Q2 + Q4, le courant décroît doucement.\n3. Le courant oscille de $1{,}94$ à $2{,}13\\,\\text{A}$ autour de $2{,}04\\,\\text{A}$.\n\nSur l’oscilloscope « Moteur », comparez les créneaux de $v_{AB}$ au courant presque continu.',
          '1. خلال $30\\,\\mu\\text{s}$ يطبّق Q1 + Q4 جهد $24\\,\\text{V}$ على المحرّك: يصعد التيار.\n2. خلال $20\\,\\mu\\text{s}$ ينفتح Q1 وينغلق Q2: يُقصَر المحرّك عبر Q2 + Q4 وينخفض التيار ببطء.\n3. يتأرجح التيار من $1.94$ إلى $2.13\\,\\text{A}$ حول $2.04\\,\\text{A}$.\n\nعلى راسم «المحرّك» قارن نبضات $v_{AB}$ بالتيار شبه المستمر.',
          '1. For $30\\,\\mu\\text{s}$, Q1 + Q4 apply $24\\,\\text{V}$ to the motor: current rises.\n2. For $20\\,\\mu\\text{s}$, Q1 opens and Q2 closes: the motor is shorted by Q2 + Q4, current decays slowly.\n3. The current swings from $1.94$ to $2.13\\,\\text{A}$ around $2.04\\,\\text{A}$.\n\nOn the “Motor” scope, compare the $v_{AB}$ pulses with the almost steady current.'
        ),
        components: ['4 × MOSFET 55 V', 'PWM 20 kHz', 'L_a 1,5 mH'],
      },
      {
        id: 'mt1-reverse',
        pageRef: 'Ex. 1.2',
        title: t('Marche arrière à −60 %', 'سير خلفي عند −60 %', 'Reverse at −60 %'),
        summary: t(
          'Même vitesse, sens opposé : c’est désormais Q3 qui découpe et Q2 qui reste fermé.',
          'السرعة نفسها في الاتجاه المعاكس: صار Q3 هو الذي يقطّع وQ2 هو الذي يبقى مغلقاً.',
          'Same speed, opposite direction: now Q3 switches and Q2 stays on.'
        ),
        howItWorks: t(
          '- $v_{AB}$ devient négatif : $-24\\,\\text{V}$ pendant la conduction.\n- Le courant change de signe dans le moteur mais **pas dans le shunt** : il traverse toujours le shunt de haut en bas pendant la diagonale active.\n- Sur la carte, le schéma animé montre la diagonale Q3 + Q2 et la roue libre Q4 + Q2.',
          '- يصبح $v_{AB}$ سالباً: $-24\\,\\text{V}$ أثناء التوصيل.\n- يتغيّر إشارة التيار في المحرّك لكن **ليس في المقاومة**: يعبرها دائماً من الأعلى إلى الأسفل أثناء القطر النشط.\n- على البطاقة يُظهر المخطط المتحرّك القطر Q3 + Q2 والعجلة الحرّة Q4 + Q2.',
          '- $v_{AB}$ goes negative: $-24\\,\\text{V}$ while conducting.\n- The current changes sign in the motor but **not in the shunt**: it always flows down through the shunt during the active diagonal.\n- On the board, the animated view shows the Q3 + Q2 diagonal and the Q4 + Q2 freewheel.'
        ),
        components: ['Q3 + Q2', 'Shunt 10 mΩ'],
      },
      {
        id: 'mt1-low',
        pageRef: 'Ex. 1.3',
        title: t('Petite vitesse à 20 %', 'سرعة منخفضة عند 20 %', 'Low Speed at 20 %'),
        summary: t(
          '$4{,}8\\,\\text{V}$ moyens : $399\\,\\text{tr/min}$, mais toujours $2\\,\\text{A}$ car la charge demande le même couple.',
          '$4.8\\,\\text{V}$ متوسّطاً: $399$ دورة/دقيقة، لكن دائماً $2\\,\\text{A}$ لأن الحمل يطلب العزم نفسه.',
          '$4.8\\,\\text{V}$ average: $399\\,\\text{rpm}$, but still $2\\,\\text{A}$ because the load demands the same torque.'
        ),
        howItWorks: t(
          '- Le courant ne dépend que du couple : $I = (T_L + T_f)/k \\approx 2\\,\\text{A}$.\n- La chute $R_t I = 2{,}5\\,\\text{V}$ pèse lourd sur $4{,}8\\,\\text{V}$ : il ne reste que $2{,}3\\,\\text{V}$ de f.c.é.m., d’où la vitesse faible.\n- Le rendement chute à $43\\,\\%$ : à basse vitesse, l’essentiel de la puissance chauffe le bobinage.',
          '- لا يتعلّق التيار إلا بالعزم: $I = (T_L + T_f)/k \\approx 2\\,\\text{A}$.\n- يثقل الهبوط $R_t I = 2.5\\,\\text{V}$ على $4.8\\,\\text{V}$: لا يبقى إلا $2.3\\,\\text{V}$ من القوة الدافعة العكسية، ومن هنا ضعف السرعة.\n- ينخفض المردود إلى $43\\,\\%$: عند السرعة المنخفضة تسخّن معظم القدرة الملف.',
          '- The current depends only on torque: $I = (T_L + T_f)/k \\approx 2\\,\\text{A}$.\n- The $R_t I = 2.5\\,\\text{V}$ drop weighs heavily against $4.8\\,\\text{V}$: only $2.3\\,\\text{V}$ of back-EMF is left, hence the low speed.\n- Efficiency falls to $43\\,\\%$: at low speed, most of the power heats the winding.'
        ),
        components: ['D = 20 %', 'η = 43 %'],
      },
    ],
    prediction: {
      question: t(
        'Que se passe-t-il si Q1 et Q2 sont fermés en même temps ?',
        'ماذا يحدث إذا أُغلق Q1 وQ2 في الوقت نفسه؟',
        'What happens if Q1 and Q2 are on at the same time?'
      ),
      options: [
        t('Le moteur s’arrête doucement', 'يتوقّف المحرّك بهدوء', 'The motor stops gently'),
        t('Le bus est court-circuité à travers le bras gauche', 'يُقصَر الخط عبر الذراع اليسرى', 'The bus is shorted through the left leg'),
        t('Le moteur tourne deux fois plus vite', 'يدور المحرّك أسرع مرّتين', 'The motor turns twice as fast'),
      ],
      correctIndex: 1,
      explanation: t(
        'Q1 et Q2 sont en série entre le $+24\\,\\text{V}$ et la masse : seuls leurs $2 \\times 18\\,\\text{m}\\Omega$ limitent le courant. C’est la **conduction croisée** (chapitre 5).',
        'Q1 وQ2 على التوالي بين $+24\\,\\text{V}$ والأرضي: لا تحدّ التيار إلا $2 \\times 18\\,\\text{m}\\Omega$. إنه **التوصيل المتقاطع** (الفصل 5).',
        'Q1 and Q2 are in series between $+24\\,\\text{V}$ and ground: only their $2 \\times 18\\,\\text{m}\\Omega$ limit the current. This is **shoot-through** (chapter 5).'
      ),
    },
    teacherNote: t(
      'Faire dessiner les quatre états possibles du pont (deux diagonales, deux roues libres basses) avant de montrer l’animation. Insister sur l’état interdit.',
      'اطلب رسم الحالات الأربع الممكنة للجسر (قطران وعجلتان حرّتان سفليتان) قبل عرض التحريك. ركّز على الحالة الممنوعة.',
      'Have students draw the four possible bridge states (two diagonals, two low-side freewheels) before showing the animation. Stress the forbidden state.'
    ),
  },
  // ------------------------------------------------------------------ 2 · Le moteur
  {
    id: 2,
    slug: 'motor-model',
    pageRef: 'Cas 2 · Le moteur DC',
    title: t('Le moteur DC vu du variateur', 'محرّك DC من جهة مغيّر السرعة', 'The DC Motor Seen from the Drive'),
    subtitle: t(
      'Une résistance, une inductance et une **force contre-électromotrice** proportionnelle à la vitesse. Avec ces trois éléments, on prévoit le courant, la vitesse, et ce qui arrive quand le rotor se bloque.',
      'مقاومة ومحاثة و**قوة دافعة كهربائية عكسية** تتناسب مع السرعة. بهذه العناصر الثلاثة نتوقّع التيار والسرعة وما يحدث حين ينحجز الدوّار.',
      'A resistance, an inductance and a **back-EMF** proportional to speed. With these three elements we predict current, speed, and what happens when the rotor locks.'
    ),
    analogyTitle: t('Le vélo face au vent', 'الدرّاجة في مواجهة الريح', 'The Bicycle into the Wind'),
    analogyText: t(
      'Plus vous pédalez vite, plus le vent de face vous freine : c’est la f.c.é.m. qui s’oppose à la tension appliquée.\n\n- À vide, vous filez vite sans forcer (peu de courant).\n- En côte, la vitesse baisse et l’effort augmente (le courant suit le couple).\n- Roue bloquée contre un mur : aucun vent, toute votre force part dans les muscles, c’est le **rotor bloqué**.',
      'كلما أسرعت في التبديل زادت الريح المعاكسة في كبحك: إنها القوة الدافعة العكسية التي تعارض الجهد المطبَّق.\n\n- دون حمل تنطلق سريعاً بلا جهد (تيار قليل).\n- في الصعود تنخفض السرعة ويزيد الجهد (التيار يتبع العزم).\n- العجلة محجوزة على جدار: لا ريح وكل قوّتك تذهب في العضلات، إنه **الدوّار المحجوز**.',
      'The faster you pedal, the more the headwind holds you back: that is the back-EMF opposing the applied voltage.\n\n- With no load you fly along effortlessly (little current).\n- Uphill, speed drops and effort rises (current follows torque).\n- Wheel jammed against a wall: no wind, all your force goes into your muscles, that is the **locked rotor**.'
    ),
    theory: [
      {
        fr: "### Deux équations suffisent\n- **Électrique** : $V_m = R_t I + E$, avec $E = k\\omega$.\n- **Mécanique** : $k I = T_L + T_f + B\\omega$.\n\nLe même $k$ relie courant et couple d’une part, vitesse et f.c.é.m. d’autre part (en unités SI).\n\n[Exemple : à vide, il ne reste que les frottements : $I = 0{,}23\\,\\text{A}$, et la f.c.é.m. ($14{,}1\\,\\text{V}$) rattrape presque toute la tension appliquée ($14{,}4\\,\\text{V}$).]\n\n[À retenir : à tension fixe, une charge plus lourde fait monter le courant et baisser la vitesse.]",
        ar: "### معادلتان تكفيان\n- **كهربائياً**: $V_m = R_t I + E$ مع $E = k\\omega$.\n- **ميكانيكياً**: $k I = T_L + T_f + B\\omega$.\n\nالثابت $k$ نفسه يربط التيار بالعزم من جهة، والسرعة بالقوة الدافعة العكسية من جهة أخرى (بوحدات SI).\n\n[مثال : دون حمل لا يبقى إلا الاحتكاك: $I = 0.23\\,\\text{A}$، وتلحق القوة الدافعة العكسية ($14.1\\,\\text{V}$) بكل الجهد المطبَّق تقريباً ($14.4\\,\\text{V}$).]\n\n[للتذكّر : عند جهد ثابت يرفع الحمل الأثقل التيار ويخفض السرعة.]",
        en: "### Two equations are enough\n- **Electrical**: $V_m = R_t I + E$, with $E = k\\omega$.\n- **Mechanical**: $k I = T_L + T_f + B\\omega$.\n\nThe same $k$ links current to torque on one side, and speed to back-EMF on the other (in SI units).\n\n[Example : with no load only friction remains: $I = 0.23\\,\\text{A}$, and the back-EMF ($14.1\\,\\text{V}$) catches up almost all the applied voltage ($14.4\\,\\text{V}$).]\n\n[Key point : at fixed voltage, a heavier load raises current and lowers speed.]",
      },
      {
        fr: "### Le rotor bloqué\nSi la charge dépasse le couple disponible, $\\omega = 0$ et $E = 0$ : plus rien ne s’oppose au courant que $R_t$.\n\n$I_{bloqué} = V_m / R_t$, soit $19{,}3\\,\\text{A}$ à pleine tension pour un moteur prévu pour $2\\,\\text{A}$.\n\nC’est pour cela que le variateur mesure le courant sur un **shunt** de $10\\,\\text{m}\\Omega$ et le limite à $8\\,\\text{A}$, cycle par cycle.\n\n[Exemple : charge $1{,}2\\,\\text{N·m}$ (plus que les $0{,}44\\,\\text{N·m}$ disponibles à $8\\,\\text{A}$) : le moteur cale, la limitation tient $8\\,\\text{A}$ avec un rapport cyclique effectif de $41\\,\\%$.]\n\n[À retenir : un moteur au démarrage est un rotor bloqué pendant quelques millisecondes.]",
        ar: "### الدوّار المحجوز\nإذا تجاوز الحمل العزم المتاح يصبح $\\omega = 0$ و$E = 0$: لا شيء يعارض التيار إلا $R_t$.\n\n$I_{محجوز} = V_m / R_t$، أي $19.3\\,\\text{A}$ عند الجهد الكامل لمحرّك مصمَّم لـ $2\\,\\text{A}$.\n\nلهذا يقيس مغيّر السرعة التيار على **مقاومة قياس** $10\\,\\text{m}\\Omega$ ويحدّه عند $8\\,\\text{A}$ دورةً بدورة.\n\n[مثال : حمل $1.2\\,\\text{N·m}$ (أكثر من $0.44\\,\\text{N·m}$ المتاحة عند $8\\,\\text{A}$): يتوقّف المحرّك ويثبّت التحديد $8\\,\\text{A}$ بنسبة دورة فعلية $41\\,\\%$.]\n\n[للتذكّر : المحرّك عند الإقلاع دوّار محجوز لبضع ميلي ثوانٍ.]",
        en: "### The locked rotor\nIf the load exceeds the available torque, $\\omega = 0$ and $E = 0$: nothing but $R_t$ opposes the current.\n\n$I_{locked} = V_m / R_t$, i.e. $19.3\\,\\text{A}$ at full voltage for a motor designed for $2\\,\\text{A}$.\n\nThat is why the drive measures current on a $10\\,\\text{m}\\Omega$ **shunt** and limits it to $8\\,\\text{A}$, cycle by cycle.\n\n[Example : $1.2\\,\\text{N·m}$ load (more than the $0.44\\,\\text{N·m}$ available at $8\\,\\text{A}$): the motor stalls, the limit holds $8\\,\\text{A}$ with an effective duty of $41\\,\\%$.]\n\n[Key point : a motor at start-up is a locked rotor for a few milliseconds.]",
      },
    ],
    formula: '$V_m = R_t I + k\\omega \\quad \\cdot \\quad k I = T_L + T_f + B\\omega$',
    formulaVars: [...VARS, { symbol: '$T_L$', meaning: t('Couple de charge', 'عزم الحمل', 'Load torque'), unit: '$\\text{N·m}$' }],
    examples: [
      {
        id: 'mt2-noload',
        pageRef: 'Ex. 2.1',
        title: t('À vide', 'دون حمل', 'No Load'),
        summary: t(
          '$0{,}23\\,\\text{A}$ seulement et $2\\,451\\,\\text{tr/min}$ : la f.c.é.m. vaut $98\\,\\%$ de la tension appliquée.',
          '$0.23\\,\\text{A}$ فقط و$2\\,451$ دورة/دقيقة: تساوي القوة الدافعة العكسية $98\\,\\%$ من الجهد المطبَّق.',
          'Only $0.23\\,\\text{A}$ and $2\\,451\\,\\text{rpm}$: the back-EMF is $98\\,\\%$ of the applied voltage.'
        ),
        howItWorks: t(
          '- Le courant ne sert qu’à vaincre les frottements : $T_f + B\\omega = 0{,}0125\\,\\text{N·m}$.\n- L’ondulation ($0{,}19\\,\\text{A}$) est presque aussi grande que le courant moyen : en fin de roue libre, $I_{min} = 0{,}13\\,\\text{A}$.\n- Le rendement affiché est nul : aucune puissance utile n’est fournie.',
          '- لا يفيد التيار إلا في التغلّب على الاحتكاك: $T_f + B\\omega = 0.0125\\,\\text{N·m}$.\n- التموّج ($0.19\\,\\text{A}$) كبير تقريباً كالتيار المتوسّط: في نهاية العجلة الحرّة $I_{min} = 0.13\\,\\text{A}$.\n- المردود المعروض معدوم: لا قدرة مفيدة.',
          '- The current only overcomes friction: $T_f + B\\omega = 0.0125\\,\\text{N·m}$.\n- The ripple ($0.19\\,\\text{A}$) is almost as large as the average current: at the end of freewheel, $I_{min} = 0.13\\,\\text{A}$.\n- The displayed efficiency is zero: no useful power is delivered.'
        ),
        components: ['T_L = 0', 'E = k·ω'],
      },
      {
        id: 'mt2-heavy',
        pageRef: 'Ex. 2.2',
        title: t('Charge lourde : 0,4 N·m', 'حمل ثقيل: 0.4 N·m', 'Heavy Load: 0.4 N·m'),
        summary: t(
          'Même commande, $7{,}5\\,\\text{A}$ et $884\\,\\text{tr/min}$ : juste sous le seuil de limitation de $8\\,\\text{A}$.',
          'الأمر نفسه، $7.5\\,\\text{A}$ و$884$ دورة/دقيقة: تحت عتبة التحديد $8\\,\\text{A}$ بقليل.',
          'Same command, $7.5\\,\\text{A}$ and $884\\,\\text{rpm}$: just below the $8\\,\\text{A}$ limit threshold.'
        ),
        howItWorks: t(
          '- $I = 0{,}41 / 0{,}055 = 7{,}5\\,\\text{A}$ ; la chute $R_t I = 9{,}3\\,\\text{V}$ ne laisse que $5{,}1\\,\\text{V}$ de f.c.é.m.\n- Les MOSFET dissipent $1{,}15\\,\\text{W}$ chacun : $T_j \\approx 97\\,^\\circ\\text{C}$ sans radiateur.\n- Le moteur, lui, perd $67\\,\\text{W}$ dans son bobinage : il ne tiendra pas longtemps à ce régime.',
          '- $I = 0.41 / 0.055 = 7.5\\,\\text{A}$؛ والهبوط $R_t I = 9.3\\,\\text{V}$ لا يترك إلا $5.1\\,\\text{V}$ من القوة العكسية.\n- يبدّد كل MOSFET قدرة $1.15\\,\\text{W}$: $T_j \\approx 97\\,^\\circ\\text{C}$ دون مشتّت.\n- أما المحرّك فيفقد $67\\,\\text{W}$ في ملفّه: لن يصمد طويلاً بهذا النظام.',
          '- $I = 0.41 / 0.055 = 7.5\\,\\text{A}$; the $R_t I = 9.3\\,\\text{V}$ drop leaves only $5.1\\,\\text{V}$ of back-EMF.\n- The MOSFETs dissipate $1.15\\,\\text{W}$ each: $T_j \\approx 97\\,^\\circ\\text{C}$ without a heatsink.\n- The motor itself loses $67\\,\\text{W}$ in its winding: it will not last long at this point.'
        ),
        components: ['T_L = 0,4 N·m', 'T_j ≈ 97 °C'],
      },
      {
        id: 'mt2-stall',
        pageRef: 'Ex. 2.3',
        title: t('Rotor bloqué, limitation active', 'دوّار محجوز والتحديد مفعّل', 'Locked Rotor, Limit Active'),
        summary: t(
          'Commande $80\\,\\%$, charge $1{,}2\\,\\text{N·m}$ : sans limitation il passerait $15{,}4\\,\\text{A}$. Le shunt plafonne à $8\\,\\text{A}$ et le moteur cale.',
          'أمر $80\\,\\%$ وحمل $1.2\\,\\text{N·m}$: دون تحديد يمرّ $15.4\\,\\text{A}$. تحدّ المقاومة التيار عند $8\\,\\text{A}$ ويتوقّف المحرّك.',
          '$80\\,\\%$ command, $1.2\\,\\text{N·m}$ load: with no limit $15.4\\,\\text{A}$ would flow. The shunt caps it at $8\\,\\text{A}$ and the motor stalls.'
        ),
        howItWorks: t(
          '- La sonde « Shunt » montre le courant qui touche le seuil de $80\\,\\text{mV}$ ($8\\,\\text{A} \\times 10\\,\\text{m}\\Omega$).\n- Le comparateur coupe la diagonale à chaque dépassement : rapport cyclique effectif $41{,}5\\,\\%$, soit $R_t \\cdot 8\\,\\text{A} \\approx 10\\,\\text{V}$.\n- Couple maximal : $k \\cdot I_{lim} = 0{,}44\\,\\text{N·m}$, insuffisant face à $1{,}2\\,\\text{N·m}$.',
          '- يُظهر مسبار «المقاومة» التيار وهو يلامس عتبة $80\\,\\text{mV}$ ‏($8\\,\\text{A} \\times 10\\,\\text{m}\\Omega$).\n- يقطع المقارن القطر عند كل تجاوز: نسبة دورة فعلية $41.5\\,\\%$، أي $R_t \\cdot 8\\,\\text{A} \\approx 10\\,\\text{V}$.\n- أقصى عزم: $k \\cdot I_{lim} = 0.44\\,\\text{N·m}$، غير كافٍ أمام $1.2\\,\\text{N·m}$.',
          '- The “Shunt” probe shows the current reaching the $80\\,\\text{mV}$ threshold ($8\\,\\text{A} \\times 10\\,\\text{m}\\Omega$).\n- The comparator cuts the diagonal at each crossing: effective duty $41.5\\,\\%$, i.e. $R_t \\cdot 8\\,\\text{A} \\approx 10\\,\\text{V}$.\n- Maximum torque: $k \\cdot I_{lim} = 0.44\\,\\text{N·m}$, not enough against $1.2\\,\\text{N·m}$.'
        ),
        components: ['Shunt 10 mΩ', 'LM393', 'I_lim = 8 A'],
      },
    ],
    prediction: {
      question: t(
        'À commande constante, on double la charge mécanique. Que fait le courant moyen ?',
        'عند أمر ثابت نضاعف الحمل الميكانيكي. ماذا يفعل التيار المتوسّط؟',
        'At constant command, the mechanical load is doubled. What does the average current do?'
      ),
      options: [
        t('Il reste constant, c’est la tension qui fixe le courant', 'يبقى ثابتاً لأن الجهد يحدّد التيار', 'It stays constant, voltage sets the current'),
        t('Il double à peu près, et la vitesse baisse', 'يتضاعف تقريباً وتنخفض السرعة', 'It roughly doubles, and speed drops'),
        t('Il baisse, car le moteur ralentit', 'ينخفض لأن المحرّك يتباطأ', 'It falls, because the motor slows down'),
      ],
      correctIndex: 1,
      explanation: t(
        '$I = (T_L + T_f)/k$ : le courant suit le couple. La vitesse baisse de $R_t \\Delta I / k$.',
        '$I = (T_L + T_f)/k$: التيار يتبع العزم. وتنخفض السرعة بمقدار $R_t \\Delta I / k$.',
        '$I = (T_L + T_f)/k$: current follows torque. Speed drops by $R_t \\Delta I / k$.'
      ),
    },
    teacherNote: t(
      'Faire mesurer la résistance d’induit à l’ohmmètre (en tournant l’arbre pour moyenner sur les balais), puis calculer le courant de démarrage avant de le voir sur le banc.',
      'اطلب قياس مقاومة المتحرّض بالأومتر (مع تدوير العمود لأخذ المتوسّط على الفرش)، ثم حساب تيار الإقلاع قبل رؤيته على المنصّة.',
      'Have students measure the armature resistance with an ohmmeter (turning the shaft to average over the brushes), then compute the start-up current before seeing it on the bench.'
    ),
  },
  // ------------------------------------------------------------------ 3 · Fréquence PWM
  {
    id: 3,
    slug: 'motor-pwm-frequency',
    pageRef: 'Cas 3 · Fréquence PWM',
    title: t('Fréquence PWM et ondulation', 'تردد PWM والتموّج', 'PWM Frequency and Ripple'),
    subtitle: t(
      'Trop basse, la fréquence fait siffler le moteur et onduler le courant. Trop haute, elle fait chauffer les MOSFET. $20\\,\\text{kHz}$ est le compromis classique.',
      'التردد المنخفض جداً يجعل المحرّك يصفر والتيار يتموّج. والمرتفع جداً يسخّن MOSFET. $20\\,\\text{kHz}$ هو الحلّ الوسط الكلاسيكي.',
      'Too low, the frequency makes the motor whine and the current ripple. Too high, it heats the MOSFETs. $20\\,\\text{kHz}$ is the classic compromise.'
    ),
    analogyTitle: t('La balançoire qu’on pousse', 'الأرجوحة التي ندفعها', 'Pushing a Swing'),
    analogyText: t(
      'Pousser une balançoire de petits coups rapprochés la maintient presque immobile au même endroit ; de grands coups espacés la font osciller.\n\n- Les coups rapprochés (haute fréquence) : courant lisse.\n- Mais chaque poussée coûte un peu d’effort (perte de commutation).\n- Si le rythme tombe dans ce que l’oreille entend, la balançoire « chante ».',
      'دفع أرجوحة بضربات صغيرة متقاربة يبقيها شبه ثابتة؛ والضربات الكبيرة المتباعدة تجعلها تتأرجح.\n\n- الضربات المتقاربة (تردد عالٍ): تيار أملس.\n- لكن كل دفعة تكلّف قليلاً من الجهد (ضياع التبديل).\n- إذا وقع الإيقاع في مجال السمع «تغنّي» الأرجوحة.',
      'Pushing a swing with small, close taps keeps it almost still; big, spaced pushes make it swing.\n\n- Close taps (high frequency): smooth current.\n- But every push costs a little effort (switching loss).\n- If the rhythm falls within hearing range, the swing “sings”.'
    ),
    theory: [
      {
        fr: "### L’ondulation de courant\nPendant la conduction, $L_a$ voit $V_{bus} - V_m$ ; en roue libre, $-V_m$. L’ondulation crête à crête vaut :\n\n$\\Delta I = \\dfrac{V_{bus} D (1-D)}{L_a f}$, maximale à $D = 50\\,\\%$.\n\nElle n’ajoute pas de couple moyen, mais elle chauffe ($I_{rms}^2 = I^2 + \\Delta I^2/12$) et elle fait vibrer le rotor à $f$.\n\n[Exemple : à $20\\,\\text{kHz}$, $\\Delta I = 0{,}19\\,\\text{A}$ ; à $2\\,\\text{kHz}$, $1{,}92\\,\\text{A}$, presque autant que le courant moyen.]\n\n[À retenir : diviser $f$ par 10 multiplie l’ondulation par 10.]",
        ar: "### تموّج التيار\nأثناء التوصيل ترى $L_a$ الجهد $V_{bus} - V_m$؛ وفي العجلة الحرّة $-V_m$. التموّج قمّة لقمّة:\n\n$\\Delta I = \\dfrac{V_{bus} D (1-D)}{L_a f}$، وأقصاه عند $D = 50\\,\\%$.\n\nلا يضيف عزماً متوسّطاً لكنه يسخّن ($I_{rms}^2 = I^2 + \\Delta I^2/12$) ويُهزّ الدوّار بالتردد $f$.\n\n[مثال : عند $20\\,\\text{kHz}$ يكون $\\Delta I = 0.19\\,\\text{A}$؛ وعند $2\\,\\text{kHz}$ يكون $1.92\\,\\text{A}$، تقريباً بقدر التيار المتوسّط.]\n\n[للتذكّر : قسمة $f$ على 10 تضرب التموّج في 10.]",
        en: "### Current ripple\nWhile conducting, $L_a$ sees $V_{bus} - V_m$; in freewheel, $-V_m$. The peak-to-peak ripple is:\n\n$\\Delta I = \\dfrac{V_{bus} D (1-D)}{L_a f}$, largest at $D = 50\\,\\%$.\n\nIt adds no average torque, but it heats ($I_{rms}^2 = I^2 + \\Delta I^2/12$) and makes the rotor vibrate at $f$.\n\n[Example : at $20\\,\\text{kHz}$, $\\Delta I = 0.19\\,\\text{A}$; at $2\\,\\text{kHz}$, $1.92\\,\\text{A}$, almost as much as the average current.]\n\n[Key point : dividing $f$ by 10 multiplies the ripple by 10.]",
      },
      {
        fr: "### Les pertes de commutation\nÀ chaque front, le MOSFET passe un court instant ($t_{sw} \\approx 50\\,\\text{ns}$) avec à la fois tension et courant :\n\n$P_{sw} \\approx V_{bus} \\, I \\, t_{sw} \\, f$, plus la diode de corps pendant les temps morts : $V_F \\, I \\, 2 t_d \\, f$.\n\nCes pertes sont **proportionnelles à $f$**, alors que les pertes de conduction ($2 R_{DS} I_{rms}^2$) n’en dépendent presque pas.\n\n[Exemple : à $50\\,\\text{kHz}$, la commutation et les temps morts ($0{,}20\\,\\text{W}$) dépassent la conduction ($0{,}15\\,\\text{W}$).]\n\n[À retenir : au-dessus de $\\approx 16\\,\\text{kHz}$ on n’entend plus rien ; monter plus haut ne fait que coûter des pertes.]",
        ar: "### ضياعات التبديل\nعند كل جبهة يمرّ MOSFET لحظة قصيرة ($t_{sw} \\approx 50\\,\\text{ns}$) بجهد وتيار معاً:\n\n$P_{sw} \\approx V_{bus} \\, I \\, t_{sw} \\, f$، إضافة إلى دايود الجسم أثناء الأزمنة الميتة: $V_F \\, I \\, 2 t_d \\, f$.\n\nهذه الضياعات **تتناسب مع $f$** بينما لا تتعلّق ضياعات التوصيل ($2 R_{DS} I_{rms}^2$) به تقريباً.\n\n[مثال : عند $50\\,\\text{kHz}$ تتجاوز ضياعات التبديل والأزمنة الميتة ($0.20\\,\\text{W}$) ضياعات التوصيل ($0.15\\,\\text{W}$).]\n\n[للتذكّر : فوق $\\approx 16\\,\\text{kHz}$ لا نسمع شيئاً؛ والصعود أكثر لا يكلّف إلا ضياعات.]",
        en: "### Switching losses\nAt each edge, the MOSFET spends a short moment ($t_{sw} \\approx 50\\,\\text{ns}$) with both voltage and current:\n\n$P_{sw} \\approx V_{bus} \\, I \\, t_{sw} \\, f$, plus the body diode during dead times: $V_F \\, I \\, 2 t_d \\, f$.\n\nThese losses are **proportional to $f$**, whereas conduction losses ($2 R_{DS} I_{rms}^2$) hardly depend on it.\n\n[Example : at $50\\,\\text{kHz}$, switching and dead-time losses ($0.20\\,\\text{W}$) exceed conduction ($0.15\\,\\text{W}$).]\n\n[Key point : above $\\approx 16\\,\\text{kHz}$ nothing is audible; going higher only costs losses.]",
      },
    ],
    formula: '$\\Delta I = \\dfrac{V_{bus} D (1-D)}{L_a f} \\quad \\cdot \\quad P_{sw} \\approx V_{bus} I t_{sw} f$',
    formulaVars: [...VARS, { symbol: '$L_a$', meaning: t('Inductance d’induit', 'محاثة المتحرّض', 'Armature inductance'), unit: '$1{,}5\\,\\text{mH}$' }],
    examples: [
      {
        id: 'mt3-20k',
        pageRef: 'Ex. 3.1',
        title: t('20 kHz : le compromis', '20 kHz: الحلّ الوسط', '20 kHz: the Compromise'),
        summary: t(
          '$\\Delta I = 0{,}19\\,\\text{A}$, $82\\,\\text{mW}$ de commutation et de temps morts, inaudible.',
          '$\\Delta I = 0.19\\,\\text{A}$ و$82\\,\\text{mW}$ للتبديل والأزمنة الميتة، وغير مسموع.',
          '$\\Delta I = 0.19\\,\\text{A}$, $82\\,\\text{mW}$ of switching and dead time, inaudible.'
        ),
        howItWorks: t(
          '- L’ondulation représente $9\\,\\%$ du courant moyen : le couple est très régulier.\n- Pertes du pont : $0{,}15\\,\\text{W}$ de conduction, $0{,}05\\,\\text{W}$ de commutation, $0{,}03\\,\\text{W}$ de temps morts.\n- Faites glisser la fréquence et regardez l’ondulation varier en $1/f$.',
          '- يمثّل التموّج $9\\,\\%$ من التيار المتوسّط: العزم منتظم جداً.\n- ضياعات الجسر: $0.15\\,\\text{W}$ توصيل و$0.05\\,\\text{W}$ تبديل و$0.03\\,\\text{W}$ أزمنة ميتة.\n- حرّك التردد وشاهد التموّج يتغيّر بـ $1/f$.',
          '- The ripple is $9\\,\\%$ of the average current: torque is very smooth.\n- Bridge losses: $0.15\\,\\text{W}$ conduction, $0.05\\,\\text{W}$ switching, $0.03\\,\\text{W}$ dead time.\n- Drag the frequency slider and watch the ripple vary as $1/f$.'
        ),
        components: ['f = 20 kHz', 'ΔI = 0,19 A'],
      },
      {
        id: 'mt3-2k',
        pageRef: 'Ex. 3.2',
        title: t('2 kHz : le moteur siffle', '2 kHz: المحرّك يصفر', '2 kHz: the Motor Whines'),
        summary: t(
          '$\\Delta I = 1{,}92\\,\\text{A}$ : le courant descend à $1{,}08\\,\\text{A}$ et remonte à $3\\,\\text{A}$ à chaque période, et l’oreille l’entend.',
          '$\\Delta I = 1.92\\,\\text{A}$: ينخفض التيار إلى $1.08\\,\\text{A}$ ويصعد إلى $3\\,\\text{A}$ في كل دور، والأذن تسمع ذلك.',
          '$\\Delta I = 1.92\\,\\text{A}$: the current falls to $1.08\\,\\text{A}$ and climbs back to $3\\,\\text{A}$ every period, and the ear hears it.'
        ),
        howItWorks: t(
          '- Les forces magnétiques suivent le courant : les tôles et le bobinage vibrent à $2\\,\\text{kHz}$.\n- Le pont gagne un peu ($0{,}17\\,\\text{W}$ au lieu de $0{,}23\\,\\text{W}$) mais le moteur perd davantage par l’ondulation.\n- Sur les vieux variateurs à $1$–$4\\,\\text{kHz}$, ce sifflement est la signature du découpage.',
          '- تتبع القوى المغناطيسية التيار: تهتزّ الصفائح والملف عند $2\\,\\text{kHz}$.\n- يربح الجسر قليلاً ($0.17\\,\\text{W}$ بدل $0.23\\,\\text{W}$) لكن المحرّك يخسر أكثر بسبب التموّج.\n- في مغيّرات السرعة القديمة عند $1$–$4\\,\\text{kHz}$ يكون هذا الصفير بصمة التقطيع.',
          '- Magnetic forces follow the current: laminations and winding vibrate at $2\\,\\text{kHz}$.\n- The bridge gains a little ($0.17\\,\\text{W}$ instead of $0.23\\,\\text{W}$) but the motor loses more through ripple.\n- On old drives at $1$–$4\\,\\text{kHz}$, this whine is the signature of switching.'
        ),
        components: ['f = 2 kHz', 'audible'],
      },
      {
        id: 'mt3-50k',
        pageRef: 'Ex. 3.3',
        title: t('50 kHz : les MOSFET chauffent', '50 kHz: تسخن MOSFET', '50 kHz: the MOSFETs Heat Up'),
        summary: t(
          'Ondulation de $77\\,\\text{mA}$ seulement, mais les pertes de commutation et de temps mort sont multipliées par 2,5.',
          'تموّج $77\\,\\text{mA}$ فقط، لكن ضياعات التبديل والأزمنة الميتة تتضاعف 2.5 مرّة.',
          'Only $77\\,\\text{mA}$ of ripple, but switching and dead-time losses are multiplied by 2.5.'
        ),
        howItWorks: t(
          '- Sonde « MOSFET Q1 » : fronts de $v_{DS}$ à $24\\,\\text{V}$, $50\\,000$ fois par seconde.\n- $P_{sw} = 24 \\times 2{,}04 \\times 50\\,\\text{ns} \\times 50\\,\\text{kHz} = 0{,}12\\,\\text{W}$, plus $0{,}08\\,\\text{W}$ de temps morts.\n- À fort courant ou sous $48\\,\\text{V}$, cela imposerait un radiateur.',
          '- مسبار «MOSFET Q1»: جبهات $v_{DS}$ عند $24\\,\\text{V}$ ‏$50\\,000$ مرّة في الثانية.\n- $P_{sw} = 24 \\times 2.04 \\times 50\\,\\text{ns} \\times 50\\,\\text{kHz} = 0.12\\,\\text{W}$، إضافة إلى $0.08\\,\\text{W}$ للأزمنة الميتة.\n- عند تيار قوي أو تحت $48\\,\\text{V}$ يفرض ذلك مشتّتاً حرارياً.',
          '- “MOSFET Q1” probe: $v_{DS}$ edges at $24\\,\\text{V}$, $50\\,000$ times a second.\n- $P_{sw} = 24 \\times 2.04 \\times 50\\,\\text{ns} \\times 50\\,\\text{kHz} = 0.12\\,\\text{W}$, plus $0.08\\,\\text{W}$ of dead time.\n- At high current or from $48\\,\\text{V}$, this would require a heatsink.'
        ),
        components: ['f = 50 kHz', 't_sw = 50 ns'],
      },
    ],
    prediction: {
      question: t(
        'On passe de $20\\,\\text{kHz}$ à $5\\,\\text{kHz}$ à $D = 60\\,\\%$. Que devient l’ondulation de courant ?',
        'ننتقل من $20\\,\\text{kHz}$ إلى $5\\,\\text{kHz}$ عند $D = 60\\,\\%$. ماذا يصبح تموّج التيار؟',
        'We go from $20\\,\\text{kHz}$ to $5\\,\\text{kHz}$ at $D = 60\\,\\%$. What happens to the current ripple?'
      ),
      options: [
        t('Elle est divisée par 4', 'يُقسَم على 4', 'It is divided by 4'),
        t('Elle ne change pas', 'لا يتغيّر', 'It does not change'),
        t('Elle est multipliée par 4', 'يُضرَب في 4', 'It is multiplied by 4'),
      ],
      correctIndex: 2,
      explanation: t(
        '$\\Delta I \\propto 1/f$ : $0{,}19 \\times 4 = 0{,}77\\,\\text{A}$, et le découpage devient audible.',
        '$\\Delta I \\propto 1/f$: $0.19 \\times 4 = 0.77\\,\\text{A}$، ويصبح التقطيع مسموعاً.',
        '$\\Delta I \\propto 1/f$: $0.19 \\times 4 = 0.77\\,\\text{A}$, and the switching becomes audible.'
      ),
    },
    teacherNote: t(
      'Si un vrai moteur est disponible, balayer la fréquence de $1$ à $25\\,\\text{kHz}$ : le sifflement disparaît vers $15$–$18\\,\\text{kHz}$ selon l’âge des élèves.',
      'إذا توفّر محرّك حقيقي، امسح التردد من $1$ إلى $25\\,\\text{kHz}$: يختفي الصفير نحو $15$–$18\\,\\text{kHz}$ حسب أعمار التلاميذ.',
      'If a real motor is available, sweep the frequency from $1$ to $25\\,\\text{kHz}$: the whine disappears around $15$–$18\\,\\text{kHz}$ depending on the students’ age.'
    ),
  },
  // ------------------------------------------------------------------ 4 · Décroissance
  {
    id: 4,
    slug: 'motor-decay',
    pageRef: 'Cas 4 · Roue libre',
    title: t('Roue libre, décroissance lente ou rapide', 'العجلة الحرّة، تناقص بطيء أو سريع', 'Freewheel, Slow or Fast Decay'),
    subtitle: t(
      'Quand la diagonale s’ouvre, le courant du moteur doit continuer quelque part. Selon le chemin choisi, il décroît lentement (court-circuit par le bas) ou vite (retour vers le bus).',
      'حين ينفتح القطر يجب أن يستمرّ تيار المحرّك في مكان ما. وحسب المسار المختار يتناقص ببطء (قصر من الأسفل) أو بسرعة (عودة إلى الخط).',
      'When the diagonal opens, the motor current must keep flowing somewhere. Depending on the chosen path, it decays slowly (short through the bottom) or quickly (back to the bus).'
    ),
    analogyTitle: t('Le vélo en roue libre ou freiné', 'الدرّاجة في عجلة حرّة أو مكبوحة', 'Freewheeling or Braking a Bicycle'),
    analogyText: t(
      'Arrêter de pédaler (roue libre) laisse le vélo continuer presque à la même vitesse : décroissance **lente**. Pédaler à l’envers contre une dynamo renvoie l’énergie et ralentit vite : décroissance **rapide**.\n\n- Lente : courant lisse, peu d’ondulation.\n- Rapide : contrôle plus vif du courant, mais plus d’ondulation et de l’énergie qui repart vers la batterie.',
      'التوقّف عن التبديل (عجلة حرّة) يترك الدرّاجة تستمرّ تقريباً بالسرعة نفسها: تناقص **بطيء**. التبديل بالعكس ضدّ دينامو يعيد الطاقة ويبطئ بسرعة: تناقص **سريع**.\n\n- البطيء: تيار أملس وتموّج قليل.\n- السريع: تحكّم أنشط في التيار، لكن تموّج أكثر وطاقة تعود إلى البطارية.',
      'Stopping pedalling (freewheel) lets the bike carry on at almost the same speed: **slow** decay. Pedalling backwards against a dynamo returns energy and slows quickly: **fast** decay.\n\n- Slow: smooth current, little ripple.\n- Fast: livelier current control, but more ripple and energy going back to the battery.'
    ),
    theory: [
      {
        fr: "### Décroissance lente (signe-amplitude)\nQ1 s’ouvre, Q2 se ferme : le moteur est court-circuité par **Q2 + Q4**. La tension à ses bornes tombe à $\\approx 0$, le courant ne décroît que sous $-E$.\n\n- $V_m = D \\cdot V_{bus}$.\n- Le courant de roue libre **ne passe pas dans le shunt** placé dans le retour commun : la mesure ne voit que la phase active.\n\n[Exemple : sonde « Shunt » à $60\\,\\%$ : $20\\,\\text{mV}$ pendant $30\\,\\mu\\text{s}$, puis $0$ pendant $20\\,\\mu\\text{s}$.]\n\n[À retenir : en décroissance lente, la limitation de courant ne peut agir que pendant la conduction.]",
        ar: "### التناقص البطيء (إشارة-مقدار)\nينفتح Q1 وينغلق Q2: يُقصَر المحرّك عبر **Q2 + Q4**. ينخفض الجهد على طرفيه إلى $\\approx 0$ ولا يتناقص التيار إلا تحت تأثير $-E$.\n\n- $V_m = D \\cdot V_{bus}$.\n- تيار العجلة الحرّة **لا يمرّ في مقاومة القياس** الموضوعة في العودة المشتركة: لا يرى القياس إلا الطور النشط.\n\n[مثال : مسبار «المقاومة» عند $60\\,\\%$: $20\\,\\text{mV}$ خلال $30\\,\\mu\\text{s}$ ثم $0$ خلال $20\\,\\mu\\text{s}$.]\n\n[للتذكّر : في التناقص البطيء لا يعمل تحديد التيار إلا أثناء التوصيل.]",
        en: "### Slow decay (sign-magnitude)\nQ1 opens, Q2 closes: the motor is shorted by **Q2 + Q4**. The voltage across it drops to $\\approx 0$, and the current decays only under $-E$.\n\n- $V_m = D \\cdot V_{bus}$.\n- The freewheel current **does not flow through the shunt** placed in the common return: the measurement only sees the active phase.\n\n[Example : “Shunt” probe at $60\\,\\%$: $20\\,\\text{mV}$ for $30\\,\\mu\\text{s}$, then $0$ for $20\\,\\mu\\text{s}$.]\n\n[Key point : in slow decay, current limiting can only act during conduction.]",
      },
      {
        fr: "### Décroissance rapide (antiphase)\nLes deux diagonales alternent : $+V_{bus}$ puis $-V_{bus}$ aux bornes du moteur. La moyenne vaut\n\n$V_m = (2D - 1) V_{bus}$, donc $D = 50\\,\\%$ correspond à l’arrêt.\n\nL’ondulation double presque : $\\Delta I = 2 V_{bus} D(1-D)/(L_a f)$. À faible charge, le courant **s’inverse** en fin de période : le moteur renvoie de l’énergie au bus, que les condensateurs doivent absorber.\n\n[Exemple : $c = 30\\,\\%$ à vide et $10\\,\\text{kHz}$ : $I = 0{,}21\\,\\text{A}$ mais $\\Delta I = 0{,}73\\,\\text{A}$, le courant descend à $-0{,}16\\,\\text{A}$.]\n\n[À retenir : rapide = sens et freinage naturels, au prix de l’ondulation.]",
        ar: "### التناقص السريع (تعاكس الطور)\nيتناوب القطران: $+V_{bus}$ ثم $-V_{bus}$ على طرفي المحرّك. المتوسّط هو\n\n$V_m = (2D - 1) V_{bus}$، أي أن $D = 50\\,\\%$ يقابل التوقّف.\n\nيتضاعف التموّج تقريباً: $\\Delta I = 2 V_{bus} D(1-D)/(L_a f)$. عند حمل ضعيف **ينعكس** التيار في نهاية الدور: يعيد المحرّك طاقة إلى الخط يجب أن تمتصّها المكثّفات.\n\n[مثال : $c = 30\\,\\%$ دون حمل و$10\\,\\text{kHz}$: $I = 0.21\\,\\text{A}$ لكن $\\Delta I = 0.73\\,\\text{A}$، فينخفض التيار إلى $-0.16\\,\\text{A}$.]\n\n[للتذكّر : السريع = اتجاه وكبح طبيعيان، على حساب التموّج.]",
        en: "### Fast decay (locked anti-phase)\nThe two diagonals alternate: $+V_{bus}$ then $-V_{bus}$ across the motor. The average is\n\n$V_m = (2D - 1) V_{bus}$, so $D = 50\\,\\%$ means standstill.\n\nThe ripple almost doubles: $\\Delta I = 2 V_{bus} D(1-D)/(L_a f)$. At light load, the current **reverses** at the end of the period: the motor returns energy to the bus, which the capacitors must absorb.\n\n[Example : $c = 30\\,\\%$ with no load at $10\\,\\text{kHz}$: $I = 0.21\\,\\text{A}$ but $\\Delta I = 0.73\\,\\text{A}$, the current dips to $-0.16\\,\\text{A}$.]\n\n[Key point : fast = natural direction change and braking, at the cost of ripple.]",
      },
    ],
    formula: '$\\text{lente : } V_m = D V_{bus} \\quad \\cdot \\quad \\text{rapide : } V_m = (2D-1) V_{bus}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mt4-slow',
        pageRef: 'Ex. 4.1',
        title: t('Décroissance lente, vue du shunt', 'تناقص بطيء من جهة المقاومة', 'Slow Decay, Seen from the Shunt'),
        summary: t(
          'Le shunt ne voit le courant que pendant $60\\,\\%$ de la période : la roue libre Q2 + Q4 le contourne.',
          'لا ترى مقاومة القياس التيار إلا خلال $60\\,\\%$ من الدور: العجلة الحرّة Q2 + Q4 تلتفّ حولها.',
          'The shunt only sees the current for $60\\,\\%$ of the period: the Q2 + Q4 freewheel bypasses it.'
        ),
        howItWorks: t(
          '- Phase 1 : Q1 + Q4, le courant passe par le shunt ($\\approx 20\\,\\text{mV}$).\n- Phase 2 : Q2 + Q4, le courant boucle en bas du pont sans toucher le shunt.\n- Le schéma animé et la carte montrent les deux chemins phase par phase.',
          '- الطور 1: Q1 + Q4، يمرّ التيار عبر المقاومة ($\\approx 20\\,\\text{mV}$).\n- الطور 2: Q2 + Q4، يدور التيار أسفل الجسر دون أن يلمس المقاومة.\n- يُظهر المخطط المتحرّك والبطاقة المسارين طوراً بطور.',
          '- Phase 1: Q1 + Q4, the current flows through the shunt ($\\approx 20\\,\\text{mV}$).\n- Phase 2: Q2 + Q4, the current loops at the bottom of the bridge without touching the shunt.\n- The animated schematic and the board show both paths, phase by phase.'
        ),
        components: ['Q2 + Q4', 'Shunt 10 mΩ'],
      },
      {
        id: 'mt4-fast',
        pageRef: 'Ex. 4.2',
        title: t('Décroissance rapide à la même vitesse', 'تناقص سريع بالسرعة نفسها', 'Fast Decay at the Same Speed'),
        summary: t(
          'Même $14{,}4\\,\\text{V}$ moyens mais $D = 80\\,\\%$ ; l’ondulation passe de $0{,}19$ à $0{,}26\\,\\text{A}$ et le shunt devient négatif en roue libre.',
          'المتوسّط نفسه $14.4\\,\\text{V}$ لكن $D = 80\\,\\%$؛ ينتقل التموّج من $0.19$ إلى $0.26\\,\\text{A}$ ويصبح جهد المقاومة سالباً في العجلة الحرّة.',
          'Same $14.4\\,\\text{V}$ average but $D = 80\\,\\%$; ripple goes from $0.19$ to $0.26\\,\\text{A}$ and the shunt goes negative in freewheel.'
        ),
        howItWorks: t(
          '- $(2 \\times 0{,}8 - 1) \\times 24 = 14{,}4\\,\\text{V}$ : même point de fonctionnement.\n- Pendant les $20\\,\\%$ restants, le courant revient au bus par Q3 + Q2 : le shunt voit $-20\\,\\text{mV}$.\n- Les deux bras commutent : les pertes de commutation doublent ($0{,}16\\,\\text{W}$ contre $0{,}08\\,\\text{W}$).',
          '- $(2 \\times 0.8 - 1) \\times 24 = 14.4\\,\\text{V}$: نقطة التشغيل نفسها.\n- خلال $20\\,\\%$ المتبقّية يعود التيار إلى الخط عبر Q3 + Q2: ترى المقاومة $-20\\,\\text{mV}$.\n- تبدّل الذراعان: تتضاعف ضياعات التبديل ($0.16\\,\\text{W}$ مقابل $0.08\\,\\text{W}$).',
          '- $(2 \\times 0.8 - 1) \\times 24 = 14.4\\,\\text{V}$: same operating point.\n- During the remaining $20\\,\\%$, the current returns to the bus through Q3 + Q2: the shunt sees $-20\\,\\text{mV}$.\n- Both legs switch: switching losses double ($0.16\\,\\text{W}$ against $0.08\\,\\text{W}$).'
        ),
        components: ['D = 80 %', 'Q3 + Q2'],
      },
      {
        id: 'mt4-regen',
        pageRef: 'Ex. 4.3',
        title: t('À vide : le courant s’inverse', 'دون حمل: ينعكس التيار', 'No Load: the Current Reverses'),
        summary: t(
          '$c = 30\\,\\%$ à $10\\,\\text{kHz}$ en décroissance rapide : $I_{min} = -0{,}16\\,\\text{A}$, le moteur renvoie de l’énergie au bus à chaque période.',
          '$c = 30\\,\\%$ عند $10\\,\\text{kHz}$ في التناقص السريع: $I_{min} = -0.16\\,\\text{A}$، يعيد المحرّك طاقة إلى الخط في كل دور.',
          '$c = 30\\,\\%$ at $10\\,\\text{kHz}$ in fast decay: $I_{min} = -0.16\\,\\text{A}$, the motor returns energy to the bus every period.'
        ),
        howItWorks: t(
          '- Courant moyen faible ($0{,}21\\,\\text{A}$) et ondulation forte ($0{,}73\\,\\text{A}$) : le bas du triangle passe sous zéro.\n- Pendant ce court instant, le moteur fonctionne en **génératrice** : il recharge le condensateur de bus.\n- Passez en décroissance lente : $\\Delta I = 0{,}34\\,\\text{A}$, le courant reste positif.',
          '- تيار متوسّط ضعيف ($0.21\\,\\text{A}$) وتموّج قوي ($0.73\\,\\text{A}$): يمرّ أسفل المثلّث تحت الصفر.\n- خلال هذه اللحظة القصيرة يعمل المحرّك **مولّداً**: يعيد شحن مكثّف الخط.\n- انتقل إلى التناقص البطيء: $\\Delta I = 0.34\\,\\text{A}$ ويبقى التيار موجباً.',
          '- Low average current ($0.21\\,\\text{A}$) and large ripple ($0.73\\,\\text{A}$): the bottom of the triangle goes below zero.\n- For that short moment the motor works as a **generator**: it recharges the bus capacitor.\n- Switch to slow decay: $\\Delta I = 0.34\\,\\text{A}$, the current stays positive.'
        ),
        components: ['I_min < 0', 'C_bus 1000 µF'],
      },
    ],
    prediction: {
      question: t(
        'En décroissance rapide, quel rapport cyclique arrête le moteur ?',
        'في التناقص السريع، أي نسبة دورة توقف المحرّك؟',
        'In fast decay, which duty cycle stops the motor?'
      ),
      options: [t('$D = 0\\,\\%$', '$D = 0\\,\\%$', '$D = 0\\,\\%$'), t('$D = 50\\,\\%$', '$D = 50\\,\\%$', '$D = 50\\,\\%$'), t('$D = 100\\,\\%$', '$D = 100\\,\\%$', '$D = 100\\,\\%$')],
      correctIndex: 1,
      explanation: t(
        '$V_m = (2D - 1) V_{bus} = 0$ pour $D = 50\\,\\%$ : le moteur reçoit autant de $+24\\,\\text{V}$ que de $-24\\,\\text{V}$, mais un courant ondulé continue de circuler.',
        '$V_m = (2D - 1) V_{bus} = 0$ عند $D = 50\\,\\%$: يتلقّى المحرّك من $+24\\,\\text{V}$ بقدر ما يتلقّى من $-24\\,\\text{V}$، لكن تياراً متموّجاً يواصل الدوران.',
        '$V_m = (2D - 1) V_{bus} = 0$ for $D = 50\\,\\%$: the motor receives as much $+24\\,\\text{V}$ as $-24\\,\\text{V}$, but a rippling current keeps flowing.'
      ),
    },
    teacherNote: t(
      'Le passage du shunt dans le chemin de roue libre est une question d’examen classique : faire prédire la forme de $v_{shunt}$ dans les deux modes avant d’afficher l’oscilloscope.',
      'مرور مقاومة القياس في مسار العجلة الحرّة سؤال امتحان كلاسيكي: اطلب توقّع شكل $v_{shunt}$ في النمطين قبل عرض راسم الإشارة.',
      'Whether the shunt sits in the freewheel path is a classic exam question: have students predict the shape of $v_{shunt}$ in both modes before showing the scope.'
    ),
  },
  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'motor-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Pannes et protections du pont', 'أعطال الجسر وحمايته', 'Bridge Faults and Protections'),
    subtitle: t(
      'Trois pannes réelles : le temps mort oublié, la limitation de courant absente et une grille en l’air. Pour chacune, le symptôme, la mesure qui le confirme et la cause.',
      'ثلاثة أعطال حقيقية: الزمن الميت المنسيّ، وتحديد التيار الغائب، وبوابة معلّقة. لكل منها العَرَض والقياس الذي يؤكّده والسبب.',
      'Three real faults: the forgotten dead time, the missing current limit and a floating gate. For each one, the symptom, the measurement that confirms it and the cause.'
    ),
    analogyTitle: t('Le passage à niveau', 'المعبر الحديدي', 'The Level Crossing'),
    analogyText: t(
      'Une barrière doit être **fermée** avant que l’autre s’ouvre ; si les deux sont ouvertes un instant, c’est l’accident : c’est la conduction croisée. Le temps mort est le délai de sécurité entre les deux.\n\n- La limitation de courant est le fusible intelligent qui coupe avant que ça chauffe.\n- Une grille en l’air, c’est une barrière dont le câble est coupé : elle ne bouge plus.',
      'يجب أن يكون حاجز **مغلقاً** قبل أن يُفتح الآخر؛ وإذا فُتح الاثنان لحظة وقعت الحادثة: إنه التوصيل المتقاطع. الزمن الميت هو مهلة الأمان بينهما.\n\n- تحديد التيار هو المصهر الذكي الذي يقطع قبل أن يسخن.\n- البوابة المعلّقة حاجز قُطع كابله: لم يعد يتحرّك.',
      'One barrier must be **closed** before the other opens; if both are open for an instant, there is a crash: that is shoot-through. Dead time is the safety delay between the two.\n\n- The current limit is the smart fuse that cuts before things heat up.\n- A floating gate is a barrier whose cable is cut: it no longer moves.'
    ),
    theory: [
      {
        fr: "### Le temps mort\nUn MOSFET met plus de temps à s’ouvrir qu’à se fermer (décharge de la grille). Le pilote (IR2104) insère donc $\\approx 0{,}5\\,\\mu\\text{s}$ pendant lesquels **les deux** MOSFET d’un bras sont ouverts ; la diode de corps assure la continuité du courant.\n\nSans ce délai, Q2 se ferme alors que Q1 conduit encore : le bus voit $2 R_{DS(on)} = 36\\,\\text{m}\\Omega$, plus de $600\\,\\text{A}$ à chaque front.\n\n[Exemple : sonde « Grilles » : avec temps mort, $v_A$ passe par $-0{,}8\\,\\text{V}$ (diode) ; sans, les deux grilles se chevauchent de $200\\,\\text{ns}$.]\n\n[À retenir : MOSFET en court-circuit D–S sur les **deux** étages d’un même bras = temps mort à vérifier.]",
        ar: "### الزمن الميت\nيستغرق MOSFET وقتاً أطول في الانفتاح منه في الانغلاق (تفريغ البوابة). لذلك يُدرج المشغّل (IR2104) نحو $0.5\\,\\mu\\text{s}$ يكون فيها **كلا** MOSFET في الذراع مفتوحين؛ ويضمن دايود الجسم استمرار التيار.\n\nدون هذه المهلة ينغلق Q2 بينما Q1 ما زال يوصل: يرى الخط $2 R_{DS(on)} = 36\\,\\text{m}\\Omega$، أي أكثر من $600\\,\\text{A}$ عند كل جبهة.\n\n[مثال : مسبار «البوابات»: مع الزمن الميت يمرّ $v_A$ بـ $-0.8\\,\\text{V}$ (الدايود)؛ ودونه تتداخل البوابتان $200\\,\\text{ns}$.]\n\n[للتذكّر : MOSFET في قصر D–S في **طابقي** الذراع نفسها = زمن ميت يجب فحصه.]",
        en: "### Dead time\nA MOSFET takes longer to turn off than to turn on (gate discharge). The driver (IR2104) therefore inserts $\\approx 0.5\\,\\mu\\text{s}$ during which **both** MOSFETs of a leg are off; the body diode keeps the current flowing.\n\nWithout that delay, Q2 turns on while Q1 is still conducting: the bus sees $2 R_{DS(on)} = 36\\,\\text{m}\\Omega$, over $600\\,\\text{A}$ at each edge.\n\n[Example : “Gates” probe: with dead time, $v_A$ passes through $-0.8\\,\\text{V}$ (diode); without, the two gates overlap by $200\\,\\text{ns}$.]\n\n[Key point : MOSFETs shorted D–S on **both** stages of the same leg = check the dead time.]",
      },
      {
        fr: "### Limitation de courant et grilles\n- **Limitation** : le shunt de $10\\,\\text{m}\\Omega$ donne $80\\,\\text{mV}$ à $8\\,\\text{A}$ ; un comparateur LM393 coupe la PWM au-delà. Sans lui, un rotor bloqué tire $V_m / R_t$.\n- **Grille en l’air** : chaque grille a une résistance série ($10\\,\\Omega$) et une résistance de rappel ($10\\,\\text{k}\\Omega$) vers la source. Si la série est coupée, le rappel tient le MOSFET ouvert en permanence.\n\n[Exemple : grille de Q4 coupée : la marche arrière fonctionne, la marche avant reste muette, $v_{GS}(Q4) = 0\\,\\text{V}$ alors que la broche LO du pilote commute.]\n\n[À retenir : panne dans un seul sens = chercher dans la diagonale de ce sens.]",
        ar: "### تحديد التيار والبوابات\n- **التحديد**: تعطي مقاومة القياس $10\\,\\text{m}\\Omega$ جهد $80\\,\\text{mV}$ عند $8\\,\\text{A}$؛ ويقطع مقارن LM393 إشارة PWM عند التجاوز. ودونه يسحب الدوّار المحجوز $V_m / R_t$.\n- **البوابة المعلّقة**: لكل بوابة مقاومة توالٍ ($10\\,\\Omega$) ومقاومة سحب ($10\\,\\text{k}\\Omega$) نحو المنبع. إذا انقطعت مقاومة التوالي أبقت مقاومة السحب MOSFET مفتوحاً دائماً.\n\n[مثال : بوابة Q4 مقطوعة: يعمل السير الخلفي ويبقى السير الأمامي صامتاً، $v_{GS}(Q4) = 0\\,\\text{V}$ بينما يبدّل الطرف LO للمشغّل.]\n\n[للتذكّر : عطل في اتجاه واحد = ابحث في قطر ذلك الاتجاه.]",
        en: "### Current limit and gates\n- **Limit**: the $10\\,\\text{m}\\Omega$ shunt gives $80\\,\\text{mV}$ at $8\\,\\text{A}$; an LM393 comparator cuts the PWM beyond that. Without it, a locked rotor draws $V_m / R_t$.\n- **Floating gate**: each gate has a series resistor ($10\\,\\Omega$) and a pull-down ($10\\,\\text{k}\\Omega$) to the source. If the series resistor opens, the pull-down holds the MOSFET permanently off.\n\n[Example : Q4 gate open: reverse works, forward stays silent, $v_{GS}(Q4) = 0\\,\\text{V}$ while the driver’s LO pin switches.]\n\n[Key point : a fault in one direction only = look in that direction’s diagonal.]",
      },
    ],
    formula: '$I_{court-circuit} = \\dfrac{V_{bus}}{2 R_{DS(on)}} \\quad \\cdot \\quad V_{seuil} = I_{lim} \\cdot R_{shunt}$',
    formulaVars: [...VARS, { symbol: '$t_d$', meaning: t('Temps mort', 'الزمن الميت', 'Dead time'), unit: '$0{,}5\\,\\mu\\text{s}$' }],
    examples: [
      {
        id: 'mt5-shoot',
        pageRef: 'Ex. 5.1',
        title: t('Temps mort supprimé', 'الزمن الميت محذوف', 'Dead Time Removed'),
        summary: t(
          'Les grilles de Q1 et Q2 se chevauchent : conduction croisée, les MOSFET du bras gauche claquent.',
          'تتداخل بوابتا Q1 وQ2: توصيل متقاطع، وتنهار MOSFET الذراع اليسرى.',
          'The Q1 and Q2 gates overlap: shoot-through, the left-leg MOSFETs fail.'
        ),
        howItWorks: t(
          '- Sur la sonde « Grilles », Q2 monte alors que Q1 n’est pas encore retombé.\n- Pendant ce chevauchement, $24\\,\\text{V} / 36\\,\\text{m}\\Omega \\approx 670\\,\\text{A}$ traversent le bras.\n- Diagnostic : Q1 et Q2 à $0\\,\\Omega$ entre drain et source, fusible coupé, pistes du bras parfois brûlées. Avant de remplacer les MOSFET, vérifier le pilote et la broche de réglage du temps mort.',
          '- على مسبار «البوابات» يصعد Q2 بينما لم ينزل Q1 بعد.\n- أثناء هذا التداخل يعبر الذراع $24\\,\\text{V} / 36\\,\\text{m}\\Omega \\approx 670\\,\\text{A}$.\n- التشخيص: Q1 وQ2 عند $0\\,\\Omega$ بين المصرف والمنبع، والمصهر مقطوع، ومسارات الذراع محروقة أحياناً. قبل تغيير MOSFET افحص المشغّل وطرف ضبط الزمن الميت.',
          '- On the “Gates” probe, Q2 rises while Q1 has not yet fallen.\n- During that overlap, $24\\,\\text{V} / 36\\,\\text{m}\\Omega \\approx 670\\,\\text{A}$ flows through the leg.\n- Diagnosis: Q1 and Q2 at $0\\,\\Omega$ drain to source, fuse blown, leg traces sometimes burnt. Before replacing the MOSFETs, check the driver and its dead-time setting pin.'
        ),
        components: ['IR2104', 't_d = 0,5 µs'],
      },
      {
        id: 'mt5-nolimit',
        pageRef: 'Ex. 5.2',
        title: t('Rotor bloqué sans limitation', 'دوّار محجوز دون تحديد', 'Locked Rotor with No Limit'),
        summary: t(
          '$15{,}4\\,\\text{A}$ dans un moteur de $2\\,\\text{A}$ : $4{,}6\\,\\text{W}$ par MOSFET, $T_j$ calculé à $309\\,^\\circ\\text{C}$, et $285\\,\\text{W}$ dans le bobinage.',
          '$15.4\\,\\text{A}$ في محرّك مصمَّم لـ $2\\,\\text{A}$: $4.6\\,\\text{W}$ لكل MOSFET و$T_j$ محسوبة عند $309\\,^\\circ\\text{C}$ و$285\\,\\text{W}$ في الملف.',
          '$15.4\\,\\text{A}$ in a $2\\,\\text{A}$ motor: $4.6\\,\\text{W}$ per MOSFET, calculated $T_j$ of $309\\,^\\circ\\text{C}$, and $285\\,\\text{W}$ in the winding.'
        ),
        howItWorks: t(
          '- Rotor bloqué : $I = 19{,}2 / 1{,}25 = 15{,}4\\,\\text{A}$.\n- Chaque MOSFET de la diagonale : $R_{DS} I^2 \\approx 4{,}3\\,\\text{W}$ + commutation, sans radiateur ($62\\,^\\circ\\text{C/W}$).\n- Panne typique : comparateur LM393 défaillant ou shunt remplacé par une valeur trop faible. Mesure : $v_{shunt}$ dépasse $80\\,\\text{mV}$ sans que la PWM se coupe.',
          '- دوّار محجوز: $I = 19.2 / 1.25 = 15.4\\,\\text{A}$.\n- كل MOSFET في القطر: $R_{DS} I^2 \\approx 4.3\\,\\text{W}$ + التبديل، دون مشتّت ($62\\,^\\circ\\text{C/W}$).\n- عطل نموذجي: مقارن LM393 تالف أو مقاومة قياس استُبدلت بقيمة أصغر. القياس: يتجاوز $v_{shunt}$ قيمة $80\\,\\text{mV}$ دون أن تنقطع PWM.',
          '- Locked rotor: $I = 19.2 / 1.25 = 15.4\\,\\text{A}$.\n- Each MOSFET of the diagonal: $R_{DS} I^2 \\approx 4.3\\,\\text{W}$ + switching, with no heatsink ($62\\,^\\circ\\text{C/W}$).\n- Typical fault: failed LM393 comparator or shunt replaced with too low a value. Measurement: $v_{shunt}$ exceeds $80\\,\\text{mV}$ without the PWM cutting out.'
        ),
        components: ['LM393', 'R_th 62 °C/W'],
      },
      {
        id: 'mt5-gate',
        pageRef: 'Ex. 5.3',
        title: t('Grille de Q4 en l’air', 'بوابة Q4 معلّقة', 'Q4 Gate Floating'),
        summary: t(
          'Le moteur tourne en arrière mais reste immobile en avant : la diagonale Q1 + Q4 ne peut pas se fermer.',
          'يدور المحرّك إلى الخلف ويبقى ساكناً إلى الأمام: لا يمكن للقطر Q1 + Q4 أن ينغلق.',
          'The motor turns in reverse but stays still forwards: the Q1 + Q4 diagonal cannot close.'
        ),
        howItWorks: t(
          '- Commande $+60\\,\\%$ : aucun courant, Q1 découpe dans le vide.\n- Commande $-60\\,\\%$ : tout fonctionne, la diagonale Q3 + Q2 n’utilise pas Q4.\n- Mesures : sortie LO du pilote qui commute ($0$/$12\\,\\text{V}$), $v_{GS}(Q4) = 0\\,\\text{V}$ : la coupure est entre les deux (résistance de grille, soudure, piste).',
          '- أمر $+60\\,\\%$: لا تيار، ويقطّع Q1 في الفراغ.\n- أمر $-60\\,\\%$: كل شيء يعمل، والقطر Q3 + Q2 لا يستعمل Q4.\n- القياسات: مخرج LO للمشغّل يبدّل ($0$/$12\\,\\text{V}$)، و$v_{GS}(Q4) = 0\\,\\text{V}$: الانقطاع بينهما (مقاومة البوابة أو اللحام أو المسار).',
          '- $+60\\,\\%$ command: no current, Q1 switches into nothing.\n- $-60\\,\\%$ command: everything works, the Q3 + Q2 diagonal does not use Q4.\n- Measurements: driver LO output switching ($0$/$12\\,\\text{V}$), $v_{GS}(Q4) = 0\\,\\text{V}$: the break is between the two (gate resistor, solder joint, trace).'
        ),
        components: ['R_G 10 Ω', 'R_GS 10 kΩ'],
      },
    ],
    prediction: {
      question: t(
        'Un variateur ne tourne que dans un sens. Où chercher en premier ?',
        'مغيّر سرعة لا يدور إلا في اتجاه واحد. أين نبحث أولاً؟',
        'A drive only turns one way. Where do you look first?'
      ),
      options: [
        t('Le condensateur de bus', 'مكثّف الخط', 'The bus capacitor'),
        t('Les deux MOSFET de la diagonale du sens qui ne marche pas, et leur commande', 'MOSFET القطر الخاص بالاتجاه المعطّل وتحكّمهما', 'The two MOSFETs of the failing direction’s diagonal, and their drive'),
        t('Le shunt de mesure', 'مقاومة القياس', 'The sense shunt'),
      ],
      correctIndex: 1,
      explanation: t(
        'Le bus, le shunt et le moteur servent aux deux sens. Seule la diagonale (Q1 + Q4 en avant, Q3 + Q2 en arrière) est propre à un sens.',
        'الخط والمقاومة والمحرّك تخدم الاتجاهين. وحده القطر (Q1 + Q4 للأمام وQ3 + Q2 للخلف) خاص باتجاه واحد.',
        'The bus, the shunt and the motor serve both directions. Only the diagonal (Q1 + Q4 forward, Q3 + Q2 reverse) belongs to one direction.'
      ),
    },
    teacherNote: t(
      'Insister sur l’ordre de diagnostic : mesurer hors tension (diode et résistance D–S de chaque MOSFET) avant toute remise sous tension, sinon un pont réparé à moitié recrame aussitôt.',
      'ركّز على ترتيب التشخيص: القياس دون جهد (الدايود ومقاومة D–S لكل MOSFET) قبل أي إعادة تشغيل، وإلا انهار الجسر المُصلَح جزئياً من جديد.',
      'Stress the diagnosis order: measure unpowered (diode and D–S resistance of each MOSFET) before powering up again, otherwise a half-repaired bridge fails again immediately.'
    ),
  },
];
