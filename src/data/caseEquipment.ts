import { BiText } from '../types';
import type { PracticalCaseId } from './practicalCases';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Présentation non technique de l'appareil étudié dans un cas pratique : usages, principe, rôle des composants. */
export interface CaseEquipment {
  uses: BiText;
  principle: BiText;
  parts: { name: BiText; role: BiText }[];
}

export const CASE_EQUIPMENT: Record<PracticalCaseId, CaseEquipment> = {
  // ------------------------------------------------------------------ SMPS
  smps: {
    uses: t(
      'C’est le petit bloc qui alimente presque tout : chargeur de téléphone, box internet, téléviseur, ordinateur. Il transforme le 230 V de la prise en une basse tension stable (5 V, 12 V…), tout en restant léger et peu chauffant.',
      'هي الكتلة الصغيرة التي تغذّي كلّ شيء تقريباً: شاحن الهاتف وجهاز الإنترنت والتلفاز والحاسوب. تحوّل 230 V من المقبس إلى جهد منخفض ثابت (5 V، 12 V…) مع بقائها خفيفة وقليلة السخونة.',
      'It is the small block that powers almost everything: phone chargers, internet boxes, TVs, computers. It turns the 230 V from the wall into a steady low voltage (5 V, 12 V…) while staying light and cool.'
    ),
    principle: t(
      'Au lieu d’un gros transformateur à 50 Hz, on redresse le secteur puis on le « hache » des dizaines de milliers de fois par seconde. À cette vitesse, un tout petit transformateur suffit. Un circuit compare en permanence la tension de sortie à une référence et ajuste le hachage pour qu’elle ne bouge pas.',
      'بدل محوّل كبير بتردد 50 Hz، نقوّم جهد الشبكة ثم «نقطّعه» عشرات آلاف المرّات في الثانية. بهذه السرعة يكفي محوّل صغير جداً. وتقارن دارة باستمرار جهد المخرج بمرجع وتعدّل التقطيع كي لا يتغيّر.',
      'Instead of a heavy 50 Hz transformer, the mains is rectified and then “chopped” tens of thousands of times a second. At that speed, a tiny transformer is enough. A circuit constantly compares the output voltage to a reference and adjusts the chopping so it stays put.'
    ),
    parts: [
      { name: t('Pont de diodes et condensateur réservoir', 'قنطرة الدايودات ومكثّف الخزّان', 'Diode bridge and reservoir capacitor'), role: t('Transforment l’alternatif de la prise en continu d’environ 325 V, comme un réservoir qu’on remplit à chaque alternance.', 'تحوّل التيار المتناوب للمقبس إلى مستمرّ بنحو 325 V، كخزّان يُملأ عند كلّ نصف موجة.', 'Turn the wall AC into roughly 325 V DC, like a tank refilled on every half-cycle.') },
      { name: t('Transistor de découpage', 'ترانزستور التقطيع', 'Switching transistor'), role: t('Un interrupteur ultra-rapide qui ouvre et ferme le passage du courant vers le transformateur.', 'مفتاح فائق السرعة يفتح مرور التيار نحو المحوّل ويغلقه.', 'An ultra-fast switch that opens and closes the current path into the transformer.') },
      { name: t('Transformateur', 'المحوّل', 'Transformer'), role: t('Abaisse la tension et isole la sortie du secteur : on peut toucher le câble USB sans danger.', 'يخفض الجهد ويعزل المخرج عن الشبكة: يمكن لمس كابل USB دون خطر.', 'Steps the voltage down and isolates the output from the mains: you can touch the USB cable safely.') },
      { name: t('Diode et condensateurs de sortie', 'دايود ومكثّفات المخرج', 'Output diode and capacitors'), role: t('Récupèrent les impulsions du transformateur et les lissent en une tension continue propre.', 'تلتقط نبضات المحوّل وتنعّمها إلى جهد مستمرّ نظيف.', 'Collect the transformer’s pulses and smooth them into a clean DC voltage.') },
      { name: t('TL431', 'TL431', 'TL431'), role: t('Le « juge » : il compare la sortie à sa référence de 2,5 V et signale si elle est trop haute.', '«الحَكَم»: يقارن المخرج بمرجعه 2.5 V ويُنبّه إن كان مرتفعاً جداً.', 'The “judge”: it compares the output to its 2.5 V reference and signals when it is too high.') },
      { name: t('Optocoupleur', 'المقرن الضوئي', 'Optocoupler'), role: t('Transmet ce signal vers le côté secteur par la lumière, sans fil électrique, pour garder l’isolement.', 'ينقل هذه الإشارة إلى جهة الشبكة بالضوء دون سلك كهربائي، للحفاظ على العزل.', 'Carries that signal back to the mains side by light, with no wire, keeping the isolation.') },
    ],
  },

  // ------------------------------------------------------------------ Moteur DC
  motor: {
    uses: t(
      'On le trouve dans les robots, les trottinettes, les vitres électriques, les imprimantes et les petites machines d’atelier : partout où un moteur à courant continu doit tourner dans les deux sens, à vitesse réglable.',
      'نجده في الروبوتات والدرّاجات الكهربائية والنوافذ الكهربائية والطابعات وآلات الورشة الصغيرة: حيثما يجب أن يدور محرّك تيار مستمرّ في الاتجاهين بسرعة قابلة للضبط.',
      'It is found in robots, scooters, power windows, printers and small workshop machines: anywhere a DC motor must turn both ways at an adjustable speed.'
    ),
    principle: t(
      'Quatre interrupteurs forment un « H » autour du moteur. En fermant deux interrupteurs en diagonale, le courant traverse le moteur dans un sens ; avec l’autre diagonale, dans l’autre sens. Pour régler la vitesse, on allume et éteint très vite (PWM) : plus le temps allumé est long, plus le moteur reçoit d’énergie.',
      'أربعة مفاتيح تشكّل حرف «H» حول المحرّك. بغلق مفتاحين قطريّين يعبر التيار المحرّك في اتجاه، وبالقطر الآخر في الاتجاه المعاكس. ولضبط السرعة نشغّل ونطفئ بسرعة كبيرة (PWM): كلّما طال زمن التشغيل تلقّى المحرّك طاقة أكثر.',
      'Four switches form an “H” around the motor. Closing two diagonal switches sends current through the motor one way; the other diagonal, the other way. To set the speed, power is switched on and off very fast (PWM): the longer it is on, the more energy the motor gets.'
    ),
    parts: [
      { name: t('Quatre MOSFET (le pont en H)', 'أربعة MOSFET (جسر H)', 'Four MOSFETs (the H-bridge)'), role: t('Les interrupteurs de puissance qui choisissent le sens du courant dans le moteur.', 'مفاتيح القدرة التي تختار اتجاه التيار في المحرّك.', 'The power switches that choose which way current flows through the motor.') },
      { name: t('Pilotes IR2104', 'المشغّلات IR2104', 'IR2104 drivers'), role: t('Traduisent les petits signaux de commande en impulsions assez fortes pour ouvrir et fermer les MOSFET, sans jamais fermer les deux d’un même côté.', 'تترجم إشارات التحكّم الصغيرة إلى نبضات قوية بما يكفي لفتح MOSFET وغلقها، دون غلق اثنين من الجهة نفسها أبداً.', 'Turn the small control signals into pulses strong enough to switch the MOSFETs, never closing both on the same side.') },
      { name: t('Commande PWM', 'التحكّم PWM', 'PWM controller'), role: t('Décide du sens et de la vitesse en réglant la part de temps où le moteur est alimenté.', 'تقرّر الاتجاه والسرعة بضبط نسبة الزمن الذي يُغذّى فيه المحرّك.', 'Decides direction and speed by setting the share of time the motor is powered.') },
      { name: t('Résistance shunt', 'مقاومة القياس', 'Shunt resistor'), role: t('Une résistance minuscule qui permet de mesurer le courant du moteur.', 'مقاومة صغيرة جداً تسمح بقياس تيار المحرّك.', 'A tiny resistor used to measure the motor current.') },
      { name: t('Limitation de courant', 'تحديد التيار', 'Current limit'), role: t('Coupe brièvement si le moteur force trop (blocage, démarrage brutal) pour protéger la carte.', 'تقطع لحظياً إذا أجهد المحرّك كثيراً (انحصار أو إقلاع عنيف) لحماية البطاقة.', 'Briefly cuts power if the motor strains too much (stall, harsh start) to protect the board.') },
      { name: t('Condensateurs de bus', 'مكثّفات الناقل', 'Bus capacitors'), role: t('Une réserve d’énergie au plus près du pont pour fournir les pointes de courant.', 'مخزون طاقة قريب من الجسر لتوفير ذروات التيار.', 'An energy reserve right next to the bridge to supply current peaks.') },
    ],
  },

  // ------------------------------------------------------------------ Chargeur Li-ion
  liion: {
    uses: t(
      'C’est la petite carte qui recharge une batterie lithium d’une seule cellule depuis un port USB : lampes torches, enceintes Bluetooth, jouets, montres, projets à Arduino.',
      'هي البطاقة الصغيرة التي تشحن بطارية ليثيوم ذات خلية واحدة من منفذ USB: المصابيح اليدوية ومكبّرات الصوت Bluetooth والألعاب والساعات ومشاريع Arduino.',
      'It is the small board that charges a single lithium cell from a USB port: flashlights, Bluetooth speakers, toys, watches, Arduino projects.'
    ),
    principle: t(
      'Une batterie lithium se charge en deux temps : d’abord à courant constant, comme un robinet ouvert à débit fixe ; puis, à 4,2 V, à tension constante, en refermant peu à peu le robinet jusqu’à l’arrêt. Une seconde puce surveille la batterie et la débranche en cas de danger.',
      'تُشحن بطارية الليثيوم على مرحلتين: أوّلاً بتيار ثابت، كصنبور مفتوح بتدفّق ثابت؛ ثم عند 4.2 V بجهد ثابت، بغلق الصنبور تدريجياً حتى التوقّف. وتراقب شريحة ثانية البطارية وتفصلها عند الخطر.',
      'A lithium battery charges in two stages: first at constant current, like a tap open at a fixed flow; then, at 4.2 V, at constant voltage, closing the tap little by little until it stops. A second chip watches the battery and disconnects it if anything goes wrong.'
    ),
    parts: [
      { name: t('Chargeur TP4056', 'الشاحن TP4056', 'TP4056 charger'), role: t('Le cerveau de la charge : il règle le courant puis la tension et décide quand c’est fini.', 'عقل الشحن: يضبط التيار ثم الجهد ويقرّر متى ينتهي.', 'The charging brain: sets the current, then the voltage, and decides when it is done.') },
      { name: t('Résistance de programmation', 'مقاومة البرمجة', 'Programming resistor'), role: t('Une simple résistance dont la valeur fixe le courant de charge.', 'مقاومة بسيطة تحدّد قيمتها تيار الشحن.', 'A simple resistor whose value sets the charging current.') },
      { name: t('LED d’état', 'مصباح الحالة', 'Status LEDs'), role: t('Indiquent « en charge » ou « terminé ».', 'تشير إلى «قيد الشحن» أو «انتهى».', 'Show “charging” or “done”.') },
      { name: t('Thermistance', 'الثرمستور', 'Thermistor'), role: t('Un thermomètre collé à la batterie : la charge s’arrête si elle est trop froide ou trop chaude.', 'ميزان حرارة ملصق بالبطارية: يتوقّف الشحن إذا كانت باردة أو ساخنة جداً.', 'A thermometer stuck to the battery: charging stops if it is too cold or too hot.') },
      { name: t('Protection DW01A', 'الحماية DW01A', 'DW01A protection'), role: t('Le gardien : il surveille surcharge, décharge profonde et court-circuit.', 'الحارس: يراقب الشحن الزائد والتفريغ العميق والقصر.', 'The guard: watches for overcharge, deep discharge and short circuits.') },
      { name: t('Double MOSFET FS8205A', 'ترانزستورا FS8205A', 'FS8205A dual MOSFET'), role: t('L’interrupteur que le gardien ouvre pour débrancher la batterie.', 'المفتاح الذي يفتحه الحارس لفصل البطارية.', 'The switch the guard opens to disconnect the battery.') },
    ],
  },

  // ------------------------------------------------------------------ Ampli audio
  audio: {
    uses: t(
      'C’est le cœur d’une chaîne hi-fi, d’une enceinte amplifiée ou d’un ampli de guitare : il rend assez puissant le petit signal d’un téléphone ou d’un lecteur pour faire bouger la membrane d’un haut-parleur.',
      'هو قلب السلسلة الصوتية أو المكبّر المدمج أو مكبّر الغيتار: يجعل الإشارة الصغيرة للهاتف أو المشغّل قوية بما يكفي لتحريك غشاء مكبّر الصوت.',
      'It is the heart of a hi-fi system, a powered speaker or a guitar amp: it makes the small signal from a phone or player strong enough to move a loudspeaker cone.'
    ),
    principle: t(
      'Un premier étage compare le signal d’entrée à une copie réduite de la sortie et corrige l’écart. Au bout, deux transistors se partagent le travail : l’un pousse le haut-parleur vers l’avant, l’autre le tire vers l’arrière. Un léger courant permanent évite qu’un « trou » apparaisse au moment où ils se passent le relais.',
      'تقارن مرحلة أولى إشارة الدخل بنسخة مصغّرة من المخرج وتصحّح الفرق. وفي النهاية يتقاسم ترانزستوران العمل: أحدهما يدفع مكبّر الصوت إلى الأمام والآخر يسحبه إلى الخلف. ويمنع تيار دائم خفيف ظهور «فجوة» لحظة تسليم أحدهما للآخر.',
      'A first stage compares the input signal with a scaled-down copy of the output and corrects the difference. At the end, two transistors share the work: one pushes the speaker forward, the other pulls it back. A small permanent current prevents a “gap” when they hand over to each other.'
    ),
    parts: [
      { name: t('Paire différentielle', 'الزوج التفاضلي', 'Differential pair'), role: t('Compare l’entrée et la sortie : c’est elle qui repère les erreurs.', 'تقارن الدخل بالمخرج: هي التي تكتشف الأخطاء.', 'Compares input and output: it spots the errors.') },
      { name: t('Étage VAS', 'مرحلة VAS', 'VAS stage'), role: t('Amplifie fortement la tension pour aller chercher les grandes amplitudes.', 'يضخّم الجهد بقوّة لبلوغ السعات الكبيرة.', 'Boosts the voltage heavily to reach the large swings.') },
      { name: t('Multiplicateur de V_BE', 'مضاعف V_BE', 'V_BE multiplier'), role: t('Règle le petit courant de repos qui supprime la distorsion de croisement, et le suit en température.', 'يضبط تيار السكون الصغير الذي يزيل تشوّه التقاطع ويتبعه مع الحرارة.', 'Sets the small idle current that removes crossover distortion, and tracks it with temperature.') },
      { name: t('TIP41C / TIP42C', 'TIP41C / TIP42C', 'TIP41C / TIP42C'), role: t('Les « muscles » : ils fournissent le courant au haut-parleur, un pour chaque alternance.', '«العضلات»: تقدّم التيار لمكبّر الصوت، واحد لكلّ نصف موجة.', 'The “muscles”: they deliver current to the speaker, one per half-cycle.') },
      { name: t('Radiateur', 'المبدّد الحراري', 'Heatsink'), role: t('Évacue la chaleur des transistors de sortie.', 'يُخرج حرارة ترانزستورات المخرج.', 'Carries the heat away from the output transistors.') },
      { name: t('Contre-réaction', 'التغذية العكسية', 'Feedback network'), role: t('Deux résistances qui renvoient une partie de la sortie vers l’entrée et fixent le gain.', 'مقاومتان تعيدان جزءاً من المخرج إلى الدخل وتحدّدان الكسب.', 'Two resistors that send part of the output back to the input and set the gain.') },
    ],
  },

  // ------------------------------------------------------------------ Gradateur
  dimmer: {
    uses: t(
      'C’est le variateur mural qui règle l’éclat d’une lampe halogène ou à incandescence, la vitesse d’un ventilateur ou la chaleur d’un petit appareil de chauffage.',
      'هو المُعدِّل الجداري الذي يضبط شدّة مصباح هالوجين أو متوهّج، أو سرعة مروحة، أو حرارة جهاز تدفئة صغير.',
      'It is the wall dimmer that sets the brightness of a halogen or incandescent lamp, the speed of a fan or the heat of a small heater.'
    ),
    principle: t(
      'À chaque demi-onde du secteur, on attend un certain temps avant de laisser passer le courant. Plus on attend, moins la lampe reçoit d’énergie. Le retard est créé par un condensateur qui se charge à travers le potentiomètre ; quand il atteint le seuil, il déclenche l’interrupteur, qui reste fermé jusqu’à la fin de la demi-onde.',
      'في كلّ نصف موجة من الشبكة ننتظر مدّة قبل السماح بمرور التيار. كلّما طال الانتظار تلقّى المصباح طاقة أقلّ. ينشأ التأخير من مكثّف يُشحن عبر مقياس الجهد؛ وحين يبلغ العتبة يُطلق المفتاح الذي يبقى مغلقاً حتى نهاية نصف الموجة.',
      'On every half-wave of the mains, the circuit waits a while before letting current through. The longer it waits, the less energy the lamp gets. The delay comes from a capacitor charging through the knob; when it reaches a threshold, it fires the switch, which stays on until the half-wave ends.'
    ),
    parts: [
      { name: t('Triac BTA16-600', 'الترياك BTA16-600', 'BTA16-600 triac'), role: t('L’interrupteur du secteur : une fois amorcé, il conduit jusqu’à ce que le courant s’annule.', 'مفتاح الشبكة: بمجرّد قدحه يوصّل حتى ينعدم التيار.', 'The mains switch: once fired, it conducts until the current drops to zero.') },
      { name: t('Potentiomètre et condensateurs (RC)', 'مقياس الجهد والمكثّفات (RC)', 'Knob and capacitors (RC)'), role: t('La minuterie : le bouton règle le temps d’attente avant l’allumage.', 'المؤقّت: يضبط الزرّ زمن الانتظار قبل التشغيل.', 'The timer: the knob sets the waiting time before switching on.') },
      { name: t('DIAC DB3', 'الدياك DB3', 'DB3 diac'), role: t('Une gâchette qui envoie une impulsion nette au triac quand le condensateur atteint environ 32 V.', 'زناد يرسل نبضة واضحة إلى الترياك حين يبلغ المكثّف نحو 32 V.', 'A trigger that sends a clean pulse to the triac when the capacitor reaches about 32 V.') },
      { name: t('Self d’antiparasitage', 'وشيعة منع التشويش', 'Suppression choke'), role: t('Adoucit les fronts brutaux pour ne pas brouiller la radio ni les autres appareils.', 'تليّن الجبهات الحادّة كي لا تشوّش على الراديو والأجهزة الأخرى.', 'Softens the sharp edges so the radio and other devices are not disturbed.') },
      { name: t('Snubber', 'دارة الإخماد (Snubber)', 'Snubber'), role: t('Une petite résistance et un condensateur qui évitent les amorçages intempestifs sur les charges à moteur.', 'مقاومة ومكثّف صغيران يمنعان القدح غير المرغوب مع الأحمال ذات المحرّك.', 'A small resistor and capacitor that prevent false triggering with motor loads.') },
      { name: t('Radiateur', 'المبدّد الحراري', 'Heatsink'), role: t('Le triac chauffe d’environ 1 W par ampère : il faut évacuer cette chaleur.', 'يسخن الترياك بنحو 1 W لكلّ أمبير: يجب إخراج هذه الحرارة.', 'The triac heats by about 1 W per amp: that heat must be removed.') },
    ],
  },

  // ------------------------------------------------------------------ Onduleur 300 W
  inverter: {
    uses: t(
      'Il fabrique du 230 V alternatif à partir d’une batterie de voiture : pour alimenter un ordinateur portable en camping, un petit outil sur un chantier, ou faire tourner l’essentiel pendant une coupure.',
      'يصنع 230 V متناوب من بطارية سيارة: لتغذية حاسوب محمول في التخييم أو أداة صغيرة في ورشة، أو تشغيل الضروري أثناء انقطاع الكهرباء.',
      'It makes 230 V AC from a car battery: to power a laptop while camping, a small tool on a job site, or the essentials during a power cut.'
    ),
    principle: t(
      'Deux étapes. D’abord, un convertisseur rapide élève les 12 V de la batterie jusqu’à environ 360 V continus grâce à un petit transformateur. Ensuite, quatre interrupteurs découpent ce 360 V en impulsions dont la largeur suit une sinusoïde ; un filtre lisse le tout pour obtenir une onde proche de celle de la prise.',
      'مرحلتان. أوّلاً يرفع محوّل سريع 12 V البطارية إلى نحو 360 V مستمرّ بفضل محوّل صغير. ثم تقطّع أربعة مفاتيح هذا الجهد إلى نبضات يتبع عرضها موجة جيبية؛ وينعّم مرشّح الكلّ للحصول على موجة قريبة من موجة المقبس.',
      'Two steps. First, a fast converter raises the battery’s 12 V to about 360 V DC through a small transformer. Then four switches chop that 360 V into pulses whose width follows a sine wave; a filter smooths it all into a wave close to the wall socket’s.'
    ),
    parts: [
      { name: t('SG3525', 'SG3525', 'SG3525'), role: t('Le chef d’orchestre de la première étape : il commande les MOSFET en alternance.', 'قائد المرحلة الأولى: يقود MOSFET بالتناوب.', 'The conductor of the first step: it drives the MOSFETs in turn.') },
      { name: t('IRF3205 en parallèle', 'IRF3205 على التوازي', 'Paralleled IRF3205s'), role: t('Plusieurs MOSFET côte à côte pour se partager les forts courants de la batterie.', 'عدّة MOSFET جنباً إلى جنب لتقاسم تيارات البطارية الكبيرة.', 'Several MOSFETs side by side to share the battery’s heavy currents.') },
      { name: t('Transformateur élévateur', 'المحوّل الرافع', 'Step-up transformer'), role: t('Multiplie la tension et isole la batterie de la sortie.', 'يضاعف الجهد ويعزل البطارية عن المخرج.', 'Multiplies the voltage and isolates the battery from the output.') },
      { name: t('Pont en H d’IRF840', 'جسر H من IRF840', 'IRF840 H-bridge'), role: t('Les quatre interrupteurs haute tension qui fabriquent l’alternance positive puis négative.', 'المفاتيح الأربعة عالية الجهد التي تصنع نصف الموجة الموجب ثم السالب.', 'The four high-voltage switches that build the positive then the negative half-cycle.') },
      { name: t('Filtre LC', 'المرشّح LC', 'LC filter'), role: t('Une bobine et un condensateur qui gomment le découpage pour ne garder que le 50 Hz.', 'وشيعة ومكثّف يمحوان التقطيع ولا يُبقيان إلا 50 Hz.', 'A coil and a capacitor that erase the chopping and keep only the 50 Hz.') },
      { name: t('Pince RCD', 'المشبك RCD', 'RCD clamp'), role: t('Absorbe les surtensions créées par le transformateur pour protéger les MOSFET.', 'يمتصّ فرط الجهد الذي يولّده المحوّل لحماية MOSFET.', 'Soaks up the voltage spikes from the transformer to protect the MOSFETs.') },
    ],
  },

  // ------------------------------------------------------------------ BLDC
  bldc: {
    uses: t(
      'Les moteurs sans balais font tourner les drones, les vélos et trottinettes électriques, les ventilateurs d’ordinateur et les outils sans fil. Cette carte est leur « variateur » : elle les alimente dans le bon ordre et règle leur vitesse.',
      'تدير المحرّكات دون فرش الطائرات المسيّرة والدرّاجات والسكوترات الكهربائية ومراوح الحاسوب والأدوات اللاسلكية. هذه البطاقة «مُعدِّلها»: تغذّيها بالترتيب الصحيح وتضبط سرعتها.',
      'Brushless motors spin drones, e-bikes and scooters, computer fans and cordless tools. This board is their “speed controller”: it powers them in the right order and sets their speed.'
    ),
    principle: t(
      'Le moteur a trois bobinages. Pour qu’il tourne, il faut alimenter deux bobinages à la fois et changer de paire six fois par tour, au bon moment. Trois capteurs magnétiques indiquent où se trouve l’aimant ; la carte en déduit quelle paire allumer. La vitesse se règle, comme pour un moteur classique, en hachant la tension.',
      'للمحرّك ثلاث لفّات. كي يدور يجب تغذية لفّتين في آن واحد وتغيير الزوج ست مرّات في كلّ دورة في اللحظة المناسبة. تشير ثلاثة حسّاسات مغناطيسية إلى موضع المغناطيس؛ وتستنتج البطاقة أيّ زوج تشغّل. وتُضبط السرعة، كما في محرّك عادي، بتقطيع الجهد.',
      'The motor has three windings. To make it turn, two windings must be powered at a time, switching pairs six times per turn at the right moment. Three magnetic sensors report where the magnet is; the board works out which pair to power. Speed is set, as with a regular motor, by chopping the voltage.'
    ),
    parts: [
      { name: t('Six MOSFET IRF1405', 'ستّة MOSFET ‏IRF1405', 'Six IRF1405 MOSFETs'), role: t('Trois paires d’interrupteurs, une par fil du moteur.', 'ثلاثة أزواج من المفاتيح، زوج لكلّ سلك من المحرّك.', 'Three pairs of switches, one per motor wire.') },
      { name: t('Pilotes IR2101', 'المشغّلات IR2101', 'IR2101 drivers'), role: t('Donnent aux MOSFET les impulsions de commande dont ils ont besoin.', 'تعطي MOSFET نبضات التحكّم التي تحتاجها.', 'Give the MOSFETs the gate pulses they need.') },
      { name: t('Capteurs Hall', 'حسّاسات Hall', 'Hall sensors'), role: t('Détectent l’aimant du rotor pour savoir quand passer à l’étape suivante.', 'تكشف مغناطيس الدوّار لمعرفة متى ننتقل إلى الخطوة التالية.', 'Detect the rotor magnet to know when to move to the next step.') },
      { name: t('Commande six-step', 'التحكّم بست خطوات', 'Six-step controller'), role: t('Lit les capteurs, choisit la paire à alimenter et applique la MLI de vitesse.', 'يقرأ الحسّاسات ويختار الزوج المغذّى ويطبّق تعديل عرض النبضة للسرعة.', 'Reads the sensors, picks the pair to power and applies the speed PWM.') },
      { name: t('Condensateur de bus', 'مكثّف الناقل', 'Bus capacitor'), role: t('Une réserve d’énergie qui encaisse les à-coups de courant à chaque commutation.', 'مخزون طاقة يمتصّ صدمات التيار عند كلّ تبديل.', 'An energy reserve that absorbs the current jolts at each switching.') },
      { name: t('Shunt et limitation', 'مقاومة القياس والتحديد', 'Shunt and current limit'), role: t('Mesurent le courant et coupent si le moteur est bloqué.', 'تقيس التيار وتقطع إذا انحصر المحرّك.', 'Measure the current and cut power if the motor stalls.') },
    ],
  },

  // ------------------------------------------------------------------ MPPT
  mppt: {
    uses: t(
      'C’est le régulateur placé entre des panneaux solaires et une batterie, dans un camping-car, un bateau, un chalet isolé ou une pompe solaire. Il recharge la batterie en tirant le maximum d’énergie des panneaux.',
      'هو المنظّم الموضوع بين الألواح الشمسية والبطارية في عربة التخييم أو القارب أو البيت المعزول أو المضخّة الشمسية. يشحن البطارية بسحب أقصى طاقة من الألواح.',
      'It is the controller placed between solar panels and a battery, in a camper van, a boat, an off-grid cabin or a solar pump. It charges the battery while drawing as much energy as possible from the panels.'
    ),
    principle: t(
      'Un panneau donne sa puissance maximale à une tension précise, qui change avec le soleil et la température. Le régulateur cherche ce « point idéal » en ajustant légèrement le courant qu’il tire, puis il abaisse la tension des panneaux à celle de la batterie, en échangeant volts contre ampères sans presque rien perdre.',
      'يعطي اللوح أقصى قدرته عند جهد محدّد يتغيّر مع الشمس والحرارة. يبحث المنظّم عن هذه «النقطة المثلى» بتعديل التيار الذي يسحبه قليلاً، ثم يخفض جهد الألواح إلى جهد البطارية مبادلاً الفولطات بالأمبيرات دون خسارة تُذكر.',
      'A panel gives its maximum power at one particular voltage, which shifts with sunlight and temperature. The controller hunts for that “sweet spot” by nudging the current it draws, then steps the panel voltage down to the battery’s, trading volts for amps with almost no loss.'
    ),
    parts: [
      { name: t('Panneaux et diodes de dérivation', 'الألواح ودايودات التحويل', 'Panels and bypass diodes'), role: t('Les panneaux produisent l’énergie ; les diodes laissent passer le courant autour d’une zone à l’ombre.', 'تنتج الألواح الطاقة؛ وتمرّر الدايودات التيار حول المنطقة المظلّلة.', 'The panels produce the energy; the diodes route current around a shaded section.') },
      { name: t('Deux MOSFET IRF3205', 'ترانزستورا IRF3205', 'Two IRF3205 MOSFETs'), role: t('L’interrupteur principal et son « jumeau » qui remplace la diode pour perdre moins.', 'المفتاح الرئيسي و«توأمه» الذي يعوّض الدايود لتقليل الضياع.', 'The main switch and its “twin” that replaces the diode to waste less.') },
      { name: t('Pilote IR2104', 'المشغّل IR2104', 'IR2104 driver'), role: t('Commande les deux MOSFET à 40 kHz, sans jamais les fermer ensemble.', 'يقود الترانزستورين عند 40 kHz دون غلقهما معاً أبداً.', 'Drives both MOSFETs at 40 kHz, never closing them together.') },
      { name: t('Bobine', 'الوشيعة', 'Inductor'), role: t('Stocke l’énergie entre deux coups de hachage et la restitue en courant régulier.', 'تخزّن الطاقة بين نبضتين وتعيدها تياراً منتظماً.', 'Stores energy between chops and releases it as a steady current.') },
      { name: t('Microcontrôleur (P&O)', 'المتحكّم الدقيق (P&O)', 'Microcontroller (P&O)'), role: t('Teste un petit changement, regarde si la puissance augmente, et recommence : c’est la recherche du maximum.', 'يجرّب تغييراً صغيراً وينظر هل زادت القدرة ثم يعيد: إنه البحث عن الأقصى.', 'Tries a small change, checks whether power went up, and repeats: that is the maximum search.') },
      { name: t('Batterie 12 V', 'البطارية 12 V', '12 V battery'), role: t('Stocke l’énergie ; le régulateur arrête de pousser à 14,4 V pour ne pas l’abîmer.', 'تخزّن الطاقة؛ ويتوقّف المنظّم عن الدفع عند 14.4 V كي لا يتلفها.', 'Stores the energy; the controller stops pushing at 14.4 V so as not to damage it.') },
    ],
  },

  // ------------------------------------------------------------------ Driver LED
  led: {
    uses: t(
      'Toute lampe à LED de puissance en a un : projecteurs, lampes d’atelier, éclairage de voiture, rubans et spots. Il alimente les LED avec un courant précis pour qu’elles éclairent fort sans brûler.',
      'لكلّ مصباح LED عالي القدرة واحد منها: الكشّافات ومصابيح الورشة وإنارة السيارات والأشرطة والبقع. يغذّي LED بتيار دقيق كي تضيء بقوّة دون أن تحترق.',
      'Every high-power LED lamp has one: floodlights, work lights, car lighting, strips and spotlights. It feeds the LEDs a precise current so they shine brightly without burning out.'
    ),
    principle: t(
      'Une LED ne se règle pas par la tension : un dixième de volt de trop peut doubler son courant. Le driver mesure donc le courant en permanence. Il ferme l’interrupteur jusqu’à ce que le courant atteigne un plafond, l’ouvre jusqu’à ce qu’il redescende à un plancher, et recommence : le courant oscille dans une fourchette étroite autour de la valeur voulue.',
      'لا تُضبط LED بالجهد: عُشر فولط زائد قد يضاعف تيارها. لذا يقيس المشغّل التيار باستمرار. يغلق المفتاح حتى يبلغ التيار سقفاً، ويفتحه حتى ينزل إلى أرضية، ويعيد: يتأرجح التيار في مجال ضيّق حول القيمة المطلوبة.',
      'An LED cannot be set by voltage: a tenth of a volt too much can double its current. So the driver measures the current all the time. It closes the switch until the current hits a ceiling, opens it until it drops to a floor, and repeats: the current swings in a narrow band around the target.'
    ),
    parts: [
      { name: t('Circuit à MOSFET intégré', 'دارة بترانزستور مدمج', 'IC with built-in MOSFET'), role: t('L’interrupteur et sa commande dans une seule puce.', 'المفتاح وتحكّمه في شريحة واحدة.', 'The switch and its control in a single chip.') },
      { name: t('Résistance de mesure R_S', 'مقاومة القياس R_S', 'Sense resistor R_S'), role: t('Transforme le courant des LED en petite tension que la puce surveille.', 'تحوّل تيار LED إلى جهد صغير تراقبه الشريحة.', 'Turns the LED current into a small voltage the chip watches.') },
      { name: t('Bobine', 'الوشيعة', 'Inductor'), role: t('Freine les variations de courant et garde l’énergie entre deux commutations.', 'تكبح تغيّرات التيار وتحفظ الطاقة بين تبديلين.', 'Slows down current changes and holds energy between switchings.') },
      { name: t('Diode Schottky SS34', 'دايود شوتكي SS34', 'SS34 Schottky diode'), role: t('Laisse le courant continuer à circuler dans les LED quand l’interrupteur est ouvert.', 'تترك التيار يواصل المرور في LED حين يكون المفتاح مفتوحاً.', 'Lets current keep flowing through the LEDs while the switch is open.') },
      { name: t('LED et radiateur', 'LED والمبدّد', 'LEDs and heatsink'), role: t('Les LED produisent la lumière ; le radiateur évacue la chaleur qui, sinon, les vieillit vite.', 'تنتج LED الضوء؛ ويُخرج المبدّد الحرارة التي تُعجّل شيخوختها.', 'The LEDs make the light; the heatsink removes the heat that would otherwise age them fast.') },
      { name: t('Entrée de gradation', 'مدخل التعتيم', 'Dimming input'), role: t('Permet de baisser la lumière, en hachant ou en réduisant le courant.', 'يسمح بخفض الإضاءة بالتقطيع أو بتقليل التيار.', 'Lets you dim the light, by chopping or by lowering the current.') },
    ],
  },

  // ------------------------------------------------------------------ Thermostat
  thermostat: {
    uses: t(
      'Un thermostat maintient une température : couveuse à œufs, aquarium, étuve, chauffage d’une pièce ou d’une serre. Il allume le chauffage quand il fait trop froid et l’éteint quand la consigne est atteinte.',
      'يحافظ منظّم الحرارة على درجة حرارة: حاضنة البيض أو الحوض المائي أو الفرن المخبري أو تدفئة غرفة أو بيت بلاستيكي. يشغّل التدفئة عندما يبرد المكان ويطفئها حين تُبلغ القيمة المرجعية.',
      'A thermostat holds a temperature: an egg incubator, an aquarium, a drying oven, heating for a room or a greenhouse. It switches the heater on when it is too cold and off once the set point is reached.'
    ),
    principle: t(
      'Une résistance qui change avec la chaleur (CTN) sert de thermomètre. Un comparateur regarde si la température est au-dessus ou au-dessous de la consigne et commande un relais, qui allume le chauffage. Un petit écart volontaire entre allumage et extinction (hystérésis) évite que le relais claque sans arrêt.',
      'مقاومة تتغيّر مع الحرارة (CTN) تعمل كميزان حرارة. ينظر مقارن هل الحرارة فوق القيمة المرجعية أو تحتها ويقود مرحّلاً يشغّل التدفئة. ويمنع فارق صغير مقصود بين التشغيل والإطفاء (التخلّف) نقر المرحّل دون توقّف.',
      'A resistor that changes with heat (NTC) serves as the thermometer. A comparator checks whether the temperature is above or below the set point and drives a relay that switches the heater. A small deliberate gap between on and off (hysteresis) stops the relay from clicking non-stop.'
    ),
    parts: [
      { name: t('CTN 10 kΩ', 'CTN ‏10 kΩ', '10 kΩ NTC'), role: t('Le thermomètre : sa résistance baisse quand il fait plus chaud.', 'ميزان الحرارة: تنخفض مقاومته كلّما ارتفعت الحرارة.', 'The thermometer: its resistance falls as it gets warmer.') },
      { name: t('Pont diviseur', 'مقسّم الجهد', 'Voltage divider'), role: t('Transforme cette résistance en tension lisible par le comparateur.', 'يحوّل هذه المقاومة إلى جهد يقرؤه المقارن.', 'Turns that resistance into a voltage the comparator can read.') },
      { name: t('Comparateur LM393 et R_f', 'المقارن LM393 وR_f', 'LM393 comparator and R_f'), role: t('Décide « chauffer » ou « ne pas chauffer » ; R_f crée l’écart entre les deux seuils.', 'يقرّر «سخّن» أو «لا تسخّن»؛ وتصنع R_f الفارق بين العتبتين.', 'Decides “heat” or “don’t heat”; R_f creates the gap between the two thresholds.') },
      { name: t('Transistor BC337', 'الترانزستور BC337', 'BC337 transistor'), role: t('Amplifie la petite sortie du comparateur pour alimenter la bobine du relais.', 'يضخّم المخرج الصغير للمقارن لتغذية ملف المرحّل.', 'Boosts the comparator’s small output to power the relay coil.') },
      { name: t('Relais 12 V', 'المرحّل 12 V', '12 V relay'), role: t('Un interrupteur mécanique qui coupe le chauffage en 230 V, isolé de l’électronique.', 'مفتاح ميكانيكي يقطع التدفئة 230 V معزولاً عن الإلكترونيات.', 'A mechanical switch that cuts the 230 V heater, isolated from the electronics.') },
      { name: t('Diode de roue libre', 'دايود العجلة الحرّة', 'Freewheel diode'), role: t('Absorbe la surtension créée par la bobine du relais à la coupure, pour protéger le transistor.', 'تمتصّ فرط الجهد الذي يولّده ملف المرحّل عند القطع لحماية الترانزستور.', 'Absorbs the voltage spike from the relay coil at turn-off, protecting the transistor.') },
    ],
  },

  // ------------------------------------------------------------------ Onduleur 600 W
  inverter600: {
    uses: t(
      'C’est l’onduleur « lourd » des installations solaires et des secours domestiques : il transforme le courant de batteries 24 V en 230 V pour faire fonctionner réfrigérateur, pompe, éclairage ou outils, y compris des appareils qui démarrent fort.',
      'هو العاكس «الثقيل» في المنشآت الشمسية والطوارئ المنزلية: يحوّل تيار بطاريات 24 V إلى 230 V لتشغيل الثلاجة والمضخّة والإنارة والأدوات، بما فيها الأجهزة ذات الإقلاع القوي.',
      'It is the “heavy” inverter used in solar setups and home backup: it turns 24 V battery power into 230 V to run a fridge, a pump, lights or tools, including appliances with a hard start.'
    ),
    principle: t(
      'Quatre groupes d’interrupteurs découpent la tension des batteries en impulsions dont la largeur suit une sinusoïde. Un gros transformateur 50 Hz élève cette tension jusqu’à 230 V ; son bobinage lisse au passage les impulsions, et un condensateur finit le travail. Le transformateur, lourd, rend l’appareil robuste face aux démarrages de moteurs.',
      'أربع مجموعات من المفاتيح تقطّع جهد البطاريات إلى نبضات يتبع عرضها موجة جيبية. يرفع محوّل كبير بتردد 50 Hz هذا الجهد إلى 230 V؛ وتنعّم لفّاته النبضات في الطريق، ويُكمل مكثّف العمل. المحوّل الثقيل يجعل الجهاز متيناً أمام إقلاع المحرّكات.',
      'Four groups of switches chop the battery voltage into pulses whose width follows a sine wave. A large 50 Hz transformer raises that voltage to 230 V; its winding smooths the pulses on the way, and a capacitor finishes the job. The heavy transformer makes the unit tough against motor starts.'
    ),
    parts: [
      { name: t('Batteries 2 × 12 V et fusible', 'بطاريتان 2 × 12 V ومصهر', '2 × 12 V batteries and fuse'), role: t('La source d’énergie, protégée par un fusible de 60 A contre les courts-circuits.', 'مصدر الطاقة، محمي بمصهر 60 A من القصر.', 'The energy source, protected against short circuits by a 60 A fuse.') },
      { name: t('Condensateurs de bus', 'مكثّفات الناقل', 'Bus capacitors'), role: t('Fournissent les pointes de courant pour que la tension ne s’effondre pas à chaque impulsion.', 'توفّر ذروات التيار كي لا ينهار الجهد عند كلّ نبضة.', 'Supply the current peaks so the voltage does not sag on every pulse.') },
      { name: t('Douze IRF3205', 'اثنا عشر IRF3205', 'Twelve IRF3205s'), role: t('Le pont en H : trois MOSFET en parallèle par interrupteur pour supporter des dizaines d’ampères.', 'جسر H: ثلاثة MOSFET على التوازي لكلّ مفتاح لتحمّل عشرات الأمبيرات.', 'The H-bridge: three MOSFETs in parallel per switch to carry tens of amps.') },
      { name: t('EG8010 et IR2110', 'EG8010 وIR2110', 'EG8010 and IR2110'), role: t('L’EG8010 calcule les impulsions sinusoïdales ; les IR2110 les transmettent aux MOSFET.', 'يحسب EG8010 النبضات الجيبية؛ وينقلها IR2110 إلى MOSFET.', 'The EG8010 computes the sine-shaped pulses; the IR2110s pass them to the MOSFETs.') },
      { name: t('Transformateur 14 V : 230 V', 'المحوّل 14 V : 230 V', '14 V : 230 V transformer'), role: t('Élève la tension et isole les batteries de la prise de sortie.', 'يرفع الجهد ويعزل البطاريات عن مقبس المخرج.', 'Raises the voltage and isolates the batteries from the output socket.') },
      { name: t('Radiateurs', 'المبدّدات', 'Heatsinks'), role: t('Évacuent la chaleur des MOSFET, qui travaillent sous fort courant.', 'تُخرج حرارة MOSFET التي تعمل تحت تيار كبير.', 'Carry heat away from the MOSFETs, which work under heavy current.') },
    ],
  },

  // ------------------------------------------------------------------ BMS
  bms: {
    uses: t(
      'Chaque batterie lithium de plusieurs cellules en a un : visseuses et aspirateurs sans fil, vélos électriques, batteries de drone, stockage solaire. Il empêche les cellules d’être trop chargées, trop vidées ou surchargées en courant, et garde leurs niveaux égaux.',
      'لكلّ بطارية ليثيوم متعدّدة الخلايا واحد منه: المفكّات والمكانس اللاسلكية والدرّاجات الكهربائية وبطاريات المسيّرات والتخزين الشمسي. يمنع الخلايا من الشحن أو التفريغ المفرطين أو التيار الزائد ويحافظ على تساوي مستوياتها.',
      'Every multi-cell lithium battery has one: cordless drills and vacuums, e-bikes, drone packs, solar storage. It stops the cells from being overcharged, over-drained or overloaded with current, and keeps their levels even.'
    ),
    principle: t(
      'Les cellules sont branchées en série, mais elles ne sont jamais tout à fait identiques. Le BMS mesure chacune séparément. Si l’une est trop pleine, il coupe la charge ; si l’une est trop vide, il coupe la décharge ; si le courant est excessif, il coupe tout. Pendant la charge, il « freine » les cellules en avance en les déchargeant légèrement dans une résistance.',
      'تُوصل الخلايا على التسلسل لكنها ليست متطابقة تماماً أبداً. يقيس BMS كلّاً منها على حدة. إذا امتلأت إحداها أكثر من اللازم قطع الشحن؛ وإذا فرغت أكثر من اللازم قطع التفريغ؛ وإذا زاد التيار قطع الكلّ. وأثناء الشحن «يكبح» الخلايا المتقدّمة بتفريغها قليلاً في مقاومة.',
      'The cells are wired in series, but they are never quite identical. The BMS measures each one separately. If one is too full, it cuts charging; if one is too empty, it cuts discharging; if the current is excessive, it cuts everything. While charging, it “slows down” the cells that are ahead by draining them slightly through a resistor.'
    ),
    parts: [
      { name: t('Cellules 18650', 'خلايا 18650', '18650 cells'), role: t('Les réservoirs d’énergie, de 3 Ah chacun, empilés en série.', 'خزّانات الطاقة، بسعة 3 Ah لكلّ منها، مكدّسة على التسلسل.', 'The energy tanks, 3 Ah each, stacked in series.') },
      { name: t('AFE (BQ76920)', 'AFE ‏(BQ76920)', 'AFE (BQ76920)'), role: t('Le surveillant : il mesure chaque cellule et le courant, et décide quand couper.', 'المراقب: يقيس كلّ خلية والتيار ويقرّر متى يقطع.', 'The supervisor: it measures every cell and the current, and decides when to cut.') },
      { name: t('Résistances d’équilibrage', 'مقاومات الموازنة', 'Balancing resistors'), role: t('Une par cellule : elles vident doucement une cellule en avance pour que les autres la rattrapent.', 'واحدة لكلّ خلية: تفرغ ببطء الخلية المتقدّمة كي تلحق بها الأخرى.', 'One per cell: they gently drain a cell that is ahead so the others catch up.') },
      { name: t('Shunt 1 mΩ', 'مقاومة القياس 1 mΩ', '1 mΩ shunt'), role: t('Mesure le courant pour détecter une surcharge ou un court-circuit.', 'تقيس التيار لكشف فرط الحمل أو القصر.', 'Measures the current to detect an overload or a short circuit.') },
      { name: t('MOSFET CHG et DSG', 'ترانزستورا CHG وDSG', 'CHG and DSG MOSFETs'), role: t('Deux portes indépendantes : l’une ferme l’entrée (charge), l’autre la sortie (décharge).', 'بابان مستقلّان: أحدهما يغلق الدخول (الشحن) والآخر الخروج (التفريغ).', 'Two independent gates: one closes the way in (charge), the other the way out (discharge).') },
      { name: t('Fusible de secours', 'مصهر الطوارئ', 'Backup fuse'), role: t('Dernière barrière : il coupe définitivement si une cellule dépasse 4,35 V malgré tout.', 'الحاجز الأخير: يقطع نهائياً إذا تجاوزت خلية 4.35 V رغم كلّ شيء.', 'Last line of defence: it cuts permanently if a cell still exceeds 4.35 V.') },
    ],
  },
  induction: {
    uses: t(
      'Cuisiner sans flamme ni résistance rouge : plaques de cuisson domestiques, réchauds d’une ou deux zones, cuiseurs à riz haut de gamme. Elle chauffe vite, se règle finement et la vitre reste presque froide.',
      'الطهي دون لهب ولا مقاومة متوهّجة: مواقد الطهي المنزلية والمواقد بمنطقة أو منطقتين وطناجر الأرز الراقية. يسخن بسرعة ويُضبط بدقّة ويبقى الزجاج شبه بارد.',
      'Cooking without a flame or a glowing element: household hobs, one- or two-zone portable cookers, high-end rice cookers. It heats fast, adjusts finely and the glass stays almost cold.'
    ),
    principle: t(
      'Sous la vitre se trouve une bobine de cuivre plate. Un interrupteur électronique y envoie un courant qui change de sens 20 000 fois par seconde. Le champ magnétique créé traverse la vitre et fait circuler des courants dans le fond de la casserole, qui chauffe directement. Plus l’interrupteur reste fermé longtemps à chaque cycle, plus la casserole reçoit d’énergie.',
      'تحت الزجاج وشيعة نحاسية مسطّحة. يرسل فيها مفتاح إلكتروني تياراً يغيّر اتجاهه 20 000 مرّة في الثانية. يعبر المجال المغناطيسي الناتج الزجاج ويُجري تيارات في قاع القِدر فيسخن مباشرة. وكلّما بقي المفتاح مغلقاً مدّة أطول في كلّ دورة تلقّى القِدر طاقة أكثر.',
      'Under the glass sits a flat copper coil. An electronic switch sends it a current that reverses 20,000 times a second. The magnetic field it creates passes through the glass and drives currents in the bottom of the pan, which heats directly. The longer the switch stays closed each cycle, the more energy the pan receives.'
    ),
    parts: [
      { name: t('Pont redresseur', 'قنطرة التقويم', 'Rectifier bridge'), role: t('Transforme le courant alternatif du secteur en courant à sens unique.', 'يحوّل تيار الشبكة المتناوب إلى تيار باتجاه واحد.', 'Turns the mains alternating current into one-way current.') },
      { name: t('IGBT 1200 V', 'IGBT ‏1200 V', '1200 V IGBT'), role: t('L’interrupteur rapide qui « pompe » l’énergie dans la bobine, 20 000 fois par seconde.', 'المفتاح السريع الذي «يضخّ» الطاقة في الوشيعة 20 000 مرّة في الثانية.', 'The fast switch that “pumps” energy into the coil, 20,000 times a second.') },
      { name: t('Bobine plate', 'الوشيعة المسطّحة', 'Flat coil'), role: t('Crée le champ magnétique qui chauffe la casserole à travers la vitre.', 'تولّد المجال المغناطيسي الذي يسخّن القِدر عبر الزجاج.', 'Creates the magnetic field that heats the pan through the glass.') },
      { name: t('Condensateur de résonance', 'مكثّف الرنين', 'Resonant capacitor'), role: t('Échange l’énergie avec la bobine pour que l’interrupteur s’ouvre et se ferme en douceur.', 'يتبادل الطاقة مع الوشيعة كي يُفتح المفتاح ويُغلق بلطف.', 'Swaps energy with the coil so the switch opens and closes gently.') },
      { name: t('Microcontrôleur', 'المتحكّم الدقيق', 'Microcontroller'), role: t('Lit le bouton, mesure la puissance, détecte la casserole et règle le temps de conduction.', 'يقرأ الزرّ ويقيس القدرة ويكشف القِدر ويضبط زمن التوصيل.', 'Reads the knob, measures power, detects the pan and sets the on-time.') },
      { name: t('Capteur de température', 'حسّاس الحرارة', 'Temperature sensor'), role: t('Surveille le radiateur de l’IGBT et coupe la chauffe s’il devient trop chaud.', 'يراقب مبدّد IGBT ويقطع التسخين إذا سخن أكثر من اللازم.', 'Watches the IGBT heatsink and stops heating if it gets too hot.') },
    ],
  },

  // ------------------------------------------------------------------ LINEAR 220V/5V
  linear5v: {
    uses: t(
      'Alimenter proprement des montages sensibles au bruit : platines d’essai, préamplificateurs audio, cartes de mesure analogiques, microcontrôleurs d’atelier et petits appareils fixes où le poids du transformateur n’est pas un problème.',
      'تغذية الدارات الحسّاسة للتشويش بهدوء: لوحات التجارب ومضخّمات الصوت المسبقة وبطاقات القياس التناظرية وأجهزة الورشة الصغيرة.',
      'Quietly powering noise-sensitive circuits: breadboards, audio preamplifiers, analog measurement boards, workshop microcontrollers and fixed appliances where transformer weight does not matter.'
    ),
    principle: t(
      'Le transformateur 50 Hz abaisse le 220 V~ vers ~9 V~ tout en isolant l’utilisateur du secteur. Le pont de diodes retourne l’alternance négative pour ne laisser passer qu’un seul sens de courant. Le condensateur C₁ lisse les creux entre deux crêtes, puis le LM7805 maintient un 5,00 V très propre en dissipant le surplus de tension sous forme de chaleur.',
      'يخفض محوّل 50 Hz جهد 220 V~ إلى نحو 9 V~ مع عزل المستخدم عن الشبكة. تعكس قنطرة الدايودات النوبة السالبة، وينعّم المكثّف C₁ الفراغات، ثم يثبّت LM7805 جهد 5,00 V نقياً بتبديد الفائض كحرارة.',
      'The 50 Hz transformer steps 220 V~ down to about 9 V~ while isolating the user from the mains. The bridge rectifier flips the negative half-cycle, C₁ smooths the gaps between peaks, and the LM7805 holds a very clean 5.00 V by burning off the excess voltage as heat.'
    ),
    parts: [
      { name: t('Fusible & varistance', 'مصهر ومقاومة متغيّرة', 'Fuse & varistor'), role: t('Protègent le primaire contre les courts-circuits et les surtensions du secteur.', 'يحمي الابتدائي من القصر وارتفاعات الجهد المفاجئة.', 'Protect the primary side against short circuits and mains surges.') },
      { name: t('Transformateur 220 V / 9 V', 'محوّل 220 V / 9 V', '220 V / 9 V transformer'), role: t('Abaisse la tension 50 Hz et assure l’isolation galvanique avec le réseau.', 'يخفض جهد 50 Hz ويؤمّن العزل الغلفاني عن الشبكة.', 'Steps down the 50 Hz mains voltage and provides galvanic isolation.') },
      { name: t('Pont redresseur (4×1N4007)', 'قنطرة تقويم (4×1N4007)', 'Bridge rectifier (4×1N4007)'), role: t('Transforme le courant alternatif en impulsions positives à 100 Hz.', 'يحوّل التيار المتناوب إلى نبضات موجبة بتردّد 100 Hz.', 'Converts AC into positive-going pulses at 100 Hz.') },
      { name: t('Condensateur C₁ (2200 µF)', 'مكثّف خزّان C₁ (2200 µF)', 'Reservoir capacitor C₁'), role: t('Réservoir d’énergie qui comble les creux de 10 ms entre deux crêtes.', 'خزّان طاقة يملأ الفراغات البالغة 10 ms بين القمم.', 'Energy tank bridging the 10 ms gaps between peaks.') },
      { name: t('Régulateur LM7805', 'منظّم LM7805', 'LM7805 regulator'), role: t('Fixe la sortie à 5,00 V tant que son entrée dépasse 7,0 V.', 'يثبّت الخرج عند 5,00 V طالما بقي الدخل فوق 7,0 V.', 'Holds the output at 5.00 V as long as its input stays above 7.0 V.') },
      { name: t('Radiateur aluminium', 'مبدّد حراري من الألمنيوم', 'Aluminum heatsink'), role: t('Évacue la chaleur produite par la chute de tension (V_in − 5 V) × I.', 'يبدّد الحرارة الناتجة عن فرق الجهد (V_in − 5 V) × I.', 'Dissipates the heat created by the voltage drop (V_in − 5 V) × I.') },
    ],
  },

  // ------------------------------------------------------------------ MINI FLYBACK (PHOTO RÉELLE)
  minifly: {
    uses: t(
      'Ce mini-module équipe les petits chargeurs USB, lampes LED d’appoint, veilleuses connectées, compteurs intelligents et appareils électroménagers où il faut du 5 V isolé dans moins de 3 cm².',
      'تُستخدم هذه الوحدة المصغّرة في الشواحن الصغيرة ومصابيح LED والأجهزة المنزلية حيث نحتاج إلى 5 V معزول في مساحة صغيرة جداً.',
      'This tiny module lives inside compact USB chargers, LED lamps, smart switches and appliances needing isolated 5 V in under 3 cm².'
    ),
    principle: t(
      'Le secteur 220 V~ est redressé tout de suite par le pont noir CMS (MB6S) puis stocké dans le condensateur bleu 400 V (~310 V DC). Une puce de découpage PSR cachée sous le PCB hache ce continu à 65 kHz dans le transformateur ferrite à ruban rouge. Côté sortie, la diode rapide D3, la résistance R6 et le condensateur vert C2 livrent un 5,00 V propre avec ~75 % de rendement.',
      'يُقوّم جهد 220 V~ فوراً عبر القنطرة السوداء (MB6S) ويُخزّن في المكثّف الأزرق 400 V. ثم تقطّعه شريحة PSR السفلية عند 65 kHz عبر محوّل الفيريت، وتخرّج D3 وR6 وC2 جهداً نقياً 5,00 V بمردود ~75 %.',
      'The 220 V~ mains is rectified right away by the black SMD bridge (MB6S) and stored in the blue 400 V cap (~310 V DC). A hidden PSR switcher IC chops it at 65 kHz into the red-taped ferrite transformer. On the secondary, fast diode D3, preload R6 and green cap C2 deliver clean 5.00 V at ~75% efficiency.'
    ),
    parts: [
      { name: t('Pont CMS (BR1 MB6S)', 'قنطرة CMS (MB6S)', 'SMD bridge (BR1 MB6S)'), role: t('Placée AVANT le transformateur : redresse le 220 V~ en continu haute tension.', 'قبل المحوّل: تقوّم الشبكة إلى مستمر عالي الجهد.', 'Placed BEFORE the transformer: turns 220 V~ into high-voltage DC.') },
      { name: t('Condensateur bleu (C1, 400 V)', 'المكثّف الأزرق (C1, 400 V)', 'Blue bulk cap (C1, 400 V)'), role: t('Stocke le bus continu ~310 V entre deux alternances secteur.', 'يخزّن الجهد المستمر ~310 V.', 'Holds the ~310 V DC bus between mains peaks.') },
      { name: t('Transfo ferrite (T1, ruban rouge)', 'محوّل الفيريت (T1)', 'Ferrite transformer (T1)'), role: t('Stocke puis transfère l’énergie à 65 kHz tout en isolant la sortie.', 'يخزّن وينقل الطاقة عند 65 kHz مع العزل.', 'Stores and transfers energy at 65 kHz with galvanic isolation.') },
      { name: t('Disque bleu (CY1)', 'القرص الأزرق (CY1)', 'Blue disc (CY1)'), role: t('Condensateur de sécurité Y1 qui réduit les parasites HF.', 'مكثّف أمان Y1 لتقليل التشويش.', 'Class-Y1 safety capacitor shunting HF EMI.') },
      { name: t('Diode rapide (D3)', 'دايود سريع (D3)', 'Fast diode (D3)'), role: t('Redresse les impulsions HF du secondaire vers C2.', 'تقوّم نبضات الثانوي نحو C2.', 'Rectifies secondary HF pulses into C2.') },
      { name: t('Résistance précharge (R6)', 'مقاومة الحمل الأدنى (R6)', 'Preload resistor (R6)'), role: t('Évite la montée de tension au-dessus de 5 V quand aucune charge n’est branchée.', 'تمنع ارتفاع الجهد فوق 5 V عند اللاحمل.', 'Prevents output from floating above 5 V at no load.') },
    ],
  },
};
