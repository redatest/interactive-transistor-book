import { BiText } from '../types';
import { Pcb, Pt } from '../components/pcb/PcbEngine';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export interface FaultCase {
  id: string;
  category?: 'general' | 'smps-tx';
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
  {
    id: 'smps-pri-open',
    category: 'smps-tx',
    title: t('SMPS : primaire TR1 coupé', 'SMPS: الملف الأولي TR1 مقطوع', 'SMPS: open primary winding'),
    difficulty: t('Intermédiaire', 'متوسّط', 'Intermediate'),
    tag: 'DIAG·07 SMPS·TX',
    umax: '325 V',
    symptom: t(
      'Le bus haute tension est bien présent (325 V DC sur C1) et le fusible F1 est intact, mais aucune tension n’apparaît sur le drain de Q1 ni au secondaire 12 V.',
      'جهد الخط العالي موجود (325 V DC على C1) والمصهر F1 سليم، لكن لا يوجد جهد على مصرف Q1 ولا على المخرج الثانوي 12 V.',
      'The 325 V DC bulk bus on C1 is present and fuse F1 is intact, yet Q1 drain and the 12 V secondary output both read 0 V.'
    ),
    hint: t(
      'Comparez la tension entre la broche primaire p1 (haut de TR1) et la broche p2 (bas de TR1 reliée au drain de Q1).',
      'قارن الجهد بين الطرف الأولي p1 (أعلى TR1) والطرف p2 (أسفل TR1 المتصل بمصرف Q1).',
      'Compare the DMM reading between primary pin p1 (top of TR1) and pin p2 (bottom of TR1 tied to Q1 drain).'
    ),
    question: t(
      'Quelle panne explique 325 V sur p1 mais 0 V sur p2 et le drain de Q1 ?',
      'ما العطل الذي يفسّر وجود 325 V على p1 و0 V على p2 ومصرف Q1؟',
      'What fault explains 325 V on p1 but 0 V on p2 and Q1 drain?'
    ),
    options: [
      t('Enroulement primaire de TR1 coupé (fil rompu ou soudure fissurée)', 'انقطاع الملف الأولي في TR1 (سلك مقطوع أو لحام متشقق)', 'TR1 primary winding open (broken wire or cracked joint)'),
      t('Diode secondaire D1 inversée', 'الديود الثانوي D1 معكوس', 'Secondary diode D1 reversed'),
      t('Condensateur de sortie C2 sec', 'مكثّف الخرج C2 جاف', 'Output capacitor C2 dried out'),
      t('Optocoupleur OK1 trop sensible', 'المقرن الضوئي OK1 حساس جداً', 'Optocoupler OK1 overly sensitive'),
    ],
    correctIndex: 0,
    explanation: t(
      'Dans un flyback, le 325 V DC doit traverser tout l’enroulement primaire pour atteindre le drain de Q1. S’il reste bloqué en amont (p1 = 325 V, p2 = 0 V), le bobinage primaire ou sa soudure est coupé.',
      'في دارة Flyback يجب أن يمر جهد 325 V DC عبر الملف الأولي ليصل إلى مصرف Q1. إذا بقي على p1 وانعدم على p2 فالملف الأولي أو لحامه مقطوع.',
      'In a flyback converter, the 325 V DC bus feeds Q1 drain through the primary winding. Reading 325 V at p1 and 0 V at p2 proves the primary winding or its joint is open.'
    ),
    build: (b, fixed) => {
      b.outline(58, 32, 0.8, 56);
      b.text(58, 62, 'ISOLATION', 1.7, 'middle', '#fca5a5');
      b.text(4, 5, 'HV', 2.2, 'start', PINK);
      b.text(96, 5, 'LV', 2.2, 'end', SKY);

      const j1 = b.terminal('J1', 7, 30, 90, '230 V~', ['L', 'N'], 'ac');
      const f1 = b.fuse('F1', 15, 16, 0, { blown: false, glow: fixed ? 0.35 : 0.05 });
      const br = b.bridge('BR1', 26, 28, 90, { label: 'KBP' });
      const c1 = b.cap('C1', 36, 36, 90, 47e-6, 400, { charge: 1 });
      const q1 = b.to220('Q1', 45, 48, 'MOSFET', fixed ? 0.25 : 0);
      const tr = b.transformer('TR1', 58, 28, 'EE19', fixed ? { color: '#f59e0b', amount: 0.3 } : { color: '#ef4444', amount: 0.55 });
      const d1 = b.diode('D1', 75, 22, 0, { label: 'SR360' });
      const c2 = b.cap('C2', 84, 34, 90, 1000e-6, 25, { charge: fixed ? 0.9 : 0 });
      const led = b.led('D_OK', 91, 22, 90, fixed ? 1 : 0, '#22c55e');
      const j2 = b.header('J2', 94, 42, ['+12V', 'GND']);

      b.net({ paths: [[j1.p1, [11, 16], f1.p1]], v: 1, ac: true, flow: fixed ? 0.55 : 0.05 });
      b.net({ paths: [[f1.p2, [23.2, 16], [23.2, br.ac1[1]], br.ac1]], v: 1, ac: true, flow: fixed ? 0.55 : 0.05 });
      b.net({ paths: [[j1.p2, [11, 46], [23.2, 46], [23.2, br.ac2[1]], br.ac2]], v: 0, ac: true, flow: fixed ? 0.55 : 0.05 });
      b.net({ paths: [[br.pos, [br.pos[0], 11], [49, 11], tr.p1], [c1.p1, [36, 11]]], v: 1, flow: fixed ? 0.7 : 0 });
      b.net({ paths: [[tr.p2, [49, 39], [45, 39], q1[1]]], v: fixed ? 0.65 : 0, flow: fixed ? 0.75 : 0 });
      b.net({ paths: [[br.neg, [br.neg[0], 55], [47.54, 55], q1[2]], [c1.p2, [36, 55]]], v: 0, flow: fixed ? 0.7 : 0, rev: true });

      b.net({ paths: [[tr.s1, [70, 23], [70, 22], d1.p1]], v: fixed ? 0.14 : 0, ac: fixed, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[d1.p2, [84, 22], c2.p1], [[84, 22], [91, 22], led.p1], [[84, 26], [91, 26], [91, 40.73], j2[0]]], v: fixed ? 0.14 : 0, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[tr.s2, [70, 33], [70, 50], [94, 50], j2[1]], [c2.p2, [84, 50]], [led.p2, [91, 50]]], v: 0, flow: fixed ? 0.65 : 0, rev: true });

      b.co(36, 36, 14, 'Bus 325 V DC', PINK, -55, -52);
      b.co(58, 28, 14, fixed ? 'TR1 OK (L_p 1.2 mH)' : 'TR1 p1–p2 : OL (coupé)', fixed ? GREEN : RED, -10, -72);
      b.co(45, 48, 11, fixed ? 'V_D pulse' : 'V_D = 0.0 V', fixed ? AMBER : RED, -38, 60);
      b.co(84, 34, 12, fixed ? 'OUT +12.0 V' : 'OUT 0.0 V', fixed ? SKY : RED, 15, -50);
      return fixed ? 'TR1 remplacé : primaire passant, +12,0 V rétabli' : 'Panne active : enroulement primaire de TR1 coupé';
    },
  },
  {
    id: 'smps-shorted-turns',
    category: 'smps-tx',
    title: t('SMPS : spires en court-circuit', 'SMPS: قصر بين اللفات الأولية', 'SMPS: shorted primary turns'),
    difficulty: t('Avancé', 'متقدّم', 'Advanced'),
    tag: 'DIAG·08 SMPS·TX',
    umax: '325 V',
    symptom: t(
      'Le fusible F1 grille avec un bruit de grésillement et le transformateur TR1 ainsi que le MOSFET Q1 chauffent anormalement dès la mise sous tension.',
      'يحترق المصهر F1 مع صوت أزيز، ويسخن المحوّل TR1 وترانزستور Q1 بشكل غير طبيعي فور التشغيل.',
      'Fuse F1 blows with a buzzing chirp and both transformer TR1 and MOSFET Q1 overheat severely right at power-on.'
    ),
    hint: t(
      'Regardez l’état thermique de TR1 et Q1 ainsi que la mesure d’inductance L_p annoncée sur le transformateur.',
      'راقب الحرارة على TR1 وQ1 وقيمة المحاثة L_p المقاسة على الملف الأولي.',
      'Inspect the thermal glow on TR1 and Q1 and compare the measured primary inductance L_p.'
    ),
    question: t(
      'Quelle est la cause la plus probable de cette surchauffe instantanée ?',
      'ما السبب الأرجح لهذا التسخين الفوري واحتراق المصهر؟',
      'What is the most likely cause of this instant overheating and blown fuse?'
    ),
    options: [
      t('Spires en court-circuit dans TR1 (vernis isolant dégradé)', 'قصر بين اللفات داخل TR1 (تلف العازل)', 'Shorted turns inside TR1 (enamel insulation breakdown)'),
      t('Condensateur de sortie C2 surdimensionné', 'مكثّف الخرج C2 ذو سعة أكبر من اللازم', 'Oversized output capacitor C2'),
      t('Piste secondaire 12 V légèrement trop fine', 'مسار 12 V الثانوي أرفع قليلاً', 'Secondary 12 V trace slightly thin'),
      t('Absence de charge sur le connecteur J2', 'عدم وجود حمل على الموصل J2', 'No load connected to J2'),
    ],
    correctIndex: 0,
    explanation: t(
      'Lorsque des spires se touchent au primaire, l’inductance L_p s’effondre (ex. 45 µH au lieu de 1,2 mH) : le courant crête monte brutalement, faisant surchauffer TR1/Q1 et sauter F1.',
      'عند تلامس اللفات الأولية تنهار المحاثة L_p (مثلاً 45 µH بدلاً من 1.2 mH) فيرتفع تيار الذروة بشكل حاد، ما يسبّب سخونة TR1 وQ1 واحتراق F1.',
      'Shorted primary turns collapse magnetizing inductance (e.g. 45 µH vs 1.2 mH), causing destructive current spikes that overheat TR1/Q1 and blow F1.'
    ),
    build: (b, fixed) => {
      b.outline(58, 32, 0.8, 56);
      b.text(58, 62, 'ISOLATION', 1.7, 'middle', '#fca5a5');
      b.text(4, 5, 'HV', 2.2, 'start', PINK);
      b.text(96, 5, 'LV', 2.2, 'end', SKY);

      const j1 = b.terminal('J1', 7, 30, 90, '230 V~', ['L', 'N'], 'ac');
      const f1 = b.fuse('F1', 16, 16, 0, { blown: !fixed, glow: fixed ? 0.25 : 0.95 });
      const br = b.bridge('BR1', 27, 28, 90, { label: 'KBP', glow: fixed ? 0.15 : 0.85 });
      const c1 = b.cap('C1', 36, 38, 90, 47e-6, 400, { charge: fixed ? 1 : 0.25 });
      const q1 = b.to220('Q1', 45, 48, 'MOSFET', fixed ? 0.25 : 1);
      const tr = b.transformer('TR1', 58, 28, 'EE19', fixed ? { color: '#f59e0b', amount: 0.25 } : { color: '#ef4444', amount: 0.98 });
      const d1 = b.diode('D1', 75, 22, 0, { label: 'SR360' });
      const c2 = b.cap('C2', 84, 34, 90, 1000e-6, 25, { charge: fixed ? 0.9 : 0 });
      b.buzzer('BZ1', 90, 48, 0, fixed ? 0 : 0.9);
      const led = b.led('D_OK', 91, 20, 90, fixed ? 1 : 0, '#22c55e');

      b.net({ paths: [[j1.p1, [11, 16], f1.p1]], v: 1, ac: true, flow: fixed ? 0.55 : 0.95 });
      b.net({ paths: [[f1.p2, [24.2, 16], [24.2, br.ac1[1]], br.ac1]], v: fixed ? 1 : 0.2, ac: true, flow: fixed ? 0.55 : 0 });
      b.net({ paths: [[j1.p2, [11, 46], [24.2, 46], [24.2, br.ac2[1]], br.ac2]], v: 0, ac: true, flow: fixed ? 0.55 : 0 });
      b.net({ paths: [[br.pos, [br.pos[0], 11], [49, 11], tr.p1], [c1.p1, [36, 11]]], v: fixed ? 1 : 0.25, flow: fixed ? 0.7 : 0 });
      b.net({ paths: [[tr.p2, [49, 39], [45, 39], q1[1]]], v: fixed ? 0.65 : 0.15, flow: fixed ? 0.75 : 0 });
      b.net({ paths: [[br.neg, [br.neg[0], 55], [47.54, 55], q1[2]], [c1.p2, [36, 55]]], v: 0, flow: fixed ? 0.7 : 0, rev: true });

      b.net({ paths: [[tr.s1, [70, 23], [70, 22], d1.p1]], v: fixed ? 0.14 : 0, ac: fixed, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[d1.p2, [84, 22], c2.p1], [[84, 20], [91, 20], led.p1]], v: fixed ? 0.14 : 0, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[tr.s2, [70, 33], [70, 42], [91, 42]], [c2.p2, [84, 42]], [led.p2, [91, 42]]], v: 0, flow: fixed ? 0.65 : 0, rev: true });

      b.co(16, 16, 3, fixed ? 'F1 OK (1 A)' : 'F1 FONDU', fixed ? SKY : RED, -38, -50);
      b.co(58, 28, 14, fixed ? 'L_p = 1.2 mH · I_pk 0.6 A' : 'L_p = 45 µH · I_pk > 4.8 A', fixed ? GREEN : RED, -6, -74);
      b.co(45, 48, 11, fixed ? 'T = 42 °C' : 'Q1 SURCHAUFFE', fixed ? SKY : RED, -45, 58);
      b.co(90, 48, 6, fixed ? 'Silencieux' : 'Bruit 400 Hz', fixed ? GREEN : AMBER, 5, 55);
      return fixed ? 'TR1 et F1 remplacés : inductance rétablie, régime normal' : 'Panne active : spires en court-circuit au primaire de TR1';
    },
  },
  {
    id: 'smps-aux-open',
    category: 'smps-tx',
    title: t('SMPS : enroulement auxiliaire coupé', 'SMPS: الملف المساعد VCC مقطوع', 'SMPS: open auxiliary VCC winding'),
    difficulty: t('Avancé', 'متقدّم', 'Advanced'),
    tag: 'DIAG·09 SMPS·TX',
    umax: '325 V',
    symptom: t(
      'L’alimentation démarre en mode « hoquet » : le témoin de sortie clignote brièvement toutes les 0,4 s et la tension V_CC du contrôleur oscille entre 14 V et 7 V.',
      'تقلع وحدة التغذية بنمط «التقطّع»: يومض مؤشر الخرج لحظياً كل 0.4 ثانية ويتذبذب جهد V_CC للمتحكم بين 14 V و7 V.',
      'The supply hiccups endlessly: the output LED blinks every 0.4 s and controller V_CC ramps between 14 V and 7 V.'
    ),
    hint: t(
      'Suivez la piste de l’enroulement auxiliaire AUX (broche en bas à gauche de TR1) jusqu’à la diode D_AUX et au condensateur C_VCC.',
      'تتبّع مسار الملف المساعد AUX (أسفل يسار TR1) وصولاً إلى الديود D_AUX والمكثّف C_VCC.',
      'Probe the AUX winding pin (bottom-left of TR1) feeding diode D_AUX and bulk cap C_VCC.'
    ),
    question: t(
      'Pourquoi le contrôleur PWM U1 redémarre-t-il en boucle sans rester allumé ?',
      'لماذا يعيد المتحكم U1 الإقلاع بشكل متكرر دون أن يبقى يعمل؟',
      'Why does PWM controller U1 boot-loop instead of staying running?'
    ),
    options: [
      t('Enroulement auxiliaire AUX de TR1 coupé (plus d’auto-alimentation)', 'الملف المساعد AUX في TR1 مقطوع (انقطاع التغذية الذاتية)', 'TR1 auxiliary winding open (no self-sustaining V_CC)'),
      t('Résistance de démarrage R_ST en court-circuit', 'مقاومة الإقلاع R_ST في قصر', 'Startup resistor R_ST shorted'),
      t('Surtension sur le secondaire 12 V', 'فرط جهد على المخرج الثانوي 12 V', 'Overvoltage on the 12 V secondary'),
      t('Pont redresseur BR1 ouvert', 'جسر التقويم BR1 مفتوح', 'Bridge rectifier BR1 open'),
    ],
    correctIndex: 0,
    explanation: t(
      'La résistance R_ST charge lentement C_VCC pour lancer le démarrage. Une fois lancé, c’est l’enroulement auxiliaire de TR1 qui doit maintenir V_CC ≈ 12 V. S’il est coupé, C_VCC se décharge jusqu’au seuil UVLO et le cycle recommence.',
      'تشحن R_ST المكثّف C_VCC ببطء لبدء التشغيل، وبعدها يتكفّل الملف المساعد بتثبيت V_CC ≈ 12 V. عند انقطاعه ينخفض الجهد دون عتبة UVLO ويتكرر الإقلاع.',
      'Startup resistor R_ST only kicks off C_VCC. Once switching begins, TR1’s auxiliary winding must hold V_CC near 12 V. When it opens, C_VCC drains below UVLO and loops forever.'
    ),
    build: (b, fixed) => {
      b.outline(58, 32, 0.8, 56);
      b.text(58, 62, 'ISOLATION', 1.7, 'middle', '#fca5a5');
      b.text(4, 5, 'HV', 2.2, 'start', PINK);
      b.text(96, 5, 'LV', 2.2, 'end', SKY);

      const c1 = b.cap('C1', 12, 30, 90, 47e-6, 400, { charge: 1 });
      const rst = b.res('R_ST', 24, 22, 90, '334');
      const u1 = b.dip4('U1', 28, 44, 'PWM', fixed ? { color: '#22c55e', amount: 0.4 } : { color: '#f59e0b', amount: 0.7 });
      const cvcc = b.cap('C_VCC', 40, 49, 90, 22e-6, 25, { charge: fixed ? 0.9 : 0.35, alarm: !fixed });
      const daux = b.diode('D_AUX', 47, 42, 180, { label: '4148' });
      const q1 = b.to220('Q1', 41, 28, 'MOSFET', fixed ? 0.25 : 0.1);
      const tr = b.transformer('TR1', 58, 26, 'EE19', fixed ? { color: '#f59e0b', amount: 0.28 } : { color: '#f59e0b', amount: 0.08 });
      // Broche auxiliaire supplémentaire sur le primaire de TR1
      const auxPin: Pt = [51, 38];
      b.padTht(auxPin[0], auxPin[1], 1.1);

      const d1 = b.diode('D1', 76, 21, 0, { label: 'SR360' });
      const c2 = b.cap('C2', 85, 32, 90, 1000e-6, 25, { charge: fixed ? 0.9 : 0.18 });
      const led = b.led('D_OK', 92, 21, 90, fixed ? 1 : 0.18, '#22c55e');

      // Bus HV et démarrage
      b.net({ paths: [[c1.p1, [12, 11], [49, 11], tr.p1], [[24, 11], rst.p1]], v: 1, flow: fixed ? 0.65 : 0.2 });
      b.net({ paths: [[rst.p2, [24, 34], [24.19, 34], u1[4]], [[24.19, 34], [40, 34], cvcc.p1]], v: fixed ? 0.12 : 0.07, flow: fixed ? 0.35 : 0.12 });
      b.net({ paths: [[tr.p2, [49, 31], [45, 31], [45, 25], q1[1]]], v: fixed ? 0.65 : 0.25, flow: fixed ? 0.7 : 0.15 });
      b.net({ paths: [[c1.p2, [12, 56], [40, 56], cvcc.p2], [[24.19, 56], u1[3]], [[43.54, 56], [43.54, 36], q1[2]]], v: 0, flow: fixed ? 0.6 : 0.12, rev: true });

      // Liaison auxiliaire -> D_AUX -> C_VCC
      b.net({ paths: [[auxPin, [51, 42], daux.p1]], v: fixed ? 0.14 : 0, ac: fixed, flow: fixed ? 0.6 : 0 });
      b.net({ paths: [[daux.p2, [40, 42], cvcc.p1]], v: fixed ? 0.14 : 0, flow: fixed ? 0.6 : 0 });

      // Secondaire
      b.net({ paths: [[tr.s1, [71, 21], d1.p1]], v: fixed ? 0.14 : 0.05, ac: fixed, flow: fixed ? 0.65 : 0.1 });
      b.net({ paths: [[d1.p2, [85, 21], c2.p1], [[85, 21], [92, 21], led.p1]], v: fixed ? 0.14 : 0.05, flow: fixed ? 0.65 : 0.1 });
      b.net({ paths: [[tr.s2, [71, 31], [71, 48], [92, 48]], [c2.p2, [85, 48]], [led.p2, [92, 48]]], v: 0, flow: fixed ? 0.65 : 0.1, rev: true });

      b.co(40, 49, 10, fixed ? 'V_CC 12.6 V stable' : 'V_CC 14 ↔ 7 V (hoquet)', fixed ? GREEN : AMBER, -35, 52);
      b.co(51, 38, 2, fixed ? 'AUX OK' : 'AUX : 0 V (coupé)', fixed ? SKY : RED, 30, 68);
      b.co(85, 32, 12, fixed ? 'OUT +12.0 V' : 'OUT pulses 2.4 V', fixed ? SKY : AMBER, 15, -52);
      return fixed ? 'Enroulement AUX réparé : V_CC stable à 12,6 V' : 'Panne active : mode hoquet par absence d’auto-alimentation AUX';
    },
  },
  {
    id: 'smps-sec-open',
    category: 'smps-tx',
    title: t('SMPS : secondaire +12 V coupé', 'SMPS: الملف الثانوي +12 V مقطوع', 'SMPS: open +12 V secondary'),
    difficulty: t('Intermédiaire', 'متوسّط', 'Intermediate'),
    tag: 'DIAG·10 SMPS·TX',
    umax: '325 V',
    symptom: t(
      'Sur ce flyback double rail (+12 V et +5 V), le primaire oscille normalement et le rail +5 V est stable, mais le rail +12 V reste à 0,0 V malgré une diode D1 testée bonne.',
      'في هذا المحوّل مزدوج الخرج (+12 V و+5 V)، يعمل الجانب الأولي بشكل طبيعي وخط +5 V مستقر، لكن خط +12 V يبقى 0.0 V رغم سلامة الديود D1.',
      'On this dual-rail flyback (+12 V and +5 V), the primary switches normally and +5 V is steady, yet +12 V stays at 0.0 V even though diode D1 tests good.'
    ),
    hint: t(
      'Comparez l’anode de D1 (enroulement S1) et celle de D2 (enroulement S2) avec la sonde multimètre DMM.',
      'قارن مصعد الديود D1 (الملف S1) ومصعد الديود D2 (الملف S2) باستخدام مسبار DMM.',
      'Compare the DMM voltage on D1 anode (winding S1) against D2 anode (winding S2).'
    ),
    question: t(
      'Pourquoi le +5 V fonctionne-t-il alors que le +12 V est totalement absent ?',
      'لماذا يعمل خرج +5 V بينما ينعدم خرج +12 V تماماً؟',
      'Why is the +5 V rail alive while the +12 V rail is completely dead?'
    ),
    options: [
      t('Enroulement secondaire S1 (+12 V) coupé ou soudure fissurée sur TR1', 'انقطاع الملف الثانوي S1 (+12 V) أو لحامه على TR1', 'Secondary winding S1 (+12 V) open or cracked pin joint'),
      t('Pont redresseur primaire BR1 hors service', 'جسر التقويم الأولي BR1 معطّل', 'Primary bridge rectifier BR1 dead'),
      t('MOSFET Q1 bloqué en permanence', 'ترانزستور Q1 متوقف تماماً', 'MOSFET Q1 stuck off'),
      t('Fusible secteur F1 fondu', 'المصهر الرئيسي F1 محترق', 'Mains fuse F1 blown'),
    ],
    correctIndex: 0,
    explanation: t(
      'Puisque le primaire et le rail +5 V (enroulement S2) fonctionnent, le cœur magnétique et le découpage sont bons. L’absence de signal sur l’anode de D1 isole une coupure interne ou une soudure sèche sur la sortie S1 de TR1.',
      'بما أن الجانب الأولي وخط +5 V (الملف S2) يعملان، فالنواة والتقطيع سليمان. انعدام الجهد على مصعد D1 يحصر العطل في انقطاع الملف S1 أو لحامه على TR1.',
      'Because both the primary and the +5 V rail (S2) run normally, the core and switching stage are healthy. Zero AC on D1 anode isolates an open winding or cracked solder joint on TR1’s S1 output.'
    ),
    build: (b, fixed) => {
      b.outline(58, 32, 0.8, 56);
      b.text(58, 62, 'ISOLATION', 1.7, 'middle', '#fca5a5');
      b.text(4, 5, 'HV', 2.2, 'start', PINK);
      b.text(96, 5, 'LV', 2.2, 'end', SKY);

      const c1 = b.cap('C1', 16, 32, 90, 47e-6, 400, { charge: 1 });
      const q1 = b.to220('Q1', 36, 46, 'MOSFET', 0.25);
      const tr = b.transformer('TR1', 58, 28, 'EE19', { color: '#f59e0b', amount: 0.3 });
      // Broche secondaire S2 supplémentaire (+5 V)
      const s2Pin: Pt = [67, 16];
      b.padTht(s2Pin[0], s2Pin[1], 1.1);

      // Rail +5 V (sain dans les deux cas)
      const d2 = b.diode('D2', 77, 14, 0, { label: 'SR240' });
      const c5 = b.cap('C_5V', 86, 16, 90, 470e-6, 10, { charge: 0.85 });
      const led5 = b.led('D5', 94, 14, 90, 1, '#22c55e');

      // Rail +12 V (coupé en panne)
      const d1 = b.diode('D1', 77, 34, 0, { label: 'SR360' });
      const c12 = b.cap('C_12V', 86, 40, 90, 1000e-6, 25, { charge: fixed ? 0.9 : 0 });
      const led12 = b.led('D12', 94, 34, 90, fixed ? 1 : 0, '#38bdf8');

      // Primaire actif dans les deux cas
      b.net({ paths: [[c1.p1, [16, 11], [49, 11], tr.p1]], v: 1, flow: 0.65 });
      b.net({ paths: [[tr.p2, [49, 36], [36, 36], q1[1]]], v: 0.65, flow: 0.7 });
      b.net({ paths: [[c1.p2, [16, 56], [38.5, 56], q1[2]]], v: 0, flow: 0.65, rev: true });

      // Secondaire S2 (+5 V) toujours actif
      b.net({ paths: [[s2Pin, [71, 16], [71, 14], d2.p1]], v: 0.08, ac: true, flow: 0.55 });
      b.net({ paths: [[d2.p2, [86, 14], c5.p1], [[86, 14], [94, 14], led5.p1]], v: 0.08, flow: 0.55 });

      // Secondaire S1 (+12 V) coupé en panne
      b.net({ paths: [[tr.s1, [71, 23], [71, 34], d1.p1]], v: fixed ? 0.14 : 0, ac: fixed, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[d1.p2, [86, 34], c12.p1], [[86, 34], [94, 34], led12.p1]], v: fixed ? 0.14 : 0, flow: fixed ? 0.65 : 0 });

      // Masse secondaire commune
      b.net({ paths: [[tr.s2, [69, 33], [69, 54], [94, 54]], [c5.p2, [86, 24], [89, 24], [89, 54]], [c12.p2, [86, 54]], [led5.p2, [94, 24]], [led12.p2, [94, 54]]], v: 0, flow: 0.65, rev: true });

      b.co(16, 32, 13, 'Bus 325 V OK', PINK, -45, -52);
      b.co(77, 14, 3, '+5.0 V OK', GREEN, -5, -44);
      b.co(67, 23, 2, fixed ? 'S1 : OK' : 'S1 coupé (0 V AC)', fixed ? SKY : RED, 10, 62);
      b.co(86, 40, 12, fixed ? '+12.0 V OK' : '+12 V : 0.0 V', fixed ? SKY : RED, 14, 48);
      return fixed ? 'Soudure S1 reprise sur TR1 : rails +5 V et +12 V actifs' : 'Panne active : seul le secondaire +12 V (S1) est coupé';
    },
  },
];
