import { BiText } from '../types';
import { Pcb, Pt } from '../components/pcb/PcbEngine';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export interface FaultCase {
  id: string;
  category?: 'general' | 'smps-tx' | 'power';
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
    category: 'power',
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
  {
    id: 'high-esr-cap',
    category: 'power',
    title: t('Buck 5 V instable : condensateur à ESR élevée', 'خافض جهد 5 V غير مستقر: مكثّف بـ ESR مرتفعة', 'Unstable 5 V buck: high-ESR output capacitor'),
    difficulty: t('Intermédiaire', 'متوسّط', 'Intermediate'),
    tag: 'DIAG·11 CAP/ESR',
    umax: '24 V',
    symptom: t(
      'Le convertisseur abaisseur (Buck 24 V → 5 V) redémarre le microcontrôleur en boucle. Le condensateur chimique de sortie C_OUT est tiède et légèrement bombé, avec une forte ondulation haute fréquence.',
      'يعيد خافض الجهد (Buck 24 V → 5 V) تشغيل المتحكم الدقيق باستمرار. المكثّف الكيميائي C_OUT دافئ ومنتفخ قليلاً مع تموّج عالي التردد.',
      'The 24 V → 5 V buck converter repeatedly resets the microcontroller. Output electrolytic C_OUT runs warm and slightly domed, with heavy switching ripple.'
    ),
    hint: t(
      'Comparez l’ESR annoncée et l’ondulation ΔV mesurée directement aux bornes du condensateur de sortie C_OUT.',
      'قارن قيمة ESR والتموّج ΔV المقاسَين مباشرةً على طرفي مكثّف الخرج C_OUT.',
      'Check the ESR value and peak-to-peak ripple ΔV measured directly across output capacitor C_OUT.'
    ),
    question: t(
      'Pourquoi le rail 5 V s’effondre-t-il et provoque-t-il des redémarrages alors que le régulateur U1 fonctionne ?',
      'لماذا يهبط خط 5 V ويعيد تشغيل المتحكم رغم أن المنظّم U1 يعمل؟',
      'Why does the 5 V rail dip and cause resets even though buck regulator U1 is switching?'
    ),
    options: [
      t('Condensateur chimique C_OUT à ESR élevée (8,5 Ω au lieu de < 0,1 Ω)', 'المكثّف الكيميائي C_OUT ذو ESR مرتفعة (8.5 Ω بدل < 0.1 Ω)', 'High-ESR electrolytic capacitor C_OUT (8.5 Ω vs < 0.1 Ω)'),
      t('Inductance L1 surdimensionnée en courant', 'الوشيعة L1 تتحمل تياراً أكبر من اللازم', 'Inductor L1 rated for too much current'),
      t('Borne d’entrée J1 inversée', 'قطبية الدخل J1 معكوسة', 'Input terminal J1 reversed'),
      t('Résistance de charge R_L trop grande', 'مقاومة الحمل R_L كبيرة جداً', 'Load resistor R_L too high'),
    ],
    correctIndex: 0,
    explanation: t(
      'En découpage (65 kHz), une ESR élevée transforme le courant d’ondulation ΔI_L en chute de tension (ΔV = ΔI_L × ESR) et en chaleur interne (P = I²_rms × ESR). Remplacez toujours C_OUT par un modèle « Low-ESR » de même tension (ou supérieure).',
      'في التقطيع (65 kHz)، يحوّل ارتفاع ESR تيار التموّج إلى هبوط جهد (ΔV = ΔI_L × ESR) وحرارة داخلية تُتلف المكثّف. استبدل C_OUT دائماً بمكثّف Low-ESR مناسب.',
      'At switching frequencies (65 kHz), high ESR converts ripple current directly into voltage spikes (ΔV = ΔI_L × ESR) and internal heating (P = I²_rms × ESR). Always fit a proper Low-ESR replacement.'
    ),
    build: (b, fixed) => {
      const j = b.terminal('J1', 8, 30, 90, '24 V', ['+', '−'], 'dc');
      const cin = b.cap('C_IN', 20, 34, 90, 100e-6, 35, { charge: 1 });
      const u1 = b.to220('U1', 33, 28, 'LM2596', fixed ? 0.25 : 0.6);
      const l1 = b.inductor('L1', 50, 26, 0, 'toroid', '47µH', { glow: fixed ? undefined : { color: '#f59e0b', amount: 0.35 } });
      const d1 = b.diode('D1', 42, 46, 90, { label: 'SS34' });
      const cout = b.cap('C_OUT', 66, 34, 90, 470e-6, 16, {
        charge: fixed ? 0.92 : 0.55,
        alarm: !fixed,
        heat: fixed ? 0 : 0.88,
      });
      const led = b.led('D_OK', 80, 20, 90, fixed ? 1 : 0.35, fixed ? '#22c55e' : '#f59e0b');
      const r1 = b.res('R_L', 80, 42, 90, '101');
      const u2 = b.qfn('U2', 91, 32, 'MCU');

      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 16], [20, 16], cin.p1], [[20, 16], [30.46, 16], u1[0]]], v: 1, flow: 0.65 });
      b.net({ paths: [[u1[2], [35.54, 34], [42, 34], d1.p2], [[42, 26], [42, 34]], [[42, 26], l1.p1]], v: 0.5, ac: true, flow: 0.75 });
      b.net({ paths: [[l1.p2, [66, 26], cout.p1], [[66, 14], [66, 26]], [[66, 14], [80, 14], led.p1], [[80, 14], [87.3, 14], [87.3, 29.8]]], v: fixed ? 0.22 : 0.19, ac: !fixed, flow: fixed ? 0.7 : 0.55 });
      b.net({ paths: [[led.p2, r1.p1]], v: fixed ? 0.14 : 0.1, flow: fixed ? 0.45 : 0.2 });
      b.net({ paths: [[j.p2, [16, 52], [80, 52], r1.p2], [cin.p2, [20, 52]], [u1[1], [33, 52]], [d1.p1, [42, 52]], [cout.p2, [66, 52]]], v: 0, flow: 0.65, rev: true });

      b.co(66, 34, 11, fixed ? 'ESR = 0.08 Ω (OK)' : 'ESR = 8.5 Ω · CHAUD', fixed ? GREEN : RED, -18, -62);
      b.co(66, 26, 2, fixed ? '5.02 V · ΔV 85 mV' : '4.6 V · ΔV 2.8 Vpp', fixed ? SKY : AMBER, 34, -44);
      b.co(91, 32, 3.5, fixed ? 'MCU stable' : 'RESET boucle', fixed ? GREEN : RED, -8, 56);
      return fixed ? 'C_OUT Low-ESR remplacé : +5,02 V propre, MCU stable' : 'Panne active : C_OUT à ESR élevée (ondulation 2,8 Vpp)';
    },
  },
  {
    id: 'shorted-mosfet-gate',
    category: 'power',
    title: t('MOSFET Q1 en court-circuit & résistance de grille grillée', 'قصر MOSFET Q1 واحتراق مقاومة البوابة', 'Shorted MOSFET Q1 & burnt gate resistor'),
    difficulty: t('Avancé', 'متقدّم', 'Advanced'),
    tag: 'DIAG·12 MOS/RG',
    umax: '325 V',
    symptom: t(
      'Le fusible F1 est fondu noirci. Hors tension, le multimètre sonne en court-circuit franc entre le drain et la source de Q1, et la résistance de grille R_G est carbonisée (OL).',
      'المصهر F1 محترق ومسودّ. بدون كهرباء يصدر الملتيميتر صفّارة قصر بين مصرف ومنبع Q1، ومقاومة البوابة R_G متفحّمة (OL).',
      'Fuse F1 is blackened and open. Unpowered, the DMM beeps dead short across Q1 drain-source and gate resistor R_G is charred open (OL).'
    ),
    hint: t(
      'Testez Q1 (D-S et G-S) puis mesurez la résistance R_G reliant le pilote PWM U1 à la grille de Q1.',
      'افحص Q1 (D-S و G-S) ثم قس مقاومة البوابة R_G بين المتحكم U1 وبوابة Q1.',
      'Check continuity across Q1 (D-S and G-S) and measure gate resistor R_G between PWM driver U1 and Q1 gate.'
    ),
    question: t(
      'Que faut-il impérativement remplacer / vérifier avant de remettre sous tension ?',
      'ما الذي يجب استبداله وفحصه حتماً قبل إعادة التشغيل؟',
      'What must be replaced and checked before applying mains power again?'
    ),
    options: [
      t('Q1, la résistance de grille R_G, le fusible F1 et contrôler U1 / R_S', 'Q1 ومقاومة البوابة R_G والمصهر F1 وفحص U1 و R_S', 'Q1, gate resistor R_G, fuse F1, and inspect U1 / R_S'),
      t('Uniquement le fusible F1 avec un calibre plus élevé', 'المصهر F1 فقط بقدرة أكبر', 'Only fuse F1 with a higher current rating'),
      t('Uniquement le condensateur de sortie C2 au secondaire', 'مكثّف الخرج الثانوي C2 فقط', 'Only secondary output capacitor C2'),
      t('La LED verte D_OK qui ne s’allume plus', 'الدايود الضوئي الأخضر D_OK فقط', 'Only the green indicator LED D_OK'),
    ],
    correctIndex: 0,
    explanation: t(
      'Quand un MOSFET claque en court-circuit, le 325 V DC remonte souvent vers la grille et grille R_G (parfois aussi le contrôleur U1 et la résistance shunt R_S). Remplacer seulement F1 ou Q1 sans R_G détruira immédiatement le nouveau transistor : utilisez toujours une lampe série lors du premier essai.',
      'عندما يُقصر MOSFET يعود جهد 325 V DC غالباً عبر البوابة فيحرق R_G وأحياناً U1 ومقاومة الاستشعار R_S. استبدال F1 أو Q1 وحدهما دون R_G سيحرق الترانزستور الجديد فوراً.',
      'When a MOSFET shorts, 325 V DC often kicks back through the gate, blowing R_G open (and sometimes U1 and shunt R_S). Replacing only F1 or Q1 will blow the new part instantly—always check U1/R_S and power up with a series bulb limiter.'
    ),
    build: (b, fixed) => {
      b.outline(60, 32, 0.8, 56);
      b.text(60, 62, 'ISOLATION', 1.7, 'middle', '#fca5a5');
      b.text(4, 5, 'HV', 2.2, 'start', PINK);
      b.text(96, 5, 'LV', 2.2, 'end', SKY);

      const j1 = b.terminal('J1', 7, 30, 90, '230 V~', ['L', 'N'], 'ac');
      const f1 = b.fuse('F1', 15, 16, 0, { blown: !fixed, glow: fixed ? 0.25 : 0.95 });
      const c1 = b.cap('C1', 26, 26, 90, 47e-6, 400, { charge: fixed ? 1 : 0.1 });
      const u1 = b.dip4('U1', 18, 48, 'PWM', fixed ? { color: '#22c55e', amount: 0.35 } : { color: '#ef4444', amount: 0.65 });
      const rg = b.res('R_G', 33, 48, 0, fixed ? '220' : 'BURN');
      const q1 = b.to220('Q1', 46, 47, 'IRF840', fixed ? 0.22 : 1);
      const rs = b.res('R_S', 49, 56, 0, fixed ? 'R33' : '0R3!');
      const tr = b.transformer('TR1', 60, 26, 'EE19', fixed ? { color: '#f59e0b', amount: 0.3 } : { color: '#ef4444', amount: 0.35 });
      const d1 = b.diode('D1', 77, 21, 0, { label: 'SR360' });
      const c2 = b.cap('C2', 86, 33, 90, 1000e-6, 25, { charge: fixed ? 0.9 : 0 });
      const led = b.led('D_OK', 93, 21, 90, fixed ? 1 : 0, '#22c55e');

      b.net({ paths: [[j1.p1, [11, 16], f1.p1]], v: 1, ac: true, flow: fixed ? 0.55 : 0.95 });
      b.net({ paths: [[f1.p2, [26, 16], c1.p1], [[26, 12], [51, 12], tr.p1]], v: fixed ? 1 : 0, flow: fixed ? 0.7 : 0 });
      b.net({ paths: [[tr.p2, [51, 35], [46, 35], q1[1]]], v: fixed ? 0.65 : 0, flow: fixed ? 0.75 : 0 });
      // Drive gate U1 -> R_G -> Q1.G
      b.net({ paths: [[u1[1], [25, 46.73], [25, 48], rg.p1]], v: fixed ? 0.25 : 0, flow: fixed ? 0.4 : 0 });
      b.net({ paths: [[rg.p2, [43.46, 48], q1[0]]], v: fixed ? 0.25 : 0, flow: fixed ? 0.4 : 0 });
      // Source -> R_S -> masse HV
      b.net({ paths: [[q1[2], [48.54, 52], [46, 56], rs.p1]], v: 0, flow: fixed ? 0.6 : 0 });
      b.net({ paths: [[j1.p2, [10, 56], [26, 56], c1.p2], [rs.p2, [56, 56]], [[14.19, 49.27], [14.19, 56]]], v: 0, flow: fixed ? 0.6 : 0, rev: true });

      b.net({ paths: [[tr.s1, [72, 21], d1.p1]], v: fixed ? 0.14 : 0, ac: fixed, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[d1.p2, [86, 21], c2.p1], [[86, 21], [93, 21], led.p1]], v: fixed ? 0.14 : 0, flow: fixed ? 0.65 : 0 });
      b.net({ paths: [[tr.s2, [72, 31], [72, 48], [93, 48]], [c2.p2, [86, 48]], [led.p2, [93, 48]]], v: 0, flow: fixed ? 0.65 : 0, rev: true });

      b.co(15, 16, 3, fixed ? 'F1 OK' : 'F1 FONDU', fixed ? SKY : RED, -28, -48);
      b.co(33, 48, 2, fixed ? 'R_G = 22 Ω' : 'R_G = OL (brûlée)', fixed ? GREEN : RED, -22, -45);
      b.co(46, 47, 11, fixed ? 'Q1 D-S > 1 MΩ' : 'Q1 D-S = 0.2 Ω (CC)', fixed ? GREEN : RED, 5, -72);
      b.co(86, 33, 12, fixed ? 'OUT +12.0 V' : 'OUT 0.0 V', fixed ? SKY : RED, 16, -48);
      return fixed ? 'Q1, R_G et F1 remplacés : +12,0 V rétabli' : 'Panne active : Q1 en court-circuit et R_G grillée';
    },
  },
  {
    id: 'smps-tl431-opto-open',
    category: 'power',
    title: t('SMPS : boucle TL431 / optocoupleur coupée', 'SMPS: انقطاع حلقة TL431 والمقرن الضوئي', 'SMPS: open TL431 / optocoupler feedback'),
    difficulty: t('Avancé', 'متقدّم', 'Advanced'),
    tag: 'DIAG·13 TL431/OK',
    umax: '325 V',
    symptom: t(
      'Cette alimentation 12 V grimpe brutalement à 18,6 V (voire déclenche la protection OVP en hoquet) car le contrôleur PWM ne reçoit plus de consigne de régulation depuis le secondaire.',
      'يرتفع خرج مزوّد 12 V فجأة إلى 18.6 V (أو يتوقف بحماية فرط الجهد OVP) لأن متحكم PWM لم يعد يستقبل إشارة التنظيم من الثانوي.',
      'This 12 V supply overshoots dangerously to 18.6 V (or trips OVP hiccup) because the PWM controller receives no feedback regulation from the secondary side.'
    ),
    hint: t(
      'Mesurez la broche REF du TL431 (normalement fixée à 2,50 V) et la chute aux bornes de la LED interne de l’optocoupleur OK1.',
      'قس الجهد على طرف REF للدارة TL431 (الطبيعي 2.50 V) وتأكد من مرور التيار في LED داخل المقرن OK1.',
      'Probe the TL431 REF pin (normally locked at 2.50 V) and check whether current flows through optocoupler OK1’s LED.'
    ),
    question: t(
      'Quelle panne explique à la fois V_OUT = 18,6 V et V_REF ≠ 2,50 V ?',
      'ما العطل الذي يفسّر ارتفاع V_OUT إلى 18.6 V واختلال V_REF عن 2.50 V؟',
      'What fault explains both V_OUT surging to 18.6 V and V_REF rising above 2.50 V?'
    ),
    options: [
      t('Boucle de contre-réaction ouverte (TL431 ou optocoupleur OK1 HS)', 'انقطاع حلقة التغذية الراجعة (تلف TL431 أو المقرن OK1)', 'Open feedback loop (dead TL431 or optocoupler OK1)'),
      t('Fusible secteur F1 coupé', 'المصهر الرئيسي F1 مقطوع', 'Mains fuse F1 open'),
      t('Diode Schottky D1 en court-circuit', 'الدايود D1 في قصر', 'Schottky diode D1 shorted'),
      t('Enroulement primaire de TR1 coupé', 'الملف الأولي في TR1 مقطوع', 'TR1 primary winding open'),
    ],
    correctIndex: 0,
    explanation: t(
      'La boucle TL431 + PC817 indique au primaire de réduire le rapport cyclique dès que le secondaire atteint 12,0 V. Si OK1 ou TL431 s’ouvre, le contrôleur pense que la sortie est trop basse et pousse le rapport cyclique au maximum : la tension s’envole jusqu’à la coupure OVP.',
      'تخبر حلقة TL431 + PC817 الجانب الأولي بخفض دورة التشغيل فور بلوغ 12.0 V. عند انقطاعها يظن المتحكم أن الخرج منخفض فيرفع الجهد حتى تتدخل حماية OVP.',
      'The TL431 + PC817 loop tells the primary to throttle back once the output reaches 12.0 V. When either part opens, the controller thinks output is low and drives maximum duty cycle until OVP trips.'
    ),
    build: (b, fixed) => {
      b.outline(52, 32, 0.8, 56);
      b.text(52, 62, 'ISOLATION', 1.7, 'middle', '#fca5a5');
      b.text(4, 5, 'HV', 2.2, 'start', PINK);
      b.text(96, 5, 'LV', 2.2, 'end', SKY);

      const c1 = b.cap('C1', 12, 30, 90, 47e-6, 400, { charge: 1 });
      const u1 = b.dip4('U1', 28, 46, 'PWM', fixed ? { color: '#22c55e', amount: 0.35 } : { color: '#f59e0b', amount: 0.7 });
      const q1 = b.to220('Q1', 34, 28, 'MOSFET', fixed ? 0.25 : 0.72);
      const tr = b.transformer('TR1', 52, 23, 'EE19', { color: '#f59e0b', amount: 0.35 });
      const ok1 = b.dip4('OK1', 52, 46, 'PC817', fixed ? { color: '#22c55e', amount: 0.45 } : { color: '#ef4444', amount: 0.8 });

      const d1 = b.diode('D1', 70, 18, 0, { label: 'SR360' });
      const c2 = b.cap('C2', 82, 24, 90, 1000e-6, 25, { charge: fixed ? 0.75 : 1, alarm: !fixed });
      const r1 = b.res('R1', 91, 22, 90, '383');
      const r2 = b.res('R2', 91, 44, 90, '103');
      const u2 = b.to92('U2', 76, 46, 'TL431', fixed ? { color: '#22c55e', amount: 0.4 } : { color: '#ef4444', amount: 0.75 });
      const led = b.led('D_OK', 95, 12, 90, 1, fixed ? '#22c55e' : '#ef4444');

      // Primaire
      b.net({ paths: [[c1.p1, [12, 10], [43, 10], tr.p1]], v: 1, flow: fixed ? 0.6 : 0.9 });
      b.net({ paths: [[tr.p2, [43, 29], [34, 29], q1[1]]], v: 0.65, flow: fixed ? 0.6 : 0.9 });
      b.net({ paths: [[c1.p2, [12, 56], [36.54, 56], q1[2]], [[24.19, 56], u1[3]]], v: 0, flow: 0.6, rev: true });
      // Feedback côté HV : OK1 collector -> U1 FB
      b.net({ paths: [[ok1[4], [31.81, 44.73], u1[1]]], v: fixed ? 0.28 : 0.9, flow: fixed ? 0.45 : 0 });
      b.net({ paths: [[ok1[3], [44, 47.27], [44, 56]]], v: 0, flow: fixed ? 0.45 : 0 });

      // Secondaire + pont diviseur + TL431 -> OK1 LED
      b.net({ paths: [[tr.s1, [65, 18], d1.p1]], v: fixed ? 0.14 : 0.28, ac: true, flow: fixed ? 0.6 : 0.9 });
      b.net({ paths: [[d1.p2, [82, 18], c2.p1], [[82, 18], [91, 18], r1.p1], [[91, 12], [95, 12], led.p1], [[64, 18], [64, 44.73], ok1[1]]], v: fixed ? 0.14 : 0.28, flow: fixed ? 0.6 : 0.9 });
      b.net({ paths: [[r1.p2, [91, 33], r2.p1], [[91, 33], [73.46, 33], u2[0]]], v: fixed ? 0.12 : 0.24, flow: 0.25 });
      b.net({ paths: [[ok1[2], [55.81, 47.27], [67, 47.27], [67, 50], [78.54, 50], u2[2]]], v: fixed ? 0.12 : 0.26, flow: fixed ? 0.45 : 0 });
      b.net({ paths: [[tr.s2, [61, 28], [61, 56], [95, 56], led.p2], [c2.p2, [82, 56]], [r2.p2, [91, 56]], [u2[1], [76, 56]]], v: 0, flow: fixed ? 0.6 : 0.8, rev: true });

      b.co(52, 46, 5, fixed ? 'OK1 : I_F 4 mA' : 'OK1 : I_F = 0 mA', fixed ? GREEN : RED, -20, 56);
      b.co(76, 46, 6, fixed ? 'V_REF = 2.50 V' : 'V_REF = 3.87 V', fixed ? GREEN : RED, 8, 56);
      b.co(82, 24, 10, fixed ? 'V_OUT 12.00 V' : 'V_OUT 18.6 V !', fixed ? SKY : RED, -18, -56);
      return fixed ? 'OK1 / TL431 remplacés : régulation verrouillée à 12,00 V' : 'Panne active : boucle ouverte, surtension secondaire à 18,6 V';
    },
  },
  {
    id: 'smps-schottky-short',
    category: 'power',
    title: t('SMPS : diode Schottky secondaire en court-circuit', 'SMPS: قصر دايود شوتكي الثانوي', 'SMPS: shorted secondary Schottky diode'),
    difficulty: t('Intermédiaire', 'متوسّط', 'Intermediate'),
    tag: 'DIAG·14 SR360/CC',
    umax: '325 V',
    symptom: t(
      'Le bus primaire 325 V DC est bon et le fusible F1 est intact, mais le secondaire reste à 0,1 V avec de petits clics cycliques et la diode D1 (SR360) chauffe.',
      'خط 325 V DC الأولي سليم والمصهر F1 غير محترق، لكن الخرج الثانوي يبقى 0.1 V مع صوت نقرات متكررة وسخونة الدايود D1.',
      'The primary 325 V DC bus is fine and fuse F1 is intact, yet the secondary sits at 0.1 V with repetitive clicking and diode D1 (SR360) gets warm.'
    ),
    hint: t(
      'Hors tension, passez le multimètre en mode test diode directement aux bornes de la diode secondaire D1.',
      'بدون تغذية، ضع الملتيميتر على وضع فحص الدايود مباشرةً على طرفي الدايود الثانوي D1.',
      'With power off and caps discharged, check secondary diode D1 in diode-test mode across anode and cathode.'
    ),
    question: t(
      'Pourquoi le fusible F1 reste-t-il intact alors que la sortie 12 V est en court-circuit ?',
      'لماذا يبقى المصهر F1 سليماً رغم أن خرج 12 V في قصر صريح؟',
      'Why does mains fuse F1 stay intact even though the 12 V output rail is shorted?'
    ),
    options: [
      t('Diode D1 (SR360) en court-circuit : le contrôleur primaire limite en hoquet', 'قصر الدايود D1: المتحكم الأولي يدخل في وضع التقطّع للحماية', 'Shorted diode D1: primary controller safely hiccup-limits'),
      t('Cordon secteur coupé', 'كابل الكهرباء مقطوع', 'Mains cord open'),
      t('Condensateur primaire C1 débranché', 'مكثّف الدخل C1 مفصول', 'Primary bulk cap C1 disconnected'),
      t('Voyant LED D_OK court-circuité seul', 'الدايود الضوئي D_OK مقصور وحده', 'Status LED D_OK shorted alone'),
    ],
    correctIndex: 0,
    explanation: t(
      'Les diodes Schottky de puissance claquent souvent en court-circuit (0,002 V en test diode dans les deux sens). La protection en courant du contrôleur primaire coupe alors chaque cycle en mode « hoquet », ce qui protège le fusible F1.',
      'دايودات شوتكي للقدرة تنهار غالباً على شكل قصر (0.002 V بالاتجاهين). تدخل حماية التيار الأولية في نمط التقطّع (hiccup) مما يحفظ المصهر F1 من الاحتراق.',
      'Power Schottky rectifiers frequently fail shorted (reading ~0.002 V both ways in diode mode). Primary cycle-by-cycle current limiting puts the supply in hiccup mode, keeping fuse F1 intact.'
    ),
    build: (b, fixed) => {
      b.outline(56, 32, 0.8, 56);
      b.text(56, 62, 'ISOLATION', 1.7, 'middle', '#fca5a5');
      b.text(4, 5, 'HV', 2.2, 'start', PINK);
      b.text(96, 5, 'LV', 2.2, 'end', SKY);

      const j1 = b.terminal('J1', 7, 30, 90, '230 V~', ['L', 'N'], 'ac');
      const f1 = b.fuse('F1', 15, 16, 0, { blown: false, glow: 0.2 });
      const br = b.bridge('BR1', 25, 28, 90, { label: 'KBP' });
      const c1 = b.cap('C1', 35, 36, 90, 47e-6, 400, { charge: 1 });
      const q1 = b.to220('Q1', 43, 48, 'MOSFET', fixed ? 0.25 : 0.45);
      const tr = b.transformer('TR1', 56, 26, 'EE19', { color: '#f59e0b', amount: fixed ? 0.28 : 0.42 });
      const d1 = b.diode('D1', 73, 21, 0, {
        label: 'SR360',
        glow: fixed ? undefined : { color: '#ef4444', amount: 0.95 },
      });
      const c2 = b.cap('C2', 84, 32, 90, 1000e-6, 25, { charge: fixed ? 0.92 : 0.05 });
      const led = b.led('D_OK', 92, 21, 90, fixed ? 1 : 0, '#22c55e');
      b.buzzer('BZ1', 84, 50, 0, fixed ? 0 : 0.65);

      b.net({ paths: [[j1.p1, [11, 16], f1.p1]], v: 1, ac: true, flow: fixed ? 0.55 : 0.3 });
      b.net({ paths: [[f1.p2, [22.2, 16], [22.2, br.ac1[1]], br.ac1]], v: 1, ac: true, flow: fixed ? 0.55 : 0.3 });
      b.net({ paths: [[j1.p2, [11, 46], [22.2, 46], [22.2, br.ac2[1]], br.ac2]], v: 0, ac: true, flow: fixed ? 0.55 : 0.3 });
      b.net({ paths: [[br.pos, [br.pos[0], 11], [47, 11], tr.p1], [c1.p1, [35, 11]]], v: 1, flow: fixed ? 0.65 : 0.35 });
      b.net({ paths: [[tr.p2, [47, 36], [43, 36], q1[1]]], v: 0.65, flow: fixed ? 0.7 : 0.35 });
      b.net({ paths: [[br.neg, [br.neg[0], 55], [45.54, 55], q1[2]], [c1.p2, [35, 55]]], v: 0, flow: fixed ? 0.65 : 0.35, rev: true });

      b.net({ paths: [[tr.s1, [68, 21], d1.p1]], v: fixed ? 0.14 : 0.02, ac: fixed, flow: fixed ? 0.65 : 0.85 });
      b.net({ paths: [[d1.p2, [84, 21], c2.p1], [[84, 21], [92, 21], led.p1]], v: fixed ? 0.14 : 0.01, flow: fixed ? 0.65 : 0.1 });
      b.net({ paths: [[tr.s2, [68, 31], [68, 43], [92, 43]], [c2.p2, [84, 43]], [led.p2, [92, 43]]], v: 0, flow: fixed ? 0.65 : 0.85, rev: true });

      b.co(35, 36, 13, 'Bus 325 V OK · F1 OK', PINK, -55, -52);
      b.co(73, 21, 3, fixed ? 'D1 : 0.28 V (OK)' : 'D1 : 0.002 V (CC)', fixed ? GREEN : RED, -12, -50);
      b.co(84, 32, 11, fixed ? 'OUT +12.0 V' : 'OUT 0.1 V (clic)', fixed ? SKY : RED, 16, 48);
      return fixed ? 'D1 (SR360) remplacée : +12,0 V stable, silence' : 'Panne active : diode Schottky D1 en court-circuit';
    },
  },
  {
    id: 'cold-solder-joint',
    category: 'general',
    title: t('Soudure sèche sur la broche du relais K1', 'لحام بارد متشقق على طرف المرحّل K1', 'Cold solder joint on relay K1 pin'),
    difficulty: t('Débutant', 'مبتدئ', 'Beginner'),
    tag: 'DIAG·15 SOUDURE',
    umax: '12 V',
    symptom: t(
      'La lampe L1 vacille ou s’éteint dès qu’on tapote légèrement la carte. La bobine du relais K1 colle bien, mais la pastille de sortie NO chauffe et perd 4,2 V.',
      'يومض المصباح L1 أو ينطفئ عند النقر الخفيف على البطاقة. ملف المرحّل K1 يعمل جيداً لكن نقطة لحام الخرج NO تسخن وتفقد 4.2 V.',
      'Lamp L1 flickers or cuts out when lightly tapping the board. Relay coil K1 energizes properly, yet the NO pin pad gets warm and drops 4.2 V.'
    ),
    hint: t(
      'Mesurez directement la tension entre la broche métallique NO du relais K1 et la piste de cuivre juste à côté de la pastille.',
      'قس فرق الجهد مباشرةً بين الطرف المعدني NO للمرحّل K1 ومسار النحاس الملاصق لنقطة اللحام.',
      'Measure the voltage drop right between relay K1’s metal NO pin and the copper trace immediately beside the cracked pad.'
    ),
    question: t(
      'Que démontre une chute de 4,2 V entre la broche NO de K1 et sa propre piste ?',
      'على ماذا يدل هبوط 4.2 V بين طرف NO للمرحّل K1 ومساره النحاسي مباشرة؟',
      'What does a 4.2 V drop between K1’s NO pin and its own PCB trace prove?'
    ),
    options: [
      t('Soudure sèche / fissurée (résistance de contact parasite)', 'لحام بارد / متشقق (مقاومة تماس طفيلية)', 'Cracked cold solder joint (parasitic contact resistance)'),
      t('Alimentation 12 V trop faible', 'تغذية 12 V ضعيفة جداً', '12 V power supply too weak'),
      t('Lampe L1 grillée (circuit ouvert)', 'المصباح L1 محترق (دارة مفتوحة)', 'Lamp L1 burned out (open circuit)'),
      t('Fusible F1 trop sensible', 'المصهر F1 حساس جداً', 'Fuse F1 too sensitive'),
    ],
    correctIndex: 0,
    explanation: t(
      'Les composants lourds ou qui chauffent (relais, connecteurs, résistances de puissance) subissent des contraintes mécaniques et thermiques qui fissurent l’étain en anneau. Il faut retirer l’ancien étain, nettoyer la broche et refaire une soudure brillante et conique.',
      'المكوّنات الثقيلة أو الساخنة (المرحّلات والموصلات) تتعرض لإجهاد ميكانيكي وحراري يسبّب تشقق القصدير على شكل حلقة. يجب إزالة اللحام القديم وإعادة لحام لامع ومتماسك.',
      'Heavy or warm parts (relays, connectors, power resistors) suffer mechanical and thermal stress that forms a ring-crack in the solder fillet. Remove the old solder, clean the lead, and reflow a shiny concave joint.'
    ),
    build: (b, fixed) => {
      const j = b.terminal('J1', 9, 30, 90, '12 V', ['+', '−'], 'dc');
      const f = b.fuse('F1', 25, 16, 0, { blown: false, glow: 0.15 });
      const k1 = b.relay('K1', 46, 30, true);
      const l1 = b.lamp('L1', 78, 28, fixed ? 1 : 0.22);
      const led = b.led('D_OK', 78, 46, 90, fixed ? 1 : 0.28, fixed ? '#22c55e' : '#f59e0b');
      const r1 = b.res('R1', 90, 46, 90, '471');

      // Anneau de soudure fissurée sur NO (48, 25)
      if (!fixed) {
        b.outline(k1.no[0], k1.no[1], 3.8, 3.8, 0, true);
        b.co(k1.no[0], k1.no[1], 2.5, 'Soudure fissurée · ΔV 4.2 V', RED, -18, -58);
      } else {
        b.co(k1.no[0], k1.no[1], 2.5, 'Soudure OK · ΔV 0.01 V', GREEN, -18, -58);
      }

      // Entrée 12 V et bobine
      b.net({ paths: [[j.p1, [16, 16], f.p1]], v: 1, flow: fixed ? 0.7 : 0.45 });
      b.net({ paths: [[f.p2, [39, 16], k1.c2], [[39, 16], [53, 16], k1.com]], v: 1, flow: fixed ? 0.7 : 0.45 });
      b.net({ paths: [[k1.no, [64, 25], [70, 28], l1.p1], [[64, 25], [64, 46], led.p1]], v: fixed ? 1 : 0.65, flow: fixed ? 0.75 : 0.35 });
      b.net({ paths: [[led.p2, r1.p1]], v: fixed ? 0.8 : 0.45, flow: fixed ? 0.5 : 0.2 });
      b.net({ paths: [[j.p2, [16, 52], [90, 52], r1.p2], [k1.c1, [39, 52]], [l1.p2, [78, 52]]], v: 0, flow: fixed ? 0.7 : 0.45, rev: true });

      b.co(53, 30, 2.5, 'COM = 12.0 V', AMBER, 26, -34);
      b.co(78, 28, 7, fixed ? 'L1 : 11.9 V OK' : 'L1 : 7.8 V (vacille)', fixed ? SKY : AMBER, 12, -46);
      return fixed ? 'Soudure NO refaite : 11,9 V stable sur L1' : 'Panne active : fissure annulaire sur la pastille NO de K1';
    },
  },
  {
    id: 'failed-7805-reg',
    category: 'power',
    title: t('Régulateur 7805 / LM317 en court-circuit', 'عطل المنظّم الخطي 7805 / LM317', 'Failed 7805 / LM317 linear regulator'),
    difficulty: t('Intermédiaire', 'متوسّط', 'Intermediate'),
    tag: 'DIAG·16 7805/317',
    umax: '12 V',
    symptom: t(
      'Le régulateur U1 (7805) est brûlant au toucher et le rail censé fournir +5,0 V délivre 10,8 V, mettant en danger le microcontrôleur logique U2.',
      'المنظّم U1 (7805) ساخن جداً وخط الخرج الذي يفترض أن يعطي +5.0 V يخرج 10.8 V مما يهدد المتحكم U2.',
      'Linear regulator U1 (7805) is scorching hot and the +5.0 V logic rail reads 10.8 V, endangering downstream microcontroller U2.'
    ),
    hint: t(
      'Comparez la tension d’entrée IN (12,0 V), la masse centrale GND (0,0 V) et la sortie OUT sur les trois broches de U1.',
      'قارن جهد الدخل IN (12.0 V) والأرضي الأوسط GND (0.0 V) والخرج OUT على أطراف U1 الثلاثة.',
      'Compare IN (12.0 V), center GND (0.0 V), and OUT on the three legs of regulator U1.'
    ),
    question: t(
      'Quelle défaillance explique que la sortie OUT monte à 10,8 V (proche de l’entrée) ?',
      'أيّ عطل يفسّر ارتفاع الخرج OUT إلى 10.8 V (قريب من الدخل)؟',
      'What failure causes regulator OUT to climb to 10.8 V (almost equal to IN)?'
    ),
    options: [
      t('Transistor interne de U1 (7805) en court-circuit (ou R_ADJ coupée sur LM317)', 'قصر الترانزستور الداخلي في 7805 (أو انقطاع مقاومة الضبط في LM317)', 'Shorted pass element in U1 (or open R_ADJ on an LM317)'),
      t('Condensateur de sortie C2 de trop grande valeur', 'سعة مكثّف الخرج C2 أكبر من اللازم', 'Output capacitor C2 value too large'),
      t('Dissipateur thermique trop grand', 'المبدّد الحراري أكبر من اللازم', 'Heatsink too large'),
      t('Tension d’entrée IN trop faible', 'جهد الدخل IN منخفض جداً', 'Input voltage IN too low'),
    ],
    correctIndex: 0,
    explanation: t(
      'Quand l’élément série d’un 7805 claque en court-circuit (ou que la résistance de référence d’un LM317 se coupe / la masse de référence est perdue), l’entrée passe presque directement vers la sortie. Débranchez impérativement les circuits 5 V avant de tester le nouveau régulateur.',
      'عند قصر عنصر التمرير في 7805 (أو انقطاع مقاومة الضبط أو فقدان الأرضي في LM317)، ينتقل جهد الدخل مباشرة تقريباً إلى الخرج. افصل دارات 5 V قبل اختبار المنظّم الجديد.',
      'When a 7805’s internal pass transistor shorts (or an LM317’s adjust resistor/ground reference opens), raw input voltage leaks straight to the output. Always disconnect sensitive 5 V ICs before testing the replacement.'
    ),
    build: (b, fixed) => {
      const j = b.terminal('J1', 9, 30, 90, '12 V', ['+', '−'], 'dc');
      const c1 = b.cap('C1', 23, 34, 90, 100e-6, 25, { charge: 1 });
      b.heatsink(44, 24, 15, 5, fixed ? 0.15 : 0.92);
      const u1 = b.to220('U1', 44, 28, '7805', fixed ? 0.2 : 1);
      const c2 = b.cap('C2', 64, 34, 90, 100e-6, 16, { charge: fixed ? 0.65 : 1, alarm: !fixed });
      const d1 = b.led('D1', 76, 20, 90, 1, fixed ? '#22c55e' : '#ef4444');
      const r1 = b.res('R1', 76, 40, 90, '331');
      const u2 = b.soic8('U2', 89, 32, 'MCU');

      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 16], [23, 16], c1.p1], [[23, 16], [41.46, 16], u1[0]]], v: 1, flow: fixed ? 0.55 : 0.95 });
      b.net({ paths: [[u1[2], [46.54, 16], [64, 16], c2.p1], [[64, 16], [76, 16], d1.p1], [[76, 16], [87.095, 16], u2[8]]], v: fixed ? 0.42 : 0.9, flow: fixed ? 0.55 : 0.95 });
      b.net({ paths: [[d1.p2, r1.p1]], v: fixed ? 0.25 : 0.72, flow: fixed ? 0.4 : 0.85 });
      b.net({ paths: [[j.p2, [16, 52], [87.095, 52], u2[1]], [c1.p2, [23, 52]], [u1[1], [44, 52]], [c2.p2, [64, 52]], [r1.p2, [76, 52]]], v: 0, flow: fixed ? 0.55 : 0.95, rev: true });

      b.co(23, 34, 8, 'IN = 12.0 V', AMBER, -30, -52);
      b.co(44, 28, 12, fixed ? 'U1 : 46 °C (OK)' : 'U1 : 98 °C (HS)', fixed ? GREEN : RED, -10, -68);
      b.co(64, 34, 8, fixed ? 'OUT = 5.02 V' : 'OUT = 10.8 V !', fixed ? SKY : RED, 20, -48);
      b.co(89, 32, 3, fixed ? 'MCU OK' : 'SURTENSION', fixed ? GREEN : RED, -6, 54);
      return fixed ? 'U1 (7805) remplacé : rail logique stabilisé à 5,02 V' : 'Panne active : 10,8 V envoyés sur le rail 5 V';
    },
  },
];
