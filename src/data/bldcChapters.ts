import { BiText, ChapterDef } from '../types';
import { BlSimParams, createDefaultBlParams } from '../utils/bldcPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « variateur BLDC ». */
export function buildBlParams(chapterId: number, exampleId?: string): BlSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<BlSimParams> = {}) => createDefaultBlParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'bl1-currents') return d(ex, { probe: 'currents' });
      if (ex === 'bl1-emf') return d(ex, { probe: 'emf' });
      return d('bl1-hall', { probe: 'hall' });
    case 2:
      if (ex === 'bl2-load') return d(ex, { duty: 1, load: 0.5 });
      if (ex === 'bl2-half') return d(ex, { duty: 0.5, load: 0.3 });
      return d('bl2-noload', { duty: 1, load: 0, probe: 'emf' });
    case 3:
      if (ex === 'bl3-8k') return d(ex, { fsw: 8e3, probe: 'pwm' });
      if (ex === 'bl3-cap') return d(ex, { load: 1, probe: 'pwm' });
      return d('bl3-ripple', { probe: 'pwm' });
    case 4:
      if (ex === 'bl4-stall') return d(ex, { duty: 1, load: 1.4 });
      if (ex === 'bl4-low') return d(ex, { duty: 0.3, load: 0.5 });
      return d('bl4-heavy', { duty: 1, load: 1.15 });
    case 5:
      if (ex === 'bl5-short') return d(ex, { fault: 'fet-short' });
      if (ex === 'bl5-esr') return d(ex, { fault: 'cap-esr', probe: 'pwm' });
      return d('bl5-hall', { fault: 'hall-fail', probe: 'currents' });
    default:
      return d('bl1-hall', { probe: 'hall' });
  }
}

const VARS = [
  { symbol: '$K_e$', meaning: t('Constante de f.é.m. entre deux phases (= $K_t$ en N·m/A)', 'ثابت ق.د.ك. بين طورين (= $K_t$ بـ N·m/A)', 'Line-to-line back-EMF constant (= $K_t$ in N·m/A)'), unit: '$0{,}06\\,\\text{V·s/rad}$' },
  { symbol: '$D$', meaning: t('Rapport cyclique MLI du transistor haut', 'نسبة دور MLI للترانزستور العلوي', 'PWM duty cycle of the high-side transistor'), unit: '$0 \\dots 1$' },
  { symbol: '$R_{LL}$', meaning: t('Résistance de deux phases + deux $R_{DS(on)}$', 'مقاومة طورين + ‏$R_{DS(on)}$ اثنتين', 'Resistance of two phases + two $R_{DS(on)}$'), unit: '$0{,}25\\,\\Omega$' },
  { symbol: '$L$', meaning: t('Inductance d’une phase', 'محاثة طور واحد', 'Inductance of one phase'), unit: '$0{,}15\\,\\text{mH}$' },
  { symbol: '$p$', meaning: t('Nombre de paires de pôles', 'عدد أزواج الأقطاب', 'Number of pole pairs'), unit: '$4$' },
];

export const BL_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Six-step et Hall
  {
    id: 1,
    slug: 'bldc-sixstep',
    pageRef: 'Cas 1 · Commutation six-step',
    title: t('Six pas et trois capteurs Hall', 'ستّ خطوات وثلاثة حسّاسات Hall', 'Six Steps and Three Hall Sensors'),
    subtitle: t(
      'Un moteur sans balais n’a pas de collecteur : c’est l’électronique qui choisit, à chaque instant, quelles phases alimenter. Ici, un variateur $24\\,\\text{V}$ avec six IRF1405, trois pilotes IR2101 et trois capteurs Hall.',
      'لا مبدّل ميكانيكي في المحرّك دون فرشاة: الإلكترونيك هو الذي يختار في كل لحظة الأطوار التي تُغذّى. هنا متحكّم $24\\,\\text{V}$ بستّة IRF1405 وثلاثة مشغّلات IR2101 وثلاثة حسّاسات Hall.',
      'A brushless motor has no commutator: the electronics decides, at every instant, which phases to energise. Here, a $24\\,\\text{V}$ drive with six IRF1405s, three IR2101 drivers and three Hall sensors.'
    ),
    analogyTitle: t('Le manège et les pousseurs', 'الدوّامة والدافعون', 'The Merry-Go-Round and the Pushers'),
    analogyText: t(
      'Trois pousseurs entourent un manège. Un guetteur regarde où se trouve la poignée et crie le nom de ceux qui doivent agir.\n\n- Un pousseur pousse, un autre tire, le troisième se repose.\n- Tous les $60°$ de rotation, le guetteur change la consigne.\n- Si le guetteur se trompe de position, les pousseurs se gênent : le manège avance par à-coups.',
      'يحيط ثلاثة دافعين بدوّامة. يراقب حارس موضع المقبض وينادي من عليه أن يعمل.\n\n- يدفع واحد ويجذب آخر ويستريح الثالث.\n- كل $60°$ من الدوران يغيّر الحارس الأمر.\n- إن أخطأ الحارس في الموضع تعارض الدافعون: تتقدّم الدوّامة بارتجاج.',
      'Three pushers stand around a merry-go-round. A lookout watches where the handle is and calls out who must act.\n\n- One pusher pushes, another pulls, the third rests.\n- Every $60°$ of rotation, the lookout changes the order.\n- If the lookout misreads the position, the pushers get in each other’s way: the ride jerks forward.'
    ),
    theory: [
      {
        fr: "### Les six pas\nLe stator a trois phases A, B, C reliées en étoile. Chacune est tirée par un demi-pont (un MOSFET haut, un MOSFET bas).\n\nÀ chaque instant :\n\n- une phase est reliée au $+24\\,\\text{V}$ (transistor haut en MLI) ;\n- une phase est reliée à la masse (transistor bas fermé) ;\n- la troisième flotte.\n\nLa séquence $A^+B^-$, $A^+C^-$, $B^+C^-$, $B^+A^-$, $C^+A^-$, $C^+B^-$ fait tourner le champ de $60°$ électriques par pas. Avec $p = 4$ paires de pôles, un tour mécanique demande $4 \\times 6 = 24$ pas.\n\n[Exemple : à $2643\\,\\text{tr/min}$, $f_e = 4 \\times 2643 / 60 = 176\\,\\text{Hz}$ ; un pas dure $1/(6 \\times 176) = 0{,}95\\,\\text{ms}$.]\n\n[À retenir : six états, deux phases conduisent ; la troisième flotte et sert à mesurer la f.é.m. en commande sans capteur.]",
        ar: "### الخطوات الستّ\nللجزء الثابت ثلاثة أطوار A وB وC موصولة نجمياً. يقود كلّاً منها نصف جسر (MOSFET علوي وMOSFET سفلي).\n\nفي كل لحظة:\n\n- طور موصول بـ $+24\\,\\text{V}$ (الترانزستور العلوي بـ MLI)؛\n- طور موصول بالأرضي (الترانزستور السفلي مغلق)؛\n- الثالث عائم.\n\nتدير المتتالية $A^+B^-$ و$A^+C^-$ و$B^+C^-$ و$B^+A^-$ و$C^+A^-$ و$C^+B^-$ الحقلَ $60°$ كهربائية في كل خطوة. مع $p = 4$ أزواج أقطاب تتطلّب الدورة الميكانيكية $4 \\times 6 = 24$ خطوة.\n\n[مثال : عند $2643\\,\\text{tr/min}$ ‏$f_e = 4 \\times 2643 / 60 = 176\\,\\text{Hz}$؛ تدوم الخطوة $1/(6 \\times 176) = 0.95\\,\\text{ms}$.]\n\n[للتذكّر : ستّ حالات، يوصل طوران، والثالث لا يُستعمل إلا لقياس ق.د.ك. في التحكّم دون حسّاس.]",
        en: "### The six steps\nThe stator has three star-connected phases A, B, C. Each one is driven by a half-bridge (one high MOSFET, one low MOSFET).\n\nAt every instant:\n\n- one phase is tied to $+24\\,\\text{V}$ (high transistor in PWM);\n- one phase is tied to ground (low transistor on);\n- the third one floats.\n\nThe sequence $A^+B^-$, $A^+C^-$, $B^+C^-$, $B^+A^-$, $C^+A^-$, $C^+B^-$ turns the field by $60°$ electrical per step. With $p = 4$ pole pairs, one mechanical turn needs $4 \\times 6 = 24$ steps.\n\n[Example : at $2643\\,\\text{rpm}$, $f_e = 4 \\times 2643 / 60 = 176\\,\\text{Hz}$; one step lasts $1/(6 \\times 176) = 0.95\\,\\text{ms}$.]\n\n[Key point : six states, two phases conduct; the third is only used to sense back-EMF in sensorless control.]",
      },
      {
        fr: "### Les capteurs Hall\nTrois capteurs Hall, placés à $120°$ électriques l’un de l’autre, voient passer les aimants du rotor. Chacun donne un signal carré à $50\\,\\%$.\n\n- Les trois bits forment un code de 1 à 6 ; les codes $000$ et $111$ n’existent pas.\n- Chaque code correspond à un secteur de $60°$ et donc à un pas de la table.\n- Les fronts Hall sont calés au milieu des rampes de f.é.m. : la phase alimentée est celle dont la f.é.m. est sur son plateau.\n\nUn code $000$ ou $111$ signale un capteur ou un câble défectueux. Le microcontrôleur doit alors couper les pilotes pendant ce secteur.\n\n[À retenir : la table Hall → pas s’étalonne une fois par moteur ; une erreur d’ordre fait tourner à l’envers ou vibrer.]",
        ar: "### حسّاسات Hall\nترى ثلاثة حسّاسات Hall، متباعدة $120°$ كهربائية، مرور مغانط الدوّار. يعطي كلٌّ منها إشارة مربّعة بنسبة $50\\,\\%$.\n\n- تشكّل البتّات الثلاث رمزاً من 1 إلى 6؛ الرمزان $000$ و$111$ غير موجودين.\n- يقابل كل رمز قطاعاً بـ $60°$ وبالتالي خطوة من الجدول.\n- تُضبط حواف Hall في منتصف منحدرات ق.د.ك.: الطور المغذّى هو الذي تكون ق.د.ك. فيه على هضبتها.\n\nيدلّ الرمز $000$ أو $111$ على حسّاس أو كابل معطوب. يجب على المتحكّم الدقيق حينها قطع المشغّلات خلال ذلك القطاع.\n\n[للتذكّر : يُعايَر جدول Hall ← خطوة مرّة لكل محرّك؛ خطأ في الترتيب يدير المحرّك بالعكس أو يجعله يهتزّ.]",
        en: "### The Hall sensors\nThree Hall sensors, $120°$ electrical apart, see the rotor magnets go by. Each one gives a $50\\,\\%$ square wave.\n\n- The three bits form a code from 1 to 6; codes $000$ and $111$ do not exist.\n- Each code matches a $60°$ sector and therefore one step of the table.\n- The Hall edges sit in the middle of the back-EMF ramps: the energised phases are the ones whose back-EMF is on its plateau.\n\nA $000$ or $111$ code signals a faulty sensor or cable. The microcontroller must then switch the drivers off during that sector.\n\n[Key point : the Hall → step table is calibrated once per motor; a wrong order makes the motor run backwards or vibrate.]",
      },
    ],
    formula: '$f_e = \\dfrac{p \\cdot n}{60}, \\qquad t_{pas} = \\dfrac{1}{6 f_e}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bl1-hall',
        pageRef: 'Ex. 1.1',
        title: t('Codes Hall et pas', 'رموز Hall والخطوات', 'Hall Codes and Steps'),
        summary: t(
          'À $2643\\,\\text{tr/min}$, les trois signaux Hall changent tous les $0{,}95\\,\\text{ms}$ et parcourent les six codes valides.',
          'عند $2643\\,\\text{tr/min}$ تتغيّر إشارات Hall الثلاث كل $0.95\\,\\text{ms}$ وتمرّ بالرموز الستّة الصالحة.',
          'At $2643\\,\\text{rpm}$, the three Hall signals change every $0.95\\,\\text{ms}$ and run through the six valid codes.'
        ),
        howItWorks: t(
          '1. Sonde « Hall » : un seul signal change à chaque front (code de Gray).\n2. La courbe « pas » monte de 0 à 5, puis revient à 0 : un tour électrique.\n3. $f_e = 4 \\times 2643 / 60 = 176\\,\\text{Hz}$, soit $6 \\times 176 = 1058$ commutations par seconde.',
          '1. مسبار «Hall»: تتغيّر إشارة واحدة فقط عند كل حافة (رمز Gray).\n2. يصعد منحنى «الخطوة» من 0 إلى 5 ثم يعود إلى 0: دورة كهربائية.\n3. ‏$f_e = 4 \\times 2643 / 60 = 176\\,\\text{Hz}$ أي $6 \\times 176 = 1058$ تبديلاً في الثانية.',
          '1. “Hall” probe: only one signal changes at each edge (Gray code).\n2. The “step” trace climbs from 0 to 5, then returns to 0: one electrical turn.\n3. $f_e = 4 \\times 2643 / 60 = 176\\,\\text{Hz}$, i.e. $6 \\times 176 = 1058$ commutations per second.'
        ),
        components: ['3 × Hall (SS41)', 'MCU', 'IR2101 × 3'],
      },
      {
        id: 'bl1-currents',
        pageRef: 'Ex. 1.2',
        title: t('Courants en créneaux de 120°', 'تيارات بنبضات 120°', '120° Current Blocks'),
        summary: t(
          'Chaque phase conduit $120°$ dans un sens, flotte $60°$, puis conduit $120°$ dans l’autre sens.',
          'يوصل كل طور $120°$ في اتجاه، ويعوم $60°$، ثم يوصل $120°$ في الاتجاه الآخر.',
          'Each phase conducts for $120°$ one way, floats for $60°$, then conducts $120°$ the other way.'
        ),
        howItWorks: t(
          '1. Sonde « Courants » : $i_A$ vaut $\\approx +5{,}7\\,\\text{A}$ de $30°$ à $150°$, puis $0$, puis $-5{,}7\\,\\text{A}$.\n2. À chaque instant, $i_A + i_B + i_C = 0$ : l’étoile n’a pas de fil de neutre.\n3. Les créneaux ne sont pas plats : avec $\\tau = L_{LL}/R_{LL} = 0{,}3\\,\\text{mH} / 0{,}25\\,\\Omega = 1{,}2\\,\\text{ms}$, plus long qu’un pas, le courant n’a pas le temps de s’établir.',
          '1. مسبار «التيارات»: ‏$i_A \\approx +5.7\\,\\text{A}$ من $30°$ إلى $150°$، ثم $0$، ثم $-5.7\\,\\text{A}$.\n2. في كل لحظة $i_A + i_B + i_C = 0$: لا سلك حياد في النجمة.\n3. النبضات ليست مسطّحة: مع $\\tau = L_{LL}/R_{LL} = 0.3\\,\\text{mH} / 0.25\\,\\Omega = 1.2\\,\\text{ms}$، أطول من خطوة، لا يجد التيار وقتاً ليستقرّ.',
          '1. “Currents” probe: $i_A \\approx +5.7\\,\\text{A}$ from $30°$ to $150°$, then $0$, then $-5.7\\,\\text{A}$.\n2. At every instant, $i_A + i_B + i_C = 0$: the star has no neutral wire.\n3. The blocks are not flat: with $\\tau = L_{LL}/R_{LL} = 0.3\\,\\text{mH} / 0.25\\,\\Omega = 1.2\\,\\text{ms}$, longer than one step, the current has no time to settle.'
        ),
        components: ['6 × IRF1405', 'Moteur 4 paires de pôles'],
      },
      {
        id: 'bl1-emf',
        pageRef: 'Ex. 1.3',
        title: t('F.é.m. trapézoïdale', 'ق.د.ك. شبه منحرفة', 'Trapezoidal Back-EMF'),
        summary: t(
          'Chaque f.é.m. reste sur un plateau de $120°$ à $\\pm 8{,}3\\,\\text{V}$ : exactement la zone où sa phase est alimentée.',
          'تبقى كل ق.د.ك. على هضبة من $120°$ عند $\\pm 8.3\\,\\text{V}$: بالضبط المنطقة التي يُغذّى فيها طورها.',
          'Each back-EMF stays on a $120°$ plateau at $\\pm 8.3\\,\\text{V}$: exactly where its phase is energised.'
        ),
        howItWorks: t(
          '1. Plateau d’une phase : $K_e \\omega / 2 = 0{,}06 \\times 276{,}7 / 2 = 8{,}3\\,\\text{V}$.\n2. Entre deux phases alimentées : $e_{LL} = 16{,}6\\,\\text{V}$, constant pendant tout le pas : c’est ce qui rend le couple presque constant.\n3. La courbe pointillée $v_A$ montre la borne A : $19{,}2\\,\\text{V}$ en moyenne MLI ($0{,}8 \\times 24$), $0\\,\\text{V}$ au pas bas, et $e_A + v_n$ quand elle flotte.',
          '1. هضبة طور: ‏$K_e \\omega / 2 = 0.06 \\times 276.7 / 2 = 8.3\\,\\text{V}$.\n2. بين طورين مغذّيين: ‏$e_{LL} = 16.6\\,\\text{V}$، ثابتة طوال الخطوة: هذا ما يجعل العزم شبه ثابت.\n3. يُظهر المنحنى المنقّط $v_A$ الطرف A: ‏$19.2\\,\\text{V}$ كمتوسّط MLI ‏($0.8 \\times 24$)، و$0\\,\\text{V}$ في الخطوة السفلية، و$e_A + v_n$ حين يعوم.',
          '1. Plateau of one phase: $K_e \\omega / 2 = 0.06 \\times 276.7 / 2 = 8.3\\,\\text{V}$.\n2. Between two energised phases: $e_{LL} = 16.6\\,\\text{V}$, constant for the whole step: this is what keeps torque nearly constant.\n3. The dotted $v_A$ trace shows terminal A: $19.2\\,\\text{V}$ PWM average ($0.8 \\times 24$), $0\\,\\text{V}$ on the low step, and $e_A + v_n$ while it floats.'
        ),
        components: ['Moteur BLDC 24 V'],
      },
    ],
    prediction: {
      question: t(
        'On échange deux fils Hall (A et B) sans toucher à la table. Que fait le moteur ?',
        'نبدّل سلكي Hall ‏(A وB) دون لمس الجدول. ماذا يفعل المحرّك؟',
        'Two Hall wires (A and B) are swapped without touching the table. What does the motor do?'
      ),
      options: [
        t('Il tourne normalement', 'يدور عادياً', 'It runs normally'),
        t('Il vibre ou tourne mal, avec un fort courant', 'يهتزّ أو يدور بشكل سيّئ مع تيار كبير', 'It vibrates or runs badly, with a high current'),
        t('Il ne consomme plus rien', 'لم يعد يستهلك شيئاً', 'It no longer draws anything'),
      ],
      correctIndex: 1,
      explanation: t(
        'Les codes restent valides, mais ils pointent vers de mauvais pas : le champ statorique n’est plus à $90°$ du rotor. Le couple devient faible, parfois inverse, et le courant monte faute de f.é.m. utile.',
        'تبقى الرموز صالحة لكنها تشير إلى خطوات خاطئة: لم يعد حقل الجزء الثابت على $90°$ من الدوّار. يصير العزم ضعيفاً وأحياناً معاكساً ويرتفع التيار لغياب ق.د.ك. نافعة.',
        'The codes stay valid, but they point to the wrong steps: the stator field is no longer $90°$ from the rotor. Torque becomes weak, sometimes reversed, and current rises for lack of useful back-EMF.'
      ),
    },
    teacherNote: t(
      'Faire tracer à la main la table Hall → pas à partir des trois signaux carrés décalés de $120°$, avant d’ouvrir la sonde « Hall ».',
      'اجعلوا الطلبة يرسمون يدوياً جدول Hall ← خطوة من الإشارات المربّعة الثلاث المزاحة $120°$، قبل فتح مسبار «Hall».',
      'Have students draw the Hall → step table by hand from the three square waves $120°$ apart, before opening the “Hall” probe.'
    ),
  },

  // ------------------------------------------------------------------ 2 · Ke, Kt et vitesse
  {
    id: 2,
    slug: 'bldc-torque-speed',
    pageRef: 'Cas 2 · Couple et vitesse',
    title: t('Le rapport cyclique fixe la vitesse', 'نسبة الدور تحدّد السرعة', 'Duty Cycle Sets the Speed'),
    subtitle: t(
      'Vu de la batterie, un BLDC en six pas se comporte comme un moteur à courant continu : la vitesse suit la tension moyenne $D \\cdot V$, le courant suit le couple.',
      'من جهة البطارية يتصرّف محرّك BLDC بستّ خطوات كمحرّك تيار مستمر: تتبع السرعة الجهد المتوسّط $D \\cdot V$ ويتبع التيار العزم.',
      'Seen from the battery, a six-step BLDC behaves like a DC motor: speed follows the average voltage $D \\cdot V$, current follows torque.'
    ),
    analogyTitle: t('Le vélo et la pente', 'الدرّاجة والمنحدر', 'The Bicycle and the Slope'),
    analogyText: t(
      'Sur un vélo, la cadence de pédalage fixe la vitesse et la pente fixe l’effort.\n\n- Plus de tension $D \\cdot V$, c’est pédaler plus vite.\n- Plus de couple de charge, c’est une côte : il faut appuyer plus fort, donc plus de courant.\n- La f.é.m. est le vent qui pousse dans le dos : plus on va vite, moins il reste de tension pour faire passer du courant.',
      'على الدرّاجة تحدّد وتيرة التبديل السرعة ويحدّد المنحدر الجهد العضلي.\n\n- جهد $D \\cdot V$ أكبر يعني تبديلاً أسرع.\n- عزم حمل أكبر يعني صعوداً: يجب الضغط أكثر، أي تيار أكبر.\n- ق.د.ك. ريح معاكسة تكبر مع السرعة: كلما أسرعنا بقي جهد أقلّ لتمرير التيار.',
      'On a bicycle, pedalling cadence sets the speed and the slope sets the effort.\n\n- More voltage $D \\cdot V$ means pedalling faster.\n- More load torque is a hill: you must push harder, so more current.\n- The back-EMF is a headwind that grows with speed: the faster you go, the less voltage is left to drive current.'
    ),
    theory: [
      {
        fr: "### Deux constantes, une seule valeur\nEntre les deux phases alimentées, la f.é.m. vaut $e_{LL} = K_e \\, \\omega$ et le couple vaut $T = K_t \\, I$. En unités SI, $K_e$ (V·s/rad) et $K_t$ (N·m/A) sont **égaux** : la puissance électrique $e_{LL} I$ devient la puissance mécanique $T \\omega$.\n\nLe circuit équivalent d’un pas est donc :\n\n$D \\, V = K_e \\, \\omega + R_{LL} \\, I$\n\nAvec $R_{LL} = 2 (0{,}12 + 0{,}0053) = 0{,}25\\,\\Omega$.\n\n[Exemple : à vide, $I \\approx 1\\,\\text{A}$ suffit à vaincre les frottements ; $\\omega \\approx (24 - 0{,}25) / 0{,}06 = 396\\,\\text{rad/s}$.]\n\n[À retenir : $K_e = K_t$ ; on mesure l’un en faisant tourner le moteur à la main et en lisant la tension entre deux phases.]",
        ar: "### ثابتان وقيمة واحدة\nبين الطورين المغذّيين تساوي ق.د.ك. ‏$e_{LL} = K_e \\, \\omega$ ويساوي العزم $T = K_t \\, I$. بوحدات SI يكون $K_e$ ‏(V·s/rad) و$K_t$ ‏(N·m/A) **متساويين**: تصير القدرة الكهربائية $e_{LL} I$ قدرة ميكانيكية $T \\omega$.\n\nالدارة المكافئة لخطوة هي إذن:\n\n$D \\, V = K_e \\, \\omega + R_{LL} \\, I$\n\nمع $R_{LL} = 2 (0.12 + 0.0053) = 0.25\\,\\Omega$.\n\n[مثال : في الفراغ يكفي $I \\approx 1\\,\\text{A}$ لتجاوز الاحتكاك؛ ‏$\\omega \\approx (24 - 0.25) / 0.06 = 396\\,\\text{rad/s}$.]\n\n[للتذكّر : ‏$K_e = K_t$؛ نقيس أحدهما بتدوير المحرّك يدوياً وقراءة الجهد بين طورين.]",
        en: "### Two constants, one value\nBetween the two energised phases, the back-EMF is $e_{LL} = K_e \\, \\omega$ and the torque is $T = K_t \\, I$. In SI units, $K_e$ (V·s/rad) and $K_t$ (N·m/A) are **equal**: electrical power $e_{LL} I$ becomes mechanical power $T \\omega$.\n\nThe equivalent circuit of one step is therefore:\n\n$D \\, V = K_e \\, \\omega + R_{LL} \\, I$\n\nWith $R_{LL} = 2 (0.12 + 0.0053) = 0.25\\,\\Omega$.\n\n[Example : at no load, $I \\approx 1\\,\\text{A}$ is enough to overcome friction; $\\omega \\approx (24 - 0.25) / 0.06 = 396\\,\\text{rad/s}$.]\n\n[Key point : $K_e = K_t$; one is measured by spinning the motor by hand and reading the voltage between two phases.]",
      },
      {
        fr: "### Ce que le modèle continu oublie\nLe modèle $D V = K_e \\omega + R I$ suppose un courant plat dans chaque pas. En réalité, à chaque commutation :\n\n- la phase qui s’arrête se vide dans sa diode de roue libre ;\n- la phase qui démarre doit monter avec la constante de temps $\\tau = 1{,}2\\,\\text{ms}$ ;\n- le couple chute un instant : c’est l’**ondulation de couple de commutation**.\n\nLe simulateur résout les trois équations de phase pas à pas, puis cherche la vitesse où le couple moyen égale la charge. À forte charge, il trouve $\\approx 10\\,\\%$ de vitesse en moins que le modèle continu.\n\n[À retenir : le modèle continu donne le bon ordre de grandeur ; la simulation complète montre le prix des commutations.]",
        ar: "### ما ينساه النموذج المستمر\nيفترض النموذج $D V = K_e \\omega + R I$ تياراً مسطّحاً في كل خطوة. في الواقع، عند كل تبديل:\n\n- يُفرِغ الطور المتوقّف طاقته في دايود العجلة الحرّة؛\n- يجب أن يصعد الطور الذي يبدأ بثابت الزمن $\\tau = 1.2\\,\\text{ms}$؛\n- ينخفض العزم لحظة: هذا **تموّج عزم التبديل**.\n\nيحلّ المحاكي معادلات الأطوار الثلاثة خطوة بخطوة ثم يبحث عن السرعة التي يساوي فيها العزم المتوسّط الحمل. تحت حمل كبير يجد سرعة أقلّ بنحو $10\\,\\%$ من النموذج المستمر.\n\n[للتذكّر : يعطي النموذج المستمر رتبة المقدار الصحيحة؛ وتُظهر المحاكاة الكاملة ثمن التبديلات.]",
        en: "### What the DC model forgets\nThe model $D V = K_e \\omega + R I$ assumes a flat current in each step. In reality, at every commutation:\n\n- the phase that stops empties into its freewheeling diode;\n- the phase that starts must ramp up with the time constant $\\tau = 1.2\\,\\text{ms}$;\n- torque dips for a moment: this is **commutation torque ripple**.\n\nThe simulator solves the three phase equations step by step, then searches for the speed where mean torque equals the load. At heavy load, it finds $\\approx 10\\,\\%$ less speed than the DC model.\n\n[Key point : the DC model gives the right order of magnitude; the full simulation shows the cost of commutation.]",
      },
    ],
    formula: '$\\omega = \\dfrac{D\\,V - R_{LL}\\,I}{K_e}, \\qquad I = \\dfrac{T_L + T_f + B\\,\\omega}{K_t}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bl2-noload',
        pageRef: 'Ex. 2.1',
        title: t('À vide : 3731 tr/min', 'في الفراغ: 3731 tr/min', 'No Load: 3731 rpm'),
        summary: t(
          'Poignée à fond, sans charge : $3731\\,\\text{tr/min}$ pour $1{,}03\\,\\text{A}$ de courant de phase.',
          'المقبض إلى الآخر دون حمل: ‏$3731\\,\\text{tr/min}$ لتيار طور $1.03\\,\\text{A}$.',
          'Full throttle, no load: $3731\\,\\text{rpm}$ for $1.03\\,\\text{A}$ of phase current.'
        ),
        howItWorks: t(
          '1. Limite théorique : $\\omega_0 = V / K_e = 400\\,\\text{rad/s} = 3820\\,\\text{tr/min}$.\n2. Le frottement $0{,}02 + 10^{-4} \\times 391 = 0{,}059\\,\\text{N·m}$ demande $\\approx 1\\,\\text{A}$.\n3. La sonde « F.é.m. » montre des plateaux à $\\pm 11{,}7\\,\\text{V}$ : $e_{LL} = 23{,}4\\,\\text{V}$, presque toute la tension de la batterie.',
          '1. الحدّ النظري: ‏$\\omega_0 = V / K_e = 400\\,\\text{rad/s} = 3820\\,\\text{tr/min}$.\n2. يتطلّب الاحتكاك $0.02 + 10^{-4} \\times 391 = 0.059\\,\\text{N·m}$ نحو $1\\,\\text{A}$.\n3. يُظهر مسبار «ق.د.ك.» هضاباً عند $\\pm 11.7\\,\\text{V}$: ‏$e_{LL} = 23.4\\,\\text{V}$، أي جلّ جهد البطارية تقريباً.',
          '1. Theoretical limit: $\\omega_0 = V / K_e = 400\\,\\text{rad/s} = 3820\\,\\text{rpm}$.\n2. Friction of $0.02 + 10^{-4} \\times 391 = 0.059\\,\\text{N·m}$ needs $\\approx 1\\,\\text{A}$.\n3. The “Back-EMF” probe shows plateaus at $\\pm 11.7\\,\\text{V}$: $e_{LL} = 23.4\\,\\text{V}$, almost the whole battery voltage.'
        ),
        components: ['D = 100 %'],
      },
      {
        id: 'bl2-load',
        pageRef: 'Ex. 2.2',
        title: t('0,5 N·m : 3121 tr/min', '0.5 N·m: ‏3121 tr/min', '0.5 N·m: 3121 rpm'),
        summary: t(
          'Avec $0{,}5\\,\\text{N·m}$, le moteur ralentit à $3121\\,\\text{tr/min}$ et tire $8{,}5\\,\\text{A}$ de la batterie ; rendement $80\\,\\%$.',
          'مع $0.5\\,\\text{N·m}$ يتباطأ المحرّك إلى $3121\\,\\text{tr/min}$ ويسحب $8.5\\,\\text{A}$ من البطارية؛ المردود $80\\,\\%$.',
          'With $0.5\\,\\text{N·m}$, the motor slows to $3121\\,\\text{rpm}$ and draws $8.5\\,\\text{A}$ from the battery; $80\\,\\%$ efficiency.'
        ),
        howItWorks: t(
          '1. Courant demandé : $(0{,}5 + 0{,}02 + 0{,}033) / 0{,}06 = 9{,}2\\,\\text{A}$ ; le simulateur trouve $9{,}0\\,\\text{A}$ de courant moyen.\n2. Modèle continu : $(24 - 0{,}25 \\times 9) / 0{,}06 = 3460\\,\\text{tr/min}$. Simulation : $3121\\,\\text{tr/min}$, soit $10\\,\\%$ de moins à cause des commutations.\n3. Puissance utile : $0{,}5 \\times 326{,}9 = 163\\,\\text{W}$ pour $205\\,\\text{W}$ consommés.',
          '1. التيار المطلوب: ‏$(0.5 + 0.02 + 0.033) / 0.06 = 9.2\\,\\text{A}$؛ يجد المحاكي تياراً متوسّطاً $9.0\\,\\text{A}$.\n2. النموذج المستمر: ‏$(24 - 0.25 \\times 9) / 0.06 = 3460\\,\\text{tr/min}$. المحاكاة: ‏$3121\\,\\text{tr/min}$، أي أقلّ بـ $10\\,\\%$ بسبب التبديلات.\n3. القدرة المفيدة: ‏$0.5 \\times 326.9 = 163\\,\\text{W}$ مقابل $205\\,\\text{W}$ مستهلكة.',
          '1. Current needed: $(0.5 + 0.02 + 0.033) / 0.06 = 9.2\\,\\text{A}$; the simulator finds $9.0\\,\\text{A}$ of average current.\n2. DC model: $(24 - 0.25 \\times 9) / 0.06 = 3460\\,\\text{rpm}$. Simulation: $3121\\,\\text{rpm}$, i.e. $10\\,\\%$ less because of commutation.\n3. Useful power: $0.5 \\times 326.9 = 163\\,\\text{W}$ for $205\\,\\text{W}$ drawn.'
        ),
        components: ['Charge 0,5 N·m'],
      },
      {
        id: 'bl2-half',
        pageRef: 'Ex. 2.3',
        title: t('D = 50 % : vitesse divisée par deux', 'D = 50 %: السرعة مقسومة على اثنين', 'D = 50 %: Half the Speed'),
        summary: t(
          'À $0{,}3\\,\\text{N·m}$, $D = 50\\,\\%$ donne $1584\\,\\text{tr/min}$ contre $2643$ à $80\\,\\%$ ; le courant de phase ne change presque pas.',
          'عند $0.3\\,\\text{N·m}$ تعطي $D = 50\\,\\%$ ‏$1584\\,\\text{tr/min}$ مقابل $2643$ عند $80\\,\\%$؛ لا يتغيّر تيار الطور تقريباً.',
          'At $0.3\\,\\text{N·m}$, $D = 50\\,\\%$ gives $1584\\,\\text{rpm}$ versus $2643$ at $80\\,\\%$; phase current barely changes.'
        ),
        howItWorks: t(
          '1. Le couple fixe le courant de phase : $5{,}5\\,\\text{A}$ ici, $5{,}7\\,\\text{A}$ à $80\\,\\%$ (le frottement visqueux baisse avec la vitesse).\n2. Le courant **batterie** suit $D$ : $2{,}7\\,\\text{A}$ contre $4{,}4\\,\\text{A}$. Le variateur est un abaisseur de tension.\n3. $0{,}5 / 0{,}8 = 0{,}63$ et $1584 / 2643 = 0{,}60$ : la vitesse suit presque proportionnellement $D$.',
          '1. يحدّد العزم تيار الطور: ‏$5.5\\,\\text{A}$ هنا و$5.7\\,\\text{A}$ عند $80\\,\\%$ (ينخفض الاحتكاك اللزج مع السرعة).\n2. يتبع تيار **البطارية** ‏$D$: ‏$2.7\\,\\text{A}$ مقابل $4.4\\,\\text{A}$. المتحكّم خافض للجهد.\n3. ‏$0.5 / 0.8 = 0.63$ و$1584 / 2643 = 0.60$: تتبع السرعة $D$ تناسبياً تقريباً.',
          '1. Torque sets the phase current: $5.5\\,\\text{A}$ here, $5.7\\,\\text{A}$ at $80\\,\\%$ (viscous friction drops with speed).\n2. **Battery** current follows $D$: $2.7\\,\\text{A}$ versus $4.4\\,\\text{A}$. The drive is a step-down converter.\n3. $0.5 / 0.8 = 0.63$ and $1584 / 2643 = 0.60$: speed follows $D$ almost proportionally.'
        ),
        components: ['Poignée 50 %'],
      },
    ],
    prediction: {
      question: t(
        'On double la charge de $0{,}25$ à $0{,}5\\,\\text{N·m}$, poignée fixe. Le courant de phase…',
        'نضاعف الحمل من $0.25$ إلى $0.5\\,\\text{N·m}$ والمقبض ثابت. تيار الطور…',
        'The load doubles from $0.25$ to $0.5\\,\\text{N·m}$, throttle fixed. Phase current…'
      ),
      options: [
        t('reste le même, seule la vitesse baisse', 'يبقى نفسه وتنخفض السرعة فقط', 'stays the same, only speed drops'),
        t('presque double', 'يتضاعف تقريباً', 'nearly doubles'),
        t('est divisé par deux', 'يُقسَم على اثنين', 'is halved'),
      ],
      correctIndex: 1,
      explanation: t(
        '$I = T / K_t$ : le courant suit le couple. Le frottement fixe ($0{,}02\\,\\text{N·m}$ et le terme visqueux) fait que ce n’est pas exactement le double. La vitesse, elle, ne baisse que de $R_{LL} \\Delta I / K_e$.',
        '‏$I = T / K_t$: يتبع التيار العزم. الاحتكاك الثابت ($0.02\\,\\text{N·m}$ والحدّ اللزج) يجعله ليس الضعف بالضبط. أمّا السرعة فلا تنخفض إلا بـ $R_{LL} \\Delta I / K_e$.',
        '$I = T / K_t$: current follows torque. The fixed friction ($0.02\\,\\text{N·m}$ and the viscous term) means it is not exactly double. Speed only drops by $R_{LL} \\Delta I / K_e$.'
      ),
    },
    teacherNote: t(
      'Insister sur la différence entre courant de phase (fixé par le couple) et courant batterie (multiplié par $D$) : c’est la même idée que dans un buck.',
      'ركّزوا على الفرق بين تيار الطور (يحدّده العزم) وتيار البطارية (مضروباً في $D$): إنها فكرة الـ buck نفسها.',
      'Stress the difference between phase current (set by torque) and battery current (multiplied by $D$): it is the same idea as in a buck converter.'
    ),
  },

  // ------------------------------------------------------------------ 3 · MLI et condensateur de bus
  {
    id: 3,
    slug: 'bldc-pwm-bus',
    pageRef: 'Cas 3 · MLI et bus',
    title: t('La MLI et le condensateur de bus', 'MLI ومكثّف الخط', 'PWM and the Bus Capacitor'),
    subtitle: t(
      'Pendant un pas, le transistor haut découpe à $20\\,\\text{kHz}$. L’inductance du moteur lisse le courant ; le condensateur de bus fournit les créneaux de courant que la batterie et son câble ne peuvent pas suivre.',
      'خلال خطوة يقطّع الترانزستور العلوي عند $20\\,\\text{kHz}$. تُنعّم محاثة المحرّك التيار؛ ويقدّم مكثّف الخط نبضات التيار التي لا تستطيع البطارية وكابلها مجاراتها.',
      'During a step, the high transistor chops at $20\\,\\text{kHz}$. The motor inductance smooths the current; the bus capacitor supplies the current pulses that the battery and its cable cannot follow.'
    ),
    analogyTitle: t('Le seau tampon', 'الدلو الوسيط', 'The Buffer Bucket'),
    analogyText: t(
      'Un jardinier remplit un arrosoir à un robinet lointain, par à-coups.\n\n- Le tuyau (le câble de la batterie) est long : il ne suit pas les à-coups.\n- Un seau posé à côté (le condensateur) fournit les à-coups et se remplit lentement par le tuyau.\n- Si le seau fuit (ESR élevée), le niveau saute à chaque puisage et l’eau perdue chauffe le seau.',
      'يملأ بستاني مرشّة من صنبور بعيد بدفعات.\n\n- الأنبوب (كابل البطارية) طويل: لا يجاري الدفعات.\n- يقدّم دلو موضوع بجانبه (المكثّف) الدفعات ويمتلئ ببطء من الأنبوب.\n- إن كان الدلو يسرّب (ESR مرتفعة) قفز المستوى عند كل غرفة وسخّن الماء الضائع الدلو.',
      'A gardener fills a watering can, in bursts, from a distant tap.\n\n- The hose (the battery cable) is long: it cannot follow the bursts.\n- A bucket placed nearby (the capacitor) supplies the bursts and refills slowly through the hose.\n- If the bucket leaks (high ESR), the level jumps at each scoop and the lost water heats the bucket.'
    ),
    theory: [
      {
        fr: "### L’ondulation du courant\nPendant le temps $D T$, la paire de phases voit $V - e_{LL}$ et le courant monte ; pendant $(1 - D) T$, le transistor bas conduit seul (redressement synchrone) et le courant redescend sous $-e_{LL}$.\n\nEn régime établi, $e_{LL} \\approx D V$, d’où :\n\n$\\Delta I \\approx \\dfrac{V \\, D (1 - D)}{2 L \\, f_{sw}}$\n\nLe $2L$ vient des deux phases en série. L’ondulation est maximale à $D = 50\\,\\%$ et nulle à $D = 100\\,\\%$ (plus de découpage).\n\n[Exemple : $D = 0{,}8$, $20\\,\\text{kHz}$ : $\\Delta I = 24 \\times 0{,}16 / (0{,}3\\,\\text{mH} \\times 20\\,\\text{kHz}) = 0{,}64\\,\\text{A}$ crête à crête.]\n\n[À retenir : un moteur à faible inductance demande une fréquence de MLI plus haute.]",
        ar: "### تموّج التيار\nخلال الزمن $D T$ يرى زوج الأطوار $V - e_{LL}$ ويصعد التيار؛ وخلال $(1 - D) T$ يوصل الترانزستور السفلي وحده (تقويم متزامن) وينزل التيار تحت $-e_{LL}$.\n\nفي النظام الدائم $e_{LL} \\approx D V$ ومنه:\n\n$\\Delta I \\approx \\dfrac{V \\, D (1 - D)}{2 L \\, f_{sw}}$\n\nيأتي $2L$ من الطورين على التسلسل. يكون التموّج أقصى عند $D = 50\\,\\%$ ومعدوماً عند $D = 100\\,\\%$ (لا تقطيع).\n\n[مثال : ‏$D = 0.8$ و$20\\,\\text{kHz}$: ‏$\\Delta I = 24 \\times 0.16 / (0.3\\,\\text{mH} \\times 20\\,\\text{kHz}) = 0.64\\,\\text{A}$ من القمّة إلى القمّة.]\n\n[للتذكّر : يتطلّب محرّك ضعيف المحاثة تردّد MLI أعلى.]",
        en: "### Current ripple\nDuring $D T$, the phase pair sees $V - e_{LL}$ and current rises; during $(1 - D) T$, the low transistor conducts alone (synchronous rectification) and current falls under $-e_{LL}$.\n\nIn steady state, $e_{LL} \\approx D V$, hence:\n\n$\\Delta I \\approx \\dfrac{V \\, D (1 - D)}{2 L \\, f_{sw}}$\n\nThe $2L$ comes from the two phases in series. Ripple is maximum at $D = 50\\,\\%$ and zero at $D = 100\\,\\%$ (no more chopping).\n\n[Example : $D = 0.8$, $20\\,\\text{kHz}$: $\\Delta I = 24 \\times 0.16 / (0.3\\,\\text{mH} \\times 20\\,\\text{kHz}) = 0.64\\,\\text{A}$ peak to peak.]\n\n[Key point : a low-inductance motor needs a higher PWM frequency.]",
      },
      {
        fr: "### Le courant du condensateur\nLe bus voit un courant en créneaux : $I$ pendant $D T$, $0$ ensuite. La batterie fournit la moyenne $D I$ ; le condensateur fournit le reste. Sa valeur efficace :\n\n$I_C = I \\sqrt{D (1 - D)}$\n\nElle chauffe le condensateur dans sa résistance série : $P = I_C^2 \\cdot ESR$.\n\n- Un $470\\,\\mu\\text{F}$ « low ESR » a $\\approx 30\\,\\text{m}\\Omega$ et supporte $\\approx 2\\,\\text{A}$ efficaces.\n- Desséché, son ESR peut dépasser $0{,}5\\,\\Omega$ : il chauffe vingt fois plus et l’ondulation du bus explose.\n\n[À retenir : le courant efficace, pas la capacité, dimensionne le condensateur de bus d’un variateur.]",
        ar: "### تيار المكثّف\nيرى الخط تياراً بنبضات: ‏$I$ خلال $D T$ ثم $0$. تقدّم البطارية المتوسّط $D I$ ويقدّم المكثّف الباقي. قيمته الفعّالة:\n\n$I_C = I \\sqrt{D (1 - D)}$\n\nيسخّن المكثّف في مقاومته التسلسلية: ‏$P = I_C^2 \\cdot ESR$.\n\n- لمكثّف $470\\,\\mu\\text{F}$ «low ESR» نحو $30\\,\\text{m}\\Omega$ ويتحمّل نحو $2\\,\\text{A}$ فعّالة.\n- حين يجفّ قد تتجاوز ESR ‏$0.5\\,\\Omega$: يسخن عشرين مرّة أكثر وينفجر تموّج الخط.\n\n[للتذكّر : التيار الفعّال، لا السعة، هو ما يحدّد مكثّف خط المتحكّم.]",
        en: "### The capacitor current\nThe bus sees a pulsed current: $I$ during $D T$, $0$ afterwards. The battery supplies the mean $D I$; the capacitor supplies the rest. Its RMS value:\n\n$I_C = I \\sqrt{D (1 - D)}$\n\nIt heats the capacitor through its series resistance: $P = I_C^2 \\cdot ESR$.\n\n- A $470\\,\\mu\\text{F}$ “low ESR” part has $\\approx 30\\,\\text{m}\\Omega$ and handles $\\approx 2\\,\\text{A}$ RMS.\n- Dried out, its ESR can exceed $0.5\\,\\Omega$: it heats twenty times more and the bus ripple explodes.\n\n[Key point : RMS current, not capacitance, sizes a drive’s bus capacitor.]",
      },
    ],
    formula: '$\\Delta I \\approx \\dfrac{V\\,D(1-D)}{2L\\,f_{sw}}, \\qquad I_C = I\\sqrt{D(1-D)}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bl3-ripple',
        pageRef: 'Ex. 3.1',
        title: t('20 kHz : 0,64 A d’ondulation', '20 kHz: تموّج 0.64 A', '20 kHz: 0.64 A of Ripple'),
        summary: t(
          'Zoom MLI : la borne haute découpe entre $0$ et $24\\,\\text{V}$, le courant ondule de $0{,}65\\,\\text{A}$ autour de $5{,}7\\,\\text{A}$.',
          'تكبير MLI: يقطّع الطرف العلوي بين $0$ و$24\\,\\text{V}$ ويتموّج التيار بـ $0.65\\,\\text{A}$ حول $5.7\\,\\text{A}$.',
          'PWM zoom: the high terminal chops between $0$ and $24\\,\\text{V}$, the current ripples by $0.65\\,\\text{A}$ around $5.7\\,\\text{A}$.'
        ),
        howItWorks: t(
          '1. Formule : $0{,}64\\,\\text{A}$ ; simulation : $0{,}66\\,\\text{A}$.\n2. Le courant monte pendant les $40\\,\\mu\\text{s}$ à $24\\,\\text{V}$ et redescend pendant les $10\\,\\mu\\text{s}$ à $0$.\n3. Le bus ondule de $0{,}3\\,\\text{V}$ : $30\\,\\text{m}\\Omega \\times 5{,}7\\,\\text{A}$ plus la décharge capacitive.',
          '1. الصيغة: ‏$0.64\\,\\text{A}$؛ المحاكاة: ‏$0.66\\,\\text{A}$.\n2. يصعد التيار خلال $40\\,\\mu\\text{s}$ عند $24\\,\\text{V}$ وينزل خلال $10\\,\\mu\\text{s}$ عند $0$.\n3. يتموّج الخط بـ $0.3\\,\\text{V}$: ‏$30\\,\\text{m}\\Omega \\times 5.7\\,\\text{A}$ زائد التفريغ السعوي.',
          '1. Formula: $0.64\\,\\text{A}$; simulation: $0.66\\,\\text{A}$.\n2. Current rises during the $40\\,\\mu\\text{s}$ at $24\\,\\text{V}$ and falls during the $10\\,\\mu\\text{s}$ at $0$.\n3. The bus ripples by $0.3\\,\\text{V}$: $30\\,\\text{m}\\Omega \\times 5.7\\,\\text{A}$ plus the capacitive discharge.'
        ),
        components: ['MLI 20 kHz', 'C_bus 470 µF'],
      },
      {
        id: 'bl3-8k',
        pageRef: 'Ex. 3.2',
        title: t('8 kHz : 2,5 fois plus', '8 kHz: أكثر بـ 2.5 مرّة', '8 kHz: 2.5 Times More'),
        summary: t(
          'À $8\\,\\text{kHz}$, l’ondulation passe à $1{,}6\\,\\text{A}$ et devient audible : le moteur siffle.',
          'عند $8\\,\\text{kHz}$ يصير التموّج $1.6\\,\\text{A}$ ويُسمع: يصفر المحرّك.',
          'At $8\\,\\text{kHz}$, ripple grows to $1.6\\,\\text{A}$ and becomes audible: the motor whines.'
        ),
        howItWorks: t(
          '1. $\\Delta I \\propto 1/f_{sw}$ : $0{,}64 \\times 20/8 = 1{,}6\\,\\text{A}$ (simulation $1{,}62\\,\\text{A}$).\n2. Les tôles du moteur vibrent à $8\\,\\text{kHz}$, en pleine zone audible.\n3. En contrepartie, les pertes de commutation des MOSFET baissent : $0{,}43\\,\\text{W}$ au total contre $0{,}56\\,\\text{W}$ à $20\\,\\text{kHz}$.',
          '1. ‏$\\Delta I \\propto 1/f_{sw}$: ‏$0.64 \\times 20/8 = 1.6\\,\\text{A}$ (المحاكاة $1.62\\,\\text{A}$).\n2. تهتزّ صفائح المحرّك عند $8\\,\\text{kHz}$ في قلب المجال المسموع.\n3. في المقابل تنخفض خسائر التبديل في MOSFET: ‏$0.43\\,\\text{W}$ إجمالاً مقابل $0.56\\,\\text{W}$ عند $20\\,\\text{kHz}$.',
          '1. $\\Delta I \\propto 1/f_{sw}$: $0.64 \\times 20/8 = 1.6\\,\\text{A}$ (simulation $1.62\\,\\text{A}$).\n2. The motor laminations vibrate at $8\\,\\text{kHz}$, right in the audible range.\n3. In return, MOSFET switching losses drop: $0.43\\,\\text{W}$ in total versus $0.56\\,\\text{W}$ at $20\\,\\text{kHz}$.'
        ),
        components: ['MLI 8 kHz'],
      },
      {
        id: 'bl3-cap',
        pageRef: 'Ex. 3.3',
        title: t('1 N·m : 6,6 A dans le condensateur', '1 N·m: ‏6.6 A في المكثّف', '1 N·m: 6.6 A in the Capacitor'),
        summary: t(
          'À $16{,}4\\,\\text{A}$ de phase et $D = 0{,}8$, le condensateur porte $6{,}6\\,\\text{A}$ efficaces, dissipe $1{,}3\\,\\text{W}$ et monte à $77\\,°\\text{C}$.',
          'عند $16.4\\,\\text{A}$ للطور و$D = 0.8$ يحمل المكثّف $6.6\\,\\text{A}$ فعّالة ويبدّد $1.3\\,\\text{W}$ ويصعد إلى $77\\,°\\text{C}$.',
          'At $16.4\\,\\text{A}$ phase current and $D = 0.8$, the capacitor carries $6.6\\,\\text{A}$ RMS, dissipates $1.3\\,\\text{W}$ and reaches $77\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. $I_C = 16{,}4 \\times \\sqrt{0{,}8 \\times 0{,}2} = 6{,}6\\,\\text{A}$, trois fois ce que supporte un seul $470\\,\\mu\\text{F}$.\n2. $P = 6{,}6^2 \\times 0{,}03 = 1{,}3\\,\\text{W}$ ; à $40\\,\\text{K/W}$, $25 + 52 = 77\\,°\\text{C}$.\n3. Remède courant : trois ou quatre condensateurs en parallèle, au plus près des MOSFET.',
          '1. ‏$I_C = 16.4 \\times \\sqrt{0.8 \\times 0.2} = 6.6\\,\\text{A}$، ثلاثة أضعاف ما يتحمّله $470\\,\\mu\\text{F}$ واحد.\n2. ‏$P = 6.6^2 \\times 0.03 = 1.3\\,\\text{W}$؛ عند $40\\,\\text{K/W}$: ‏$25 + 52 = 77\\,°\\text{C}$.\n3. العلاج المعتاد: ثلاثة أو أربعة مكثّفات على التوازي، أقرب ما يمكن من MOSFET.',
          '1. $I_C = 16.4 \\times \\sqrt{0.8 \\times 0.2} = 6.6\\,\\text{A}$, three times what a single $470\\,\\mu\\text{F}$ handles.\n2. $P = 6.6^2 \\times 0.03 = 1.3\\,\\text{W}$; at $40\\,\\text{K/W}$, $25 + 52 = 77\\,°\\text{C}$.\n3. Usual remedy: three or four capacitors in parallel, as close as possible to the MOSFETs.'
        ),
        components: ['C_bus 470 µF / 35 V'],
      },
    ],
    prediction: {
      question: t(
        'À même courant de phase, pour quel rapport cyclique le condensateur de bus chauffe-t-il le plus ?',
        'لنفس تيار الطور، عند أيّ نسبة دور يسخن مكثّف الخط أكثر؟',
        'At the same phase current, for which duty cycle does the bus capacitor heat the most?'
      ),
      options: [t('$D = 20\\,\\%$', '$D = 20\\,\\%$', '$D = 20\\,\\%$'), t('$D = 50\\,\\%$', '$D = 50\\,\\%$', '$D = 50\\,\\%$'), t('$D = 100\\,\\%$', '$D = 100\\,\\%$', '$D = 100\\,\\%$')],
      correctIndex: 1,
      explanation: t(
        '$D(1 - D)$ est maximal à $0{,}5$ : $I_C = I/2$. À $D = 100\\,\\%$, le bus voit un courant continu (aux commutations près) et le condensateur ne travaille presque plus.',
        '‏$D(1 - D)$ أقصى عند $0.5$: ‏$I_C = I/2$. عند $D = 100\\,\\%$ يرى الخط تياراً مستمراً (باستثناء التبديلات) ولا يكاد المكثّف يعمل.',
        '$D(1 - D)$ peaks at $0.5$: $I_C = I/2$. At $D = 100\\,\\%$, the bus sees a DC current (apart from commutations) and the capacitor barely works.'
      ),
    },
    teacherNote: t(
      'Rapprocher $I_C = I\\sqrt{D(1-D)}$ du condensateur d’entrée d’un buck : c’est exactement la même formule.',
      'قاربوا $I_C = I\\sqrt{D(1-D)}$ بمكثّف مدخل الـ buck: إنها الصيغة نفسها تماماً.',
      'Relate $I_C = I\\sqrt{D(1-D)}$ to a buck converter’s input capacitor: it is exactly the same formula.'
    ),
  },

  // ------------------------------------------------------------------ 4 · Limitation et blocage
  {
    id: 4,
    slug: 'bldc-limit-stall',
    pageRef: 'Cas 4 · Limitation et blocage',
    title: t('Limitation de courant et rotor bloqué', 'تحديد التيار والدوّار المُعطَّل', 'Current Limit and Locked Rotor'),
    subtitle: t(
      'Au démarrage ou rotor bloqué, il n’y a pas de f.é.m. : seule la résistance de $0{,}25\\,\\Omega$ limite le courant. Sans limitation, $24\\,\\text{V}$ donneraient $96\\,\\text{A}$.',
      'عند الإقلاع أو حين يُعطَّل الدوّار لا ق.د.ك.: لا يحدّ التيار إلا المقاومة $0.25\\,\\Omega$. دون تحديد يعطي $24\\,\\text{V}$ ‏$96\\,\\text{A}$.',
      'At start-up or with a locked rotor, there is no back-EMF: only the $0.25\\,\\Omega$ resistance limits the current. Without a limit, $24\\,\\text{V}$ would give $96\\,\\text{A}$.'
    ),
    analogyTitle: t('Le frein à main', 'فرامل اليد', 'The Handbrake'),
    analogyText: t(
      'Accélérer à fond avec le frein à main serré : le moteur hurle, la voiture ne bouge pas, tout part en chaleur.\n\n- Le limiteur de courant est le conducteur qui lève le pied dès qu’il sent l’odeur de l’embrayage.\n- Il garde un effort constant, mais ne peut pas faire avancer la voiture si la côte est trop raide.',
      'التسريع إلى الآخر وفرامل اليد مشدودة: يزأر المحرّك ولا تتحرّك السيارة ويتحوّل كل شيء إلى حرارة.\n\n- محدّد التيار هو السائق الذي يرفع قدمه ما إن يشمّ رائحة القابض.\n- يحافظ على جهد ثابت لكنه لا يستطيع دفع السيارة إن كان الصعود حادّاً جداً.',
      'Flooring the throttle with the handbrake on: the engine screams, the car does not move, everything turns into heat.\n\n- The current limiter is the driver who lifts off as soon as they smell the clutch.\n- They keep a constant effort, but cannot move the car if the hill is too steep.'
    ),
    theory: [
      {
        fr: "### Deux niveaux de protection\nUne résistance shunt de quelques milliohms, sous les trois transistors bas, mesure le courant.\n\n- **Limitation logicielle** ($20\\,\\text{A}$) : le microcontrôleur réduit $D$ cycle après cycle pour garder le courant sous la consigne. Le couple maximal vaut alors $K_t \\times 20 = 1{,}2\\,\\text{N·m}$.\n- **Déclenchement matériel** ($40\\,\\text{A}$) : un comparateur coupe directement les pilotes en moins d’une microseconde, sans attendre le logiciel. Il protège contre un court-circuit franc.\n\nRotor bloqué, il suffit de $D = 20 \\times 0{,}25 / 24 = 0{,}21$ pour atteindre $20\\,\\text{A}$.\n\n[À retenir : le logiciel gère les surcharges ; le comparateur gère les courts-circuits.]",
        ar: "### مستويان من الحماية\nتقيس مقاومة تحويلة من بضعة ميلي أوم، تحت الترانزستورات السفلية الثلاثة، التيار.\n\n- **تحديد برمجي** ($20\\,\\text{A}$): يخفّض المتحكّم الدقيق $D$ دوراً بعد دور لإبقاء التيار تحت القيمة المرجعية. يصير العزم الأقصى $K_t \\times 20 = 1.2\\,\\text{N·m}$.\n- **فصل عتادي** ($40\\,\\text{A}$): يقطع مقارن المشغّلات مباشرة في أقلّ من ميكروثانية دون انتظار البرنامج. يحمي من قصر صريح.\n\nحين يُعطَّل الدوّار تكفي $D = 20 \\times 0.25 / 24 = 0.21$ لبلوغ $20\\,\\text{A}$.\n\n[للتذكّر : يعالج البرنامج الحمل الزائد ويعالج المقارن القصر.]",
        en: "### Two protection levels\nA shunt resistor of a few milliohms, under the three low transistors, measures current.\n\n- **Software limit** ($20\\,\\text{A}$): the microcontroller cuts $D$ cycle after cycle to keep current under the setpoint. Maximum torque is then $K_t \\times 20 = 1.2\\,\\text{N·m}$.\n- **Hardware trip** ($40\\,\\text{A}$): a comparator shuts the drivers down directly in under a microsecond, without waiting for the software. It protects against a hard short.\n\nWith the rotor locked, $D = 20 \\times 0.25 / 24 = 0.21$ is enough to reach $20\\,\\text{A}$.\n\n[Key point : software handles overloads; the comparator handles short circuits.]",
      },
      {
        fr: "### Où part la chaleur ?\nÀ $20\\,\\text{A}$, les six IRF1405 ($5{,}3\\,\\text{m}\\Omega$) dissipent ensemble $\\approx 5\\,\\text{W}$ : leur radiateur reste à $36\\,°\\text{C}$.\n\nLe bobinage, lui, dissipe $R_{LL} I^2 \\approx 0{,}24 \\times 400 = 96\\,\\text{W}$. Rotor bloqué, c’est **toute** la puissance consommée.\n\n- Le cuivre d’un petit moteur atteint $150\\,°\\text{C}$ en quelques dizaines de secondes.\n- Les variateurs coupent donc après $1$ à $3\\,\\text{s}$ de blocage (aucun front Hall reçu).\n\n[À retenir : à rotor bloqué, c’est le moteur qu’il faut protéger, pas les MOSFET.]",
        ar: "### أين تذهب الحرارة؟\nعند $20\\,\\text{A}$ تبدّد IRF1405 الستّة ($5.3\\,\\text{m}\\Omega$) معاً نحو $5\\,\\text{W}$: يبقى مشتّتها عند $36\\,°\\text{C}$.\n\nأمّا اللفّ فيبدّد $R_{LL} I^2 \\approx 0.24 \\times 400 = 96\\,\\text{W}$. حين يُعطَّل الدوّار تكون هذه **كلّ** القدرة المستهلكة.\n\n- يبلغ نحاس محرّك صغير $150\\,°\\text{C}$ في بضع عشرات من الثواني.\n- لذا تقطع المتحكّمات بعد $1$ إلى $3\\,\\text{s}$ من التعطّل (لا حافة Hall مستقبلة).\n\n[للتذكّر : عند تعطّل الدوّار يجب حماية المحرّك لا MOSFET.]",
        en: "### Where does the heat go?\nAt $20\\,\\text{A}$, the six IRF1405s ($5.3\\,\\text{m}\\Omega$) together dissipate $\\approx 5\\,\\text{W}$: their heatsink stays at $36\\,°\\text{C}$.\n\nThe winding, however, dissipates $R_{LL} I^2 \\approx 0.24 \\times 400 = 96\\,\\text{W}$. With the rotor locked, that is **all** the power drawn.\n\n- A small motor’s copper reaches $150\\,°\\text{C}$ within a few tens of seconds.\n- Drives therefore shut down after $1$ to $3\\,\\text{s}$ of stall (no Hall edge received).\n\n[Key point : with a locked rotor, it is the motor that needs protecting, not the MOSFETs.]",
      },
    ],
    formula: '$T_{max} = K_t\\,I_{lim}, \\qquad P_{Cu} = R_{LL}\\,I^2$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bl4-heavy',
        pageRef: 'Ex. 4.1',
        title: t('1,15 N·m : juste sous la limite', '1.15 N·m: تحت الحدّ مباشرة', '1.15 N·m: Just Under the Limit'),
        summary: t(
          'À fond avec $1{,}15\\,\\text{N·m}$ : $18{,}8\\,\\text{A}$ de phase, $2494\\,\\text{tr/min}$, $300\\,\\text{W}$ utiles pour $418\\,\\text{W}$ consommés.',
          'إلى الآخر مع $1.15\\,\\text{N·m}$: ‏$18.8\\,\\text{A}$ للطور و$2494\\,\\text{tr/min}$ و$300\\,\\text{W}$ مفيدة مقابل $418\\,\\text{W}$ مستهلكة.',
          'Full throttle with $1.15\\,\\text{N·m}$: $18.8\\,\\text{A}$ of phase current, $2494\\,\\text{rpm}$, $300\\,\\text{W}$ useful for $418\\,\\text{W}$ drawn.'
        ),
        howItWorks: t(
          '1. Rendement $72\\,\\%$ : le cuivre du moteur dissipe $96\\,\\text{W}$, les MOSFET $4{,}8\\,\\text{W}$ seulement.\n2. La limite de $20\\,\\text{A}$ n’est pas atteinte : $D$ reste à $100\\,\\%$.\n3. À $1{,}25\\,\\text{N·m}$, plus que les $1{,}2\\,\\text{N·m}$ permis par $20\\,\\text{A}$, la limitation réduit $D$ et le moteur cale.',
          '1. المردود $72\\,\\%$: يبدّد نحاس المحرّك $96\\,\\text{W}$ وMOSFET ‏$4.8\\,\\text{W}$ فقط.\n2. لم يُبلغ حدّ $20\\,\\text{A}$: تبقى $D$ عند $100\\,\\%$.\n3. عند $1.25\\,\\text{N·m}$، أكثر من $1.2\\,\\text{N·m}$ التي يسمح بها $20\\,\\text{A}$، يخفّض التحديد $D$ ويتوقّف المحرّك.',
          '1. Efficiency $72\\,\\%$: motor copper dissipates $96\\,\\text{W}$, the MOSFETs only $4.8\\,\\text{W}$.\n2. The $20\\,\\text{A}$ limit is not reached: $D$ stays at $100\\,\\%$.\n3. At $1.25\\,\\text{N·m}$, more than the $1.2\\,\\text{N·m}$ allowed by $20\\,\\text{A}$, the limit cuts $D$ and the motor stalls.'
        ),
        components: ['Shunt 2 mΩ', 'IRF1405 × 6'],
      },
      {
        id: 'bl4-stall',
        pageRef: 'Ex. 4.2',
        title: t('1,4 N·m : rotor bloqué', '1.4 N·m: دوّار مُعطَّل', '1.4 N·m: Locked Rotor'),
        summary: t(
          'La charge dépasse $1{,}2\\,\\text{N·m}$ : le moteur s’arrête, la limitation tient $20\\,\\text{A}$ avec $D = 21\\,\\%$, et $96\\,\\text{W}$ chauffent le bobinage.',
          'يتجاوز الحمل $1.2\\,\\text{N·m}$: يتوقّف المحرّك ويحافظ التحديد على $20\\,\\text{A}$ بـ $D = 21\\,\\%$، وتسخّن $96\\,\\text{W}$ اللفّ.',
          'The load exceeds $1.2\\,\\text{N·m}$: the motor stops, the limit holds $20\\,\\text{A}$ with $D = 21\\,\\%$, and $96\\,\\text{W}$ heat the winding.'
        ),
        howItWorks: t(
          '1. Batterie : $4{,}2\\,\\text{A}$ seulement, car $D = 0{,}21$ ; le moteur reçoit pourtant $20\\,\\text{A}$.\n2. Le condensateur de bus voit $20 \\times \\sqrt{0{,}21 \\times 0{,}79} = 8{,}1\\,\\text{A}$ : il monte à $104\\,°\\text{C}$, au bord de sa limite.\n3. Sans arrêt temporisé, le bobinage brûle avant les MOSFET.',
          '1. البطارية: ‏$4.2\\,\\text{A}$ فقط لأنّ $D = 0.21$؛ ومع ذلك يتلقّى المحرّك $20\\,\\text{A}$.\n2. يرى مكثّف الخط $20 \\times \\sqrt{0.21 \\times 0.79} = 8.1\\,\\text{A}$: يصعد إلى $104\\,°\\text{C}$ على حافة حدّه.\n3. دون إيقاف مؤقّت يحترق اللفّ قبل MOSFET.',
          '1. Battery: only $4.2\\,\\text{A}$, because $D = 0.21$; yet the motor receives $20\\,\\text{A}$.\n2. The bus capacitor sees $20 \\times \\sqrt{0.21 \\times 0.79} = 8.1\\,\\text{A}$: it climbs to $104\\,°\\text{C}$, at the edge of its rating.\n3. Without a timed shutdown, the winding burns before the MOSFETs.'
        ),
        components: ['Limite 20 A'],
      },
      {
        id: 'bl4-low',
        pageRef: 'Ex. 4.3',
        title: t('Basse vitesse, fort couple : 64 %', 'سرعة منخفضة وعزم كبير: 64 %', 'Low Speed, High Torque: 64 %'),
        summary: t(
          '$D = 30\\,\\%$ sous $0{,}5\\,\\text{N·m}$ : $729\\,\\text{tr/min}$ et seulement $64\\,\\%$ de rendement.',
          '‏$D = 30\\,\\%$ تحت $0.5\\,\\text{N·m}$: ‏$729\\,\\text{tr/min}$ ومردود $64\\,\\%$ فقط.',
          '$D = 30\\,\\%$ at $0.5\\,\\text{N·m}$: $729\\,\\text{rpm}$ and only $64\\,\\%$ efficiency.'
        ),
        howItWorks: t(
          '1. Le courant ($8{,}5\\,\\text{A}$) est fixé par le couple, quelle que soit la vitesse : les pertes cuivre ($18{,}7\\,\\text{W}$) aussi.\n2. La puissance utile, elle, est proportionnelle à la vitesse : $0{,}5 \\times 76{,}3 = 38\\,\\text{W}$.\n3. Pour un usage durable à basse vitesse, un réducteur mécanique vaut mieux qu’un moteur ralenti.',
          '1. يحدّد العزم التيار ($8.5\\,\\text{A}$) مهما كانت السرعة: وكذلك الخسائر النحاسية ($18.7\\,\\text{W}$).\n2. أمّا القدرة المفيدة فتتناسب مع السرعة: ‏$0.5 \\times 76.3 = 38\\,\\text{W}$.\n3. لاستعمال دائم بسرعة منخفضة، المخفّض الميكانيكي أفضل من محرّك مبطّأ.',
          '1. Current ($8.5\\,\\text{A}$) is set by torque, whatever the speed: so are copper losses ($18.7\\,\\text{W}$).\n2. Useful power, however, is proportional to speed: $0.5 \\times 76.3 = 38\\,\\text{W}$.\n3. For lasting low-speed use, a gearbox beats a slowed-down motor.'
        ),
        components: ['D = 30 %'],
      },
    ],
    prediction: {
      question: t(
        'Rotor bloqué, limitation à $20\\,\\text{A}$. Quel composant chauffe le plus ?',
        'دوّار مُعطَّل وتحديد عند $20\\,\\text{A}$. أيّ مكوّن يسخن أكثر؟',
        'Locked rotor, $20\\,\\text{A}$ limit. Which component heats the most?'
      ),
      options: [
        t('Les MOSFET', 'MOSFET', 'The MOSFETs'),
        t('Le bobinage du moteur', 'لفّ المحرّك', 'The motor winding'),
        t('La batterie', 'البطارية', 'The battery'),
      ],
      correctIndex: 1,
      explanation: t(
        'Les MOSFET ont $5{,}3\\,\\text{m}\\Omega$, le bobinage $0{,}24\\,\\Omega$ entre deux phases : $45$ fois plus. Même courant, $45$ fois plus de chaleur dans le cuivre ($96\\,\\text{W}$ contre $\\approx 5\\,\\text{W}$).',
        'لـ MOSFET ‏$5.3\\,\\text{m}\\Omega$ وللّفّ $0.24\\,\\Omega$ بين طورين: أكثر بـ $45$ مرّة. التيار نفسه وحرارة أكثر بـ $45$ مرّة في النحاس ($96\\,\\text{W}$ مقابل نحو $5\\,\\text{W}$).',
        'The MOSFETs have $5.3\\,\\text{m}\\Omega$, the winding $0.24\\,\\Omega$ between two phases: $45$ times more. Same current, $45$ times more heat in the copper ($96\\,\\text{W}$ versus $\\approx 5\\,\\text{W}$).'
      ),
    },
    teacherNote: t(
      'Montrer que le courant batterie à rotor bloqué est faible ($4{,}2\\,\\text{A}$) : une pince ampèremétrique sur le câble batterie ne détecte pas un blocage.',
      'بيّنوا أنّ تيار البطارية عند تعطّل الدوّار ضعيف ($4.2\\,\\text{A}$): لا يكشف ملقط أمبيري على كابل البطارية التعطّل.',
      'Show that battery current with a locked rotor is low ($4.2\\,\\text{A}$): a clamp meter on the battery cable will not detect a stall.'
    ),
  },

  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'bldc-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Trois pannes de variateur BLDC', 'ثلاثة أعطال في متحكّم BLDC', 'Three BLDC Drive Faults'),
    subtitle: t(
      'Un capteur Hall muet, un MOSFET en court-circuit, un condensateur desséché : trois pannes courantes et la mesure qui trahit chacune.',
      'حسّاس Hall صامت، وMOSFET في قصر، ومكثّف جافّ: ثلاثة أعطال شائعة والقياس الذي يكشف كلّاً منها.',
      'A silent Hall sensor, a shorted MOSFET, a dried-out capacitor: three common faults and the measurement that gives each away.'
    ),
    analogyTitle: t('Le guetteur, le pousseur et le seau', 'الحارس والدافع والدلو', 'The Lookout, the Pusher and the Bucket'),
    analogyText: t(
      'Reprenons le manège.\n\n- Le guetteur a un œil fermé : il crie parfois le mauvais nom, le manège avance par à-coups.\n- Un pousseur s’est figé contre la barrière : dès que son voisin pousse, ils se bloquent l’un l’autre.\n- Le seau fuit : l’eau arrive par saccades et le sol est trempé.',
      'لنعد إلى الدوّامة.\n\n- للحارس عين مغمضة: يخطئ أحياناً في الاسم فتتقدّم الدوّامة بارتجاج.\n- تجمّد دافع على الحاجز: ما إن يدفع جاره حتى يعطّل أحدهما الآخر.\n- الدلو يسرّب: يصل الماء بتقطّع والأرض مبلّلة.',
      'Back to the merry-go-round.\n\n- The lookout has one eye shut: they sometimes call the wrong name, and the ride jerks.\n- One pusher is frozen against the barrier: as soon as their neighbour pushes, they block each other.\n- The bucket leaks: water arrives in spurts and the floor is soaked.'
    ),
    theory: [
      {
        fr: "### Capteur Hall défaillant\nLes capteurs Hall sont à collecteur ouvert, avec une résistance de tirage. Si l’alimentation $5\\,\\text{V}$ du capteur ou son fil se coupe, la sortie reste à $0$.\n\nAvec H_B collé à $0$ :\n\n- le code $110$ devient $100$ : un pas faux ;\n- le code $011$ devient $001$ : un autre pas faux ;\n- le code $010$ devient $000$ : invalide, les pilotes sont coupés.\n\nLe moteur tourne encore, mais par à-coups, avec des pointes de courant et un rendement en chute.\n\n[À retenir : en dépannage, mesurer chaque Hall en tournant le rotor à la main : chacun doit basculer $0 / 5\\,\\text{V}$.]",
        ar: "### حسّاس Hall معطوب\nحسّاسات Hall بمجمّع مفتوح مع مقاومة سحب. إن انقطعت تغذية $5\\,\\text{V}$ للحسّاس أو سلكه بقي المخرج عند $0$.\n\nمع H_B عالقاً عند $0$:\n\n- يصير الرمز $110$ ‏$100$: خطوة خاطئة؛\n- يصير الرمز $011$ ‏$001$: خطوة خاطئة أخرى؛\n- يصير الرمز $010$ ‏$000$: غير صالح فتُقطع المشغّلات.\n\nيبقى المحرّك يدور لكن بارتجاج، مع ذروات تيار ومردود منهار.\n\n[للتذكّر : عند الإصلاح قيسوا كل Hall مع تدوير الدوّار يدوياً: يجب أن يتأرجح كلٌّ منها بين $0$ و$5\\,\\text{V}$.]",
        en: "### Faulty Hall sensor\nHall sensors are open-collector, with a pull-up resistor. If the sensor’s $5\\,\\text{V}$ supply or its wire breaks, the output stays at $0$.\n\nWith H_B stuck at $0$:\n\n- code $110$ becomes $100$: one wrong step;\n- code $011$ becomes $001$: another wrong step;\n- code $010$ becomes $000$: invalid, the drivers are switched off.\n\nThe motor still turns, but jerkily, with current peaks and a collapsing efficiency.\n\n[Key point : when troubleshooting, measure each Hall while turning the rotor by hand: each must toggle $0 / 5\\,\\text{V}$.]",
      },
      {
        fr: "### MOSFET en court-circuit, condensateur desséché\nUn MOSFET claque presque toujours en **court-circuit** drain-source. Si c’est le bas de la phase A, le premier pas $A^+$ relie directement le $+24\\,\\text{V}$ à la masse à travers Q1 et Q2. Le comparateur coupe à $40\\,\\text{A}$ ; à l’arrêt, une mesure en mode diode entre la phase A et la masse donne $\\approx 0\\,\\text{V}$ au lieu de $0{,}5\\,\\text{V}$.\n\nUn condensateur desséché ne se voit pas au multimètre (sa capacité reste correcte). Son ESR, mesurée à $100\\,\\text{kHz}$, passe de $30\\,\\text{m}\\Omega$ à plus de $0{,}5\\,\\Omega$. Le bus ondule de plusieurs volts et le condensateur chauffe jusqu’à gonfler.\n\n[À retenir : mode diode pour les MOSFET, ESR-mètre pour les condensateurs.]",
        ar: "### MOSFET في قصر ومكثّف جافّ\nيعطب MOSFET دائماً تقريباً **بقصر** بين المصرف والمنبع. إن كان سفلي الطور A فإنّ أول خطوة $A^+$ تصل $+24\\,\\text{V}$ مباشرة بالأرضي عبر Q1 وQ2. يقطع المقارن عند $40\\,\\text{A}$؛ وعند التوقّف يعطي قياس بنمط الدايود بين الطور A والأرضي نحو $0\\,\\text{V}$ بدل $0.5\\,\\text{V}$.\n\nلا يُرى المكثّف الجافّ بالمقياس المتعدّد (تبقى سعته صحيحة). ترتفع ESR المقاسة عند $100\\,\\text{kHz}$ من $30\\,\\text{m}\\Omega$ إلى أكثر من $0.5\\,\\Omega$. يتموّج الخط ببضعة فولطات ويسخن المكثّف حتى ينتفخ.\n\n[للتذكّر : نمط الدايود لـ MOSFET، ومقياس ESR للمكثّفات.]",
        en: "### Shorted MOSFET, dried capacitor\nA MOSFET almost always fails as a drain-source **short**. If it is phase A’s low side, the first $A^+$ step connects $+24\\,\\text{V}$ straight to ground through Q1 and Q2. The comparator trips at $40\\,\\text{A}$; powered off, a diode-mode reading between phase A and ground gives $\\approx 0\\,\\text{V}$ instead of $0.5\\,\\text{V}$.\n\nA dried capacitor does not show on a multimeter (its capacitance stays correct). Its ESR, measured at $100\\,\\text{kHz}$, rises from $30\\,\\text{m}\\Omega$ to over $0.5\\,\\Omega$. The bus ripples by several volts and the capacitor heats until it bulges.\n\n[Key point : diode mode for MOSFETs, an ESR meter for capacitors.]",
      },
    ],
    formula: '$\\Delta V_{bus} \\approx ESR \\cdot I, \\qquad P_C = I_C^2 \\cdot ESR$',
    formulaVars: VARS,
    examples: [
      {
        id: 'bl5-hall',
        pageRef: 'Ex. 5.1',
        title: t('Hall B collé à 0', 'Hall B عالق عند 0', 'Hall B Stuck at 0'),
        summary: t(
          'Même charge ($0{,}3\\,\\text{N·m}$) : l’ondulation de couple passe de $58\\,\\%$ à $391\\,\\%$, des pointes de $27{,}5\\,\\text{A}$ apparaissent et le rendement tombe de $78$ à $60\\,\\%$.',
          'الحمل نفسه ($0.3\\,\\text{N·m}$): يرتفع تموّج العزم من $58\\,\\%$ إلى $391\\,\\%$ وتظهر ذروات $27.5\\,\\text{A}$ وينخفض المردود من $78$ إلى $60\\,\\%$.',
          'Same load ($0.3\\,\\text{N·m}$): torque ripple rises from $58\\,\\%$ to $391\\,\\%$, peaks of $27.5\\,\\text{A}$ appear and efficiency drops from $78$ to $60\\,\\%$.'
        ),
        howItWorks: t(
          '1. Sonde « Courants » : dans les secteurs mal décodés, le courant part dans de mauvaises phases et le couple devient négatif par moments.\n2. Sonde « Hall » : H_B reste plat, la courbe « pas » saute un niveau et tombe à $-1$ (code invalide).\n3. Consommation $144\\,\\text{W}$ au lieu de $106\\,\\text{W}$ pour le même travail : le moteur chauffe.',
          '1. مسبار «التيارات»: في القطاعات المفكوكة خطأً يذهب التيار إلى أطوار خاطئة ويصير العزم سالباً أحياناً.\n2. مسبار «Hall»: يبقى H_B مسطّحاً ويقفز منحنى «الخطوة» مستوى ويسقط إلى $-1$ (رمز غير صالح).\n3. الاستهلاك $144\\,\\text{W}$ بدل $106\\,\\text{W}$ للعمل نفسه: يسخن المحرّك.',
          '1. “Currents” probe: in the mis-decoded sectors, current flows in the wrong phases and torque goes negative at times.\n2. “Hall” probe: H_B stays flat, the “step” trace skips a level and drops to $-1$ (invalid code).\n3. $144\\,\\text{W}$ drawn instead of $106\\,\\text{W}$ for the same work: the motor heats up.'
        ),
        components: ['Hall SS41', 'Pull-up 4,7 kΩ'],
      },
      {
        id: 'bl5-short',
        pageRef: 'Ex. 5.2',
        title: t('Q2 en court-circuit', 'Q2 في قصر', 'Q2 Shorted'),
        summary: t(
          'Au premier pas $A^+$, le bus est court-circuité : le comparateur coupe les pilotes, le moteur ne démarre pas.',
          'في أول خطوة $A^+$ يُقصَر الخط: يقطع المقارن المشغّلات ولا يقلع المحرّك.',
          'At the first $A^+$ step, the bus is shorted: the comparator shuts the drivers down, the motor does not start.'
        ),
        howItWorks: t(
          '1. Sans le comparateur, Q1 verrait $24\\,\\text{V} / (2 \\times 5{,}3\\,\\text{m}\\Omega)$ : plusieurs centaines d’ampères, limités par la batterie et le câble.\n2. Le déclenchement doit agir en moins d’une microseconde : $di/dt$ n’est limité que par l’inductance des pistes.\n3. Diagnostic hors tension : mode diode phase A → masse $\\approx 0\\,\\text{V}$ dans les deux sens. Remplacer Q2 **et** vérifier Q1 et l’IR2101.',
          '1. دون المقارن يرى Q1 ‏$24\\,\\text{V} / (2 \\times 5.3\\,\\text{m}\\Omega)$: مئات الأمبيرات، لا تحدّها إلا البطارية والكابل.\n2. يجب أن يعمل الفصل في أقلّ من ميكروثانية: لا يحدّ $di/dt$ إلا محاثة المسارات.\n3. التشخيص دون تغذية: نمط الدايود طور A ← أرضي $\\approx 0\\,\\text{V}$ في الاتجاهين. استبدلوا Q2 **و**افحصوا Q1 وIR2101.',
          '1. Without the comparator, Q1 would see $24\\,\\text{V} / (2 \\times 5.3\\,\\text{m}\\Omega)$: hundreds of amps, limited only by the battery and the cable.\n2. The trip must act in under a microsecond: $di/dt$ is limited only by the trace inductance.\n3. Power-off diagnosis: diode mode phase A → ground $\\approx 0\\,\\text{V}$ both ways. Replace Q2 **and** check Q1 and the IR2101.'
        ),
        components: ['IRF1405', 'Comparateur 40 A'],
      },
      {
        id: 'bl5-esr',
        pageRef: 'Ex. 5.3',
        title: t('Condensateur desséché', 'مكثّف جافّ', 'Dried-Out Capacitor'),
        summary: t(
          'ESR $0{,}6\\,\\Omega$ : le bus ondule de $3{,}6\\,\\text{V}$, le condensateur dissipe $3{,}1\\,\\text{W}$ et dépasse $105\\,°\\text{C}$.',
          'ESR ‏$0.6\\,\\Omega$: يتموّج الخط بـ $3.6\\,\\text{V}$ ويبدّد المكثّف $3.1\\,\\text{W}$ ويتجاوز $105\\,°\\text{C}$.',
          'ESR $0.6\\,\\Omega$: the bus ripples by $3.6\\,\\text{V}$, the capacitor dissipates $3.1\\,\\text{W}$ and exceeds $105\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. $\\Delta V \\approx 0{,}6 \\times 5{,}7 = 3{,}4\\,\\text{V}$ de saut à chaque front MLI (simulation $3{,}6\\,\\text{V}$).\n2. $P = 2{,}26^2 \\times 0{,}6 = 3{,}1\\,\\text{W}$, vingt fois plus qu’un condensateur sain : $25 + 123 = 148\\,°\\text{C}$.\n3. Le moteur tourne normalement : la panne ne se voit qu’à l’oscilloscope sur le bus, ou au toucher.',
          '1. ‏$\\Delta V \\approx 0.6 \\times 5.7 = 3.4\\,\\text{V}$ قفزة عند كل حافة MLI (المحاكاة $3.6\\,\\text{V}$).\n2. ‏$P = 2.26^2 \\times 0.6 = 3.1\\,\\text{W}$ أي عشرون ضعف مكثّف سليم: ‏$25 + 123 = 148\\,°\\text{C}$.\n3. يدور المحرّك عادياً: لا يُرى العطل إلا براسم الإشارة على الخط أو باللمس.',
          '1. $\\Delta V \\approx 0.6 \\times 5.7 = 3.4\\,\\text{V}$ jump at each PWM edge (simulation $3.6\\,\\text{V}$).\n2. $P = 2.26^2 \\times 0.6 = 3.1\\,\\text{W}$, twenty times a healthy capacitor: $25 + 123 = 148\\,°\\text{C}$.\n3. The motor runs normally: the fault only shows on a scope across the bus, or by touch.'
        ),
        components: ['470 µF / 35 V', 'ESR-mètre'],
      },
    ],
    prediction: {
      question: t(
        'Un variateur coupe dès qu’on touche la poignée. À l’arrêt, quelle mesure faire en premier ?',
        'يقطع متحكّم ما إن نلمس المقبض. عند التوقّف، أيّ قياس نجري أولاً؟',
        'A drive cuts out as soon as the throttle is touched. Powered off, which measurement comes first?'
      ),
      options: [
        t('La capacité du condensateur de bus', 'سعة مكثّف الخط', 'The bus capacitor’s capacitance'),
        t('Le mode diode de chaque phase vers la masse et vers le +', 'نمط الدايود لكل طور نحو الأرضي ونحو +', 'Diode mode from each phase to ground and to +'),
        t('La tension des capteurs Hall', 'جهد حسّاسات Hall', 'The Hall sensor voltages'),
      ],
      correctIndex: 1,
      explanation: t(
        'Une coupure immédiate signe le déclenchement matériel, donc un court-circuit. Chaque phase doit montrer $\\approx 0{,}5\\,\\text{V}$ (diode interne) dans un sens ; $\\approx 0\\,\\text{V}$ désigne le MOSFET claqué.',
        'يدلّ القطع الفوري على الفصل العتادي أي على قصر. يجب أن يُظهر كل طور نحو $0.5\\,\\text{V}$ (الدايود الداخلي) في اتجاه؛ و$\\approx 0\\,\\text{V}$ يشير إلى MOSFET المعطوب.',
        'An immediate cut-out points to the hardware trip, so a short. Each phase should show $\\approx 0.5\\,\\text{V}$ (body diode) one way; $\\approx 0\\,\\text{V}$ identifies the failed MOSFET.'
      ),
    },
    teacherNote: t(
      'Faire classer les trois pannes selon le symptôme visible : à-coups (Hall), coupure immédiate (MOSFET), rien de visible mais chaleur (condensateur).',
      'اجعلوا الطلبة يصنّفون الأعطال الثلاثة حسب العرَض الظاهر: ارتجاج (Hall)، قطع فوري (MOSFET)، لا شيء ظاهر سوى الحرارة (المكثّف).',
      'Have students sort the three faults by visible symptom: jerking (Hall), immediate cut-out (MOSFET), nothing visible but heat (capacitor).'
    ),
  },
];
