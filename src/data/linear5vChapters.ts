import { BiText, ChapterDef } from '../types';
import { createDefaultLnParams, LnSimParams } from '../utils/linear5vPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « alimentation linéaire 220 V / 5 V ». */
export function buildLnParams(chapterId: number, exampleId?: string): LnSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<LnSimParams> = {}) => createDefaultLnParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'ln1-low') return d(ex, { vac: 195, iOut: 0.6, probe: 'ac' });
      if (ex === 'ln1-high') return d(ex, { vac: 245, iOut: 0.5, probe: 'ac' });
      return d('ln1-nom', { vac: 220, iOut: 0.5, probe: 'ac' });
    case 2:
      if (ex === 'ln2-light') return d(ex, { iOut: 0.1, probe: 'rect' });
      if (ex === 'ln2-heavy') return d(ex, { iOut: 1.0, c1: 1000e-6, probe: 'rect' });
      return d('ln2-bridge', { iOut: 0.5, probe: 'rect' });
    case 3:
      if (ex === 'ln3-small') return d(ex, { c1: 470e-6, iOut: 0.7, probe: 'rect' });
      if (ex === 'ln3-big') return d(ex, { c1: 4700e-6, iOut: 0.7, probe: 'rect' });
      return d('ln3-ripple', { c1: 2200e-6, iOut: 0.5, probe: 'rect' });
    case 4:
      if (ex === 'ln4-1a') return d(ex, { iOut: 1.0, rth: 12, probe: 'thermal' });
      if (ex === 'ln4-drop') return d(ex, { vac: 195, c1: 470e-6, iOut: 0.9, probe: 'reg' });
      return d('ln4-heat', { iOut: 0.6, rth: 18, probe: 'thermal' });
    case 5:
      if (ex === 'ln5-dry') return d(ex, { fault: 'c1-dry', iOut: 0.5, probe: 'reg' });
      if (ex === 'ln5-hot') return d(ex, { fault: 'no-heatsink', iOut: 0.45, probe: 'thermal' });
      return d('ln5-diode', { fault: 'diode-open', iOut: 0.65, probe: 'rect' });
    default:
      return d('ln1-nom', { probe: 'ac' });
  }
}

const VARS = [
  { symbol: '$V_p, V_s$', meaning: t('Tensions efficaces primaire et secondaire', 'الجهدان الفعّالان الابتدائي والثانوي', 'Primary and secondary RMS voltages'), unit: '$\\text{V}$' },
  { symbol: '$V_F$', meaning: t('Chute directe d’une diode silicium 1N4007', 'هبوط الجهد الأمامي لدايود سيليكون 1N4007', 'Forward drop of a 1N4007 silicon diode'), unit: '$0{,}7\\,\\text{V}$' },
  { symbol: '$C_1, f$', meaning: t('Capacité de filtrage et fréquence de recharge', 'سعة الترشيح وتردّد إعادة الشحن', 'Filter capacitance and recharge frequency'), unit: '$\\mu\\text{F}$, $50/100\\,\\text{Hz}$' },
  { symbol: '$V_{do}$', meaning: t('Tension minimale entrée-sortie du LM7805 (dropout)', 'أقل فرق جهد دخل-خرج لـ LM7805', 'LM7805 minimum input-output drop (dropout)'), unit: '$2{,}0\\,\\text{V}$' },
  { symbol: '$R_{th,JA}$', meaning: t('Résistance thermique jonction-ambiant', 'المقاومة الحرارية بين الوصلة والمحيط', 'Junction-to-ambient thermal resistance'), unit: '$\\text{K/W}$' },
];

export const LN_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Le transformateur 50 Hz
  {
    id: 1,
    slug: 'linear-transformer',
    pageRef: 'Cas 1 · Transformateur',
    title: t('Abaisser et isoler le 220 V~ avec un transformateur 50 Hz', 'خفض وعزل 220 V~ بمحوّل 50 Hz', 'Stepping Down & Isolating 220 V~ with a 50 Hz Transformer'),
    subtitle: t(
      'Avant de fabriquer du $5\\,\\text{V}$ continu, il faut d’abord ramener le secteur $220\\,\\text{V}\\sim$ à environ $9\\,\\text{V}\\sim$ tout en isolant galvaniquement l’utilisateur.',
      'قبل توليد جهد $5\\,\\text{V}$ مستمر، يجب أوّلاً خفض شبكة $220\\,\\text{V}\\sim$ إلى نحو $9\\,\\text{V}\\sim$ مع عزل المستخدم غلفانياً.',
      'Before producing $5\\,\\text{V}$ DC, the $220\\,\\text{V}\\sim$ mains must be stepped down to about $9\\,\\text{V}\\sim$ while galvanically isolating the user.'
    ),
    analogyTitle: t('La boîte de vitesses électrique', 'علبة السرعات الكهربائية', 'The Electrical Gearbox'),
    analogyText: t(
      'Un transformateur se comporte comme un réducteur à engrenages.\n\n- Il divise la tension par le rapport de spires $n = N_p / N_s$ et multiplie le courant disponible dans la même proportion.\n- Aucun fil ne relie le primaire au secondaire : l’énergie traverse le noyau de fer feuilleté uniquement par le champ magnétique.',
      'يعمل المحوّل مثل مخفّض سرعة بالتروس.\n\n- يقسم الجهد على نسبة اللفّات $n = N_p / N_s$ ويضاعف التيار المتاح بالنسبة نفسها.\n- لا يربط أي سلك الابتدائي بالثانوي: تعبر الطاقة القلب الحديدي المصفّح عبر المجال المغناطيسي فقط.',
      'A transformer behaves like a mechanical gear reducer.\n\n- It divides voltage by the turns ratio $n = N_p / N_s$ and multiplies available current by the same factor.\n- No wire links primary to secondary: energy crosses the laminated iron core purely via the magnetic field.'
    ),
    theory: [
      {
        fr: "### Rapport de transformation et tension crête\nPour une entrée $220\\,\\text{V}\\sim$, notre bobinage secondaire compte $n \\approx 21{,}8$ fois moins de spires :\n\n$V_s = \\dfrac{V_p}{n} \\approx 10{,}1\\,\\text{V}\\sim \\quad \\text{et} \\quad V_{s,\\text{crête}} = V_s\\sqrt{2} \\approx 14{,}3\\,\\text{V}$\n\n- En charge nominale ($1\\,\\text{A}$ DC), les pertes cuivre de la résistance $R_{sec} \\approx 0{,}75\\,\\Omega$ font chuter la tension efficace vers $9\\,\\text{V}\\sim$.\n- Le fusible `F1` (T250 mA) protège contre le court-circuit et la varistance `RV1` écrête les surtensions réseau.\n\n[À retenir : le voltmètre mesure la valeur efficace, mais le condensateur se charge jusqu’à la valeur crête.]",
        ar: "### نسبة التحويل وجهد الذروة\nعند دخل $220\\,\\text{V}\\sim$ يضمّ الملف الثانوي عدداً أقل من اللفّات بنحو $n \\approx 21.8$:\n\n$V_s = \\dfrac{V_p}{n} \\approx 10.1\\,\\text{V}\\sim \\quad \\text{و} \\quad V_{s,\\text{peak}} = V_s\\sqrt{2} \\approx 14.3\\,\\text{V}$\n\n- عند الحمل الاسمي ($1\\,\\text{A}$ مستمر) تُهبط مقاومة النحاس $R_{sec} \\approx 0.75\\,\\Omega$ الجهد الفعّال نحو $9\\,\\text{V}\\sim$.\n- يحمي المصهر `F1` من القصر وتحدّ المقاومة المتغيّرة `RV1` من ارتفاعات الشبكة المفاجئة.\n\n[للتذكّر : يقيس الفولتمتر القيمة الفعّالة، لكن المكثّف يُشحن حتى قيمة الذروة.]",
        en: "### Turns ratio and peak voltage\nFor a $220\\,\\text{V}\\sim$ input, the secondary winding has $n \\approx 21.8$ times fewer turns:\n\n$V_s = \\dfrac{V_p}{n} \\approx 10.1\\,\\text{V}\\sim \\quad \\text{and} \\quad V_{s,\\text{pk}} = V_s\\sqrt{2} \\approx 14.3\\,\\text{V}$\n\n- Under full load ($1\\,\\text{A}$ DC), winding resistance $R_{sec} \\approx 0.75\\,\\Omega$ pulls the RMS secondary voltage down to about $9\\,\\text{V}\\sim$.\n- Fuse `F1` (T250 mA) clears short circuits and varistor `RV1` clamps mains surges.\n\n[Key point : a multimeter reads RMS, whereas the reservoir capacitor charges toward peak voltage.]",
      },
      {
        fr: "### Pourquoi un transformateur 50 Hz est-il lourd ?\nÀ la basse fréquence du secteur ($50\\,\\text{Hz}$), chaque demi-période dure $10\\,\\text{ms}$ : le noyau doit stocker un flux magnétique important sans saturer.\n\n- Plus la fréquence est basse, plus la section de fer doit être grande (et donc lourde).\n- En contrepartie, le circuit est ultra simple, silencieux électromagnétiquement (zéro parasite haute fréquence) et très robuste.\n\n[À retenir : c’est la raison pour laquelle les chargeurs modernes préfèrent le découpage à 50–100 kHz dès qu’on cherche la compacité.]",
        ar: "### لماذا يكون محوّل 50 Hz ثقيلاً؟\nعند تردّد الشبكة المنخفض ($50\\,\\text{Hz}$) تدوم كل نصف دورة $10\\,\\text{ms}$: يجب أن يختزن القلب فيضاً مغناطيسياً كبيراً دون تشبّع.\n\n- كلّما انخفض التردّد وجب أن تكبر مساحة مقطع الحديد (فيزداد الوزن).\n- بالمقابل، الدارة بسيطة جداً وهادئة كهرومغناطيسياً (دون تشويش عالي التردّد) ومتينة للغاية.\n\n[للتذكّر : لهذا تفضّل الشواحن الحديثة التقطيع عند 50–100 kHz حين نبحث عن صغر الحجم.]",
        en: "### Why is a 50 Hz transformer heavy?\nAt the low mains frequency ($50\\,\\text{Hz}$), each half-cycle lasts $10\\,\\text{ms}$: the iron core must carry significant magnetic flux without saturating.\n\n- Lower frequency demands a larger core cross-section (and therefore more iron and copper).\n- In return, the circuit is dead simple, electromagnetically quiet (no high-frequency noise) and very rugged.\n\n[Key point : that is why modern phone chargers switch at 50–100 kHz to stay compact.]",
      },
    ],
    formula: '$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}, \\qquad V_{s,\\text{crête}} = V_s\\sqrt{2}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ln1-nom',
        pageRef: 'Ex. 1.1',
        title: t('Réseau nominal 220 V~ → 10,1 V~', 'شبكة اسمية 220 V~ ← 10,1 V~', 'Nominal 220 V~ → 10.1 V~'),
        summary: t('À $220\\,\\text{V}\\sim$, le secondaire fournit une sinusoïde de $14{,}3\\,\\text{V}$ crête parfaitement en phase.', 'عند $220\\,\\text{V}\\sim$ يعطي الثانوي موجة جيبية بذروة $14.3\\,\\text{V}$.', 'At $220\\,\\text{V}\\sim$, the secondary delivers a $14.3\\,\\text{V}$ peak sine wave.'),
        howItWorks: t('1. Comparez la trace bleue ($v_{sec}$) et la trace orange pointillée ($v_{pri}/20$).\n2. Les deux sinusoïdes franchissent zéro ensemble toutes les $10\\,\\text{ms}$.\n3. L’isolement galvanique protège le côté basse tension.', '1. قارنوا المنحنى الأزرق ($v_{sec}$) بالبرتقالي المنقّط ($v_{pri}/20$).\n2. تعبر الموجتان الصفر معاً كل $10\\,\\text{ms}$.\n3. يحمي العزل الغلفاني جهة الجهد المنخفض.', '1. Compare the blue trace ($v_{sec}$) with the dashed orange trace ($v_{pri}/20$).\n2. Both waves cross zero together every $10\\,\\text{ms}$.\n3. Galvanic isolation protects the low-voltage side.'),
        components: ['TR1 220V/9V', 'F1 T250mA', 'RV1 275V'],
      },
      {
        id: 'ln1-low',
        pageRef: 'Ex. 1.2',
        title: t('Sous-tension réseau 195 V~', 'انخفاض جهد الشبكة 195 V~', 'Low mains 195 V~'),
        summary: t('Si le secteur chute à $195\\,\\text{V}\\sim$, la tension crête secondaire tombe à $12{,}7\\,\\text{V}$ : la marge du LM7805 rétrécit vite.', 'إذا هبطت الشبكة إلى $195\\,\\text{V}\\sim$ تهبط ذروة الثانوي إلى $12.7\\,\\text{V}$ ويضيق هامش LM7805.', 'If mains dips to $195\\,\\text{V}\\sim$, secondary peak drops to $12.7\\,\\text{V}$, squeezing LM7805 headroom.'),
        howItWorks: t('1. L’amplitude du secondaire diminue proportionnellement ($-11\\,\\%$).\n2. Basculez sur « Entrée / Sortie 7805 » pour vérifier la marge au-dessus de $7\\,\\text{V}$.', '1. ينخفض مطال الثانوي بنفس النسبة ($-11\\,\\%$).\n2. انتقلوا إلى «دخل/خرج 7805» لفحص الهامش فوق $7\\,\\text{V}$.', '1. Secondary amplitude drops proportionally ($-11\\,\\%$).\n2. Switch to “7805 in/out” to check headroom above $7\\,\\text{V}$.'),
        components: ['TR1 220V/9V'],
      },
      {
        id: 'ln1-high',
        pageRef: 'Ex. 1.3',
        title: t('Surtension réseau 245 V~', 'ارتفاع جهد الشبكة 245 V~', 'High mains 245 V~'),
        summary: t('À $245\\,\\text{V}\\sim$, la crête atteint $15{,}9\\,\\text{V}$ : le régulateur ne manque pas de marge… mais chauffe nettement plus.', 'عند $245\\,\\text{V}\\sim$ تصل الذروة إلى $15.9\\,\\text{V}$: لا ينقص المنظّم هامش… لكنه يسخن أكثر.', 'At $245\\,\\text{V}\\sim$, peak hits $15.9\\,\\text{V}$: plenty of headroom… but noticeably more heat.'),
        howItWorks: t('1. La tension `V_C1` monte d’environ $+1{,}6\\,\\text{V}$.\n2. Tout cet excédent est transformé en chaleur dans le LM7805.', '1. يرتفع جهد `V_C1` بنحو $+1.6\\,\\text{V}$.\n2. يتحوّل كل هذا الفائض إلى حرارة داخل LM7805.', '1. `V_C1` climbs by roughly $+1.6\\,\\text{V}$.\n2. All that extra voltage turns straight into heat in the LM7805.'),
        components: ['TR1 220V/9V', 'LM7805'],
      },
    ],
    prediction: {
      question: t(
        'Un transformateur fournit $9\\,\\text{V}\\sim$ efficaces. Quelle sera approximativement la tension continue crête après redressement par un pont de 4 diodes silicium ?',
        'يعطي محوّل $9\\,\\text{V}\\sim$ فعّالة. ما جهد الذروة المستمر تقريباً بعد قنطرة من 4 دايودات سيليكون؟',
        'A transformer outputs $9\\,\\text{V}\\sim$ RMS. Roughly what peak DC voltage appears after a 4-diode silicon bridge?'
      ),
      options: [
        t('≈ 9,0 V', '≈ 9,0 V', '≈ 9.0 V'),
        t('≈ 11,3 V (9·√2 − 1,4 V)', '≈ 11,3 V ‏(9·√2 − 1,4 V)', '≈ 11.3 V (9·√2 − 1.4 V)'),
        t('≈ 18,0 V', '≈ 18,0 V', '≈ 18.0 V'),
      ],
      correctIndex: 1,
      explanation: t(
        'La valeur crête vaut $9\\sqrt{2} \\approx 12{,}7\\,\\text{V}$, moins deux diodes en série ($2 \\times 0{,}7 = 1{,}4\\,\\text{V}$), soit $\\approx 11{,}3\\,\\text{V}$.',
        'قيمة الذروة تساوي $9\\sqrt{2} \\approx 12.7\\,\\text{V}$ ناقص دايودين على التسلسل ($1.4\\,\\text{V}$)، أي $\\approx 11.3\\,\\text{V}$.',
        'Peak voltage is $9\\sqrt{2} \\approx 12.7\\,\\text{V}$ minus two series diode drops ($1.4\\,\\text{V}$), leaving $\\approx 11.3\\,\\text{V}$.'
      ),
    },
    teacherNote: t(
      'Insister sur la différence entre tension efficace (lue au multimètre) et tension crête (qui charge réellement le condensateur). C’est la première source d’erreur lors du dimensionnement d’un transformateur 9 V ou 12 V.',
      'التأكيد على الفرق بين الجهد الفعّال (على الملتيمتر) وجهد الذروة (الذي يشحن المكثّف فعلياً).',
      'Emphasize RMS vs peak voltage — the number-one pitfall when choosing a 9 V or 12 V transformer.'
    ),
  },

  // ------------------------------------------------------------------ 2 · Le pont de diodes
  {
    id: 2,
    slug: 'linear-bridge',
    pageRef: 'Cas 2 · Pont redresseur',
    title: t('Le pont de diodes : redressement double alternance à 100 Hz', 'قنطرة الدايودات: تقويم ثنائي الطور 100 Hz', 'Bridge Rectifier: Full-Wave 100 Hz Rectification'),
    subtitle: t(
      'Les 4 diodes 1N4007 (`BR1`) retournent l’alternance négative pour ne fournir qu’une seule polarité au condensateur réservoir.',
      'تعكس الدايودات الأربعة 1N4007 (`BR1`) النوبة السالبة لتعطي قطبية واحدة فقط للمكثّف الخزّان.',
      'The four 1N4007 diodes (`BR1`) flip the negative half-cycle so the reservoir capacitor always sees one polarity.'
    ),
    analogyTitle: t('Quatre clapets anti-retour', 'أربعة صمّامات لا رجعية', 'Four One-Way Valves'),
    analogyText: t(
      'Imaginez un piston qui pousse puis tire l’eau dans un tuyau.\n\n- Grâce à quatre clapets disposés en losange, l’eau ressort toujours par le même tube vers le réservoir.\n- À chaque demi-tour, deux clapets s’ouvrent simultanément : chacun prélève un petit « péage » de $0{,}7\\,\\text{V}$, soit $1{,}4\\,\\text{V}$ perdus.',
      'تخيّل مكبساً يدفع الماء ثم يسحبه في أنبوب.\n\n- بفضل أربعة صمّامات على شكل معيّن، يخرج الماء دائماً من نفس الأنبوب نحو الخزّان.\n- في كل نصف دورة ينفتح صمّامان معاً: يأخذ كل واحد «رسماً» قدره $0.7\\,\\text{V}$ أي $1.4\\,\\text{V}$ ضائعة.',
      'Picture a piston pushing and pulling water in a pipe.\n\n- Four check valves in a diamond force the flow to always exit through the same pipe into the tank.\n- Each half-cycle two valves open in series, each charging a $0.7\\,\\text{V}$ toll ($1.4\\,\\text{V}$ total).'
    ),
    theory: [
      {
        fr: "### Pourquoi 100 Hz à partir d’un secteur 50 Hz ?\nChaque période de $20\\,\\text{ms}$ contient deux bosses (une positive, une négative).\n\n- Le pont retourne la bosse négative : le condensateur reçoit désormais une impulsion toutes les **$10\\,\\text{ms}$**, soit $f_{redr} = 2 \\times 50 = 100\\,\\text{Hz}$.\n- Les diodes ne conduisent que pendant un bref instant près du sommet de chaque bosse, avec un courant de crête $I_{crête}$ bien supérieur au courant moyen DC.",
        ar: "### لماذا 100 Hz انطلاقاً من شبكة 50 Hz؟\nتحوي كل دورة من $20\\,\\text{ms}$ قمتين (موجبة وسالبة).\n\n- تقلب القنطرة النوبة السالبة: يتلقّى المكثّف نبضة كل **$10\\,\\text{ms}$** أي $f_{redr} = 100\\,\\text{Hz}$.\n- توصل الدايودات للحظة قصيرة فقط قرب ذروة كل موجة بتيار ذروة أعلى بكثير من التيار المستمر المتوسط.",
        en: "### Why 100 Hz from a 50 Hz mains?\nEvery $20\\,\\text{ms}$ cycle holds two humps (positive and negative).\n\n- The bridge flips the negative hump: the capacitor is now topped up every **$10\\,\\text{ms}$** ($f_{rect} = 100\\,\\text{Hz}$).\n- The diodes conduct only briefly near each peak, carrying pulse currents much higher than the average DC load.",
      },
      {
        fr: "### Pertes dans le pont\nPuisque deux diodes conduisent toujours en série :\n\n$P_{pont} \\approx 2\\,V_F \\cdot I_{moy} \\approx 1{,}4\\,\\text{V} \\times I_{out}$\n\n- À $1\\,\\text{A}$, le pont dissipe déjà $\\approx 1{,}4\\,\\text{W}$ en pure chaleur.\n- Des diodes Schottky abaisseraient $V_F$ vers $0{,}45\\,\\text{V}$ et gagneraient $0{,}5\\,\\text{V}$ de marge utile.",
        ar: "### الضياعات في القنطرة\nلأن دايودين يوصلان دائماً على التسلسل:\n\n$P_{bridge} \\approx 2\\,V_F \\cdot I_{avg} \\approx 1.4\\,\\text{V} \\times I_{out}$\n\n- عند $1\\,\\text{A}$ تبدّد القنطرة نحو $1.4\\,\\text{W}$ حرارة.\n- تخفّض دايودات شوتكي $V_F$ إلى نحو $0.45\\,\\text{V}$ فتكسب $0.5\\,\\text{V}$ هامشاً إضافياً.",
        en: "### Bridge dissipation\nBecause two diodes always conduct in series:\n\n$P_{bridge} \\approx 2\\,V_F \\cdot I_{avg} \\approx 1.4\\,\\text{V} \\times I_{out}$\n\n- At $1\\,\\text{A}$, the bridge alone burns about $1.4\\,\\text{W}$ of heat.\n- Schottky diodes would cut $V_F$ to $\\approx 0.45\\,\\text{V}$, gaining $0.5\\,\\text{V}$ of precious headroom.",
      },
    ],
    formula: '$f_{redr} = 2\\,f_{secteur} = 100\\,\\text{Hz}, \\qquad P_{pont} \\approx 2\\,V_F\\,I_{out}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ln2-bridge',
        pageRef: 'Ex. 2.1',
        title: t('Double alternance 100 Hz à 0,5 A', 'تقويم ثنائي الطور 100 Hz عند 0,5 A', '100 Hz full-wave at 0.5 A'),
        summary: t('Observez la trace grise (redressée nue) et la trace bleue (maintenue haute par `C1`).', 'لاحظوا المنحنى الرمادي (مقوّم خام) والأزرق (مرفوع بواسطة `C1`).', 'Compare the grey rectified trace with the blue voltage held up by `C1`.'),
        howItWorks: t('1. Chaque crête recharge `C1` toutes les $10\\,\\text{ms}$.\n2. Entre deux crêtes, les diodes sont bloquées et `C1` alimente seul le LM7805.', '1. تعيد كل قمة شحن `C1` كل $10\\,\\text{ms}$.\n2. بين قمتين تنقطع الدايودات ويغذّي `C1` وحده LM7805.', '1. Each peak recharges `C1` every $10\\,\\text{ms}$.\n2. Between peaks, the diodes block and `C1` feeds the LM7805 alone.'),
        components: ['BR1 4×1N4007', 'C1 2200 µF'],
      },
      {
        id: 'ln2-light',
        pageRef: 'Ex. 2.2',
        title: t('Faible charge 0,1 A : quasi plat', 'حمل خفيف 0,1 A: شبه مسطّح', 'Light load 0.1 A: nearly flat'),
        summary: t('À $0{,}1\\,\\text{A}$, `C1` ne perd presque rien entre deux recharges : `V_C1` reste proche de la crête à vide.', 'عند $0.1\\,\\text{A}$ لا يفقد `C1` تقريباً شيئاً بين شحنتين.', 'At $0.1\\,\\text{A}$, `C1` barely sags between recharge pulses.'),
        howItWorks: t('1. La tension moyenne monte vers $12{,}7\\,\\text{V}$.\n2. L’ondulation $\\Delta V$ tombe sous $0{,}5\\,\\text{V}$.', '1. يرتفع متوسط الجهد نحو $12.7\\,\\text{V}$.\n2. يهبط التموّج $\\Delta V$ دون $0.5\\,\\text{V}$.', '1. Average voltage rises near $12.7\\,\\text{V}$.\n2. Ripple $\\Delta V$ falls under $0.5\\,\\text{V}$.'),
        components: ['BR1', 'C1'],
      },
      {
        id: 'ln2-heavy',
        pageRef: 'Ex. 2.3',
        title: t('Forte charge 1,0 A (C₁ = 1000 µF)', 'حمل قوي 1,0 A (C₁ = 1000 µF)', 'Heavy load 1.0 A (C₁ = 1000 µF)'),
        summary: t('À plein courant, la résistance série du transformateur et la décharge creusent fortement la tension.', 'عند التيار الكامل تخفض مقاومة المحوّل والتفريغ الجهد بشدّة.', 'At full load, winding resistance and discharge pull the rail deeply down.'),
        howItWorks: t('1. La crête effective baisse à cause de $R_{sec}$.\n2. L’ondulation dépasse $5\\,\\text{V}$ : passez à « Entrée / Sortie 7805 » pour voir le décrochage !', '1. تنخفض الذروة بسبب $R_{sec}$.\n2. يتجاوز التموّج $5\\,\\text{V}$: انظروا الخرج على «دخل/خرج 7805».', '1. Effective peak sags due to $R_{sec}$.\n2. Ripple passes $5\\,\\text{V}$: check “7805 in/out” to see dropout!'),
        components: ['BR1', 'C1 1000 µF'],
      },
    ],
    prediction: {
      question: t('Quel est l’intervalle entre deux recharges de `C1` avec un pont complet sur le secteur 50 Hz ?', 'كم الفاصل الزمني بين شحنتين لـ `C1` مع قنطرة كاملة على 50 Hz؟', 'How often is `C1` recharged with a full-wave bridge on 50 Hz mains?'),
      options: [t('Toutes les 20 ms', 'كل 20 ms', 'Every 20 ms'), t('Toutes les 10 ms', 'كل 10 ms', 'Every 10 ms'), t('Toutes les 5 ms', 'كل 5 ms', 'Every 5 ms')],
      correctIndex: 1,
      explanation: t('Le redressement double alternance double la fréquence à $100\\,\\text{Hz}$, soit une période de $1/100 = 10\\,\\text{ms}$.', 'يضاعف التقويم ثنائي الطور التردّد إلى $100\\,\\text{Hz}$ أي كل $10\\,\\text{ms}$.', 'Full-wave rectification doubles frequency to $100\\,\\text{Hz}$, i.e. every $10\\,\\text{ms}$.'),
    },
    teacherNote: t('Faire remarquer sur le schéma que deux diodes opposées conduisent ensemble sur l’alternance positive, puis les deux autres sur l’alternance négative.', 'لفت النظر إلى أن دايودين متقابلين يوصلان معاً في كل نصف دورة.', 'Point out that diagonally opposite diode pairs alternate every half-cycle.'),
  },

  // ------------------------------------------------------------------ 3 · Condensateur et ondulation
  {
    id: 3,
    slug: 'linear-ripple',
    pageRef: 'Cas 3 · Filtrage C₁',
    title: t('Dimensionner le condensateur réservoir C₁ et l’ondulation ΔV', 'تحديد المكثّف الخزّان C₁ والتموّج ΔV', 'Sizing Reservoir Capacitor C₁ and Ripple ΔV'),
    subtitle: t(
      'Le condensateur `C1` stocke de l’énergie à chaque crête pour combler les creux de $10\\,\\text{ms}$. Plus il est grand, plus l’ondulation diminue.',
      'يخزّن `C1` الطاقة عند كل قمة ليملأ الفراغات البالغة $10\\,\\text{ms}$. كلّما كبرت سعته قلّ التموّج.',
      '`C1` stores charge at every peak to bridge the $10\\,\\text{ms}$ gaps. Larger capacitance means lower ripple.'
    ),
    analogyTitle: t('Le château d’eau entre deux livraisons', 'خزّان المياه بين كل شحنتين', 'The Water Tower Between Deliveries'),
    analogyText: t(
      'Le pont remplit le château d’eau toutes les $10\\,\\text{ms}$ ; la charge y puise en continu.\n\n- Un petit réservoir se vide vite : son niveau plonge entre deux remplissages.\n- Un grand réservoir (`2200 µF` ou `4700 µF`) reste presque plein, mais réclame une forte impulsion de courant au remplissage.',
      'تملأ القنطرة الخزّان كل $10\\,\\text{ms}$ بينما يسحب الحمل باستمرار.\n\n- الخزّان الصغير يفرغ بسرعة فيهبط مستواه.\n- الخزّان الكبير (`2200 µF` أو `4700 µF`) يبقى شبه ممتلئ.',
      'The bridge tops up the tower every $10\\,\\text{ms}$ while the load drains it continuously.\n\n- A small tank drains far between refills.\n- A large tank (`2200 µF` or `4700 µF`) stays nearly full, drawing sharper refill pulses.'
    ),
    theory: [
      {
        fr: "### La règle d’atelier ΔV ≈ I / (f · C)\nEn première approximation, pendant la décharge à courant constant $I$ :\n\n$\\Delta V \\approx \\dfrac{I}{f_{redr} \\cdot C_1}$\n\n- À $100\\,\\text{Hz}$, pour $I = 1\\,\\text{A}$ et $\\Delta V = 2\\,\\text{V}$ : $C_1 \\approx \\frac{1}{100 \\times 2} = 5000\\,\\mu\\text{F}$ (en pratique $2200\\,\\mu\\text{F}$ donne environ $4\\,\\text{V}$).\n- Règle empirique courante : **2200 µF par ampère** en double alternance 50 Hz.",
        ar: "### القاعدة العملية ΔV ≈ I / (f · C)\nكتقريب أوّل أثناء التفريغ بتيار ثابت $I$:\n\n$\\Delta V \\approx \\dfrac{I}{f_{rect} \\cdot C_1}$\n\n- عند $100\\,\\text{Hz}$ و$I = 1\\,\\text{A}$ وتموّج $2\\,\\text{V}$ نحتاج نحو $5000\\,\\mu\\text{F}$.\n- قاعدة الورشة الشائعة: **2200 µF لكل أمبير**.",
        en: "### Workshop rule ΔV ≈ I / (f · C)\nTo first order during constant-current discharge:\n\n$\\Delta V \\approx \\dfrac{I}{f_{rect} \\cdot C_1}$\n\n- At $100\\,\\text{Hz}$, $I = 1\\,\\text{A}$ and $\\Delta V = 2\\,\\text{V}$: $C_1 \\approx 5000\\,\\mu\\text{F}$.\n- Common thumb rule: **2200 µF per amp** on 50 Hz full-wave.",
      },
      {
        fr: "### Le critère absolu : V_min ≥ 7,0 V\nLe régulateur LM7805 ne sait réguler $5{,}00\\,\\text{V}$ que tant que son entrée dépasse $V_{out} + V_{do} = 7{,}0\\,\\text{V}$.\n\n- Ce n’est pas la moyenne `V_C1` qui compte, mais le **creux le plus bas** `V_min` !\n- Dès que `V_min < 7,0 V`, la sortie s’effondre en créneaux de ronflement à $100\\,\\text{Hz}$.",
        ar: "### الشرط الحاسم: V_min ≥ 7,0 V\nلا ينظّم LM7805 عند $5.00\\,\\text{V}$ إلا طالما بقي دخله فوق $7.0\\,\\text{V}$.\n\n- العبرة ليست بالمتوسط بل بـ **أدنى قاع** `V_min`.\n- إذا هبط عن $7.0\\,\\text{V}$ ظهر تموّج $100\\,\\text{Hz}$ على الخرج.",
        en: "### The hard rule: V_min ≥ 7.0 V\nThe LM7805 only holds $5.00\\,\\text{V}$ while its input stays above $V_{out} + V_{do} = 7.0\\,\\text{V}$.\n\n- What matters is not average `V_C1`, but the **lowest trough** `V_min`!\n- Once `V_min < 7.0 V`, $100\\,\\text{Hz}$ hum punches straight through to the output.",
      },
    ],
    formula: '$\\Delta V \\approx \\dfrac{I}{f_{redr}\\,C_1}, \\qquad V_{min} \\ge V_{out} + V_{do} = 7{,}0\\,\\text{V}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ln3-ripple',
        pageRef: 'Ex. 3.1',
        title: t('Référence 2200 µF à 0,5 A', 'المرجع 2200 µF عند 0,5 A', 'Baseline 2200 µF at 0.5 A'),
        summary: t('Ondulation confortable sous $2\\,\\text{V}$ : le creux `V_min` reste largement au-dessus du seuil rouge $7\\,\\text{V}$.', 'تموّج مريح دون $2\\,\\text{V}$ ويبقى القاع فوق خط $7\\,\\text{V}$.', 'Comfortable ripple under $2\\,\\text{V}$: `V_min` stays safely above the red $7\\,\\text{V}$ line.'),
        howItWorks: t('1. Comparez la valeur simulée $\\Delta V$ à la formule $\\Delta V \\approx I / (f \\cdot C_1)$ dans le rapport de calcul.\n2. Vérifiez la marge de dropout positive.', '1. قارنوا التموّج المحاكى بالصيغة التقريبية في التقرير.\n2. تحقّقوا من هامش الهبوط الموجب.', '1. Compare simulated $\\Delta V$ against $I / (f \\cdot C_1)$ in the calculation report.\n2. Confirm positive dropout margin.'),
        components: ['C1 2200 µF / 25 V'],
      },
      {
        id: 'ln3-small',
        pageRef: 'Ex. 3.2',
        title: t('C₁ trop petit : 470 µF à 0,7 A', 'C₁ صغير جداً: 470 µF عند 0,7 A', 'C₁ too small: 470 µF at 0.7 A'),
        summary: t('Avec $470\\,\\mu\\text{F}$ seulement, la tension plonge sous $7\\,\\text{V}$ à chaque demi-période !', 'مع $470\\,\\mu\\text{F}$ فقط يهبط الجهد تحت $7\\,\\text{V}$ في كل نصف دورة!', 'With only $470\\,\\mu\\text{F}$, the rail dips below $7\\,\\text{V}$ every half-cycle!'),
        howItWorks: t('1. Regardez les creux passer sous la ligne rouge pointillée $7\\,\\text{V}$.\n2. Passez sur « Entrée / Sortie 7805 » pour voir les encoches sur le $5\\,\\text{V}$.', '1. لاحظوا عبور القيعان للخط الأحمر $7\\,\\text{V}$.\n2. انتقلوا إلى «دخل/خرج 7805» لمشاهدة هبوط $5\\,\\text{V}$.', '1. Watch the troughs cross the dashed red $7\\,\\text{V}$ line.\n2. Switch to “7805 in/out” to see the notches on $5\\,\\text{V}$.'),
        components: ['C1 470 µF'],
      },
      {
        id: 'ln3-big',
        pageRef: 'Ex. 3.3',
        title: t('Sur-filtrage 4700 µF à 0,7 A', 'ترشيح قوي 4700 µF عند 0,7 A', 'Strong filtering 4700 µF at 0.7 A'),
        summary: t('Doubler la capacité divise presque l’ondulation par deux et restaure la marge au-dessus de $7\\,\\text{V}$.', 'مضاعفة السعة تخفّض التموّج تقريباً إلى النصف.', 'Doubling capacitance nearly halves ripple and restores margin above $7\\,\\text{V}$.'),
        howItWorks: t('1. L’ondulation devient très douce.\n2. Le revers : la tension moyenne `V_C1` est un peu plus haute, donc le LM7805 dissipe légèrement plus.', '1. يصبح التموّج ناعماً جداً.\n2. بالمقابل يرتفع متوسط `V_C1` قليلاً فتزيد حرارة LM7805.', '1. Ripple becomes very smooth.\n2. Trade-off: average `V_C1` rises slightly, adding a bit of heat in the LM7805.'),
        components: ['C1 4700 µF / 25 V'],
      },
    ],
    prediction: {
      question: t('En double alternance 100 Hz, si on double la capacité `C1` à courant constant, que devient l’ondulation $\\Delta V$ ?', 'إذا ضاعفنا سعة `C1` بثبات التيار، ماذا يحدث للتموّج $\\Delta V$؟', 'In 100 Hz full-wave mode, if `C1` is doubled at constant load, what happens to ripple $\\Delta V$?'),
      options: [t('Elle double', 'يتضاعف', 'It doubles'), t('Elle est divisée par 2', 'يُقسم على 2', 'It halves'), t('Elle ne change pas', 'لا يتغيّر', 'It stays the same')],
      correctIndex: 1,
      explanation: t('Comme $\\Delta V \\approx I / (f \\cdot C_1)$, l’ondulation est inversement proportionnelle à $C_1$.', 'بما أن $\\Delta V \\approx I / (f \\cdot C_1)$ فالتموّج يتناسب عكسياً مع $C_1$.', 'Since $\\Delta V \\approx I / (f \\cdot C_1)$, ripple is inversely proportional to $C_1$.'),
    },
    teacherNote: t('Faire comparer le condensateur chimique de 25 V (réservoir basse fréquence) avec le céramique `C2 = 100 nF` placé au ras du LM7805 (stabilité haute fréquence).', 'المقارنة بين المكثّف الكيميائي الخزّان والمكثّف الخزفي الصغير 100 nF لاستقرار المنظّم.', 'Contrast the bulky 25 V electrolytic tank with the tiny 100 nF ceramic bypass right at the LM7805 pins.'),
  },

  // ------------------------------------------------------------------ 4 · LM7805, chaleur et rendement
  {
    id: 4,
    slug: 'linear-thermal',
    pageRef: 'Cas 4 · LM7805 & chaleur',
    title: t('Le régulateur linéaire LM7805 : chaleur et rendement', 'المنظّم الخطي LM7805: الحرارة والمردود', 'The LM7805 Linear Regulator: Heat & Efficiency'),
    subtitle: t(
      'Un régulateur linéaire maintient $5{,}00\\,\\text{V}$ en « brûlant » tout l’excédent de tension en chaleur. Le radiateur décide du courant maximal réel.',
      'يحافظ المنظّم الخطي على $5.00\\,\\text{V}$ بحرق فائض الجهد كحرارة. المبدّد هو الذي يقرّر التيار الأقصى الحقيقي.',
      'A linear regulator holds $5.00\\,\\text{V}$ by burning off every excess volt as heat. The heatsink dictates real-world current capacity.'
    ),
    analogyTitle: t('Le robinet qui freine l’eau', 'الصنبور الذي يخنق الماء', 'The Throttling Valve'),
    analogyText: t(
      'Le LM7805 agit comme une résistance variable automatique.\n\n- Si l’entrée est à $11\\,\\text{V}$ et la sortie à $5\\,\\text{V}$, il absorbe $6\\,\\text{V}$ en permanence.\n- Le même courant $I$ traverse l’entrée et la sortie : la puissance perdue vaut donc $P = (V_{in} - 5) \\times I$. Plus on part de haut, plus on chauffe !',
      'يعمل LM7805 كمقاومة متغيّرة آلية.\n\n- إذا كان الدخل $11\\,\\text{V}$ والخرج $5\\,\\text{V}$ يستهلك $6\\,\\text{V}$ باستمرار.\n- القدرة المبدّدة هي $P = (V_{in} - 5) \\times I$.',
      'The LM7805 behaves like a self-adjusting resistor.\n\n- With $11\\,\\text{V}$ in and $5\\,\\text{V}$ out, it drops $6\\,\\text{V}$ continuously.\n- Same current enters and leaves, so waste heat is $P = (V_{in} - 5) \\times I$.'
    ),
    theory: [
      {
        fr: "### Puissance dissipée et température de jonction\nLa température interne de la puce silicium vaut :\n\n$P_{7805} = (V_{in,moy} - 5)\\,I_{out} + V_{in,moy}\\,I_q, \\qquad T_j = T_a + P_{7805} \\cdot R_{th,JA}$\n\n- Sans radiateur ($R_{th,JA} = 65\\,\\text{K/W}$), dès $1{,}5\\,\\text{W}$ perdus ($\approx 0{,}25\\,\\text{A}$), la puce dépasse $120\\,°\\text{C}$ !\n- Avec un bon radiateur ($10\\,\\text{–}\\,15\\,\\text{K/W}$), on tient $1\\,\\text{A}$ en sécurité.",
        ar: "### القدرة المبدّدة وحرارة الوصلة\nحرارة رقاقة السيليكون الداخلية:\n\n$P_{7805} = (V_{in,avg} - 5)\\,I_{out} + V_{in,avg}\\,I_q, \\qquad T_j = T_a + P_{7805} \\cdot R_{th,JA}$\n\n- دون مبدّد ($65\\,\\text{K/W}$) تتجاوز الرقاقة $120\\,°\\text{C}$ عند تيار صغير.\n- مع مبدّد جيّد ($10\\text{–}15\\,\\text{K/W}$) يتحمّل $1\\,\\text{A}$ بأمان.",
        en: "### Dissipation and junction temperature\nThe silicon die temperature follows:\n\n$P_{7805} = (V_{in,avg} - 5)\\,I_{out} + V_{in,avg}\\,I_q, \\qquad T_j = T_a + P_{7805} \\cdot R_{th,JA}$\n\n- Bare TO-220 ($65\\,\\text{K/W}$) exceeds $120\\,°\\text{C}$ with barely $1.5\\,\\text{W}$ (~$0.25\\,\\text{A}$).\n- With a proper heatsink ($10\\text{–}15\\,\\text{K/W}$), $1\\,\\text{A}$ runs safely.",
      },
      {
        fr: "### Pourquoi le rendement plafonne vers 30–45 % ?\nLe seul étage LM7805 a un rendement maximal égal à $\\eta_{reg} = V_{out} / V_{in,moy} \\approx 5 / 11 \\approx 45\\,\\%$.\n\n- Si l’on ajoute les pertes du pont ($1{,}4\\,\\text{V}$) et celles du transformateur, le rendement global tombe vers **$30\\text{–}\\,40\\,\\%$**.\n- En contrepartie, la sortie $5{,}00\\,\\text{V}$ est exceptionnellement propre (idéale pour l’audio et les mesures analogiques).",
        ar: "### لماذا لا يتجاوز المردود 30–45 %؟\nمردود مرحلة LM7805 وحدها هو $V_{out}/V_{in,avg} \\approx 45\\,\\%$.\n\n- مع ضياعات القنطرة والمحوّل يصبح المردود الإجمالي **$30\\text{–}40\\,\\%$**.\n- بالمقابل يكون الخرج $5.00\\,\\text{V}$ نظيفاً جداً.",
        en: "### Why efficiency caps around 30–45%\nThe regulator stage alone tops out at $\\eta_{reg} = V_{out} / V_{in,avg} \\approx 5 / 11 \\approx 45\\,\\%$.\n\n- Including bridge and transformer losses puts overall efficiency around **$30\\text{–}40\\,\\%$**.\n- In exchange, the $5.00\\,\\text{V}$ rail is extraordinarily quiet and ripple-free.",
      },
    ],
    formula: '$P_{7805} = (V_{in,moy} - 5)\\,I_{out}, \\qquad T_j = T_a + P_{7805}\\,R_{th,JA}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ln4-heat',
        pageRef: 'Ex. 4.1',
        title: t('Courbe thermique à R_th = 18 K/W', 'المنحنى الحراري عند R_th = 18 K/W', 'Thermal curve at R_th = 18 K/W'),
        summary: t('Suivez la montée de $T_j$ (orange) en fonction du courant jusqu’à la limite rouge $125\\,°\\text{C}$.', 'تابعوا ارتفاع $T_j$ بدلالة التيار حتى حد $125\\,°\\text{C}$.', 'Watch $T_j$ (orange) climb with load current toward the red $125\\,°\\text{C}$ ceiling.'),
        howItWorks: t('1. À $0{,}6\\,\\text{A}$, le boîtier reste tiède-chaud (~$90\\,°\\text{C}$ jonction).\n2. Glissez le curseur `I_out` vers $1{,}0\\,\\text{A}$ pour voir le point de bascule thermique.', '1. عند $0.6\\,\\text{A}$ تبقى الوصلة قرابة $90\\,°\\text{C}$.\n2. حرّكوا `I_out` نحو $1.0\\,\\text{A}$ لملاحظة الحماية.', '1. At $0.6\\,\\text{A}$, junction stays around $90\\,°\\text{C}$.\n2. Slide `I_out` toward $1.0\\,\\text{A}$ to trigger protection.'),
        components: ['LM7805', 'Radiateur 18 K/W'],
      },
      {
        id: 'ln4-1a',
        pageRef: 'Ex. 4.2',
        title: t('Plein courant 1,0 A : gros radiateur requis', 'تيار كامل 1,0 A: يلزم مبدّد كبير', 'Full 1.0 A load: larger heatsink needed'),
        summary: t('Avec $R_{th} = 12\\,\\text{K/W}$, le LM7805 tient $1\\,\\text{A}$ tout en dissipant près de $5\\,\\text{W}$.', 'مع $R_{th} = 12\\,\\text{K/W}$ يتحمّل LM7805 تيار $1\\,\\text{A}$ مبدّداً نحو $5\\,\\text{W}$.', 'At $R_{th} = 12\\,\\text{K/W}$, the LM7805 sustains $1\\,\\text{A}$ while burning nearly $5\\,\\text{W}$.'),
        howItWorks: t('1. La courbe orange reste sous les $125\\,°\\text{C}$ à $1{,}0\\,\\text{A}$.\n2. Comparez avec `R_th = 65 K/W` pour mesurer l’impact décisif de l’aluminium.', '1. يبقى المنحنى تحت $125\\,°\\text{C}$ عند $1.0\\,\\text{A}$.\n2. قارنوه بـ $65\\,\\text{K/W}$.', '1. The orange curve stays under $125\\,°\\text{C}$ at $1.0\\,\\text{A}$.\n2. Compare with $65\\,\\text{K/W}$ to see how much aluminum helps.'),
        components: ['LM7805', 'Radiateur 12 K/W'],
      },
      {
        id: 'ln4-drop',
        pageRef: 'Ex. 4.3',
        title: t('Décrochage (195 V~, C₁ = 470 µF)', 'هبوط التنظيم (195 V~، C₁ = 470 µF)', 'Dropout (195 V~, C₁ = 470 µF)'),
        summary: t('Quand `V_in` descend sous $7\\,\\text{V}$, le LM7805 ne peut plus compenser : la sortie chute avec les creux.', 'حين ينزل `V_in` دون $7\\,\\text{V}$ يهبط الخرج مع القيعان.', 'When `V_in` drops under $7\\,\\text{V}$, the LM7805 loses regulation and follows the troughs.'),
        howItWorks: t('1. Observez les encoches vertes sur la trace `V_out (5 V)` alignées sur les creux orange sous $7\\,\\text{V}$.\n2. Un régulateur LDO ($V_{do} = 0{,}5\\,\\text{V}$) sauverait la situation.', '1. لاحظوا هبوط المنحنى الأخضر حين ينزل البرتقالي دون $7\\,\\text{V}$.\n2. منظّم LDO ينقذ الموقف.', '1. See green dips on `V_out (5 V)` matching every orange trough below $7\\,\\text{V}$.\n2. An LDO regulator ($V_{do} = 0.5\\,\\text{V}$) would solve this.'),
        components: ['LM7805', 'C1 470 µF'],
      },
    ],
    prediction: {
      question: t('Un LM7805 reçoit $11\\,\\text{V}$ DC et alimente une charge de $5\\,\\text{V}$ / $1\\,\\text{A}$. Quelle puissance transforme-t-il en chaleur ?', 'يتلقّى LM7805 جهداً $11\\,\\text{V}$ ويغذّي حملاً $5\\,\\text{V}/1\\,\\text{A}$. كم يبدّد حرارة؟', 'An LM7805 gets $11\\,\\text{V}$ DC and feeds $5\\,\\text{V}$ at $1\\,\\text{A}$. How much heat does it dissipate?'),
      options: [t('≈ 1 W', '≈ 1 W', '≈ 1 W'), t('≈ 6 W', '≈ 6 W', '≈ 6 W'), t('≈ 11 W', '≈ 11 W', '≈ 11 W')],
      correctIndex: 1,
      explanation: t('$P = (11 - 5) \\times 1 = 6\\,\\text{W}$ — plus que la puissance utile fournie à la charge ($5\\,\\text{W}$) !', '$P = (11 - 5) \\times 1 = 6\\,\\text{W}$ — أكثر من قدرة الحمل ($5\\,\\text{W}$)!', '$P = (11 - 5) \\times 1 = 6\\,\\text{W}$ — more than the $5\\,\\text{W}$ delivered to the load!'),
    },
    teacherNote: t('Faire comparer le rendement (~35 %) avec une alimentation à découpage buck (85–92 %) pour relier ce cas pratique au chapitre SMPS.', 'مقارنة المردود (~35 %) مع مغذّيات التقطيع (~90 %) لربط هذا الدرس بوحدة SMPS.', 'Contrast ~35% efficiency with a switching buck (~90%) to tie directly into the SMPS case.'),
  },

  // ------------------------------------------------------------------ 5 · Diagnostic de pannes
  {
    id: 5,
    slug: 'linear-faults',
    pageRef: 'Cas 5 · Dépannage',
    title: t('Diagnostiquer les 3 pannes classiques d’une alimentation linéaire', 'تشخيص الأعطال الثلاثة الكلاسيكية للتغذية الخطية', 'Troubleshooting the 3 Classic Linear Supply Faults'),
    subtitle: t(
      'Sur l’établi, presque toutes les pannes d’un bloc 220 V / 5 V laissent une signature immédiate à l’oscilloscope : fréquence du ronflement, profondeur des creux ou coupure thermique.',
      'على طاولة الفحص تترك معظم أعطال 220 V / 5 V بصمة واضحة على راسم الإشارة.',
      'On the workbench, nearly every 220 V / 5 V fault leaves an unmistakable scope signature: ripple frequency, trough depth, or thermal cycling.'
    ),
    analogyTitle: t('Lire le pouls du 5 V', 'قراءة نبض الـ 5 V', 'Reading the 5 V Pulse'),
    analogyText: t(
      'Le rythme du défaut trahit aussitôt le coupable.\n\n- **50 Hz** : une seule alternance passe → diode du pont coupée.\n- **100 Hz profond** : les deux alternances passent mais rien ne stocke → `C1` sec.\n- **Coupures lentes ON/OFF** : le régulateur étouffe → radiateur absent ou pâte sèche.',
      'إيقاع العطل يكشف المذنب فوراً:\n\n- **50 Hz**: دايود مقطوع.\n- **100 Hz عميق**: مكثّف `C1` جاف.\n- **انقطاع متكرّر**: مبدّد غائب.',
      'The rhythm of the fault immediately names the culprit:\n\n- **50 Hz**: one half-cycle missing → open bridge diode.\n- **Deep 100 Hz**: both humps arrive but nothing stores energy → dry `C1`.\n- **Slow ON/OFF cycling**: regulator overheating → missing heatsink.'
    ),
    theory: [
      {
        fr: "### Méthode de contrôle rapide (hors tension puis sous tension)\n1. **Fusible `F1` et enroulements `TR1`** à l’ohmmètre (continuité primaire/secondaire, isolement infini entre les deux).\n2. **Pont `BR1`** en mode test diode ($0{,}5\\text{–}\\,0{,}7\\,\\text{V}$ par jonction dans un sens, `OL` dans l’autre).\n3. **Tension `V_C1`** en DC puis en AC (mode couplage AC) : un `ΔV` anormalement grand ou à $50\\,\\text{Hz}$ signe `C1` ou `BR1`.\n4. **Test thermique** du LM7805 : une coupure qui revient après quelques secondes de charge trahit une surchauffe.",
        ar: "### منهج الفحص السريع\n1. فحص `F1` وملفات `TR1` بالأوممتر.\n2. فحص قنطرة `BR1` بوضع الدايود.\n3. قياس `V_C1` مستمر ثم متناوب لرصد التموّج.\n4. اختبار حرارة LM7805 عند التحميل.",
        en: "### Fast bench checklist\n1. Check `F1` and `TR1` windings with an ohmmeter (and infinite primary-secondary isolation).\n2. Test `BR1` in diode mode ($0.5\\text{–}0.7\\,\\text{V}$ forward, `OL` reverse).\n3. Measure `V_C1` in DC then AC coupling: excessive ripple or $50\\,\\text{Hz}$ points to `C1` or `BR1`.\n4. Watch LM7805 heat: dropouts after a few seconds mean thermal trip.",
      },
      {
        fr: "### Attention à l’ESR d’un condensateur vieilli\nUn électrolytique sec garde parfois une capacité apparente mesurée au petit testeur, mais son ESR grimpe de $0{,}15\\,\\Omega$ à plusieurs ohms.\n\n- Sous courant de charge, chaque impulsion de diode crée une chute $I \\cdot ESR$ supplémentaire.\n- On le repère aussi à l’œil (sommet bombé, électrolyte séché) et à l’ESR-mètre.",
        ar: "### انتبه إلى ESR المكثّف القديم\nقد يبدو المكثّف الجاف سليماً ظاهرياً لكن مقاومته الداخلية ESR تقفز إلى عدّة أومات.\n\n- يظهر أحياناً بانتفاخ الغطاء العلوي ويُكشف بجهاز قياس ESR.",
        en: "### Watch out for aged-capacitor ESR\nA dried-out electrolytic can fool a cheap tester while its ESR climbs from $0.15\\,\\Omega$ to several ohms.\n\n- Under load, diode pulses create extra $I \\cdot ESR$ drops.\n- Look for a domed top or confirm with an ESR meter.",
      },
    ],
    formula: '$f_{ronflement} = 50\\,\\text{Hz} \\Rightarrow \\text{BR1}, \\qquad 100\\,\\text{Hz} \\Rightarrow C_1, \\qquad T_j > 125\\,°\\text{C} \\Rightarrow \\text{Radiateur}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'ln5-diode',
        pageRef: 'Ex. 5.1',
        title: t('Panne 1 : diode du pont coupée (50 Hz)', 'العطل 1: دايود مقطوع (50 Hz)', 'Fault 1: open bridge diode (50 Hz)'),
        summary: t('Une bosse sur deux disparaît : `C1` doit tenir $20\\,\\text{ms}$ au lieu de $10\\,\\text{ms}$ et l’ondulation double.', 'تختفي موجة من كل اثنتين فيتضاعف التموّج.', 'Every other hump vanishes: `C1` holds up for $20\\,\\text{ms}$ instead of $10\\,\\text{ms}$, doubling ripple.'),
        howItWorks: t('1. Comptez seulement **2 crêtes** sur $40\\,\\text{ms}$ au lieu de 4 !\n2. La tension plonge sous $7\\,\\text{V}$ : le $5\\,\\text{V}$ ronfle à $50\\,\\text{Hz}$.', '1. عدّوا **قمتين فقط** خلال $40\\,\\text{ms}$ بدل 4!\n2. يهبط الجهد تحت $7\\,\\text{V}$.', '1. Count only **2 peaks** across $40\\,\\text{ms}$ instead of 4!\n2. The rail dips under $7\\,\\text{V}$, putting $50\\,\\text{Hz}$ hum on $5\\,\\text{V}$.'),
        components: ['BR1 (1N4007 coupée)'],
      },
      {
        id: 'ln5-dry',
        pageRef: 'Ex. 5.2',
        title: t('Panne 2 : condensateur C₁ sec', 'العطل 2: مكثّف C₁ جاف', 'Fault 2: dried-out C₁ capacitor'),
        summary: t('Capacité tombée à $20\\,\\mu\\text{F}$ et ESR à $4{,}5\\,\\Omega$ : la tension s’effondre presque jusqu’à zéro à $100\\,\\text{Hz}$.', 'سعة $20\\,\\mu\\text{F}$ وESR ‏$4.5\\,\\Omega$: ينهار الجهد عند $100\\,\\text{Hz}$.', 'Capacity down to $20\\,\\mu\\text{F}$ and $4.5\\,\\Omega$ ESR: voltage collapses nearly to zero at $100\\,\\text{Hz}$.'),
        howItWorks: t('1. La sortie verte `V_out (5 V)` tombe à $0\\,\\text{V}$ 100 fois par seconde !\n2. Un multimètre DC affiche une moyenne trompeuse (~$3\\,\\text{V}$), d’où l’intérêt de l’oscilloscope.', '1. يهبط الخرج الأخضر إلى الصفر 100 مرة بالثانية!\n2. يعرض الفولتمتر متوسطاً مضلّلاً (~$3\\,\\text{V}$).', '1. Green `V_out (5 V)` drops to zero 100 times per second!\n2. A DC meter shows a misleading average (~$3\\,\\text{V}$), proving why the scope matters.'),
        components: ['C1 2200 µF (sec)'],
      },
      {
        id: 'ln5-hot',
        pageRef: 'Ex. 5.3',
        title: t('Panne 3 : radiateur absent', 'العطل 3: المبدّد الحراري غائب', 'Fault 3: missing heatsink'),
        summary: t('Avec $R_{th} = 65\\,\\text{K/W}$, le LM7805 s’enflamme thermiquement dès $0{,}35\\,\\text{A}$ et hache sa sortie.', 'عند $R_{th} = 65\\,\\text{K/W}$ يتوقّف LM7805 حرارياً عند $0.35\\,\\text{A}$.', 'At $R_{th} = 65\\,\\text{K/W}$, the LM7805 trips thermally past $0.35\\,\\text{A}$ and chops its output.'),
        howItWorks: t('1. Sur la courbe thermique, la droite orange franchit $125\\,°\\text{C}$ très tôt.\n2. Passez sur « Entrée / Sortie 7805 » pour voir les coupures cycliques du $5\\,\\text{V}$.', '1. يعبر المنحنى البرتقالي حد $125\\,°\\text{C}$ مبكراً.\n2. انظروا التقطيع الدوري على «دخل/خرج 7805».', '1. On the thermal sweep, orange crosses $125\\,°\\text{C}$ early.\n2. Switch to “7805 in/out” to see the protection cycling.'),
        components: ['LM7805 (nu)'],
      },
    ],
    prediction: {
      question: t('À l’oscilloscope sur `C1`, vous observez une ondulation géante de **50 Hz** (et non 100 Hz). Quel composant suspectez-vous en premier ?', 'ترون على راسم الإشارة تموّجاً كبيراً بتردّد **50 Hz** (وليس 100 Hz). من المتّهم الأوّل؟', 'On the scope at `C1`, you see huge **50 Hz** ripple (not 100 Hz). Which part do you suspect first?'),
      options: [t('Le condensateur C₁ sec', 'المكثّف C₁ الجاف', 'Dried-out C₁'), t('Une diode du pont BR₁ coupée', 'أحد دايودات القنطرة BR₁ مقطوع', 'One open diode in BR₁'), t('La LED témoin D_led', 'مصباح LED', 'Indicator LED')],
      correctIndex: 1,
      explanation: t('Un condensateur `C1` sec laisse toujours une ondulation à $100\\,\\text{Hz}$. La disparition d’une alternance sur deux ($50\\,\\text{Hz}$) signe une diode coupée dans `BR1`.', 'المكثّف الجاف يعطي تموّجاً عند $100\\,\\text{Hz}$. أما اختفاء نصف دورة ($50\\,\\text{Hz}$) فيشير إلى دايود مقطوع.', 'A dry `C1` still ripples at $100\\,\\text{Hz}$. Missing every second hump ($50\\,\\text{Hz}$) indicates an open diode in `BR1`.'),
    },
    teacherNote: t('Faire tester les trois pannes dans la liste déroulante du banc sans regarder le nom, comme une épreuve de diagnostic pratique.', 'إخفاء اسم العطل وجعل الطلاب يميّزون بين الثلاثة عبر راسم الإشارة.', 'Hide the fault selector label and let students identify all three faults purely from the scope trace.'),
  },
];
