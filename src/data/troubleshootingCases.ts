import { BiText } from '../types';
import { Pcb, Pt } from '../components/pcb/PcbEngine';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export interface FaultCase {
  id: string;
  title: BiText;
  difficulty: BiText;
  tag: string;
  umax: string;
  symptom: BiText;
  hint: BiText;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
  build: (b: Pcb, fixed: boolean) => string;
}

const PINK = '#fda4af';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const RED = '#f87171';
const GREEN = '#86efac';

export const FAULT_CASES: FaultCase[] = [
  {
    id: 'blown-fuse',
    title: t('Alimentation secteur morte (230 V)', 'مصدر طاقة ميت (230 V)', 'Dead mains supply (230 V)'),
    difficulty: t('Débutant', 'مبتدئ', 'Beginner'),
    tag: 'DIAG·01 FUSE/MOV',
    umax: '325 V',
    symptom: t(
      'Aucune tension DC après le pont redresseur. La varistance MOV est intacte mais le témoin de sortie reste éteint.',
      'لا يوجد جهد مستمر بعد جسر التقويم. المقاومة المتغيرة MOV سليمة لكن مؤشر الخرج منطفئ.',
      'Zero DC output after the bridge rectifier. The MOV varistor looks intact and the output indicator stays off.'
    ),
    hint: t(
      'Placez la sonde DMM avant puis après F1 sur la ligne de phase.',
      'ضع مسبار DMM قبل وبعد المصهر F1 على خط الطور.',
      'Probe with the DMM right before and after F1 on the live line.'
    ),
    question: t(
      'Quel composant empêche la tension d’atteindre le pont de diodes BR1 ?',
      'أيّ مكوّن يمنع وصول الجهد إلى جسر الدايودات BR1؟',
      'Which component prevents voltage from reaching bridge rectifier BR1?'
    ),
    options: [
      t('Fusible F1 fondu (circuit ouvert)', 'المصهر F1 محترق (دارة مفتوحة)', 'Blown fuse F1 (open circuit)'),
      t('Condensateur de filtrage C1 en court-circuit', 'مكثّف الترشيح C1 في قصر', 'Filter capacitor C1 shorted'),
      t('Résistance de décharge R1 trop faible', 'مقاومة التفريغ R1 صغيرة جداً', 'Bleeder resistor R1 too low'),
      t('Pont BR1 câblé à l’envers', 'جسر BR1 موصول بالعكس', 'Bridge BR1 wired backwards'),
    ],
    correctIndex: 0,
    explanation: t(
      'En amont de F1 on mesure 230 V~, et 0 V~ immédiatement en aval : le filament interne du fusible en verre est coupé. Avant de le remplacer, il faut toujours vérifier l’absence de court-circuit sur le pont BR1 et la varistance RV1.',
      'قبل F1 نقيس 230 V~ وبعده مباشرة 0 V~: فتيل المصهر الزجاجي مقطوع. قبل استبداله يجب التحقق من عدم وجود قصر في BR1 أو RV1.',
      'Upstream of F1 reads 230 V~ while downstream reads 0 V~: the glass fuse filament is open. Always check BR1 and MOV RV1 for shorts before replacing a blown fuse.'
    ),
    build: (b, fixed) => {
      const j = b.terminal('J1', 8, 32, 90, '230 V~', ['L', 'N'], 'ac');
      const f = b.fuse('F1', 26, 16, 0, { blown: !fixed, glow: fixed ? 0.25 : 0 });
      b.mov('RV1', 26, 36, 0, { label: '275V' });
      const br = b.bridge('BR1', 50, 26, 0, { label: 'KBP206' });
      const c1 = b.cap('C1', 72, 32, 90, 47e-6, 400, { charge: fixed ? 0.9 : 0 });
      const d = b.led('D1', 88, 22, 90, fixed ? 1 : 0, '#22c55e');
      const r1 = b.res('R1', 88, 38, 90, '473');
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 16], f.p1]], v: 0.72, ac: true, flow: fixed ? 0.75 : 0 });
      b.net({ paths: [[f.p2, [42, 16], [42, 28.8], br.ac1]], v: fixed ? 0.72 : 0, ac: true, flow: fixed ? 0.75 : 0 });
      b.net({ paths: [[j.p2, [16, 48], [51.4, 48], br.ac2]], v: 0, ac: true, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[br.pos, [45.8, 12], [72, 12], c1.p1], [[72, 12], [88, 12], d.p1]], v: fixed ? 1 : 0, flow: fixed ? 0.7 : 0 });
      b.net({ paths: [[d.p2, r1.p1]], v: fixed ? 0.65 : 0, flow: fixed ? 0.5 : 0 });
      b.net({ paths: [[br.neg, [54.2, 52], [88, 52], r1.p2], [c1.p2, [72, 52]]], v: 0, flow: fixed ? 0.7 : 0 });
      b.co(18, 16, 1.5, '230 V~', AMBER, -30, -45);
      b.co(35, 16, 1.5, fixed ? '230 V~' : '0 V~', fixed ? GREEN : RED, 10, -55);
      b.co(72, 32, 8, fixed ? '325 V DC' : '0 V DC', fixed ? SKY : RED, 10, 75);
      return fixed ? 'Carte réparée : F1 intact, 325 V DC sur C1' : 'Panne active : inspectez F1 avec la sonde DMM';
    },
  },
  {
    id: 'open-series-r',
    title: t('Charge LED USB-C éteinte', 'حمل LED عبر USB-C منطفئ', 'Dead USB-C LED indicator'),
    difficulty: t('Débutant', 'مبتدئ', 'Beginner'),
    tag: 'DIAG·02 USB-C/SW',
    umax: '5 V',
    symptom: t(
      'L’interrupteur à bascule SW1 est enclenché (ON) et le port USB-C délivre bien 5 V, mais le bargraphe et la LED restent éteints.',
      'مفتاح SW1 في وضع ON ومنفذ USB-C يخرج 5 V، لكن الشريط الضوئي وLED منطفئان.',
      'Toggle switch SW1 is ON and the USB-C port supplies 5 V, yet the bargraph and LED stay dark.'
    ),
    hint: t(
      'Comparez la tension avant et après la résistance de limitation R1.',
      'قارن الجهد قبل وبعد مقاومة التحديد R1.',
      'Compare the voltage before and after current-limiting resistor R1.'
    ),
    question: t('Quelle est l’origine la plus probable de la panne ?', 'ما السبب الأرجح لهذا العطل؟', 'What is the most likely root cause?'),
    options: [
      t('Résistance R1 coupée (circuit ouvert)', 'المقاومة R1 مقطوعة (دارة مفتوحة)', 'Open resistor R1'),
      t('Port USB-C non soudé', 'منفذ USB-C غير ملحوم', 'Unsoldered USB-C port'),
      t('LED D1 en court-circuit', 'الدايود D1 في قصر', 'Shorted LED D1'),
      t('Tension USB trop élevée (12 V)', 'جهد USB مرتفع جداً (12 V)', 'USB voltage too high (12 V)'),
    ],
    correctIndex: 0,
    explanation: t(
      'La sonde indique 5,0 V à l’entrée de R1 et 0 V sur sa sortie : R1 est ouverte, ce qui coupe tout courant vers D1 et le bargraphe.',
      'المسبار يُظهر 5.0 V عند مدخل R1 و0 V عند مخرجها: المقاومة R1 مقطوعة مما يوقف التيار كلياً.',
      'Probing shows 5.0 V entering R1 and 0 V leaving it: R1 is open, blocking all current to D1 and the bargraph.'
    ),
    build: (b, fixed) => {
      b.usbc('USB1', 10, 30, 90);
      const sw = b.toggle('SW1', 28, 18, 0, true);
      const r1 = b.res('R1', 50, 18, 0, fixed ? '221' : 'OPEN');
      const d1 = b.led('D1', 72, 24, 90, fixed ? 1 : 0, '#22c55e');
      b.bargraph('LVL', 72, 46, 0, fixed ? 0.8 : 0);
      b.net({ paths: [[[14, 28], [20, 28], [20, 18], sw.p1]], v: 1, flow: fixed ? 0.6 : 0 });
      b.net({ paths: [[sw.p2, r1.p1]], v: 1, flow: fixed ? 0.6 : 0 });
      b.net({ paths: [[r1.p2, [72, 18], d1.p1]], v: fixed ? 0.64 : 0, flow: fixed ? 0.6 : 0 });
      b.net({ paths: [[d1.p2, [72, 38], [14, 38]]], v: 0, flow: fixed ? 0.6 : 0, rev: true });
      b.co(40, 18, 1.2, '5.0 V', AMBER, -25, -45);
      b.co(62, 18, 1.2, fixed ? '3.2 V' : '0.0 V', fixed ? GREEN : RED, 20, -45);
      b.co(72, 24, 1.5, fixed ? 'I = 8.2 mA' : 'I = 0 mA', fixed ? SKY : RED, 55, 10);
      return fixed ? 'R1 remplacée (220 Ω) : 8,2 mA dans la LED' : 'Panne active : tension coupée entre R1 et D1';
    },
  },
  {
    id: 'trimmer-drift',
    title: t('Seuil de température déréglé (buzzer actif)', 'انحراف عتبة الحرارة (الصفّارة تعمل)', 'Drifted temperature threshold (alarm buzzing)'),
    difficulty: t('Intermédiaire', 'متوسّط', 'Intermediate'),
    tag: 'DIAG·03 TRIM/BUZZ',
    umax: '5 V',
    symptom: t(
      'L’afficheur 7 segments indique la bonne consigne (7) mais le buzzer piézo BZ1 sonne en continu alors que la température est normale.',
      'شاشة 7 مقاطع تُظهر القيمة الصحيحة (7) لكن الصفّارة BZ1 ترنّ باستمرار رغم أن الحرارة طبيعية.',
      'The 7-segment display shows the normal setpoint (7) but piezo buzzer BZ1 sounds continuously at room temperature.'
    ),
    hint: t(
      'Mesurez le curseur central du potentiomètre trimmer RV1.',
      'قس الجهد على المنزلق الأوسط للمقاومة المتغيرة RV1.',
      'Measure the center wiper pin of trimmer potentiometer RV1.'
    ),
    question: t('Que révèle la mesure sur le curseur de RV1 ?', 'ماذا يكشف القياس على منزلق RV1؟', 'What does the reading on RV1’s wiper reveal?'),
    options: [
      t('Curseur bloqué près de 0 V (seuil effondré)', 'المنزلق عالق قرب 0 V (عتبة منخفضة جداً)', 'Wiper stuck near 0 V (collapsed threshold)'),
      t('Buzzer BZ1 alimenté en alternatif', 'الصفّارة BZ1 مغذّاة بمتردد', 'Buzzer BZ1 fed with AC'),
      t('Afficheur 7 segments en court-circuit', 'شاشة 7 مقاطع في قصر', '7-segment display shorted'),
      t('Quartz absent sur la ligne 5 V', 'البلّورة مفقودة على خط 5 V', 'Missing crystal on 5 V rail'),
    ],
    correctIndex: 0,
    explanation: t(
      'RV1 fixe la tension de référence du comparateur. Si son curseur tombe à 0,2 V au lieu de 2,5 V, la sortie bascule en permanence et déclenche le buzzer BZ1.',
      'تحدّد RV1 جهد المرجع للمقارن. عندما ينخفض جهد المنزلق إلى 0.2 V بدل 2.5 V يُفعّل المقارن الصفّارة BZ1 دائماً.',
      'RV1 sets the comparator reference voltage. When its wiper drops to 0.2 V instead of 2.5 V, the comparator latches the alarm buzzer BZ1 on.'
    ),
    build: (b, fixed) => {
      const j = b.terminal('J1', 8, 32, 90, '5 V', ['+', '−'], 'dc');
      const rv = b.trimmer('RV1', 30, 22, 0, fixed ? 0.5 : 0.04, '10K');
      b.seg7('DSP1', 54, 24, 0, '7', fixed ? '#22c55e' : '#ef4444');
      const bz = b.buzzer('BZ1', 80, 32, 0, fixed ? 0 : 0.95);
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 12], [27.5, 12], rv.p1]], v: 1, flow: 0.35 });
      b.net({ paths: [[rv.p2, [30, 36], [50, 36], bz.p1]], v: fixed ? 0.5 : 0.04, flow: fixed ? 0.05 : 0.8 });
      b.net({ paths: [[rv.p3, [32.5, 50], [16, 50], [16, j.p2[1]], j.p2], [bz.p2, [83.5, 50], [32.5, 50]]], v: 0, flow: fixed ? 0.15 : 0.8, rev: true });
      b.co(30, 22, 6, fixed ? 'V_ref = 2.50 V' : 'V_ref = 0.20 V', fixed ? GREEN : RED, -15, -55);
      b.co(80, 32, 5, fixed ? 'Alarme OFF' : 'Alarme ON', fixed ? SKY : RED, 10, 65);
      return fixed ? 'RV1 recalibré à 2,50 V : alarme coupée' : 'Panne active : RV1 déréglé à 0,20 V';
    },
  },
  {
    id: 'dead-crystal',
    title: t('Microcontrôleur figé (horloge absente)', 'متحكّم دقيق متوقّف (انقطاع الساعة)', 'Frozen MCU (missing clock)'),
    difficulty: t('Intermédiaire', 'متوسّط', 'Intermediate'),
    tag: 'DIAG·04 XTAL/QFN',
    umax: '3.3 V',
    symptom: t(
      'Le rail 3,3 V est stable et le port USB-C est alimenté, mais l’afficheur reste figé sur « - » et le bargraphe est éteint.',
      'خط 3.3 V مستقر ومنفذ USB-C يعمل، لكن الشاشة عالقة على "-" والشريط الضوئي منطفئ.',
      'The 3.3 V rail is solid and USB-C power is good, yet the display is stuck on "-" and the bargraph stays off.'
    ),
    hint: t(
      'Vérifiez les broches XTAL du quartz Q1 et le signal d’horloge 16 MHz.',
      'تحقق من أطراف البلّورة Q1 وإشارة الساعة 16 MHz.',
      'Inspect the XTAL pins on crystal Y1 and the 16 MHz clock node.'
    ),
    question: t('Quel défaut bloque l’exécution du microcontrôleur U1 ?', 'ما العطل الذي يوقف عمل المتحكّم U1؟', 'Which fault halts microcontroller U1?'),
    options: [
      t('Quartz Y1 inactif (aucune oscillation 16 MHz)', 'البلّورة Y1 لا تهتز (انعدام 16 MHz)', 'Crystal Y1 not oscillating (no 16 MHz clock)'),
      t('Surtension 5 V sur le rail 3,3 V', 'فرط جهد 5 V على خط 3.3 V', '5 V surge on the 3.3 V rail'),
      t('Bargraphe inversé', 'الشريط الضوئي معكوس', 'Bargraph reversed'),
      t('Masse absente sur J1', 'الأرضي مفقود على J1', 'Missing ground on J1'),
    ],
    correctIndex: 0,
    explanation: t(
      'U1 reçoit bien son alimentation 3,3 V, mais sans oscillation du quartz Y1 (16 MHz), le cœur reste arrêté : vérifiez les condensateurs de charge et les soudures de Y1.',
      'يصل 3.3 V إلى U1 لكن بدون اهتزاز البلّورة Y1 (16 MHz) يتوقّف المعالج. تحقق من مكثّفات التحميل ولحام Y1.',
      'U1 has clean 3.3 V power, but without oscillation from Y1 (16 MHz) the core cannot run. Check load capacitors and solder joints on Y1.'
    ),
    build: (b, fixed) => {
      b.usbc('J1', 8, 30, 90);
      b.qfn('U1', 42, 28, 'MCU');
      const y1 = b.crystal('Y1', 26, 46, 0, '16MHz');
      b.cap('C1', 20, 55, 0, 22e-12, 50, {});
      b.cap('C2', 32, 55, 0, 22e-12, 50, {});
      b.seg7('DSP1', 72, 20, 0, fixed ? '8' : '-', fixed ? '#22c55e' : '#f59e0b');
      b.bargraph('RUN', 72, 44, 0, fixed ? 0.9 : 0);
      b.net({ paths: [[[14, 26], [38.3, 25.8]]], v: 1, flow: 0.5 });
      b.net({ paths: [[y1.p1, [23.5, 34], [38.3, 30.2]], [y1.p2, [28.5, 38], [38.3, 30.2]]], v: fixed ? 0.5 : 0, ac: fixed, flow: fixed ? 0.85 : 0 });
      b.net({ paths: [[[45.7, 25.8], [67, 20]], [[45.7, 30.2], [58, 30.2], [58, 44], [64, 44]]], v: fixed ? 0.9 : 0.1, flow: fixed ? 0.7 : 0 });
      b.co(42, 28, 1.2, 'VDD = 3.3 V', GREEN, -20, -60);
      b.co(26, 46, 3.8, fixed ? '16.00 MHz ~' : '0 Hz (PLAT)', fixed ? PINK : RED, -20, 55);
      b.co(72, 20, 4.2, fixed ? 'MCU OK' : 'FIGÉ', fixed ? GREEN : AMBER, 20, -50);
      return fixed ? 'Horloge 16 MHz rétablie : système actif' : 'Panne active : alimentation OK mais horloge absente';
    },
  },
  {
    id: 'shorted-bridge',
    title: t('Ondulation excessive après le pont BR1', 'تموّج مفرط بعد جسر التقويم BR1', 'Excessive ripple after bridge BR1'),
    difficulty: t('Avancé', 'متقدّم', 'Advanced'),
    tag: 'DIAG·05 CAP/ESR',
    umax: '24 V',
    symptom: t(
      'Le redresseur 24 V fournit seulement 15,2 V moyens avec un fort ronflement 100 Hz sur la charge.',
      'المقوّم 24 V يخرج 15.2 V فقط مع طنين قوي بتردد 100 Hz على الحمل.',
      'The 24 V rectifier delivers only 15.2 V average with heavy 100 Hz ripple under load.'
    ),
    hint: t(
      'Inspectez la tension et l’état thermique du condensateur réservoir C1.',
      'افحص الجهد والحالة الحرارية لمكثّف الخزّان C1.',
      'Inspect the voltage ripple and thermal glow on bulk capacitor C1.'
    ),
    question: t('Quel composant a perdu sa capacité de filtrage ?', 'أيّ مكوّن فقد سعة الترشيح؟', 'Which component has lost its filtering capacitance?'),
    options: [
      t('Condensateur électrolytique C1 sec / ESR élevée', 'المكثّف الكيميائي C1 جاف / ESR مرتفعة', 'Dried-out capacitor C1 / high ESR'),
      t('Fusible F1 surdimensionné', 'المصهر F1 أكبر من اللازم', 'Oversized fuse F1'),
      t('Interrupteur SW1 bloqué fermé', 'المفتاح SW1 عالق مغلق', 'Switch SW1 stuck closed'),
      t('Varistance RV1 ouverte', 'المقاومة المتغيرة RV1 مفتوحة', 'Open varistor RV1'),
    ],
    correctIndex: 0,
    explanation: t(
      'Un condensateur réservoir sec (ESR élevée) ne stocke plus d’énergie entre deux crêtes du secteur : la tension moyenne chute et l’ondulation 100 Hz bondit.',
      'المكثّف الجاف (ESR مرتفعة) لا يخزّن الطاقة بين قمم الشبكة مما يؤدي لهبوط الجهد المتوسط وارتفاع التموّج 100 Hz.',
      'A dried-out bulk capacitor (high ESR) cannot hold charge between rectified peaks, collapsing the average DC voltage and spiking 100 Hz ripple.'
    ),
    build: (b, fixed) => {
      const j = b.terminal('J1', 8, 32, 90, '18 V~', ['~', '~'], 'ac');
      const f = b.fuse('F1', 24, 16, 0, { blown: false, glow: 0.2 });
      const br = b.bridge('BR1', 44, 24, 0, { label: 'KBP' });
      const c1 = b.cap('C1', 68, 32, 90, 1000e-6, 35, { charge: fixed ? 0.95 : 0.3, alarm: !fixed, heat: fixed ? 0 : 0.65 });
      const sw = b.toggle('SW1', 86, 22, 90, true);
      const r = b.res('R_L', 86, 44, 90, '101');
      b.net({ paths: [[j.p1, [16, 16], f.p1]], v: 0.75, ac: true, flow: 0.7 });
      b.net({ paths: [[f.p2, [42.6, 16], br.ac1]], v: 0.75, ac: true, flow: 0.7 });
      b.net({ paths: [[j.p2, [16, 48], [45.4, 48], br.ac2]], v: 0, ac: true, flow: 0.7 });
      b.net({ paths: [[br.pos, [39.8, 10], [68, 10], c1.p1], [[68, 10], [86, 10], sw.p1]], v: fixed ? 1 : 0.63, ac: !fixed, flow: 0.75 });
      b.net({ paths: [[sw.p2, r.p1]], v: fixed ? 1 : 0.63, ac: !fixed, flow: 0.75 });
      b.net({ paths: [[br.neg, [48.2, 54], [86, 54], r.p2], [c1.p2, [68, 54]]], v: 0, flow: 0.75, rev: true });
      b.co(68, 32, 10, fixed ? '24.0 V · ΔV = 0.8 V' : '15.2 V · ΔV = 11 V', fixed ? GREEN : RED, -15, -60);
      b.co(86, 44, 1.5, fixed ? 'I = 240 mA' : 'Ronflement 100 Hz', fixed ? SKY : AMBER, -10, 58);
      return fixed ? 'C1 remplacé : tension lissée à 24,0 V' : 'Panne active : C1 sec provoque une forte ondulation';
    },
  },
  {
    id: 'tripped-mov',
    title: t('Protection surtension déclenchée', 'تفعيل حماية فرط الجهد', 'Surge protection tripped'),
    difficulty: t('Avancé', 'متقدّم', 'Advanced'),
    tag: 'DIAG·06 MOV/PROT',
    umax: '230 V',
    symptom: t(
      'Après un orage, la carte ne démarre plus et le fusible F1 saute immédiatement à chaque remplacement.',
      'بعد عاصفة كهربائية، لا تعمل البطاقة ويحترق المصهر F1 فوراً عند كل استبدال.',
      'After a power surge, the board is dead and fuse F1 blows immediately whenever replaced.'
    ),
    hint: t(
      'Observez l’état thermique de la varistance RV1 en parallèle de l’entrée secteur.',
      'راقب الحالة الحرارية للمقاومة المتغيرة RV1 الموصولة على التوازي مع الدخل.',
      'Check the MOV varistor RV1 placed across the mains input terminals.'
    ),
    question: t('Pourquoi le fusible F1 saute-t-il instantanément ?', 'لماذا يحترق المصهر F1 فوراً؟', 'Why does fuse F1 blow immediately?'),
    options: [
      t('Varistance RV1 en court-circuit permanent', 'المقاومة المتغيرة RV1 في قصر دائم', 'MOV varistor RV1 shorted permanently'),
      t('Quartz Y1 défectueux', 'البلّورة Y1 معطلة', 'Faulty crystal Y1'),
      t('Afficheur DSP1 débranché', 'الشاشة DSP1 مفصولة', 'Display DSP1 disconnected'),
      t('Bouton de réglage ouvert', 'مفتاح الضبط مفتوح', 'Control button open'),
    ],
    correctIndex: 0,
    explanation: t(
      'La varistance MOV se sacrifie en absorbant la surtension : elle finit souvent en court-circuit franc entre Phase et Neutre, ce qui fait fondre F1 pour protéger l’aval.',
      'تضحّي MOV بنفسها عند فرط الجهد وقد تصبح قصراً صريحاً بين الطور والحيادي مما يفجّر المصهر F1 لحماية الدارة.',
      'A sacrificial MOV varistor often fails shorted across Line and Neutral after absorbing a surge, repeatedly blowing F1 to protect downstream circuitry.'
    ),
    build: (b, fixed) => {
      const j = b.terminal('J1', 8, 32, 90, '230 V~', ['L', 'N'], 'ac');
      const f = b.fuse('F1', 28, 18, 0, { blown: !fixed, glow: fixed ? 0.2 : 0.9 });
      b.mov('RV1', 46, 32, 0, { label: fixed ? '275V' : 'SHORT', color: fixed ? '#0284c7' : '#dc2626' });
      const d = b.led('D_OK', 76, 24, 90, fixed ? 1 : 0, '#22c55e');
      b.buzzer('BZ1', 76, 44, 0, fixed ? 0 : 0.8);
      b.net({ paths: [[j.p1, [16, 18], f.p1]], v: 1, ac: true, flow: fixed ? 0.5 : 0.95 });
      b.net({ paths: [[f.p2, [46, 18], [46, 29.5]], [[46, 18], [76, 18], d.p1]], v: fixed ? 1 : 0, ac: true, flow: fixed ? 0.5 : 0 });
      b.net({ paths: [[j.p2, [16, 48], [46, 48], [46, 34.5]], [[46, 48], [76, 48], d.p2]], v: 0, ac: true, flow: fixed ? 0.5 : 0 });
      b.co(46, 32, 8.6, fixed ? 'RV1 > 10 MΩ' : 'RV1 = 0.2 Ω (CC)', fixed ? GREEN : RED, 5, -55);
      b.co(28, 18, 3, fixed ? 'F1 OK' : 'F1 COUPÉ', fixed ? SKY : RED, -45, -50);
      return fixed ? 'RV1 et F1 remplacés : protection active' : 'Panne active : court-circuit sur RV1 déclenchant F1';
    },
  },
];
