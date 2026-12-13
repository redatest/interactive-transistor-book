import { BiText, ChapterDef } from '../types';
import { AbSimParams, createDefaultAbParams } from '../utils/classAbPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « amplificateur classe AB ». */
export function buildAbParams(chapterId: number, exampleId?: string): AbSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<AbSimParams> = {}) => createDefaultAbParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'ab1-currents') return d(ex, { probe: 'currents' });
      if (ex === 'ab1-classb') return d(ex, { iq: 0.001, vin: 0.05, probe: 'error' });
      return d('ab1-nominal');
    case 2:
      if (ex === 'ab2-iq50') return d(ex, { probe: 'error' });
      if (ex === 'ab2-iq150') return d(ex, { iq: 0.15, probe: 'currents' });
      return d('ab2-iq20', { iq: 0.02, probe: 'currents' });
    case 3:
      if (ex === 'ab3-clip') return d(ex, { vin: 1.2, probe: 'spectrum' });
      if (ex === 'ab3-4ohm') return d(ex, { vin: 0.7, rl: 4 });
      return d('ab3-16w', { vin: 0.7 });
    case 4:
      if (ex === 'ab4-b20k') return d(ex, { iq: 0.001, f: 20000, probe: 'error' });
      if (ex === 'ab4-ab20k') return d(ex, { f: 20000, probe: 'error' });
      return d('ab4-b1k', { iq: 0.001, probe: 'error' });
    case 5:
      if (ex === 'ab5-thermal') return d(ex, { fault: 'thermal', probe: 'currents' });
      if (ex === 'ab5-short') return d(ex, { fault: 'q-short' });
      return d('ab5-bias', { fault: 'bias-short', probe: 'error' });
    default:
      return d('ab1-nominal');
  }
}

const VARS = [
  { symbol: '$V_{CC}$', meaning: t('Tension de chaque rail (symétrique)', 'جهد كل خط (متناظر)', 'Each rail voltage (symmetric)'), unit: '$\\pm 20\\,\\text{V}$' },
  { symbol: '$G$', meaning: t('Gain en boucle fermée $1 + R_f/R_g$', 'الكسب في الحلقة المغلقة $1 + R_f/R_g$', 'Closed-loop gain $1 + R_f/R_g$'), unit: '$23$' },
  { symbol: '$I_q$', meaning: t('Courant de repos de l’étage de sortie', 'تيار السكون لطور الخرج', 'Output stage quiescent current'), unit: '$\\text{mA}$' },
  { symbol: '$R_E$', meaning: t('Résistance d’émetteur de chaque transistor de sortie', 'مقاومة باعث كل ترانزستور خرج', 'Emitter resistor of each output transistor'), unit: '$0{,}22\\,\\Omega$' },
];

export const AB_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Push-pull
  {
    id: 1,
    slug: 'classab-pushpull',
    pageRef: 'Cas 1 · Push-pull',
    title: t('L’étage push-pull complémentaire', 'طور الدفع والسحب المتتامّ', 'The Complementary Push-Pull Stage'),
    subtitle: t(
      'Un amplificateur de $\\pm 20\\,\\text{V}$ pour haut-parleur de $8\\,\\Omega$ : un transistor NPN **pousse** le courant pendant l’alternance positive, un PNP le **tire** pendant l’alternance négative. Une petite polarisation les garde tous deux légèrement passants : c’est la **classe AB**.',
      'مضخّم $\\pm 20\\,\\text{V}$ لمكبّر صوت $8\\,\\Omega$: ترانزستور NPN **يدفع** التيار في النصف الموجب، وترانزستور PNP **يسحبه** في النصف السالب. استقطاب صغير يبقيهما موصلين قليلاً: هذا هو **الصنف AB**.',
      'A $\\pm 20\\,\\text{V}$ amplifier for an $8\\,\\Omega$ speaker: an NPN transistor **pushes** current during the positive half-cycle, a PNP **pulls** it during the negative one. A small bias keeps both slightly on: this is **class AB**.'
    ),
    analogyTitle: t('Deux scieurs sur une scie passe-partout', 'نشّاران على منشار بمقبضين', 'Two Sawyers on a Two-Man Saw'),
    analogyText: t(
      'Chaque scieur ne fait que **tirer** la lame vers lui ; à deux, ils font un va-et-vient complet.\n\n- S’ils attendent que l’autre ait fini pour commencer, la lame **marque un temps d’arrêt** à chaque changement : c’est la distorsion de croisement.\n- S’ils gardent tous deux une légère tension sur la lame, le passage de relais est fluide : c’est la polarisation de classe AB.\n- Trop de tension permanente, et ils s’épuisent pour rien : c’est le courant de repos qui chauffe.',
      'كل نشّار **يسحب** النصل نحوه فقط؛ ومعاً يصنعان ذهاباً وإياباً كاملاً.\n\n- إن انتظر أحدهما الآخر حتى ينتهي ليبدأ، **يتوقّف النصل لحظة** عند كل تبديل: هذا هو تشويه التقاطع.\n- وإن أبقى كلاهما شدّاً خفيفاً على النصل كان التسليم سلساً: هذا هو استقطاب الصنف AB.\n- وشدّ دائم زائد يُتعبهما دون فائدة: هذا هو تيار السكون الذي يسخّن.',
      'Each sawyer only **pulls** the blade towards himself; together they make a full back-and-forth stroke.\n\n- If each waits for the other to finish before starting, the blade **pauses** at every change-over: that is crossover distortion.\n- If both keep a slight tension on the blade, the hand-over is smooth: that is class AB bias.\n- Too much constant tension and they tire for nothing: that is the quiescent current heating up.'
    ),
    theory: [
      {
        fr: "### Deux suiveurs d’émetteur tête-bêche\nL’étage de sortie est un **suiveur** : il ne gagne pas en tension, il fournit le **courant** que le haut-parleur réclame.\n\n- Q1 (NPN, TIP41C) relie le haut-parleur au rail $+20\\,\\text{V}$ ;\n- Q2 (PNP, TIP42C) le relie au rail $-20\\,\\text{V}$ ;\n- chacun est précédé d’un transistor pilote (BD139, BD140) qui multiplie le gain en courant.\n\nEntre la base du pilote et la sortie, il y a donc **deux** $V_{BE}$ de $\\approx 0{,}6\\,\\text{V}$ en série, plus la chute sur $R_E$.\n\n[Exemple : avec $0{,}3\\,\\text{V}$ crête en entrée et $G = 23$, la sortie atteint $6{,}9\\,\\text{V}$ crête : $3\\,\\text{W}$ dans $8\\,\\Omega$.]\n\n[À retenir : un étage push-pull, c’est deux demi-étages qui se relaient à chaque passage par zéro.]",
        ar: "### تابعا باعث متعاكسان\nطور الخرج **تابع**: لا يكبّر الجهد بل يقدّم **التيار** الذي يطلبه مكبّر الصوت.\n\n- Q1 (NPN، TIP41C) يصل مكبّر الصوت بالخط $+20\\,\\text{V}$؛\n- Q2 (PNP، TIP42C) يصله بالخط $-20\\,\\text{V}$؛\n- يسبق كلاً منهما ترانزستور قائد (BD139، BD140) يضاعف كسب التيار.\n\nبين قاعدة القائد والمخرج إذن **جهدا** $V_{BE}$ بنحو $0.6\\,\\text{V}$ على التوالي، زائد الهبوط على $R_E$.\n\n[مثال : مع $0.3\\,\\text{V}$ قمّة عند المدخل و$G = 23$ يبلغ المخرج $6.9\\,\\text{V}$ قمّة: ‏$3\\,\\text{W}$ في $8\\,\\Omega$.]\n\n[للتذكّر : طور الدفع والسحب نصفا طور يتناوبان عند كل مرور بالصفر.]",
        en: "### Two emitter followers back to back\nThe output stage is a **follower**: it adds no voltage gain, it supplies the **current** the speaker demands.\n\n- Q1 (NPN, TIP41C) ties the speaker to the $+20\\,\\text{V}$ rail;\n- Q2 (PNP, TIP42C) ties it to the $-20\\,\\text{V}$ rail;\n- each is preceded by a driver transistor (BD139, BD140) that multiplies the current gain.\n\nBetween the driver’s base and the output there are therefore **two** $V_{BE}$ of $\\approx 0.6\\,\\text{V}$ in series, plus the drop across $R_E$.\n\n[Example : with $0.3\\,\\text{V}$ peak in and $G = 23$, the output reaches $6.9\\,\\text{V}$ peak: $3\\,\\text{W}$ into $8\\,\\Omega$.]\n\n[Key point : a push-pull stage is two half-stages taking turns at every zero crossing.]",
      },
      {
        fr: "### Le trou autour de zéro\nSans polarisation, la base doit monter d’environ $1{,}2\\,\\text{V}$ (deux $V_{BE}$) avant que Q1 conduise, et descendre d’autant avant que Q2 conduise : autour de $0\\,\\text{V}$, **personne ne conduit**.\n\nLa sortie présente alors une petite marche à chaque passage par zéro : la **distorsion de croisement**. Elle est d’autant plus gênante que le signal est **faible** : la marche garde la même taille, le signal rapetisse.\n\n[Exemple : courant de repos de $1\\,\\text{mA}$ et $50\\,\\text{mV}$ en entrée : THD $0{,}23\\,\\%$, contre $0{,}007\\,\\%$ en classe AB à $3\\,\\text{W}$.]\n\n[À retenir : la distorsion de croisement s’entend surtout à bas volume, là où on ne l’attend pas.]",
        ar: "### الثغرة حول الصفر\nدون استقطاب يجب أن تصعد القاعدة نحو $1.2\\,\\text{V}$ (جهدا $V_{BE}$) قبل أن يوصل Q1، وأن تنزل بالقدر نفسه قبل أن يوصل Q2: حول $0\\,\\text{V}$ **لا أحد يوصل**.\n\nفيُظهر المخرج درجة صغيرة عند كل مرور بالصفر: **تشويه التقاطع**. وهو أشدّ إزعاجاً كلما كانت الإشارة **ضعيفة**: تبقى الدرجة بالحجم نفسه وتصغر الإشارة.\n\n[مثال : تيار سكون $1\\,\\text{mA}$ و$50\\,\\text{mV}$ عند المدخل: THD ‏$0.23\\,\\%$، مقابل $0.007\\,\\%$ في الصنف AB عند $3\\,\\text{W}$.]\n\n[للتذكّر : يُسمع تشويه التقاطع خاصةً عند الصوت المنخفض، حيث لا نتوقّعه.]",
        en: "### The hole around zero\nWithout bias, the base must rise by about $1.2\\,\\text{V}$ (two $V_{BE}$) before Q1 conducts, and fall as much before Q2 conducts: around $0\\,\\text{V}$, **nobody conducts**.\n\nThe output then shows a small step at every zero crossing: **crossover distortion**. It is all the more annoying when the signal is **small**: the step keeps its size, the signal shrinks.\n\n[Example : $1\\,\\text{mA}$ quiescent current and $50\\,\\text{mV}$ in: THD $0.23\\,\\%$, versus $0.007\\,\\%$ in class AB at $3\\,\\text{W}$.]\n\n[Key point : crossover distortion is heard mostly at low volume, where you don’t expect it.]",
      },
    ],
    formula: '$v_{out} = G \\cdot v_{in} \\quad \\cdot \\quad P = \\dfrac{V_{pk}^2}{2 R_L}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ab1-nominal',
        pageRef: 'Ex. 1.1',
        title: t('3 W dans 8 Ω', '3 W في 8 Ω', '3 W into 8 Ω'),
        summary: t(
          '$0{,}3\\,\\text{V}$ crête en entrée, $6{,}9\\,\\text{V}$ crête sur le haut-parleur, THD $0{,}007\\,\\%$.',
          '$0.3\\,\\text{V}$ قمّة عند المدخل، $6.9\\,\\text{V}$ قمّة على مكبّر الصوت، THD ‏$0.007\\,\\%$.',
          '$0.3\\,\\text{V}$ peak in, $6.9\\,\\text{V}$ peak on the speaker, THD $0.007\\,\\%$.'
        ),
        howItWorks: t(
          '1. Le gain fixé par la contre-réaction vaut $G = 1 + 22\\,\\text{k}/1\\,\\text{k} = 23$.\n2. $6{,}9\\,\\text{V}$ crête dans $8\\,\\Omega$ : $P = 6{,}9^2 / 16 = 3{,}0\\,\\text{W}$.\n3. Les transistors dissipent $11\\,\\text{W}$ : à faible puissance, la classe AB a un rendement médiocre ($21\\,\\%$).\n\nSur l’oscilloscope « Sortie », la courbe orange recouvre exactement l’image idéale en pointillés.',
          '1. الكسب الذي تفرضه التغذية العكسية $G = 1 + 22\\,\\text{k}/1\\,\\text{k} = 23$.\n2. ‏$6.9\\,\\text{V}$ قمّة في $8\\,\\Omega$: ‏$P = 6.9^2 / 16 = 3.0\\,\\text{W}$.\n3. يبدّد الترانزستوران $11\\,\\text{W}$: عند القدرة الضعيفة مردود الصنف AB متواضع ($21\\,\\%$).\n\nعلى راسم «المخرج» يغطّي المنحنى البرتقالي الصورة المثالية المنقّطة تماماً.',
          '1. The feedback sets the gain at $G = 1 + 22\\,\\text{k}/1\\,\\text{k} = 23$.\n2. $6.9\\,\\text{V}$ peak into $8\\,\\Omega$: $P = 6.9^2 / 16 = 3.0\\,\\text{W}$.\n3. The transistors dissipate $11\\,\\text{W}$: at low power, class AB efficiency is poor ($21\\,\\%$).\n\nOn the “Output” scope, the orange curve lies exactly on the dashed ideal.'
        ),
        components: ['TIP41C / TIP42C', 'BD139 / BD140', 'R_E 0,22 Ω'],
      },
      {
        id: 'ab1-currents',
        pageRef: 'Ex. 1.2',
        title: t('Le relais entre Q1 et Q2', 'التناوب بين Q1 وQ2', 'The Hand-Over Between Q1 and Q2'),
        summary: t(
          'Chaque transistor conduit une demi-alternance ; autour de zéro, les deux conduisent ensemble.',
          'يوصل كل ترانزستور نصف موجة؛ وحول الصفر يوصلان معاً.',
          'Each transistor carries one half-cycle; around zero, both conduct together.'
        ),
        howItWorks: t(
          '- Sur la sonde « Courants », $i_{C1}$ forme des demi-sinusoïdes positives et $i_{C2}$ les négatives.\n- Les deux courbes ne tombent jamais à zéro au même instant : elles se **chevauchent** autour du passage par zéro.\n- La crête de courant vaut $6{,}9 / 8 = 0{,}86\\,\\text{A}$.',
          '- على مسبار «التيارات» يشكّل $i_{C1}$ أنصاف جيوب موجبة و$i_{C2}$ السالبة.\n- لا ينزل المنحنيان إلى الصفر في اللحظة نفسها أبداً: **يتداخلان** حول المرور بالصفر.\n- قمّة التيار $6.9 / 8 = 0.86\\,\\text{A}$.',
          '- On the “Currents” probe, $i_{C1}$ forms positive half-sines and $i_{C2}$ the negative ones.\n- The two curves never reach zero at the same instant: they **overlap** around the zero crossing.\n- The peak current is $6.9 / 8 = 0.86\\,\\text{A}$.'
        ),
        components: ['Q1 NPN', 'Q2 PNP'],
      },
      {
        id: 'ab1-classb',
        pageRef: 'Ex. 1.3',
        title: t('Sans polarisation, à bas volume', 'دون استقطاب، بصوت منخفض', 'No Bias, at Low Volume'),
        summary: t(
          '$I_q = 1\\,\\text{mA}$ et $50\\,\\text{mV}$ en entrée : THD $0{,}23\\,\\%$, 30 fois plus qu’en classe AB.',
          '$I_q = 1\\,\\text{mA}$ و$50\\,\\text{mV}$ عند المدخل: THD ‏$0.23\\,\\%$، أي 30 مرّة أكثر من الصنف AB.',
          '$I_q = 1\\,\\text{mA}$ and $50\\,\\text{mV}$ in: THD $0.23\\,\\%$, 30 times more than in class AB.'
        ),
        howItWorks: t(
          '- La sonde « Distorsion » montre $v_{out} - G\\,v_{in}$ : des pointes à chaque passage par zéro.\n- La contre-réaction réduit ces pointes, mais elle ne peut corriger qu’après coup.\n- Sur la sonde « Spectre », les harmoniques impaires (3, 5, 7…) dominent.',
          '- يُظهر مسبار «التشويه» $v_{out} - G\\,v_{in}$: نتوءات عند كل مرور بالصفر.\n- تقلّل التغذية العكسية هذه النتوءات لكنها لا تصحّح إلا بعد حدوثها.\n- على مسبار «الطيف» تهيمن التوافقيات الفردية (3، 5، 7…).',
          '- The “Distortion” probe shows $v_{out} - G\\,v_{in}$: spikes at every zero crossing.\n- Feedback shrinks these spikes, but can only correct after the fact.\n- On the “Spectrum” probe, odd harmonics (3, 5, 7…) dominate.'
        ),
        components: ['I_q 1 mA', 'THD 0,23 %'],
      },
    ],
    prediction: {
      question: t(
        'Quand la distorsion de croisement est-elle la plus visible en pourcentage ?',
        'متى يكون تشويه التقاطع أوضح نسبةً؟',
        'When is crossover distortion most visible as a percentage?'
      ),
      options: [
        t('À pleine puissance', 'عند القدرة الكاملة', 'At full power'),
        t('À faible niveau', 'عند المستوى المنخفض', 'At low level'),
        t('Elle ne dépend pas du niveau', 'لا تتعلّق بالمستوى', 'It does not depend on level'),
      ],
      correctIndex: 1,
      explanation: t(
        'La « marche » de croisement a une taille fixe, liée aux $V_{BE}$. Rapportée à un petit signal, elle pèse beaucoup plus lourd qu’à pleine puissance.',
        '«درجة» التقاطع ذات حجم ثابت مرتبط بـ $V_{BE}$. ونسبةً إلى إشارة صغيرة تثقل أكثر بكثير مما عند القدرة الكاملة.',
        'The crossover “step” has a fixed size, tied to the $V_{BE}$. Relative to a small signal it weighs far more than at full power.'
      ),
    },
    teacherNote: t(
      'Faire écouter, si possible, un ampli sans polarisation à bas volume : le grain caractéristique se reconnaît vite.',
      'إن أمكن، أسمِع التلاميذ مضخّماً دون استقطاب بصوت منخفض: تُعرَف الخشونة المميّزة بسرعة.',
      'If possible, let students hear an unbiased amplifier at low volume: the characteristic grit is quickly recognised.'
    ),
  },
  // ------------------------------------------------------------------ 2 · Polarisation
  {
    id: 2,
    slug: 'classab-bias',
    pageRef: 'Cas 2 · Le multiplicateur de V_BE',
    title: t('Polariser avec le multiplicateur de V_BE', 'الاستقطاب بمضاعف V_BE', 'Biasing with the V_BE Multiplier'),
    subtitle: t(
      'Un transistor BD139 et deux résistances fabriquent une tension réglable de $\\approx 2{,}5\\,\\text{V}$ entre les bases des pilotes. Elle fixe le **courant de repos** $I_q$, compromis entre distorsion et échauffement.',
      'ترانزستور BD139 ومقاومتان تصنع جهداً قابلاً للضبط بنحو $2.5\\,\\text{V}$ بين قاعدتي القائدين. يحدّد **تيار السكون** $I_q$، وهو حلّ وسط بين التشويه والتسخين.',
      'A BD139 transistor and two resistors make an adjustable voltage of $\\approx 2.5\\,\\text{V}$ between the drivers’ bases. It sets the **quiescent current** $I_q$, a trade-off between distortion and heating.'
    ),
    analogyTitle: t('Le ralenti d’un moteur', 'الدوران الحرّ للمحرّك', 'An Engine’s Idle Speed'),
    analogyText: t(
      'Un moteur au ralenti répond tout de suite quand on appuie sur l’accélérateur.\n\n- Moteur calé (classe B) : il faut d’abord le relancer, d’où un à-coup.\n- Ralenti correct (classe AB) : la reprise est immédiate.\n- Ralenti trop haut : le moteur chauffe et consomme à l’arrêt.',
      'المحرّك في الدوران الحرّ يستجيب فوراً حين نضغط على الدوّاسة.\n\n- محرّك متوقّف (الصنف B): يجب تشغيله أولاً، ومن هنا الهزّة.\n- دوران حرّ مناسب (الصنف AB): الاستجابة فورية.\n- دوران حرّ مرتفع جداً: يسخن المحرّك ويستهلك وهو واقف.',
      'An idling engine responds instantly when you press the throttle.\n\n- Stalled engine (class B): it must restart first, hence a jolt.\n- Proper idle (class AB): response is immediate.\n- Idle too high: the engine heats and burns fuel standing still.'
    ),
    theory: [
      {
        fr: "### Le multiplicateur de V_BE\nUn transistor Q5 dont la base est prise sur un diviseur $R_1$ (base-émetteur) / $R_2$ (collecteur-base) se stabilise quand :\n\n$V_{bias} = V_{BE5} \\left(1 + \\dfrac{R_2}{R_1}\\right)$.\n\nUn potentiomètre dans $R_2$ ajuste $V_{bias}$. Il faut couvrir **quatre** $V_{BE}$ (deux pilotes, deux sorties) plus $2 I_q R_E$ :\n\n$V_{bias} = 2 V_{BE,tot}(I_q) + 2 I_q R_E$.\n\n[Exemple : $I_q = 50\\,\\text{mA}$ demande $2{,}52\\,\\text{V}$ ; $I_q = 150\\,\\text{mA}$, $2{,}68\\,\\text{V}$ : $160\\,\\text{mV}$ font tripler le courant.]\n\n[À retenir : le réglage est très sensible, d’où les résistances $R_E$ qui adoucissent la relation.]",
        ar: "### مضاعف V_BE\nترانزستور Q5 تؤخذ قاعدته من مقسّم $R_1$ (قاعدة-باعث) / $R_2$ (مجمّع-قاعدة) يستقرّ حين:\n\n$V_{bias} = V_{BE5} \\left(1 + \\dfrac{R_2}{R_1}\\right)$.\n\nمقاومة متغيّرة في $R_2$ تضبط $V_{bias}$. يجب أن تغطّي **أربعة** $V_{BE}$ (قائدان ومخرجان) زائد $2 I_q R_E$:\n\n$V_{bias} = 2 V_{BE,tot}(I_q) + 2 I_q R_E$.\n\n[مثال : ‏$I_q = 50\\,\\text{mA}$ يتطلّب $2.52\\,\\text{V}$؛ و$I_q = 150\\,\\text{mA}$ ‏$2.68\\,\\text{V}$: ‏$160\\,\\text{mV}$ تضاعف التيار ثلاث مرّات.]\n\n[للتذكّر : الضبط حسّاس جداً، ومن هنا مقاومات $R_E$ التي تليّن العلاقة.]",
        en: "### The V_BE multiplier\nA transistor Q5 whose base is taken from a divider $R_1$ (base-emitter) / $R_2$ (collector-base) settles when:\n\n$V_{bias} = V_{BE5} \\left(1 + \\dfrac{R_2}{R_1}\\right)$.\n\nA trimmer in $R_2$ adjusts $V_{bias}$. It must cover **four** $V_{BE}$ (two drivers, two outputs) plus $2 I_q R_E$:\n\n$V_{bias} = 2 V_{BE,tot}(I_q) + 2 I_q R_E$.\n\n[Example : $I_q = 50\\,\\text{mA}$ needs $2.52\\,\\text{V}$; $I_q = 150\\,\\text{mA}$, $2.68\\,\\text{V}$: $160\\,\\text{mV}$ triple the current.]\n\n[Key point : the setting is very sensitive, hence the $R_E$ resistors that soften the relationship.]",
      },
      {
        fr: "### Le prix du courant de repos\nAu repos, chaque rail débite $I_q$ à travers les deux transistors :\n\n$P_{repos} = 2\\,V_{CC}\\,I_q$.\n\n- $20\\,\\text{mA}$ : $0{,}8\\,\\text{W}$, ampli froid ;\n- $50\\,\\text{mA}$ : $2{,}2\\,\\text{W}$ ;\n- $150\\,\\text{mA}$ : $7{,}4\\,\\text{W}$ en permanence, et le courant monte encore en chauffant.\n\nAu-delà d’un certain $I_q$, la distorsion ne baisse presque plus : on chauffe pour rien.\n\n[À retenir : on règle $I_q$ à chaud, sur la valeur qui minimise la distorsion, pas « au maximum ».]",
        ar: "### ثمن تيار السكون\nفي السكون يمرّر كل خط $I_q$ عبر الترانزستورين:\n\n$P_{repos} = 2\\,V_{CC}\\,I_q$.\n\n- ‏$20\\,\\text{mA}$: ‏$0.8\\,\\text{W}$، المضخّم بارد؛\n- ‏$50\\,\\text{mA}$: ‏$2.2\\,\\text{W}$؛\n- ‏$150\\,\\text{mA}$: ‏$7.4\\,\\text{W}$ باستمرار، ويرتفع التيار أكثر مع التسخين.\n\nبعد قيمة معيّنة لـ $I_q$ لا يكاد التشويه ينخفض: نسخّن بلا فائدة.\n\n[للتذكّر : نضبط $I_q$ ساخناً على القيمة التي تقلّل التشويه، لا «إلى الأقصى».]",
        en: "### The cost of quiescent current\nAt idle, each rail drives $I_q$ through both transistors:\n\n$P_{idle} = 2\\,V_{CC}\\,I_q$.\n\n- $20\\,\\text{mA}$: $0.8\\,\\text{W}$, a cold amplifier;\n- $50\\,\\text{mA}$: $2.2\\,\\text{W}$;\n- $150\\,\\text{mA}$: $7.4\\,\\text{W}$ all the time, and the current climbs further as it warms.\n\nBeyond a certain $I_q$, distortion barely drops: you heat for nothing.\n\n[Key point : set $I_q$ warm, at the value that minimises distortion, not “to the max”.]",
      },
    ],
    formula: '$V_{bias} = V_{BE5}\\left(1 + \\dfrac{R_2}{R_1}\\right) = 2V_{BE,tot}(I_q) + 2 I_q R_E$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ab2-iq20',
        pageRef: 'Ex. 2.1',
        title: t('I_q = 20 mA', 'I_q = 20 mA', 'I_q = 20 mA'),
        summary: t(
          'Ampli froid ($0{,}8\\,\\text{W}$ au repos), THD $0{,}019\\,\\%$ à $3\\,\\text{W}$.',
          'مضخّم بارد ($0.8\\,\\text{W}$ في السكون)، THD ‏$0.019\\,\\%$ عند $3\\,\\text{W}$.',
          'A cold amplifier ($0.8\\,\\text{W}$ at idle), THD $0.019\\,\\%$ at $3\\,\\text{W}$.'
        ),
        howItWorks: t(
          '- Le chevauchement des courants sur la sonde « Courants » est étroit.\n- La distorsion reste faible grâce à la contre-réaction, mais trois fois plus forte qu’à $50\\,\\text{mA}$.\n- Avec le signal, $I_q$ monte à $30\\,\\text{mA}$ une fois le radiateur chaud.',
          '- التداخل بين التيارات على مسبار «التيارات» ضيّق.\n- يبقى التشويه ضعيفاً بفضل التغذية العكسية لكنه أقوى بثلاث مرّات منه عند $50\\,\\text{mA}$.\n- مع الإشارة يرتفع $I_q$ إلى $30\\,\\text{mA}$ حين يسخن المشتّت.',
          '- The current overlap on the “Currents” probe is narrow.\n- Distortion stays low thanks to feedback, but three times higher than at $50\\,\\text{mA}$.\n- With signal, $I_q$ rises to $30\\,\\text{mA}$ once the heatsink is warm.'
        ),
        components: ['V_bias 2,41 V'],
      },
      {
        id: 'ab2-iq50',
        pageRef: 'Ex. 2.2',
        title: t('I_q = 50 mA : le bon réglage', 'I_q = 50 mA: الضبط الجيّد', 'I_q = 50 mA: the Right Setting'),
        summary: t(
          '$2{,}2\\,\\text{W}$ au repos, THD $0{,}007\\,\\%$ : le résidu de distorsion est presque plat.',
          '$2.2\\,\\text{W}$ في السكون، THD ‏$0.007\\,\\%$: بقايا التشويه شبه مسطّحة.',
          '$2.2\\,\\text{W}$ at idle, THD $0.007\\,\\%$: the distortion residual is almost flat.'
        ),
        howItWorks: t(
          '- Avec $R_E = 0{,}22\\,\\Omega$, $I_q \\approx 50\\,\\text{mA}$ place environ $11\\,\\text{mV}$ sur chaque $R_E$ : c’est l’ordre de grandeur habituel pour ce type d’étage.\n- La sonde « Distorsion » ne montre plus de pointes au passage par zéro.\n- En fonctionnement, le radiateur atteint $53\\,°\\text{C}$ et $I_q$ se stabilise vers $77\\,\\text{mA}$.',
          '- مع $R_E = 0.22\\,\\Omega$ يضع $I_q \\approx 50\\,\\text{mA}$ نحو $11\\,\\text{mV}$ على كل $R_E$: هذا هو المقدار المعتاد لهذا النوع من الأطوار.\n- لا يُظهر مسبار «التشويه» نتوءات عند المرور بالصفر بعد الآن.\n- أثناء العمل يبلغ المشتّت $53\\,°\\text{C}$ ويستقرّ $I_q$ نحو $77\\,\\text{mA}$.',
          '- With $R_E = 0.22\\,\\Omega$, $I_q \\approx 50\\,\\text{mA}$ puts about $11\\,\\text{mV}$ across each $R_E$: the usual order of magnitude for this kind of stage.\n- The “Distortion” probe no longer shows spikes at the zero crossing.\n- In operation the heatsink reaches $53\\,°\\text{C}$ and $I_q$ settles near $77\\,\\text{mA}$.'
        ),
        components: ['V_bias 2,52 V', 'P_repos 2,2 W'],
      },
      {
        id: 'ab2-iq150',
        pageRef: 'Ex. 2.3',
        title: t('I_q = 150 mA : trop chaud', 'I_q = 150 mA: ساخن جداً', 'I_q = 150 mA: Too Hot'),
        summary: t(
          '$7{,}4\\,\\text{W}$ au repos, $17{,}7\\,\\text{W}$ à $3\\,\\text{W}$ de sortie, pour gagner $0{,}005\\,\\%$ de THD.',
          '$7.4\\,\\text{W}$ في السكون و$17.7\\,\\text{W}$ عند $3\\,\\text{W}$ مخرجاً، لكسب $0.005\\,\\%$ من THD.',
          '$7.4\\,\\text{W}$ at idle, $17.7\\,\\text{W}$ at $3\\,\\text{W}$ out, to gain $0.005\\,\\%$ of THD.'
        ),
        howItWorks: t(
          '- Les deux courants restent largement positifs autour de zéro : on se rapproche de la classe A.\n- $I_q$ grimpe à $243\\,\\text{mA}$ à chaud ; $T_j = 86\\,°\\text{C}$.\n- Le rendement à $3\\,\\text{W}$ tombe à $14\\,\\%$.',
          '- يبقى التياران موجبين بوضوح حول الصفر: نقترب من الصنف A.\n- يصعد $I_q$ إلى $243\\,\\text{mA}$ ساخناً؛ و$T_j = 86\\,°\\text{C}$.\n- ينخفض المردود عند $3\\,\\text{W}$ إلى $14\\,\\%$.',
          '- Both currents stay well above zero around the crossing: we are approaching class A.\n- $I_q$ climbs to $243\\,\\text{mA}$ when warm; $T_j = 86\\,°\\text{C}$.\n- Efficiency at $3\\,\\text{W}$ falls to $14\\,\\%$.'
        ),
        components: ['V_bias 2,68 V', 'T_j 86 °C'],
      },
    ],
    prediction: {
      question: t(
        'On tourne le potentiomètre de polarisation de $160\\,\\text{mV}$. Le courant de repos…',
        'ندير مقاومة الاستقطاب بمقدار $160\\,\\text{mV}$. تيار السكون…',
        'We turn the bias trimmer by $160\\,\\text{mV}$. The quiescent current…'
      ),
      options: [
        t('change de quelques pour cent', 'يتغيّر ببضعة بالمئة', 'changes by a few percent'),
        t('peut tripler', 'قد يتضاعف ثلاث مرّات', 'can triple'),
        t('ne change pas, il est fixé par R_E', 'لا يتغيّر، تثبّته R_E', 'does not change, R_E sets it'),
      ],
      correctIndex: 1,
      explanation: t(
        'Le courant d’une jonction croît exponentiellement avec sa tension : $+18\\,\\text{mV}$ par jonction suffisent à le doubler. Sur quatre jonctions plus les $R_E$, $160\\,\\text{mV}$ font passer $I_q$ de $50$ à $150\\,\\text{mA}$ environ.',
        'يتزايد تيار الوصلة أُسّياً مع جهدها: ‏$+18\\,\\text{mV}$ لكل وصلة تكفي لمضاعفته. وعلى أربع وصلات زائد $R_E$ تنقل $160\\,\\text{mV}$ قيمة $I_q$ من $50$ إلى نحو $150\\,\\text{mA}$.',
        'A junction’s current grows exponentially with its voltage: $+18\\,\\text{mV}$ per junction is enough to double it. Over four junctions plus the $R_E$, $160\\,\\text{mV}$ takes $I_q$ from $50$ to about $150\\,\\text{mA}$.'
      ),
    },
    teacherNote: t(
      'Méthode d’atelier : potentiomètre au minimum à la mise sous tension, puis réglage en mesurant la tension sur une $R_E$, radiateur chaud.',
      'طريقة الورشة: المقاومة المتغيّرة في الأدنى عند التشغيل، ثم الضبط بقياس الجهد على إحدى $R_E$ والمشتّت ساخن.',
      'Workshop method: trimmer at minimum at power-up, then adjust while measuring the voltage across one $R_E$, heatsink warm.'
    ),
  },
  // ------------------------------------------------------------------ 3 · Puissance
  {
    id: 3,
    slug: 'classab-power',
    pageRef: 'Cas 3 · Puissance et écrêtage',
    title: t('Puissance, écrêtage et rendement', 'القدرة والقصّ والمردود', 'Power, Clipping and Efficiency'),
    subtitle: t(
      'La sortie ne peut pas monter jusqu’aux rails : il faut laisser la place aux $V_{BE}$, aux $R_E$ et au VAS. Avec $\\pm 20\\,\\text{V}$, elle plafonne à $\\pm 17{,}3\\,\\text{V}$, soit $18{,}6\\,\\text{W}$ dans $8\\,\\Omega$. Au-delà, elle **écrête**.',
      'لا يستطيع المخرج أن يصعد حتى الخطوط: يجب ترك مكان لـ $V_{BE}$ و$R_E$ ولطور VAS. مع $\\pm 20\\,\\text{V}$ يبلغ سقف $\\pm 17.3\\,\\text{V}$ أي $18.6\\,\\text{W}$ في $8\\,\\Omega$. وما فوق ذلك **يُقصّ**.',
      'The output cannot swing all the way to the rails: room must be left for the $V_{BE}$, the $R_E$ and the VAS. With $\\pm 20\\,\\text{V}$ it tops out at $\\pm 17.3\\,\\text{V}$, i.e. $18.6\\,\\text{W}$ into $8\\,\\Omega$. Beyond that, it **clips**.'
    ),
    analogyTitle: t('Le plafond d’une pièce', 'سقف الغرفة', 'A Room’s Ceiling'),
    analogyText: t(
      'Un sauteur peut sauter aussi haut qu’il veut… jusqu’au plafond.\n\n- Sous le plafond, chaque saut a sa forme normale.\n- Au plafond, la tête s’aplatit : le sommet de la sinusoïde devient plat.\n- Un plafond plus haut, ce sont des rails plus hauts : $\\pm 25\\,\\text{V}$ au lieu de $\\pm 20\\,\\text{V}$.',
      'يمكن للقافز أن يقفز إلى الارتفاع الذي يريد… حتى السقف.\n\n- تحت السقف لكل قفزة شكلها العادي.\n- عند السقف ينضغط الرأس: تصير قمّة الجيب مسطّحة.\n- سقف أعلى يعني خطوطاً أعلى: $\\pm 25\\,\\text{V}$ بدل $\\pm 20\\,\\text{V}$.',
      'A jumper can leap as high as he likes… up to the ceiling.\n\n- Below the ceiling, each jump has its normal shape.\n- At the ceiling the head flattens: the sine’s top becomes flat.\n- A higher ceiling means higher rails: $\\pm 25\\,\\text{V}$ instead of $\\pm 20\\,\\text{V}$.'
    ),
    theory: [
      {
        fr: "### Puissance et dissipation\nPour une sinusoïde d’amplitude $V_{pk}$ dans $R_L$ :\n\n$P_{out} = \\dfrac{V_{pk}^2}{2R_L}$ et $P_d = \\dfrac{2 V_{CC} I_{pk}}{\\pi} - \\dfrac{V_{pk} I_{pk}}{2} + 2 V_{CC} I_q$.\n\nLa dissipation est **maximale vers 40 % de la puissance**, pas à pleine puissance. Le rendement d’une classe B idéale plafonne à $\\pi/4 = 78{,}5\\,\\%$ au moment de l’écrêtage.\n\n[Exemple : à $16\\,\\text{W}$ dans $8\\,\\Omega$, le rendement atteint $56\\,\\%$ ; à $3\\,\\text{W}$, seulement $21\\,\\%$.]\n\n[À retenir : on dimensionne le radiateur pour la dissipation maximale, à mi-puissance.]",
        ar: "### القدرة والتبديد\nلإشارة جيبية سعتها $V_{pk}$ في $R_L$:\n\n$P_{out} = \\dfrac{V_{pk}^2}{2R_L}$ و$P_d = \\dfrac{2 V_{CC} I_{pk}}{\\pi} - \\dfrac{V_{pk} I_{pk}}{2} + 2 V_{CC} I_q$.\n\nيكون التبديد **أقصى نحو 40 % من القدرة** لا عند القدرة الكاملة. ويبلغ مردود الصنف B المثالي سقف $\\pi/4 = 78.5\\,\\%$ لحظة القصّ.\n\n[مثال : عند $16\\,\\text{W}$ في $8\\,\\Omega$ يبلغ المردود $56\\,\\%$؛ وعند $3\\,\\text{W}$ فقط $21\\,\\%$.]\n\n[للتذكّر : يُصمَّم المشتّت للتبديد الأقصى، عند منتصف القدرة.]",
        en: "### Power and dissipation\nFor a sine of amplitude $V_{pk}$ into $R_L$:\n\n$P_{out} = \\dfrac{V_{pk}^2}{2R_L}$ and $P_d = \\dfrac{2 V_{CC} I_{pk}}{\\pi} - \\dfrac{V_{pk} I_{pk}}{2} + 2 V_{CC} I_q$.\n\nDissipation **peaks around 40 % of power**, not at full power. An ideal class B tops out at $\\pi/4 = 78.5\\,\\%$ efficiency at the onset of clipping.\n\n[Example : at $16\\,\\text{W}$ into $8\\,\\Omega$ efficiency reaches $56\\,\\%$; at $3\\,\\text{W}$, only $21\\,\\%$.]\n\n[Key point : size the heatsink for maximum dissipation, at mid power.]",
      },
      {
        fr: "### L’écrêtage\nQuand $G\\,v_{in}$ dépasse la tension maximale, la contre-réaction ne peut plus rien : le VAS est en butée. Le sommet devient plat et des **harmoniques impaires** fortes apparaissent.\n\n- Un léger écrêtage donne déjà $1\\,\\%$ de THD ;\n- un écrêtage franc dépasse $15\\,\\%$.\n\nLa puissance affichée sur une notice est souvent mesurée « à 1 % de THD » : au tout début de l’écrêtage.\n\n[À retenir : un ampli qui écrête fort envoie aux tweeters des harmoniques aiguës qu’ils ne supportent pas toujours.]",
        ar: "### القصّ\nحين يتجاوز $G\\,v_{in}$ الجهد الأقصى لا تستطيع التغذية العكسية فعل شيء: طور VAS في حدّه. تصير القمّة مسطّحة وتظهر **توافقيات فردية** قوية.\n\n- قصّ خفيف يعطي $1\\,\\%$ من THD؛\n- قصّ واضح يتجاوز $15\\,\\%$.\n\nكثيراً ما تُقاس القدرة المذكورة في الكتيّب «عند 1 % من THD»: في بداية القصّ تماماً.\n\n[للتذكّر : المضخّم الذي يقصّ بشدّة يرسل إلى مكبّرات الصوت الحادّة توافقيات عالية لا تحتملها دائماً.]",
        en: "### Clipping\nWhen $G\\,v_{in}$ exceeds the maximum voltage, feedback can do nothing: the VAS is at its limit. The top goes flat and strong **odd harmonics** appear.\n\n- Slight clipping already gives $1\\,\\%$ THD;\n- hard clipping exceeds $15\\,\\%$.\n\nThe power on a spec sheet is often measured “at 1 % THD”: right at the onset of clipping.\n\n[Key point : an amplifier clipping hard sends tweeters high harmonics they cannot always handle.]",
      },
    ],
    formula: '$P_{out} = \\dfrac{V_{pk}^2}{2R_L} \\quad \\cdot \\quad \\eta_{max} = \\dfrac{\\pi}{4}\\dfrac{V_{pk}}{V_{CC}}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ab3-16w',
        pageRef: 'Ex. 3.1',
        title: t('16 W juste sous l’écrêtage', '16 W تحت القصّ مباشرة', '16 W Just Below Clipping'),
        summary: t(
          '$16{,}1\\,\\text{V}$ crête, $16\\,\\text{W}$, rendement $56\\,\\%$, THD $0{,}006\\,\\%$.',
          '$16.1\\,\\text{V}$ قمّة، $16\\,\\text{W}$، مردود $56\\,\\%$، THD ‏$0.006\\,\\%$.',
          '$16.1\\,\\text{V}$ peak, $16\\,\\text{W}$, $56\\,\\%$ efficiency, THD $0.006\\,\\%$.'
        ),
        howItWorks: t(
          '- $0{,}7\\,\\text{V}$ en entrée × 23 = $16{,}1\\,\\text{V}$ : encore $1{,}2\\,\\text{V}$ de marge sous le plafond.\n- Les transistors dissipent $12{,}7\\,\\text{W}$ : $T_j = 69\\,°\\text{C}$.\n- Comparez au $3\\,\\text{W}$ du chapitre 1 : la dissipation n’a presque pas changé.',
          '- ‏$0.7\\,\\text{V}$ عند المدخل × 23 = $16.1\\,\\text{V}$: يبقى هامش $1.2\\,\\text{V}$ تحت السقف.\n- يبدّد الترانزستوران $12.7\\,\\text{W}$: ‏$T_j = 69\\,°\\text{C}$.\n- قارن بـ $3\\,\\text{W}$ في الفصل 1: لم يكد التبديد يتغيّر.',
          '- $0.7\\,\\text{V}$ in × 23 = $16.1\\,\\text{V}$: still $1.2\\,\\text{V}$ of headroom below the ceiling.\n- The transistors dissipate $12.7\\,\\text{W}$: $T_j = 69\\,°\\text{C}$.\n- Compare with chapter 1’s $3\\,\\text{W}$: dissipation has barely changed.'
        ),
        components: ['P = 16 W', 'η 56 %'],
      },
      {
        id: 'ab3-clip',
        pageRef: 'Ex. 3.2',
        title: t('Écrêtage franc', 'قصّ واضح', 'Hard Clipping'),
        summary: t(
          '$1{,}2\\,\\text{V}$ en entrée : la sortie plafonne à $17{,}2\\,\\text{V}$, THD $17\\,\\%$.',
          '$1.2\\,\\text{V}$ عند المدخل: يبلغ المخرج سقف $17.2\\,\\text{V}$، THD ‏$17\\,\\%$.',
          '$1.2\\,\\text{V}$ in: the output tops out at $17.2\\,\\text{V}$, THD $17\\,\\%$.'
        ),
        howItWorks: t(
          '- $G\\,v_{in}$ demanderait $27{,}6\\,\\text{V}$ : impossible sous $\\pm 20\\,\\text{V}$.\n- La sonde « Spectre » montre les harmoniques 3, 5, 7, 9 : les rangs pairs restent absents car l’écrêtage est symétrique.\n- La puissance monte à $27\\,\\text{W}$, mais ce n’est plus une sinusoïde.',
          '- يطلب $G\\,v_{in}$ ‏$27.6\\,\\text{V}$: مستحيل تحت $\\pm 20\\,\\text{V}$.\n- يُظهر مسبار «الطيف» التوافقيات 3 و5 و7 و9: تبقى الرتب الزوجية غائبة لأن القصّ متناظر.\n- ترتفع القدرة إلى $27\\,\\text{W}$ لكنها لم تعد جيبية.',
          '- $G\\,v_{in}$ would need $27.6\\,\\text{V}$: impossible with $\\pm 20\\,\\text{V}$.\n- The “Spectrum” probe shows harmonics 3, 5, 7, 9: even orders stay absent because the clipping is symmetric.\n- Power rises to $27\\,\\text{W}$, but it is no longer a sine.'
        ),
        components: ['THD 17 %', 'Harmoniques impaires'],
      },
      {
        id: 'ab3-4ohm',
        pageRef: 'Ex. 3.3',
        title: t('Haut-parleur de 4 Ω', 'مكبّر صوت 4 Ω', '4 Ω Speaker'),
        summary: t(
          'Même tension, courant double : $32\\,\\text{W}$, mais $24\\,\\text{W}$ dissipés et $T_j = 107\\,°\\text{C}$.',
          'الجهد نفسه وتيار مضاعف: ‏$32\\,\\text{W}$، لكن $24\\,\\text{W}$ مبدّدة و$T_j = 107\\,°\\text{C}$.',
          'Same voltage, double current: $32\\,\\text{W}$, but $24\\,\\text{W}$ dissipated and $T_j = 107\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '- Le courant crête double : $16{,}1 / 4 = 4\\,\\text{A}$.\n- La chute dans les $R_E$ et les transistors abaisse un peu le plafond ($17{,}0\\,\\text{V}$ au lieu de $17{,}3\\,\\text{V}$).\n- Le radiateur prévu pour $8\\,\\Omega$ devient juste : un ampli « compatible 4 Ω » demande un plus gros radiateur.',
          '- تتضاعف قمّة التيار: $16.1 / 4 = 4\\,\\text{A}$.\n- يخفّض الهبوط في $R_E$ والترانزستورين السقف قليلاً ($17.0\\,\\text{V}$ بدل $17.3\\,\\text{V}$).\n- يصير المشتّت المصمّم لـ $8\\,\\Omega$ بالكاد كافياً: المضخّم «المتوافق مع 4 Ω» يتطلّب مشتّتاً أكبر.',
          '- Peak current doubles: $16.1 / 4 = 4\\,\\text{A}$.\n- The drop in the $R_E$ and transistors lowers the ceiling slightly ($17.0\\,\\text{V}$ instead of $17.3\\,\\text{V}$).\n- The heatsink sized for $8\\,\\Omega$ becomes marginal: a “4 Ω-rated” amplifier needs a bigger heatsink.'
        ),
        components: ['R_L 4 Ω', 'I_pk 4 A'],
      },
    ],
    prediction: {
      question: t(
        'À quel niveau de sortie les transistors chauffent-ils le plus ?',
        'عند أيّ مستوى للمخرج يسخن الترانزستوران أكثر؟',
        'At what output level do the transistors run hottest?'
      ),
      options: [
        t('À pleine puissance', 'عند القدرة الكاملة', 'At full power'),
        t('Vers 40 % de la puissance maximale', 'نحو 40 % من القدرة القصوى', 'Around 40 % of maximum power'),
        t('Au repos', 'في السكون', 'At idle'),
      ],
      correctIndex: 1,
      explanation: t(
        'À pleine puissance, la tension aux bornes du transistor est faible quand le courant est fort. La dissipation $2V_{CC}I_{pk}/\\pi - V_{pk}I_{pk}/2$ est maximale pour $V_{pk} = 2V_{CC}/\\pi$, soit environ $40\\,\\%$ de la puissance maximale.',
        'عند القدرة الكاملة يكون الجهد على الترانزستور ضعيفاً حين يكون التيار قوياً. ويبلغ التبديد $2V_{CC}I_{pk}/\\pi - V_{pk}I_{pk}/2$ أقصاه عند $V_{pk} = 2V_{CC}/\\pi$ أي نحو $40\\,\\%$ من القدرة القصوى.',
        'At full power the voltage across the transistor is low when the current is high. The dissipation $2V_{CC}I_{pk}/\\pi - V_{pk}I_{pk}/2$ peaks at $V_{pk} = 2V_{CC}/\\pi$, about $40\\,\\%$ of maximum power.'
      ),
    },
    teacherNote: t(
      'Faire tracer $P_d(V_{pk})$ au tableur et repérer le maximum : c’est un exercice de dérivée très parlant.',
      'اطلب رسم $P_d(V_{pk})$ في جدول حسابي وتحديد القيمة القصوى: تمرين اشتقاق معبّر جداً.',
      'Have students plot $P_d(V_{pk})$ in a spreadsheet and find the maximum: a very telling derivative exercise.'
    ),
  },
  // ------------------------------------------------------------------ 4 · Contre-réaction
  {
    id: 4,
    slug: 'classab-feedback',
    pageRef: 'Cas 4 · Contre-réaction',
    title: t('La contre-réaction et la fréquence', 'التغذية العكسية والتردد', 'Feedback and Frequency'),
    subtitle: t(
      'Une partie de la sortie, divisée par 23, revient sur l’entrée inverseuse de la paire différentielle. Toute erreur est corrigée, divisée par $1 + T$ où $T$ est le **gain de boucle**. Mais $T$ baisse avec la fréquence : $30$ à $1\\,\\text{kHz}$, $1{,}5$ à $20\\,\\text{kHz}$.',
      'جزء من المخرج مقسوم على 23 يعود إلى المدخل العاكس للزوج التفاضلي. يُصحَّح كل خطأ مقسوماً على $1 + T$ حيث $T$ **كسب الحلقة**. لكن $T$ ينخفض مع التردد: ‏$30$ عند $1\\,\\text{kHz}$ و$1.5$ عند $20\\,\\text{kHz}$.',
      'Part of the output, divided by 23, returns to the differential pair’s inverting input. Any error is corrected, divided by $1 + T$ where $T$ is the **loop gain**. But $T$ falls with frequency: $30$ at $1\\,\\text{kHz}$, $1.5$ at $20\\,\\text{kHz}$.'
    ),
    analogyTitle: t('Le conducteur qui corrige sa trajectoire', 'السائق الذي يصحّح مساره', 'The Driver Correcting Course'),
    analogyText: t(
      'Un conducteur attentif corrige le moindre écart de trajectoire.\n\n- Sur une route droite et lente, il corrige tout : c’est un gain de boucle élevé.\n- Dans des virages rapides, il n’a plus le temps : les écarts passent. C’est le gain de boucle qui baisse aux hautes fréquences.\n- Une voiture qui tire déjà droit seule (classe AB bien réglée) n’a presque rien à corriger.',
      'السائق اليقظ يصحّح أدنى انحراف في المسار.\n\n- على طريق مستقيم وبطيء يصحّح كل شيء: هذا كسب حلقة مرتفع.\n- في منعطفات سريعة لا يعود لديه الوقت: تمرّ الانحرافات. هذا هو كسب الحلقة الذي ينخفض عند الترددات العالية.\n- سيارة تسير مستقيمة وحدها (صنف AB مضبوط جيّداً) لا تحتاج تقريباً إلى تصحيح.',
      'An attentive driver corrects the slightest deviation.\n\n- On a straight, slow road he corrects everything: a high loop gain.\n- In fast bends he no longer has time: deviations get through. That is loop gain falling at high frequencies.\n- A car that already runs straight on its own (well-set class AB) has almost nothing to correct.'
    ),
    theory: [
      {
        fr: "### Distorsion divisée par 1 + T\nLa chaîne paire différentielle → VAS → étage de sortie a un gain énorme en continu. Avec la contre-réaction, le gain fixé vaut $G = 1 + R_f/R_g = 23$, et toute distorsion de l’étage de sortie est divisée par $1 + T$ :\n\n$\\text{THD}_{boucle} \\approx \\dfrac{\\text{THD}_{ouverte}}{1 + T}$.\n\nLe condensateur de compensation du VAS (« Miller ») fait chuter $T$ de 6 dB par octave pour garantir la stabilité.\n\n[Exemple : en classe B, la THD passe de $0{,}059\\,\\%$ à $1\\,\\text{kHz}$ ($T = 30$) à $0{,}73\\,\\%$ à $20\\,\\text{kHz}$ ($T = 1{,}5$).]\n\n[À retenir : la contre-réaction cache les défauts aux basses fréquences, pas dans l’aigu.]",
        ar: "### التشويه مقسوماً على 1 + T\nللسلسلة زوج تفاضلي ← VAS ← طور الخرج كسب هائل في التيار المستمر. مع التغذية العكسية يكون الكسب المثبّت $G = 1 + R_f/R_g = 23$، ويُقسَم كل تشويه لطور الخرج على $1 + T$:\n\n$\\text{THD}_{boucle} \\approx \\dfrac{\\text{THD}_{ouverte}}{1 + T}$.\n\nيجعل مكثّف تعويض VAS («ميلر») $T$ ينخفض 6 dB لكل أوكتاف لضمان الاستقرار.\n\n[مثال : في الصنف B ينتقل THD من $0.059\\,\\%$ عند $1\\,\\text{kHz}$ ‏($T = 30$) إلى $0.73\\,\\%$ عند $20\\,\\text{kHz}$ ‏($T = 1.5$).]\n\n[للتذكّر : تخفي التغذية العكسية العيوب في الترددات المنخفضة لا في الحادّة.]",
        en: "### Distortion divided by 1 + T\nThe differential pair → VAS → output stage chain has enormous DC gain. With feedback the set gain is $G = 1 + R_f/R_g = 23$, and any output-stage distortion is divided by $1 + T$:\n\n$\\text{THD}_{loop} \\approx \\dfrac{\\text{THD}_{open}}{1 + T}$.\n\nThe VAS compensation capacitor (“Miller”) makes $T$ fall at 6 dB per octave to guarantee stability.\n\n[Example : in class B, THD goes from $0.059\\,\\%$ at $1\\,\\text{kHz}$ ($T = 30$) to $0.73\\,\\%$ at $20\\,\\text{kHz}$ ($T = 1.5$).]\n\n[Key point : feedback hides defects at low frequencies, not in the treble.]",
      },
      {
        fr: "### D’abord un bon étage, ensuite la boucle\nLa contre-réaction ne remplace pas une bonne polarisation : elle divise une distorsion, elle ne l’annule pas.\n\n- Classe B : beaucoup de distorsion à corriger, et le gain de boucle manque dans l’aigu.\n- Classe AB : peu de distorsion au départ, la boucle finit le travail.\n\nLimite du modèle : ici, $T$ ne dépend que de la fréquence. Un vrai VAS a aussi une vitesse de balayage finie, qui aggrave encore la distorsion aux hautes fréquences.\n\n[À retenir : en classe AB à $20\\,\\text{kHz}$, la THD reste à $0{,}08\\,\\%$, neuf fois moins qu’en classe B.]",
        ar: "### أوّلاً طور جيّد ثم الحلقة\nلا تحلّ التغذية العكسية محلّ الاستقطاب الجيّد: تقسم التشويه ولا تلغيه.\n\n- الصنف B: تشويه كثير يجب تصحيحه، وكسب الحلقة ناقص في الحادّ.\n- الصنف AB: تشويه قليل من البداية، والحلقة تكمل العمل.\n\nحدود النموذج: هنا لا يتعلّق $T$ إلا بالتردد. لطور VAS الحقيقي أيضاً سرعة انحدار محدودة تزيد التشويه في الترددات العالية.\n\n[للتذكّر : في الصنف AB عند $20\\,\\text{kHz}$ يبقى THD عند $0.08\\,\\%$، أقلّ بتسع مرّات من الصنف B.]",
        en: "### A good stage first, then the loop\nFeedback does not replace good biasing: it divides a distortion, it does not cancel it.\n\n- Class B: lots of distortion to correct, and loop gain runs short in the treble.\n- Class AB: little distortion to start with, the loop finishes the job.\n\nModel limit: here $T$ depends only on frequency. A real VAS also has a finite slew rate, which makes high-frequency distortion worse still.\n\n[Key point : in class AB at $20\\,\\text{kHz}$ THD stays at $0.08\\,\\%$, nine times less than in class B.]",
      },
    ],
    formula: '$G = 1 + \\dfrac{R_f}{R_g} \\quad \\cdot \\quad \\text{THD} \\approx \\dfrac{\\text{THD}_{0}}{1 + T(f)}, \\; T(f) = T_{1k}\\dfrac{1\\,\\text{kHz}}{f}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ab4-b1k',
        pageRef: 'Ex. 4.1',
        title: t('Classe B à 1 kHz', 'الصنف B عند 1 kHz', 'Class B at 1 kHz'),
        summary: t(
          '$T = 30$ : la boucle ramène la distorsion de croisement à $0{,}059\\,\\%$ à $3\\,\\text{W}$.',
          '$T = 30$: تعيد الحلقة تشويه التقاطع إلى $0.059\\,\\%$ عند $3\\,\\text{W}$.',
          '$T = 30$: the loop brings crossover distortion down to $0.059\\,\\%$ at $3\\,\\text{W}$.'
        ),
        howItWorks: t(
          '- Sur la sonde « Distorsion », de fines pointes apparaissent au passage par zéro.\n- La boucle les écrase, mais ne les fait pas disparaître.\n- Passez la fréquence à $100\\,\\text{Hz}$ : $T$ monte et la THD tombe.',
          '- على مسبار «التشويه» تظهر نتوءات رفيعة عند المرور بالصفر.\n- تسحقها الحلقة لكن لا تخفيها.\n- اجعل التردد $100\\,\\text{Hz}$: يرتفع $T$ وينخفض THD.',
          '- On the “Distortion” probe, thin spikes appear at the zero crossing.\n- The loop squashes them, but does not make them disappear.\n- Set the frequency to $100\\,\\text{Hz}$: $T$ rises and THD drops.'
        ),
        components: ['T = 30 (30 dB)'],
      },
      {
        id: 'ab4-b20k',
        pageRef: 'Ex. 4.2',
        title: t('Classe B à 20 kHz', 'الصنف B عند 20 kHz', 'Class B at 20 kHz'),
        summary: t(
          '$T = 1{,}5$ : la THD monte à $0{,}73\\,\\%$, la marche de croisement réapparaît.',
          '$T = 1.5$: يصعد THD إلى $0.73\\,\\%$ وتعود درجة التقاطع للظهور.',
          '$T = 1.5$: THD climbs to $0.73\\,\\%$, the crossover step reappears.'
        ),
        howItWorks: t(
          '- Le gain de boucle a été divisé par 20 entre $1$ et $20\\,\\text{kHz}$.\n- La distorsion n’est plus divisée que par $2{,}5$.\n- Les harmoniques de $20\\,\\text{kHz}$ sont inaudibles, mais elles produisent de l’intermodulation audible avec d’autres fréquences.',
          '- قُسم كسب الحلقة على 20 بين $1$ و$20\\,\\text{kHz}$.\n- لم يعد التشويه يُقسَم إلا على $2.5$.\n- توافقيات $20\\,\\text{kHz}$ غير مسموعة لكنها تُحدث تعديلاً بينياً مسموعاً مع ترددات أخرى.',
          '- The loop gain has been divided by 20 between $1$ and $20\\,\\text{kHz}$.\n- Distortion is now divided by only $2.5$.\n- Harmonics of $20\\,\\text{kHz}$ are inaudible, but they create audible intermodulation with other frequencies.'
        ),
        components: ['T = 1,5', 'THD 0,73 %'],
      },
      {
        id: 'ab4-ab20k',
        pageRef: 'Ex. 4.3',
        title: t('Classe AB à 20 kHz', 'الصنف AB عند 20 kHz', 'Class AB at 20 kHz'),
        summary: t(
          'Même boucle faible, mais un étage bien polarisé : THD $0{,}08\\,\\%$.',
          'الحلقة الضعيفة نفسها لكن طور مستقطب جيّداً: THD ‏$0.08\\,\\%$.',
          'Same weak loop, but a well-biased stage: THD $0.08\\,\\%$.'
        ),
        howItWorks: t(
          '- Le résidu de distorsion est neuf fois plus faible qu’en classe B à la même fréquence.\n- C’est l’étage de sortie lui-même qui est linéaire : la boucle a peu à faire.\n- Morale : on soigne la polarisation **avant** de compter sur la contre-réaction.',
          '- بقايا التشويه أضعف بتسع مرّات من الصنف B عند التردد نفسه.\n- طور الخرج نفسه هو الخطي: للحلقة القليل لتفعله.\n- العبرة: نعتني بالاستقطاب **قبل** الاعتماد على التغذية العكسية.',
          '- The distortion residual is nine times lower than in class B at the same frequency.\n- The output stage itself is linear: the loop has little to do.\n- The lesson: get the bias right **before** relying on feedback.'
        ),
        components: ['I_q 50 mA', 'f 20 kHz'],
      },
    ],
    prediction: {
      question: t(
        'Pourquoi la distorsion de croisement augmente-t-elle dans l’aigu ?',
        'لماذا يزداد تشويه التقاطع في الحادّ؟',
        'Why does crossover distortion increase in the treble?'
      ),
      options: [
        t('Les transistors sont plus lents', 'الترانزستورات أبطأ', 'The transistors are slower'),
        t('Le gain de boucle baisse, la correction s’affaiblit', 'ينخفض كسب الحلقة فيضعف التصحيح', 'Loop gain falls, so correction weakens'),
        t('Le haut-parleur change d’impédance', 'تتغيّر ممانعة مكبّر الصوت', 'The speaker changes impedance'),
      ],
      correctIndex: 1,
      explanation: t(
        'La compensation du VAS fait chuter le gain de boucle de 6 dB par octave. À $20\\,\\text{kHz}$, il ne reste qu’un facteur $1 + T \\approx 2{,}5$ pour diviser la distorsion, contre $31$ à $1\\,\\text{kHz}$.',
        'يجعل تعويض VAS كسب الحلقة ينخفض 6 dB لكل أوكتاف. عند $20\\,\\text{kHz}$ لا يبقى إلا عامل $1 + T \\approx 2.5$ لقسمة التشويه، مقابل $31$ عند $1\\,\\text{kHz}$.',
        'The VAS compensation makes loop gain fall at 6 dB per octave. At $20\\,\\text{kHz}$ only a factor $1 + T \\approx 2.5$ is left to divide distortion, versus $31$ at $1\\,\\text{kHz}$.'
      ),
    },
    teacherNote: t(
      'Relier au cours d’amplificateurs opérationnels : produit gain-bande et marge de phase. Le même raisonnement s’applique ici.',
      'اربط بدرس المضخّمات العملياتية: جداء الكسب في عرض النطاق وهامش الطور. ينطبق الاستدلال نفسه هنا.',
      'Link to the op-amp lesson: gain-bandwidth product and phase margin. The same reasoning applies here.'
    ),
  },
  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'classab-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Pannes de l’étage de sortie', 'أعطال طور الخرج', 'Output Stage Faults'),
    subtitle: t(
      'Trois pannes typiques : multiplicateur de V_BE en court-circuit (son « granuleux »), multiplicateur décollé du radiateur (emballement thermique), transistor de sortie claqué (tension continue sur le haut-parleur).',
      'ثلاثة أعطال نموذجية: مضاعف V_BE في قصر (صوت «خشن»)، مضاعف منفصل عن المشتّت (انفلات حراري)، ترانزستور خرج منهار (جهد مستمر على مكبّر الصوت).',
      'Three typical faults: shorted V_BE multiplier (“grainy” sound), multiplier detached from the heatsink (thermal runaway), blown output transistor (DC on the speaker).'
    ),
    analogyTitle: t('Le thermostat posé au mauvais endroit', 'منظّم الحرارة في المكان الخطأ', 'The Thermostat in the Wrong Place'),
    analogyText: t(
      'Un thermostat posé près d’une fenêtre ouverte croit qu’il fait froid et chauffe sans fin.\n\n- Le multiplicateur de V_BE est le thermostat de l’étage de sortie.\n- Collé au radiateur, il sent la chaleur et réduit la polarisation.\n- Posé ailleurs, il ne voit rien : les transistors chauffent, conduisent plus, chauffent encore.',
      'منظّم حرارة موضوع قرب نافذة مفتوحة يظنّ أن الجوّ بارد فيسخّن بلا نهاية.\n\n- مضاعف V_BE هو منظّم حرارة طور الخرج.\n- ملتصقاً بالمشتّت يحسّ الحرارة فيخفّض الاستقطاب.\n- موضوعاً في مكان آخر لا يرى شيئاً: تسخن الترانزستورات فتوصل أكثر فتسخن أكثر.',
      'A thermostat placed by an open window thinks it is cold and heats forever.\n\n- The V_BE multiplier is the output stage’s thermostat.\n- Stuck to the heatsink, it feels the heat and reduces the bias.\n- Placed elsewhere, it sees nothing: the transistors heat, conduct more, heat more.'
    ),
    theory: [
      {
        fr: "### L’emballement thermique\nLe $V_{BE}$ d’un transistor baisse de $2{,}2\\,\\text{mV/°C}$. À tension de polarisation fixe, un étage qui chauffe conduit donc **plus**, et dissipe plus :\n\n$I_q \\uparrow \\Rightarrow P \\uparrow \\Rightarrow T \\uparrow \\Rightarrow V_{BE} \\downarrow \\Rightarrow I_q \\uparrow$.\n\nDeux défenses :\n\n- les résistances $R_E$, qui opposent une chute $I \\cdot R_E$ ;\n- le multiplicateur de V_BE **monté sur le radiateur**, dont la tension baisse avec la température.\n\n[Exemple : multiplicateur sur le circuit imprimé, loin du radiateur : $I_q$ ne se stabilise pas et dépasse plusieurs ampères.]\n\n[À retenir : le transistor de polarisation doit toucher le radiateur des transistors de sortie.]",
        ar: "### الانفلات الحراري\nينخفض $V_{BE}$ للترانزستور بمقدار $2.2\\,\\text{mV/°C}$. وبجهد استقطاب ثابت يوصل الطور الذي يسخن **أكثر** ويبدّد أكثر:\n\n$I_q \\uparrow \\Rightarrow P \\uparrow \\Rightarrow T \\uparrow \\Rightarrow V_{BE} \\downarrow \\Rightarrow I_q \\uparrow$.\n\nدفاعان:\n\n- مقاومات $R_E$ التي تعارض بهبوط $I \\cdot R_E$؛\n- مضاعف V_BE **المركّب على المشتّت** الذي ينخفض جهده مع الحرارة.\n\n[مثال : مضاعف على الدارة المطبوعة بعيداً عن المشتّت: لا يستقرّ $I_q$ ويتجاوز عدّة أمبيرات.]\n\n[للتذكّر : يجب أن يلامس ترانزستور الاستقطاب مشتّت ترانزستورات الخرج.]",
        en: "### Thermal runaway\nA transistor’s $V_{BE}$ falls by $2.2\\,\\text{mV/°C}$. At a fixed bias voltage, a stage that warms up conducts **more**, and dissipates more:\n\n$I_q \\uparrow \\Rightarrow P \\uparrow \\Rightarrow T \\uparrow \\Rightarrow V_{BE} \\downarrow \\Rightarrow I_q \\uparrow$.\n\nTwo defences:\n\n- the $R_E$ resistors, which oppose a drop $I \\cdot R_E$;\n- the V_BE multiplier **mounted on the heatsink**, whose voltage falls with temperature.\n\n[Example : multiplier on the PCB, away from the heatsink: $I_q$ does not settle and exceeds several amps.]\n\n[Key point : the bias transistor must touch the output transistors’ heatsink.]",
      },
      {
        fr: "### Diagnostiquer au voltmètre\nAmpli sous tension, **sans haut-parleur** (ou avec une résistance de charge) :\n\n1. **Tension de sortie au repos** : quelques millivolts. Plusieurs volts = transistor claqué ou paire différentielle déséquilibrée.\n2. **Tension sur une $R_E$** : $I_q \\cdot 0{,}22\\,\\Omega$, soit environ $11\\,\\text{mV}$ pour $50\\,\\text{mA}$. Zéro = classe B, polarisation absente.\n3. **Tension du multiplicateur** : $\\approx 2{,}5\\,\\text{V}$. Zéro = Q5 ou son potentiomètre en court-circuit.\n\n[À retenir : avant de rebrancher un haut-parleur, toujours vérifier la tension continue en sortie.]",
        ar: "### التشخيص بالفولتمتر\nالمضخّم تحت الجهد **دون مكبّر صوت** (أو بمقاومة حمل):\n\n1. **جهد المخرج في السكون**: بضعة ميلي فولت. عدّة فولتات = ترانزستور منهار أو زوج تفاضلي غير متوازن.\n2. **الجهد على إحدى $R_E$**: ‏$I_q \\cdot 0.22\\,\\Omega$ أي نحو $11\\,\\text{mV}$ لـ $50\\,\\text{mA}$. صفر = صنف B، الاستقطاب غائب.\n3. **جهد المضاعف**: ‏$\\approx 2.5\\,\\text{V}$. صفر = Q5 أو مقاومته المتغيّرة في قصر.\n\n[للتذكّر : قبل إعادة توصيل مكبّر الصوت تحقّق دائماً من الجهد المستمر في المخرج.]",
        en: "### Diagnosing with a voltmeter\nAmplifier powered, **without a speaker** (or with a load resistor):\n\n1. **Idle output voltage**: a few millivolts. Several volts = blown transistor or unbalanced differential pair.\n2. **Voltage across one $R_E$**: $I_q \\cdot 0.22\\,\\Omega$, about $11\\,\\text{mV}$ for $50\\,\\text{mA}$. Zero = class B, no bias.\n3. **Multiplier voltage**: $\\approx 2.5\\,\\text{V}$. Zero = Q5 or its trimmer shorted.\n\n[Key point : before reconnecting a speaker, always check the DC voltage at the output.]",
      },
    ],
    formula: '$\\Delta V_{BE} = -2{,}2\\,\\text{mV/°C} \\cdot \\Delta T \\quad \\cdot \\quad V_{RE} = I_q R_E$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ab5-bias',
        pageRef: 'Ex. 5.1',
        title: t('Multiplicateur en court-circuit', 'المضاعف في قصر', 'Shorted Multiplier'),
        summary: t(
          '$V_{bias} = 0$ : classe B « pure », THD $0{,}30\\,\\%$ à $3\\,\\text{W}$, $0\\,\\text{mV}$ sur les $R_E$.',
          '$V_{bias} = 0$: صنف B «خالص»، THD ‏$0.30\\,\\%$ عند $3\\,\\text{W}$، ‏$0\\,\\text{mV}$ على $R_E$.',
          '$V_{bias} = 0$: “pure” class B, THD $0.30\\,\\%$ at $3\\,\\text{W}$, $0\\,\\text{mV}$ across the $R_E$.'
        ),
        howItWorks: t(
          '- Les deux bases de pilotes sont au même potentiel : un trou de $\\pm 1{,}25\\,\\text{V}$ autour de zéro.\n- L’ampli fonctionne, ne chauffe presque pas au repos, mais le son est granuleux à bas volume.\n- Mesure : $0\\,\\text{V}$ entre collecteur et émetteur de Q5.',
          '- قاعدتا القائدين على الجهد نفسه: ثغرة $\\pm 1.25\\,\\text{V}$ حول الصفر.\n- يعمل المضخّم ولا يكاد يسخن في السكون، لكن الصوت خشن بالمستوى المنخفض.\n- القياس: ‏$0\\,\\text{V}$ بين مجمّع Q5 وباعثه.',
          '- Both driver bases are at the same potential: a $\\pm 1.25\\,\\text{V}$ hole around zero.\n- The amplifier works and barely warms at idle, but the sound is grainy at low volume.\n- Measurement: $0\\,\\text{V}$ between Q5’s collector and emitter.'
        ),
        components: ['Q5 BD139', 'V_bias 0 V'],
      },
      {
        id: 'ab5-thermal',
        pageRef: 'Ex. 5.2',
        title: t('Multiplicateur décollé du radiateur', 'مضاعف منفصل عن المشتّت', 'Multiplier off the Heatsink'),
        summary: t(
          'Réglé à $50\\,\\text{mA}$ à froid, $I_q$ ne se stabilise jamais : emballement thermique.',
          'مضبوط على $50\\,\\text{mA}$ بارداً، لا يستقرّ $I_q$ أبداً: انفلات حراري.',
          'Set to $50\\,\\text{mA}$ cold, $I_q$ never settles: thermal runaway.'
        ),
        howItWorks: t(
          '1. Au démarrage, $I_q = 50\\,\\text{mA}$ et $2\\,\\text{W}$ de dissipation.\n2. Le radiateur chauffe, les quatre $V_{BE}$ baissent de $4 \\times 2{,}2\\,\\text{mV/°C}$, et $V_{bias}$ ne suit pas.\n3. Chaque degré gagné augmente le courant, qui chauffe davantage : la boucle diverge et détruit les transistors de sortie.',
          '1. عند التشغيل $I_q = 50\\,\\text{mA}$ و$2\\,\\text{W}$ من التبديد.\n2. يسخن المشتّت فتنخفض جهود $V_{BE}$ الأربعة بمقدار $4 \\times 2.2\\,\\text{mV/°C}$ ولا يتبعها $V_{bias}$.\n3. كل درجة مكتسبة تزيد التيار الذي يسخّن أكثر: تتباعد الحلقة وتتلف ترانزستورات الخرج.',
          '1. At start-up $I_q = 50\\,\\text{mA}$ and $2\\,\\text{W}$ of dissipation.\n2. The heatsink warms, the four $V_{BE}$ fall by $4 \\times 2.2\\,\\text{mV/°C}$, and $V_{bias}$ does not follow.\n3. Every degree gained raises the current, which heats more: the loop diverges and destroys the output transistors.'
        ),
        components: ['R_th 2,5 °C/W', 'Emballement'],
      },
      {
        id: 'ab5-short',
        pageRef: 'Ex. 5.3',
        title: t('Q1 claqué', 'Q1 منهار', 'Q1 Blown'),
        summary: t(
          '$19{,}5\\,\\text{V}$ continus sur le haut-parleur : $2{,}4\\,\\text{A}$ et $47\\,\\text{W}$ dans la bobine.',
          '$19.5\\,\\text{V}$ مستمرّة على مكبّر الصوت: ‏$2.4\\,\\text{A}$ و$47\\,\\text{W}$ في الملف.',
          '$19.5\\,\\text{V}$ DC on the speaker: $2.4\\,\\text{A}$ and $47\\,\\text{W}$ in the voice coil.'
        ),
        howItWorks: t(
          '- Un transistor de sortie claque presque toujours en court-circuit collecteur-émetteur.\n- La membrane reste plaquée en butée, la bobine ne bouge plus et ne se refroidit plus : elle grille.\n- Un **relais de protection DC** détecte toute tension continue de plus d’un volt en sortie et débranche le haut-parleur en quelques dizaines de millisecondes.',
          '- يكاد ترانزستور الخرج ينهار دائماً بقصر بين المجمّع والباعث.\n- يبقى الغشاء ملتصقاً عند حدّه، ولا يتحرّك الملف ولا يبرد: يحترق.\n- يكشف **مرحّل حماية DC** أيّ جهد مستمر يتجاوز فولتاً في المخرج ويفصل مكبّر الصوت في بضع عشرات من الميلي ثانية.',
          '- An output transistor almost always fails as a collector-emitter short.\n- The cone stays pinned at its limit, the coil no longer moves and no longer cools: it burns.\n- A **DC protection relay** detects any DC above a volt at the output and disconnects the speaker within tens of milliseconds.'
        ),
        components: ['Q1 TIP41C', 'Relais DC'],
      },
    ],
    prediction: {
      question: t(
        'Où fixer le transistor du multiplicateur de V_BE ?',
        'أين نثبّت ترانزستور مضاعف V_BE؟',
        'Where should the V_BE multiplier transistor be mounted?'
      ),
      options: [
        t('Loin des transistors de sortie, pour qu’il reste froid', 'بعيداً عن ترانزستورات الخرج ليبقى بارداً', 'Away from the output transistors, so it stays cool'),
        t('Sur le radiateur des transistors de sortie', 'على مشتّت ترانزستورات الخرج', 'On the output transistors’ heatsink'),
        t('N’importe où, sa température n’a pas d’effet', 'في أيّ مكان، لا أثر لحرارته', 'Anywhere, its temperature has no effect'),
      ],
      correctIndex: 1,
      explanation: t(
        'Sa tension doit baisser quand les transistors de sortie chauffent, pour compenser la baisse de leurs $V_{BE}$. Il doit donc partager leur température.',
        'يجب أن ينخفض جهده حين تسخن ترانزستورات الخرج ليعوّض انخفاض $V_{BE}$ لها. فيجب أن يشاركها حرارتها.',
        'Its voltage must fall when the output transistors heat up, to compensate for the drop in their $V_{BE}$. So it must share their temperature.'
      ),
    },
    teacherNote: t(
      'Rappel de sécurité : on dépanne un ampli avec des résistances de $10\\,\\Omega$ en série dans les rails (ou une alimentation limitée en courant) pour éviter de griller les transistors neufs.',
      'تذكير بالسلامة: نصلح المضخّم بمقاومات $10\\,\\Omega$ على التوالي في الخطوط (أو بتغذية محدودة التيار) لتجنّب إحراق الترانزستورات الجديدة.',
      'Safety reminder: repair an amplifier with $10\\,\\Omega$ resistors in series with the rails (or a current-limited supply) so as not to blow the new transistors.'
    ),
  },
];
