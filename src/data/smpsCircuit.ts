// Cas pratique SMPS : fiches des composants et parcours en 8 étapes.
// Contenu adapté du dépôt « smps-interactif » (FR), traduit en AR / EN et recoupé avec le modèle physique.
import { BiText } from '../types';
import { SmpsProbe } from '../utils/smpsPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type SmpsSide = 'hv' | 'lv' | 'iso';

export interface SmpsComp {
  name: BiText;
  side: SmpsSide;
  role: BiText;
  ana: BiText;
  det: BiText;
}

export type SmpsCompId =
  | 'ACIN' | 'F1' | 'BR' | 'C2' | 'R3' | 'R4' | 'T2' | 'T1' | 'C3' | 'R2' | 'AUX' | 'D6' | 'R5' | 'C4' | 'D5' | 'R6' | 'R1' | 'C1'
  | 'TR1' | 'D7' | 'D8' | 'C6' | 'C7' | 'OUT1' | 'OUT2' | 'R7' | 'R9' | 'R8' | 'C5' | 'U1' | 'OK1';

export const SMPS_COMPS: Record<SmpsCompId, SmpsComp> = {
  ACIN: {
    name: t('AC_IN – Entrée secteur', 'AC_IN – مدخل الشبكة', 'AC_IN – Mains input'),
    side: 'hv',
    role: t(
      'Le courant arrive de la prise : 230 V alternatifs, 50 Hz. La tension change de sens 100 fois par seconde et monte jusqu’à ±325 V en crête (230 × √2).',
      'يصل التيار من المقبس: 230 V متناوبة بتردد 50 Hz. يتغيّر اتجاه الجهد 100 مرة في الثانية ويصعد حتى ±325 V في الذروة (230 × √2).',
      'Current arrives from the socket: 230 V AC, 50 Hz. The voltage changes direction 100 times a second and peaks at ±325 V (230 × √2).'
    ),
    ana: t(
      'Une balançoire qui va et vient : l’énergie est là, mais elle change sans cesse de sens. L’électronique a besoin d’une tension fixe.',
      'أرجوحة تذهب وتعود: الطاقة موجودة لكنها تغيّر اتجاهها باستمرار. والإلكترونيات تحتاج جهداً ثابتاً.',
      'A swing going back and forth: the energy is there, but it keeps changing direction. Electronics need a steady voltage.'
    ),
    det: t('230 V est la valeur efficace. La crête vaut 230 × 1,414 ≈ 325 V.', '230 V هي القيمة الفعّالة. والذروة 230 × 1.414 ≈ 325 V.', '230 V is the RMS value. The peak is 230 × 1.414 ≈ 325 V.'),
  },
  F1: {
    name: t('F1 – Fusible', 'F1 – المصهر', 'F1 – Fuse'),
    side: 'hv',
    role: t(
      'Protection. Si un composant claque (T2 en court-circuit, par exemple), le courant devient énorme : le fil du fusible fond et coupe tout avant l’incendie.',
      'حماية. إذا انهار مكوّن (T2 في قصر مثلاً) يصبح التيار هائلاً: يذوب سلك المصهر ويقطع كل شيء قبل الحريق.',
      'Protection. If a part fails (T2 shorted, for example), the current becomes huge: the fuse wire melts and cuts everything before a fire.'
    ),
    ana: t('Le maillon faible volontaire d’une chaîne : il casse en premier pour sauver le reste.', 'الحلقة الضعيفة المقصودة في السلسلة: تنكسر أولاً لتنقذ الباقي.', 'The deliberate weak link of a chain: it breaks first to save the rest.'),
    det: t(
      'Un fusible fondu signale presque toujours une autre panne (pont, C2, T2). Le remplacer sans chercher la cause : le neuf fond aussitôt. Typique : T1A ou T2A temporisé, 250 V.',
      'المصهر المحترق يدلّ دائماً تقريباً على عطل آخر (الجسر، C2، T2). استبداله دون البحث عن السبب: يحترق الجديد فوراً. نموذجياً: T1A أو T2A بطيء، 250 V.',
      'A blown fuse almost always points to another fault (bridge, C2, T2). Replace it without finding the cause and the new one blows at once. Typical: T1A or T2A slow-blow, 250 V.'
    ),
  },
  BR: {
    name: t('D1 à D4 – Pont de diodes (Graetz)', 'D1 إلى D4 – جسر الصمامات (غريتز)', 'D1 to D4 – Diode bridge (Graetz)'),
    side: 'hv',
    role: t(
      'Il transforme l’alternatif en tension toujours positive. À chaque alternance, deux diodes conduisent et aiguillent le courant dans le même sens.',
      'يحوّل المتناوب إلى جهد موجب دائماً. في كل نصف موجة يوصل صمامان ويوجّهان التيار في الاتجاه نفسه.',
      'It turns AC into an always-positive voltage. On each half-cycle, two diodes conduct and steer the current the same way.'
    ),
    ana: t('Un rond-point à sens unique : d’où que viennent les voitures, elles ressortent par la même sortie.', 'دوّار باتجاه واحد: من أين أتت السيارات، تخرج من المخرج نفسه.', 'A one-way roundabout: wherever the cars come from, they leave by the same exit.'),
    det: t(
      'Sortie en « bosses » à 100 Hz (double alternance). Chaque diode tient typiquement 1000 V (1N4007). On perd 2 × V_F ≈ 1,8 V.',
      'مخرج على شكل «حدبات» بتردد 100 Hz (تقويم موجة كاملة). كل صمام يتحمّل عادة 1000 V (1N4007). نفقد 2 × V_F ≈ 1.8 V.',
      'Output in 100 Hz “bumps” (full-wave). Each diode typically withstands 1000 V (1N4007). We lose 2 × V_F ≈ 1.8 V.'
    ),
  },
  C2: {
    name: t('C2 – Condensateur réservoir', 'C2 – مكثّف الخزّان', 'C2 – Reservoir capacitor'),
    side: 'hv',
    role: t(
      'Il se charge au sommet de chaque bosse (≈ 325 V) et se décharge un peu entre deux. On obtient une tension presque continue : le rail haute tension.',
      'يشحن عند قمة كل حدبة (≈ 325 V) ويفرغ قليلاً بين حدبتين. نحصل على جهد شبه مستمر: خط الجهد العالي.',
      'It charges at the top of each bump (≈ 325 V) and discharges a little in between. The result is an almost-DC voltage: the high-voltage rail.'
    ),
    ana: t('Un château d’eau : rempli par à-coups, il distribue un débit régulier.', 'خزّان ماء علوي: يمتلئ على دفعات ويوزّع تدفقاً منتظماً.', 'A water tower: filled in bursts, it delivers a steady flow.'),
    det: t(
      'Électrolytique 400 V (ici 22 µF). Ondulation ΔV ≈ I / (2·f·C). DANGER : il peut rester chargé longtemps après débranchement. Asséché, il fait chuter le rail et chauffer T2.',
      'كهروكيميائي 400 V (هنا 22 µF). التموّج ΔV ≈ I / (2·f·C). خطر: قد يبقى مشحوناً مدة طويلة بعد الفصل. وإذا جفّ ينخفض الخط ويسخن T2.',
      '400 V electrolytic (here 22 µF). Ripple ΔV ≈ I / (2·f·C). DANGER: it can stay charged long after unplugging. Dried out, it drops the rail and heats T2.'
    ),
  },
  R3: {
    name: t('R3 – Résistance de démarrage', 'R3 – مقاومة الإقلاع', 'R3 – Start-up resistor'),
    side: 'hv',
    role: t('Avec R4, elle envoie un tout petit courant du rail HV vers la base de T2 : c’est ce qui lance la première oscillation.', 'مع R4 ترسل تياراً صغيراً جداً من خط الجهد العالي إلى قاعدة T2: هذا ما يطلق أول اهتزاز.', 'With R4, it sends a tiny current from the HV rail into T2’s base: this starts the first oscillation.'),
    ana: t('Le petit coup de pouce qui fait partir la balançoire.', 'الدفعة الصغيرة التي تُطلق الأرجوحة.', 'The little push that starts the swing.'),
    det: t('Deux résistances en série (R3 + R4) se partagent les ≈ 325 V : une seule résistance 1/4 W ne tient en général que 200 à 250 V.', 'مقاومتان على التوالي (R3 + R4) تتقاسمان ≈ 325 V: مقاومة واحدة 1/4 W لا تتحمّل عادة إلا 200 إلى 250 V.', 'Two resistors in series (R3 + R4) share the ≈ 325 V: a single 1/4 W resistor is usually rated only 200 to 250 V.'),
  },
  R4: {
    name: t('R4 – Résistance de démarrage', 'R4 – مقاومة الإقلاع', 'R4 – Start-up resistor'),
    side: 'hv',
    role: t('En série avec R3, elle fournit le courant de démarrage à la base de T2.', 'على التوالي مع R3 تقدّم تيار الإقلاع لقاعدة T2.', 'In series with R3, it supplies T2’s start-up base current.'),
    ana: t('La deuxième moitié du « démarreur ».', 'النصف الثاني من «المُقلِع».', 'The second half of the “starter”.'),
    det: t('Panne classique : R3 ou R4 ouverte. L’alimentation ne démarre pas du tout, alors que tout le reste est bon. Mesure : quelques centaines de kΩ chacune.', 'عطل شائع: R3 أو R4 مفتوحة. لا تُقلع التغذية إطلاقاً رغم سلامة الباقي. القياس: بضع مئات kΩ لكل منهما.', 'Classic fault: R3 or R4 open. The supply does not start at all, although everything else is fine. Measure: a few hundred kΩ each.'),
  },
  T2: {
    name: t('T2 – Transistor de découpage', 'T2 – ترانزستور التقطيع', 'T2 – Switching transistor'),
    side: 'hv',
    role: t(
      'C’est lui qui découpe. Il ferme et ouvre le primaire de TR1 des dizaines de milliers de fois par seconde. Fermé : le courant monte et l’énergie s’accumule dans TR1. Ouvert : l’énergie part vers le secondaire.',
      'هو الذي يقطّع. يغلق ويفتح ابتدائي TR1 عشرات آلاف المرات في الثانية. مغلقاً: يصعد التيار وتتراكم الطاقة في TR1. مفتوحاً: تنتقل الطاقة إلى الثانوي.',
      'It does the chopping. It closes and opens TR1’s primary tens of thousands of times a second. Closed: the current ramps up and energy builds in TR1. Open: the energy goes to the secondary.'
    ),
    ana: t('Un robinet qu’on ouvre en grand puis qu’on ferme d’un coup, très vite. Jamais à moitié !', 'صنبور نفتحه كاملاً ثم نغلقه دفعة واحدة، بسرعة كبيرة. لا نصف فتح أبداً!', 'A tap opened fully then shut at once, very fast. Never half-way!'),
    det: t(
      'Commutation : saturé (V ≈ 0) ou bloqué (I ≈ 0), donc peu de pertes. NPN haute tension MJE13003 (V_CEV 700 V, 1,5 A). Il doit tenir V_bus + V_OR + le pic de fuite. Équivalents : 13003, KSE13003 ; plus robuste : MJE13005.',
      'تبديل: مشبَّع (V ≈ 0) أو محجوب (I ≈ 0)، لذا ضياعات قليلة. NPN جهد عالٍ MJE13003 (V_CEV 700 V، 1.5 A). يجب أن يتحمّل V_bus + V_OR + ذروة التسرّب. المكافئات: 13003، KSE13003؛ أمتن: MJE13005.',
      'Switching: saturated (V ≈ 0) or off (I ≈ 0), so low losses. High-voltage NPN MJE13003 (V_CEV 700 V, 1.5 A). It must withstand V_bus + V_OR + the leakage spike. Equivalents: 13003, KSE13003; sturdier: MJE13005.'
    ),
  },
  T1: {
    name: t('T1 – Transistor de contrôle', 'T1 – ترانزستور التحكم', 'T1 – Control transistor'),
    side: 'hv',
    role: t(
      'Il ne fait PAS passer la puissance. Quand il conduit, il « vole » le courant de base de T2 et le bloque plus tôt : moins d’énergie par cycle, sortie plus basse. Il est commandé par OK1.',
      'لا يمرّر القدرة. حين يوصل «يسرق» تيار قاعدة T2 ويحجبه أبكر: طاقة أقل في كل دورة ومخرج أدنى. يتحكّم فيه OK1.',
      'It does NOT carry the power. When it conducts, it “steals” T2’s base current and turns it off earlier: less energy per cycle, lower output. It is driven by OK1.'
    ),
    ana: t('La main qui referme le robinet plus tôt quand le verre est presque plein.', 'اليد التي تغلق الصنبور أبكر حين يكاد الكأس يمتلئ.', 'The hand that closes the tap earlier when the glass is almost full.'),
    det: t('Petit NPN (2SC945, BC547, S9014). Seul T2 commute la puissance : T1 est la pédale de frein.', 'NPN صغير (2SC945، BC547، S9014). وحده T2 يبدّل القدرة: T1 هو دوّاسة الكبح.', 'Small NPN (2SC945, BC547, S9014). Only T2 switches the power: T1 is the brake pedal.'),
  },
  C3: {
    name: t('C3 – Condensateur de réaction', 'C3 – مكثّف التغذية الراجعة', 'C3 – Feedback capacitor'),
    side: 'hv',
    role: t(
      'Avec R2, il renvoie la tension de l’enroulement auxiliaire vers la base de T2. Quand T2 commence à conduire, ce retour le pousse à conduire davantage ; en fin de cycle il s’inverse et bloque T2 d’un coup. Le circuit oscille tout seul.',
      'مع R2 يعيد جهد الملف المساعد إلى قاعدة T2. حين يبدأ T2 بالتوصيل يدفعه هذا الرجوع إلى توصيل أكبر؛ وفي نهاية الدورة ينعكس فيحجب T2 دفعة واحدة. فتهتزّ الدارة وحدها.',
      'With R2, it feeds the auxiliary-winding voltage back to T2’s base. When T2 starts conducting, this feedback pushes it to conduct harder; at the end of the cycle it reverses and snaps T2 off. The circuit oscillates on its own.'
    ),
    ana: t('Pousser la balançoire exactement au bon moment pour qu’elle continue toute seule.', 'دفع الأرجوحة في اللحظة المناسبة تماماً كي تستمر وحدها.', 'Pushing the swing at exactly the right moment so it keeps going by itself.'),
    det: t('Réaction positive. Ce montage s’appelle RCC (Ringing Choke Converter) : un flyback auto-oscillant sans circuit de commande. C3 ne laisse passer que les variations.', 'تغذية راجعة موجبة. يسمّى هذا التركيب RCC (Ringing Choke Converter): flyback ذاتي الاهتزاز دون دارة تحكم. لا يمرّر C3 إلا التغيّرات.', 'Positive feedback. This circuit is called an RCC (Ringing Choke Converter): a self-oscillating flyback without a controller IC. C3 only passes changes.'),
  },
  R2: {
    name: t('R2 – Résistance de réaction', 'R2 – مقاومة التغذية الراجعة', 'R2 – Feedback resistor'),
    side: 'hv',
    role: t('Elle limite le courant renvoyé par l’enroulement auxiliaire vers la base de T2, à travers C3.', 'تحدّ التيار المُعاد من الملف المساعد إلى قاعدة T2 عبر C3.', 'It limits the current fed back from the auxiliary winding into T2’s base through C3.'),
    ana: t('Le réglage de la force avec laquelle on pousse la balançoire.', 'ضبط قوة دفع الأرجوحة.', 'The setting of how hard the swing is pushed.'),
    det: t('Elle fixe I_B de T2, donc le courant crête maximal I_p,max ≈ β·I_B : c’est la limite de puissance naturelle du RCC.', 'تحدّد I_B لـ T2، وبالتالي التيار الأقصى I_p,max ≈ β·I_B: إنه حدّ القدرة الطبيعي لـ RCC.', 'It sets T2’s I_B, hence the maximum peak current I_p,max ≈ β·I_B: the RCC’s natural power limit.'),
  },
  AUX: {
    name: t('Enroulement auxiliaire de TR1', 'الملف المساعد لـ TR1', 'TR1 auxiliary winding'),
    side: 'hv',
    role: t('Petite bobine côté primaire, sur le même noyau. Elle « sent » le transformateur et sert à entretenir l’oscillation (R2/C3) et à alimenter le feedback (D6).', 'ملف صغير في جهة الابتدائي على النواة نفسها. «يحسّ» بالمحوّل ويُستعمل لإدامة الاهتزاز (R2/C3) ولتغذية التغذية الراجعة (D6).', 'A small coil on the primary side, on the same core. It “senses” the transformer and is used to sustain the oscillation (R2/C3) and to power the feedback (D6).'),
    ana: t('Un capteur placé sur le moteur, qui renseigne le conducteur.', 'حسّاس على المحرّك يُخبر السائق.', 'A sensor on the engine that informs the driver.'),
    det: t('Non repéré sur le schéma d’origine, c’est bien un troisième enroulement de TR1, relié à la masse primaire.', 'غير مُعلَّم في المخطط الأصلي، لكنه فعلاً ملف ثالث لـ TR1 موصول بأرضي الابتدائي.', 'Not labelled on the original schematic, it is indeed a third TR1 winding, tied to primary ground.'),
  },
  D6: {
    name: t('D6 – Diode', 'D6 – صمام', 'D6 – Diode'),
    side: 'hv',
    role: t('Elle redresse la tension de l’enroulement auxiliaire pour alimenter le phototransistor de OK1 (broche 4).', 'تقوّم جهد الملف المساعد لتغذية الترانزستور الضوئي في OK1 (الطرف 4).', 'It rectifies the auxiliary-winding voltage to supply OK1’s phototransistor (pin 4).'),
    ana: t('Un clapet anti-retour sur un petit tuyau d’alimentation.', 'صمّام عدم رجوع على أنبوب تغذية صغير.', 'A non-return valve on a small supply pipe.'),
    det: t('Rapide (1N4148, FR102) : elle commute au rythme du découpage.', 'سريع (1N4148، FR102): يبدّل بإيقاع التقطيع.', 'Fast (1N4148, FR102): it switches at the chopping rate.'),
  },
  R5: {
    name: t('R5 – Résistance du snubber', 'R5 – مقاومة الـ snubber', 'R5 – Snubber resistor'),
    side: 'hv',
    role: t('Elle dissipe en chaleur l’énergie du pic que C4 a absorbé.', 'تبدّد على شكل حرارة طاقة الذروة التي امتصّها C4.', 'It dissipates as heat the spike energy absorbed by C4.'),
    ana: t('Les freins qui transforment l’énergie du choc en chaleur.', 'المكابح التي تحوّل طاقة الصدمة إلى حرارة.', 'The brakes that turn the shock energy into heat.'),
    det: t('Elle fixe la tension de clamp : V_c² / R5 = ½·L_lk·I_p²·f · V_c / (V_c − V_OR). Ici 100 kΩ, 1 W.', 'تحدّد جهد التثبيت: V_c² / R5 = ½·L_lk·I_p²·f · V_c / (V_c − V_OR). هنا 100 kΩ، 1 W.', 'It sets the clamp voltage: V_c² / R5 = ½·L_lk·I_p²·f · V_c / (V_c − V_OR). Here 100 kΩ, 1 W.'),
  },
  C4: {
    name: t('C4 – Condensateur du snubber', 'C4 – مكثّف الـ snubber', 'C4 – Snubber capacitor'),
    side: 'hv',
    role: t('Il absorbe le pic de tension qui apparaît chaque fois que T2 s’ouvre brutalement.', 'يمتصّ ذروة الجهد التي تظهر كلما انفتح T2 فجأة.', 'It absorbs the voltage spike that appears every time T2 opens abruptly.'),
    ana: t('Un amortisseur qui encaisse le choc.', 'ممتصّ صدمات يتلقّى الصدمة.', 'A shock absorber that takes the hit.'),
    det: t('Le pic vient de l’inductance de fuite : la petite part de l’énergie du primaire qui ne passe pas au secondaire. Céramique 1 kV, 1 à 4,7 nF.', 'تأتي الذروة من حثّ التسرّب: الجزء الصغير من طاقة الابتدائي الذي لا يمرّ إلى الثانوي. خزفي 1 kV، من 1 إلى 4.7 nF.', 'The spike comes from leakage inductance: the small part of the primary energy that does not reach the secondary. 1 kV ceramic, 1 to 4.7 nF.'),
  },
  D5: {
    name: t('D5 – Diode du snubber', 'D5 – صمام الـ snubber', 'D5 – Snubber diode'),
    side: 'hv',
    role: t('Elle ne conduit que lorsque le collecteur de T2 dépasse le rail : elle envoie alors le pic dans C4/R5.', 'لا يوصل إلا حين يتجاوز مجمّع T2 الخط: فيرسل الذروة إلى C4/R5.', 'It only conducts when T2’s collector rises above the rail: it then sends the spike into C4/R5.'),
    ana: t('Une soupape de sécurité qui ne s’ouvre qu’en surpression.', 'صمّام أمان لا يُفتح إلا عند الضغط الزائد.', 'A safety valve that only opens on overpressure.'),
    det: t('Diode rapide (FR107, UF4007) : une 1N4007 standard est trop lente et chauffe.', 'صمام سريع (FR107، UF4007): 1N4007 العادي بطيء جداً ويسخن.', 'Fast diode (FR107, UF4007): a standard 1N4007 is too slow and runs hot.'),
  },
  R6: {
    name: t('R6 – Résistance de liaison', 'R6 – مقاومة الوصل', 'R6 – Link resistor'),
    side: 'hv',
    role: t('Elle transmet le courant du phototransistor de OK1 vers la base de T1, en le limitant.', 'تنقل تيار الترانزستور الضوئي في OK1 إلى قاعدة T1 مع تحديده.', 'It carries the current from OK1’s phototransistor to T1’s base, limiting it.'),
    ana: t('Le fil du messager, avec un limiteur de débit.', 'خيط الرسول مع محدِّد للتدفق.', 'The messenger’s line, with a flow limiter.'),
    det: t('Plus OK1 conduit, plus T1 reçoit de courant, et plus T2 est coupé tôt.', 'كلما أوصل OK1 أكثر تلقّى T1 تياراً أكبر وقُطع T2 أبكر.', 'The more OK1 conducts, the more current T1 gets, and the earlier T2 is cut.'),
  },
  R1: {
    name: t('R1 – Résistance de rappel', 'R1 – مقاومة الإرجاع', 'R1 – Pull-down resistor'),
    side: 'hv',
    role: t('Elle ramène la base de T1 à la masse. Sans ordre du feedback, T1 reste bloqué et T2 fonctionne normalement.', 'تعيد قاعدة T1 إلى الأرضي. دون أمر من التغذية الراجعة يبقى T1 محجوباً ويعمل T2 عادياً.', 'It pulls T1’s base to ground. Without a feedback command, T1 stays off and T2 runs normally.'),
    ana: t('Le ressort qui remet la pédale de frein en position relâchée.', 'النابض الذي يعيد دوّاسة الكبح إلى وضع التحرير.', 'The spring that returns the brake pedal to released.'),
    det: t('Avec R6, R1 forme un diviseur qui fixe le seuil à partir duquel T1 conduit (≈ 0,6 V sur sa base).', 'مع R6 تكوّن R1 مقسّماً يحدّد العتبة التي يبدأ عندها T1 بالتوصيل (≈ 0.6 V على قاعدته).', 'With R6, R1 forms a divider that sets the threshold at which T1 turns on (≈ 0.6 V on its base).'),
  },
  C1: {
    name: t('C1 – Filtrage du feedback', 'C1 – ترشيح التغذية الراجعة', 'C1 – Feedback filter'),
    side: 'hv',
    role: t('Il filtre les parasites sur la base de T1 et adoucit la réaction : la régulation ne s’affole pas.', 'يرشّح التشويش على قاعدة T1 ويليّن الاستجابة: لا يضطرب التنظيم.', 'It filters noise on T1’s base and softens the response: the regulation does not go wild.'),
    ana: t('Un amortisseur sur la pédale : pas de coups de frein brusques.', 'ممتصّ على الدوّاسة: لا كبح مفاجئ.', 'A damper on the pedal: no sudden braking.'),
    det: t('Il participe à la stabilité de la boucle, avec C5 côté secondaire.', 'يشارك في استقرار الحلقة مع C5 في جهة الثانوي.', 'It contributes to loop stability, along with C5 on the secondary side.'),
  },
  TR1: {
    name: t('TR1 – Transformateur flyback', 'TR1 – محوّل flyback', 'TR1 – Flyback transformer'),
    side: 'iso',
    role: t(
      'Il isole le secteur de l’utilisateur et abaisse la tension. T2 fermé : l’énergie est stockée dans le noyau. T2 ouvert : elle est libérée vers le secondaire.',
      'يعزل الشبكة عن المستخدم ويخفض الجهد. T2 مغلق: تُخزَّن الطاقة في النواة. T2 مفتوح: تُحرَّر نحو الثانوي.',
      'It isolates the mains from the user and steps the voltage down. T2 closed: energy is stored in the core. T2 open: it is released to the secondary.'
    ),
    ana: t('Un ressort qu’on comprime (T2 fermé) puis qu’on relâche de l’autre côté d’un mur (T2 ouvert).', 'نابض نضغطه (T2 مغلق) ثم نطلقه في الجهة الأخرى من جدار (T2 مفتوح).', 'A spring compressed (T2 closed) then released on the other side of a wall (T2 open).'),
    det: t(
      'Aucun fil entre primaire et secondaire : c’est l’isolation galvanique. E = ½·L_p·I_p² par cycle. Ici L_p = 4 mH, N_p/N_s2 = 15, N_p/N_s1 = 6. Ferrite avec entrefer pour stocker l’énergie.',
      'لا سلك بين الابتدائي والثانوي: هذا هو العزل الغلفاني. E = ½·L_p·I_p² في كل دورة. هنا L_p = 4 mH وN_p/N_s2 = 15 وN_p/N_s1 = 6. فيريت بفجوة هوائية لتخزين الطاقة.',
      'No wire between primary and secondary: this is galvanic isolation. E = ½·L_p·I_p² per cycle. Here L_p = 4 mH, N_p/N_s2 = 15, N_p/N_s1 = 6. Gapped ferrite to store the energy.'
    ),
  },
  D7: {
    name: t('D7 – Redressement sortie 1', 'D7 – تقويم المخرج 1', 'D7 – Output 1 rectifier'),
    side: 'lv',
    role: t('Elle laisse passer le courant du secondaire vers C6 et OUT_1, dans un seul sens.', 'تمرّر تيار الثانوي نحو C6 وOUT_1 في اتجاه واحد.', 'It lets secondary current flow to C6 and OUT_1, one way only.'),
    ana: t('Un clapet anti-retour à la sortie de l’échangeur.', 'صمّام عدم رجوع عند مخرج المبادل.', 'A non-return valve at the exchanger outlet.'),
    det: t(
      'Dans un flyback, D7 et D8 conduisent quand T2 est OUVERT. En inverse, D7 voit V_bus/6 + V_OUT1 ≈ 75 V : une Schottky 1N5819 (40 V) ne convient pas, on prend une rapide FR107 / UF4002.',
      'في flyback يوصل D7 وD8 حين يكون T2 مفتوحاً. عكسياً يرى D7 نحو V_bus/6 + V_OUT1 ≈ 75 V: لا يناسب Schottky 1N5819 (40 V)، فنأخذ صماماً سريعاً FR107 / UF4002.',
      'In a flyback, D7 and D8 conduct while T2 is OPEN. In reverse, D7 sees V_bus/6 + V_OUT1 ≈ 75 V: a 1N5819 Schottky (40 V) is not suitable; use a fast FR107 / UF4002.'
    ),
  },
  D8: {
    name: t('D8 – Redressement sortie 2', 'D8 – تقويم المخرج 2', 'D8 – Output 2 rectifier'),
    side: 'lv',
    role: t('Elle redresse l’enroulement de la sortie 2 vers C7 et OUT_2.', 'تقوّم ملف المخرج 2 نحو C7 وOUT_2.', 'It rectifies the output-2 winding into C7 and OUT_2.'),
    ana: t('Même clapet, sur la deuxième sortie.', 'الصمّام نفسه على المخرج الثاني.', 'Same valve, on the second output.'),
    det: t('Schottky SR360 (60 V, 3 A, V_F ≈ 0,45 V) : en inverse ≈ V_bus/15 + 5 V ≈ 30 V. En court-circuit, l’alimentation « hoquette » (tic-tic).', 'Schottky SR360 (60 V، 3 A، V_F ≈ 0.45 V): عكسياً ≈ V_bus/15 + 5 V ≈ 30 V. وفي القصر «تتقطّع» التغذية (تك-تك).', 'SR360 Schottky (60 V, 3 A, V_F ≈ 0.45 V): reverse ≈ V_bus/15 + 5 V ≈ 30 V. When shorted, the supply “hiccups” (tick-tick).'),
  },
  C6: {
    name: t('C6 – Condensateur de sortie 1', 'C6 – مكثّف المخرج 1', 'C6 – Output 1 capacitor'),
    side: 'lv',
    role: t('Il lisse les impulsions de D7 pour donner une tension continue stable sur OUT_1.', 'ينعّم نبضات D7 لإعطاء جهد مستمر ثابت على OUT_1.', 'It smooths D7’s pulses into a steady DC voltage on OUT_1.'),
    ana: t('Un petit réservoir tampon juste avant le robinet.', 'خزّان صغير قبل الصنبور مباشرة.', 'A small buffer tank just before the tap.'),
    det: t('Faible ESR, 470 µF / 25 V. Un C6 « fatigué » (ESR élevée, bombé) donne une sortie bruitée.', 'ESR منخفض، 470 µF / 25 V. C6 «متعب» (ESR مرتفع، منتفخ) يعطي مخرجاً مشوَّشاً.', 'Low ESR, 470 µF / 25 V. A “tired” C6 (high ESR, bulging) gives a noisy output.'),
  },
  C7: {
    name: t('C7 – Condensateur de sortie 2', 'C7 – مكثّف المخرج 2', 'C7 – Output 2 capacitor'),
    side: 'lv',
    role: t('Il lisse la tension de OUT_2.', 'ينعّم جهد OUT_2.', 'It smooths OUT_2.'),
    ana: t('Le réservoir tampon de la deuxième sortie.', 'خزّان المخرج الثاني.', 'The buffer tank of the second output.'),
    det: t('1000 µF / 16 V faible ESR. L’ondulation vaut ≈ I_s,pk × ESR : 0,04 Ω → ≈ 0,1 V ; 1,5 Ω (asséché) → plusieurs volts.', '1000 µF / 16 V بـ ESR منخفض. التموّج ≈ I_s,pk × ESR: ‏0.04 Ω → ≈ 0.1 V؛ 1.5 Ω (جافّ) → عدة فولتات.', '1000 µF / 16 V low ESR. Ripple ≈ I_s,pk × ESR: 0.04 Ω → ≈ 0.1 V; 1.5 Ω (dried) → several volts.'),
  },
  OUT1: {
    name: t('OUT_1 – Sortie 1', 'OUT_1 – المخرج 1', 'OUT_1 – Output 1'),
    side: 'lv',
    role: t('Tension continue (≈ 12 V) disponible pour l’appareil, mesurée par rapport au commun du secondaire.', 'جهد مستمر (≈ 12 V) متاح للجهاز، يُقاس بالنسبة للمشترك الثانوي.', 'DC voltage (≈ 12 V) available to the device, measured against the secondary common.'),
    ana: t('Le robinet d’eau potable, enfin calme et sans danger.', 'صنبور ماء الشرب، هادئ أخيراً ودون خطر.', 'The drinking-water tap, finally calm and safe.'),
    det: t('Non surveillée : elle suit OUT_2 par le rapport de spires (régulation croisée, moins précise).', 'غير مراقَب: يتبع OUT_2 بنسبة اللفّات (تنظيم متقاطع أقل دقة).', 'Not monitored: it follows OUT_2 through the turns ratio (cross-regulation, less accurate).'),
  },
  OUT2: {
    name: t('OUT_2 – Sortie 2 (régulée)', 'OUT_2 – المخرج 2 (منظَّم)', 'OUT_2 – Output 2 (regulated)'),
    side: 'lv',
    role: t('C’est elle que le feedback mesure et maintient constante (5 V ici).', 'هي التي تقيسها التغذية الراجعة وتبقيها ثابتة (5 V هنا).', 'This is the output the feedback measures and holds constant (5 V here).'),
    ana: t('Le robinet surveillé par un capteur de niveau.', 'الصنبور المراقَب بحسّاس مستوى.', 'The tap watched by a level sensor.'),
    det: t('Valeur fixée par R9/R8 et la référence de 2,5 V de U1.', 'قيمته يحدّدها R9/R8 ومرجع 2.5 V في U1.', 'Value set by R9/R8 and U1’s 2.5 V reference.'),
  },
  R7: {
    name: t('R7 – Résistance de la LED', 'R7 – مقاومة الـ LED', 'R7 – LED resistor'),
    side: 'lv',
    role: t('Elle limite le courant dans la LED de l’optocoupleur.', 'تحدّ التيار في LED المقرنة الضوئية.', 'It limits the current in the optocoupler LED.'),
    ana: t('Le variateur qui empêche l’ampoule de griller.', 'المخفّت الذي يمنع المصباح من الاحتراق.', 'The dimmer that keeps the bulb from burning out.'),
    det: t('Elle fixe aussi le gain de la boucle : un des réglages de la régulation.', 'تحدّد أيضاً ربح الحلقة: أحد ضوابط التنظيم.', 'It also sets the loop gain: one of the regulation settings.'),
  },
  R9: {
    name: t('R9 – Diviseur (haut)', 'R9 – المقسّم (أعلى)', 'R9 – Divider (top)'),
    side: 'lv',
    role: t('Avec R8, elle prélève une fraction de OUT_2 et l’envoie sur l’entrée R de U1.', 'مع R8 تأخذ جزءاً من OUT_2 وترسله إلى المدخل R في U1.', 'With R8, it takes a fraction of OUT_2 to U1’s R input.'),
    ana: t('Une règle graduée qui ramène la tension à l’échelle de la référence.', 'مسطرة مدرّجة تعيد الجهد إلى سلّم المرجع.', 'A graduated ruler that brings the voltage to the reference scale.'),
    det: t('V_OUT ≈ 2,5 V × (1 + R9 / R8). Ici R9 = 10 kΩ.', 'V_OUT ≈ 2.5 V × (1 + R9 / R8). هنا R9 = 10 kΩ.', 'V_OUT ≈ 2.5 V × (1 + R9 / R8). Here R9 = 10 kΩ.'),
  },
  R8: {
    name: t('R8 – Ajustable (bas)', 'R8 – المقاومة القابلة للضبط (أسفل)', 'R8 – Trimmer (bottom)'),
    side: 'lv',
    role: t('En la tournant, on règle précisément la tension de sortie.', 'بتدويرها نضبط جهد المخرج بدقة.', 'Turning it sets the output voltage precisely.'),
    ana: t('Le bouton du thermostat.', 'زرّ منظّم الحرارة.', 'The thermostat knob.'),
    det: t('Plus R8 est petite, plus la sortie monte. Un ajustable oxydé fait varier la sortie au hasard.', 'كلما صغرت R8 ارتفع المخرج. مقاومة متأكسدة تجعل المخرج يتغيّر عشوائياً.', 'The smaller R8, the higher the output. An oxidised trimmer makes the output drift randomly.'),
  },
  C5: {
    name: t('C5 – Compensation', 'C5 – التعويض', 'C5 – Compensation'),
    side: 'lv',
    role: t('Entre cathode et référence de U1, il ralentit un peu le feedback pour éviter que la sortie oscille.', 'بين مهبط U1 ومرجعه يبطّئ التغذية الراجعة قليلاً لمنع تذبذب المخرج.', 'Between U1’s cathode and reference, it slows the feedback a little so the output does not ring.'),
    ana: t('L’amortisseur d’une voiture : sans lui, tout rebondit.', 'ممتصّ صدمات السيارة: دونه يرتدّ كل شيء.', 'A car’s shock absorber: without it, everything bounces.'),
    det: t('Compensation de boucle (typ. 10 à 100 nF). Absent ou coupé : OUT_2 oscille après chaque variation de charge.', 'تعويض الحلقة (عادة 10 إلى 100 nF). غائب أو مقطوع: تتذبذب OUT_2 بعد كل تغيّر في الحمل.', 'Loop compensation (typ. 10 to 100 nF). Missing or open: OUT_2 rings after every load change.'),
  },
  U1: {
    name: t('U1 – Référence réglable (TL431)', 'U1 – مرجع قابل للضبط (TL431)', 'U1 – Adjustable reference (TL431)'),
    side: 'lv',
    role: t('Le cerveau de la régulation. Il compare la tension du diviseur à sa référence de 2,5 V ; si la sortie est trop haute, il fait passer plus de courant dans la LED de OK1.', 'عقل التنظيم. يقارن جهد المقسّم بمرجعه 2.5 V؛ وإذا كان المخرج مرتفعاً يمرّر تياراً أكبر في LED الخاص بـ OK1.', 'The brain of the regulation. It compares the divider voltage with its 2.5 V reference; if the output is too high, it passes more current through OK1’s LED.'),
    ana: t('Un arbitre qui compare la mesure à la consigne et siffle quand on dépasse.', 'حَكَم يقارن القياس بالمرجع ويصفّر عند التجاوز.', 'A referee who compares the measurement to the set-point and blows the whistle when it is exceeded.'),
    det: t('Régulateur shunt (comparateur + transistor). V_ref = 2,495 V. Équivalents : TL431, KA431, AZ431, TL432 (brochage différent).', 'منظّم تفرّعي (مقارِن + ترانزستور). V_ref = 2.495 V. المكافئات: TL431، KA431، AZ431، TL432 (ترتيب أطراف مختلف).', 'Shunt regulator (comparator + transistor). V_ref = 2.495 V. Equivalents: TL431, KA431, AZ431, TL432 (different pinout).'),
  },
  OK1: {
    name: t('OK1 – Optocoupleur', 'OK1 – المقرنة الضوئية', 'OK1 – Optocoupler'),
    side: 'iso',
    role: t('Il renvoie au primaire l’information « trop haut / trop bas » sans contact électrique : une LED côté secondaire, un phototransistor côté primaire.', 'ينقل إلى الابتدائي معلومة «مرتفع / منخفض» دون تماس كهربائي: LED في جهة الثانوي وترانزستور ضوئي في جهة الابتدائي.', 'It sends the “too high / too low” information back to the primary with no electrical contact: an LED on the secondary, a phototransistor on the primary.'),
    ana: t('Deux pièces séparées par une vitre : on communique avec une lampe de poche, sans ouvrir la porte.', 'غرفتان يفصلهما زجاج: نتواصل بمصباح يدوي دون فتح الباب.', 'Two rooms separated by glass: you communicate with a flashlight, without opening the door.'),
    det: t('Isolation 5 000 V eff. (PC817, LTV-817, EL817, boîtier DIP-4). Il franchit la barrière sans la casser : essentiel pour la sécurité.', 'عزل 5 000 V فعّال (PC817، LTV-817، EL817، علبة DIP-4). يعبر الحاجز دون كسره: أساسي للسلامة.', '5,000 V RMS isolation (PC817, LTV-817, EL817, DIP-4 package). It crosses the barrier without breaking it: essential for safety.'),
  },
};

export interface SmpsStep {
  title: BiText;
  side: SmpsSide | 'fb';
  comps: SmpsCompId[];
  probe: SmpsProbe;
  text: BiText;
}

export const SMPS_STEPS: SmpsStep[] = [
  {
    title: t('Entrée AC', 'مدخل AC', 'AC input'),
    side: 'hv',
    comps: ['ACIN', 'F1'],
    probe: 'ac',
    text: t('Le secteur fournit 230 V alternatifs à 50 Hz. Le courant traverse d’abord F1, qui protège tout le circuit.', 'تقدّم الشبكة 230 V متناوبة بتردد 50 Hz. يمرّ التيار أولاً عبر F1 الذي يحمي الدارة كلها.', 'The mains supplies 230 V AC at 50 Hz. Current first passes through F1, which protects the whole circuit.'),
  },
  {
    title: t('Redressement', 'التقويم', 'Rectification'),
    side: 'hv',
    comps: ['BR'],
    probe: 'rect',
    text: t('Le pont D1–D4 retourne les alternances négatives : 100 bosses positives par seconde.', 'يقلب الجسر D1–D4 الأنصاف السالبة: 100 حدبة موجبة في الثانية.', 'The D1–D4 bridge flips the negative half-cycles: 100 positive bumps per second.'),
  },
  {
    title: t('Filtrage (C2)', 'الترشيح (C2)', 'Filtering (C2)'),
    side: 'hv',
    comps: ['C2'],
    probe: 'dc',
    text: t('C2 se remplit au sommet de chaque bosse et comble les creux : rail HV presque continu d’environ 320 V.', 'يمتلئ C2 عند قمة كل حدبة ويسدّ الفراغات: خط جهد عالٍ شبه مستمر نحو 320 V.', 'C2 fills at the top of each bump and fills the gaps: an almost-DC HV rail of about 320 V.'),
  },
  {
    title: t('Découpage (T2 / T1)', 'التقطيع (T2 / T1)', 'Switching (T2 / T1)'),
    side: 'hv',
    comps: ['R3', 'R4', 'T2', 'C3', 'R2', 'AUX'],
    probe: 'sw',
    text: t('R3/R4 lancent T2 ; l’enroulement auxiliaire, via R2/C3, le fait basculer tout seul des dizaines de milliers de fois par seconde.', 'تُطلق R3/R4 الترانزستور T2؛ ويجعله الملف المساعد عبر R2/C3 ينقلب وحده عشرات آلاف المرات في الثانية.', 'R3/R4 start T2; the auxiliary winding, through R2/C3, flips it on its own tens of thousands of times a second.'),
  },
  {
    title: t('Transformateur TR1', 'المحوّل TR1', 'Transformer TR1'),
    side: 'iso',
    comps: ['TR1', 'R5', 'C4', 'D5'],
    probe: 'pri',
    text: t('T2 fermé : l’énergie s’accumule dans le noyau. T2 ouvert : elle passe au secondaire. Le snubber R5/C4/D5 absorbe le pic.', 'T2 مغلق: تتراكم الطاقة في النواة. T2 مفتوح: تمرّ إلى الثانوي. ويمتصّ الـ snubber ‏R5/C4/D5 الذروة.', 'T2 closed: energy builds in the core. T2 open: it moves to the secondary. The R5/C4/D5 snubber absorbs the spike.'),
  },
  {
    title: t('Redressement secondaire', 'التقويم الثانوي', 'Secondary rectification'),
    side: 'lv',
    comps: ['D7', 'D8'],
    probe: 'sec',
    text: t('D7 et D8 conduisent pendant que T2 est ouvert, quand le transformateur relâche son énergie.', 'يوصل D7 وD8 بينما T2 مفتوح، حين يطلق المحوّل طاقته.', 'D7 and D8 conduct while T2 is open, when the transformer releases its energy.'),
  },
  {
    title: t('Filtrage de sortie', 'ترشيح المخرج', 'Output filtering'),
    side: 'lv',
    comps: ['C6', 'C7', 'OUT1', 'OUT2'],
    probe: 'out',
    text: t('C6 et C7 lissent les impulsions : tensions continues, basses, stables et isolées sur OUT_1 et OUT_2.', 'ينعّم C6 وC7 النبضات: جهود مستمرة منخفضة ثابتة ومعزولة على OUT_1 وOUT_2.', 'C6 and C7 smooth the pulses: low, steady, isolated DC voltages on OUT_1 and OUT_2.'),
  },
  {
    title: t('Feedback (OK1)', 'التغذية الراجعة (OK1)', 'Feedback (OK1)'),
    side: 'fb',
    comps: ['R9', 'R8', 'C5', 'U1', 'R7', 'OK1', 'R6', 'R1', 'C1', 'T1', 'D6'],
    probe: 'fb',
    text: t(
      'R9/R8 mesurent OUT_2. Trop haut : U1 allume plus la LED de OK1, T1 conduit et coupe T2 plus tôt, la sortie redescend. La boucle est fermée, à travers l’isolation.',
      'يقيس R9/R8 المخرج OUT_2. إن ارتفع: يزيد U1 إضاءة LED في OK1، فيوصل T1 ويقطع T2 أبكر، فينخفض المخرج. الحلقة مغلقة عبر العزل.',
      'R9/R8 measure OUT_2. Too high: U1 lights OK1’s LED more, T1 conducts and cuts T2 earlier, the output comes back down. The loop is closed, across the isolation.'
    ),
  },
];

export const probeStep = (probe: SmpsProbe) => Math.max(0, SMPS_STEPS.findIndex((s) => s.probe === probe));
