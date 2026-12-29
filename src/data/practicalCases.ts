import { BiText, ChapterDef } from '../types';
import { SMPS_CHAPTERS } from './smpsChapters';
import { TOPO_CHAPTERS } from './smpsTopoChapters';
import { HB_CHAPTERS } from './hbridgeChapters';
import { LI_CHAPTERS } from './liionChapters';
import { AB_CHAPTERS } from './classAbChapters';
import { DM_CHAPTERS } from './dimmerChapters';
import { INV_CHAPTERS } from './inverterChapters';
import { BL_CHAPTERS } from './bldcChapters';
import { MP_CHAPTERS } from './mpptChapters';
import { LD_CHAPTERS } from './ledChapters';
import { TH_CHAPTERS } from './thermostatChapters';
import { LF_CHAPTERS } from './lfInverterChapters';
import { BM_CHAPTERS } from './bmsChapters';
import { IN_CHAPTERS } from './inductionChapters';
import { LN_CHAPTERS } from './linear5vChapters';
import { MF_CHAPTERS } from './miniFlybackChapters';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type PracticalCaseId = 'smps' | 'motor' | 'liion' | 'audio' | 'dimmer' | 'inverter' | 'bldc' | 'mppt' | 'led' | 'thermostat' | 'inverter600' | 'bms' | 'induction' | 'linear5v' | 'minifly';

export interface PracticalCase {
  id: PracticalCaseId;
  title: BiText;
  subtitle: BiText;
  level: BiText;
  tags: string[];
  prereq: BiText;
  chapters: ChapterDef[];
}

/** Rubrique « Cas pratiques » : des montages réels étudiés de bout en bout, indépendants des filières. */
export const PRACTICAL_CASES: PracticalCase[] = [
  {
    id: 'smps',
    title: t('Alimentations à découpage (SMPS)', 'التغذيات بالتقطيع (SMPS)', 'Switch-mode power supplies (SMPS)'),
    subtitle: t(
      'Un vrai bloc 230 V → 5 V / 12 V suivi de la prise à la sortie : pont et réservoir, découpage auto-oscillant, transformateur flyback, sorties et boucle TL431 + optocoupleur. Huit points de mesure et sept pannes à diagnostiquer. Puis les cinq topologies isolées : flyback, forward, push-pull, demi-pont et pont complet.',
      'كتلة حقيقية 230 V ← 5 V / 12 V نتتبّعها من المقبس إلى المخرج: الجسر والخزّان، التقطيع الذاتي الاهتزاز، محوّل flyback، المخارج وحلقة TL431 + مقرنة ضوئية. ثماني نقاط قياس وسبعة أعطال للتشخيص. ثم الطوبولوجيات المعزولة الخمس: flyback وforward وpush-pull ونصف الجسر والجسر الكامل.',
      'A real 230 V → 5 V / 12 V unit followed from plug to output: bridge and reservoir, self-oscillating switching, flyback transformer, outputs and the TL431 + optocoupler loop. Eight probe points and seven faults to diagnose. Then the five isolated topologies: flyback, forward, push-pull, half-bridge and full-bridge.'
    ),
    level: t('Niveau avancé', 'مستوى متقدّم', 'Advanced level'),
    tags: ['Flyback', 'Forward', 'Push-pull', 'Demi-pont', 'Pont complet', 'TL431'],
    prereq: t('Prérequis : Diodes, Condensateurs, Bobines, BJT', 'المتطلّبات: الدايودات، المكثّفات، الوشائع، BJT', 'Prerequisites: Diodes, Capacitors, Inductors, BJT'),
    chapters: [...SMPS_CHAPTERS, ...TOPO_CHAPTERS],
  },
  {
    id: 'motor',
    title: t('Variateur de moteur DC (pont en H)', 'مغيّر سرعة محرّك DC (جسر H)', 'DC motor drive (H-bridge)'),
    subtitle: t(
      'Une carte de variateur 24 V : quatre MOSFET en pont en H, pilotes IR2104, commande PWM, shunt de mesure et limitation de courant. On règle sens et vitesse, on choisit la roue libre, puis on diagnostique trois pannes réelles.',
      'بطاقة مغيّر سرعة 24 V: أربعة MOSFET في جسر H ومشغّلات IR2104 وتحكّم PWM ومقاومة قياس وتحديد للتيار. نضبط الاتجاه والسرعة ونختار العجلة الحرّة، ثم نشخّص ثلاثة أعطال حقيقية.',
      'A 24 V drive board: four MOSFETs in an H-bridge, IR2104 drivers, PWM control, a sense shunt and current limiting. Set direction and speed, choose the freewheel mode, then diagnose three real faults.'
    ),
    level: t('Niveau intermédiaire', 'مستوى متوسّط', 'Intermediate level'),
    tags: ['Pont en H', 'PWM', 'MOSFET', 'Temps mort', 'Shunt'],
    prereq: t('Prérequis : MOSFET, Moteurs, Bobines', 'المتطلّبات: MOSFET، المحرّكات، الوشائع', 'Prerequisites: MOSFET, Motors, Inductors'),
    chapters: HB_CHAPTERS,
  },
  {
    id: 'liion',
    title: t('Chargeur Li-ion USB', 'شاحن Li-ion عبر USB', 'USB Li-ion charger'),
    subtitle: t(
      'Une carte de charge 1S alimentée en USB : chargeur linéaire TP4056 (courant constant puis tension constante), résistance de programmation, LED d’état, thermistance, et protection DW01A + FS8205A. On suit une charge complète, on fait chauffer le ballast, puis on diagnostique trois pannes.',
      'بطاقة شحن 1S تتغذّى عبر USB: شاحن خطي TP4056 (تيار ثابت ثم جهد ثابت) ومقاومة برمجة ومصابيح حالة ومقاومة حرارية وحماية DW01A + FS8205A. نتابع شحناً كاملاً ونسخّن ترانزستور التمرير ثم نشخّص ثلاثة أعطال.',
      'A USB-powered 1S charging board: TP4056 linear charger (constant current then constant voltage), programming resistor, status LEDs, thermistor and DW01A + FS8205A protection. Follow a full charge, heat up the pass element, then diagnose three faults.'
    ),
    level: t('Niveau débutant à intermédiaire', 'مستوى مبتدئ إلى متوسّط', 'Beginner to intermediate level'),
    tags: ['CC/CV', 'TP4056', 'Régulation thermique', 'DW01A', 'FS8205A'],
    prereq: t('Prérequis : MOSFET, Diodes, Condensateurs', 'المتطلّبات: MOSFET، الدايودات، المكثّفات', 'Prerequisites: MOSFET, Diodes, Capacitors'),
    chapters: LI_CHAPTERS,
  },
  {
    id: 'audio',
    title: t('Amplificateur audio classe AB', 'مضخّم صوت من الصنف AB', 'Class AB audio amplifier'),
    subtitle: t(
      'Un amplificateur ±20 V pour haut-parleur de 8 Ω : paire différentielle, étage VAS, multiplicateur de V_BE et push-pull TIP41C / TIP42C sur radiateur. On règle le courant de repos, on pousse jusqu’à l’écrêtage, on mesure la distorsion, puis on diagnostique trois pannes.',
      'مضخّم ±20 V لمكبّر صوت 8 Ω: زوج تفاضلي وطور VAS ومضاعف V_BE وطور دفع وسحب TIP41C / TIP42C على مشتّت. نضبط تيار السكون وندفع حتى القصّ ونقيس التشويه، ثم نشخّص ثلاثة أعطال.',
      'A ±20 V amplifier for an 8 Ω speaker: differential pair, VAS stage, V_BE multiplier and a TIP41C / TIP42C push-pull on a heatsink. Set the quiescent current, push into clipping, measure distortion, then diagnose three faults.'
    ),
    level: t('Niveau intermédiaire à avancé', 'مستوى متوسّط إلى متقدّم', 'Intermediate to advanced level'),
    tags: ['Push-pull', 'Classe AB', 'Multiplicateur V_BE', 'THD', 'Contre-réaction'],
    prereq: t('Prérequis : BJT, Diodes, Condensateurs', 'المتطلّبات: BJT، الدايودات، المكثّفات', 'Prerequisites: BJT, Diodes, Capacitors'),
    chapters: AB_CHAPTERS,
  },
  {
    id: 'dimmer',
    title: t('Gradateur à triac 230 V', 'مغيّر إضاءة بالترياك 230 V', '230 V triac dimmer'),
    subtitle: t(
      'Un variateur mural 1 kW : triac BTA16-600 sur radiateur, réseau de déclenchement RC double + DIAC DB3, self d’antiparasitage et snubber. On règle l’angle d’amorçage, on compare lampe et ventilateur, on mesure les harmoniques, puis on diagnostique trois pannes.',
      'مغيّر إضاءة جداري 1 kW: ترياك BTA16-600 على مشتّت، وشبكة قدح RC مزدوجة + DIAC ‏DB3، ووشيعة مكافحة التشويش وsnubber. نضبط زاوية القدح ونقارن المصباح بالمروحة ونقيس التوافقيات، ثم نشخّص ثلاثة أعطال.',
      'A 1 kW wall dimmer: BTA16-600 triac on a heatsink, double RC trigger network + DB3 DIAC, suppression choke and snubber. Set the firing angle, compare a lamp and a fan, measure harmonics, then diagnose three faults.'
    ),
    level: t('Niveau intermédiaire', 'مستوى متوسّط', 'Intermediate level'),
    tags: ['Triac', 'DIAC', 'Découpage de phase', 'Snubber', 'Harmoniques'],
    prereq: t('Prérequis : Thyristors, Condensateurs, Bobines', 'المتطلّبات: الثايرستورات، المكثّفات، الوشائع', 'Prerequisites: Thyristors, Capacitors, Inductors'),
    chapters: DM_CHAPTERS,
  },
  {
    id: 'inverter',
    title: t('Onduleur 12 V → 230 V pur sinus', 'عاكس 12 V ← 230 V جيبي نقي', '12 V → 230 V pure-sine inverter'),
    subtitle: t(
      'Un onduleur 300 W : push-pull SG3525 avec IRF3205 en parallèle, transformateur vers un bus 360 V, pont en H de quatre IRF840 en SPWM et filtre LC. On partage le courant entre MOSFET, on dresse le bilan des pertes, puis on diagnostique trois pannes.',
      'عاكس 300 W: ‏push-pull بـ SG3525 مع IRF3205 على التوازي، ومحوّل نحو خط 360 V، وجسر H من أربعة IRF840 بتعديل SPWM ومرشّح LC. نقسم التيار بين MOSFET ونضع حصيلة الضياعات ثم نشخّص ثلاثة أعطال.',
      'A 300 W inverter: SG3525 push-pull with paralleled IRF3205s, a transformer to a 360 V bus, an H-bridge of four IRF840s driven by SPWM and an LC filter. Share current between MOSFETs, draw up the loss budget, then diagnose three faults.'
    ),
    level: t('Niveau avancé', 'مستوى متقدّم', 'Advanced level'),
    tags: ['MOSFET en parallèle', 'Push-pull', 'SPWM', 'Pont en H', 'Pince RCD'],
    prereq: t('Prérequis : MOSFET, Bobines, Diodes', 'المتطلّبات: MOSFET، الوشائع، الدايودات', 'Prerequisites: MOSFET, Inductors, Diodes'),
    chapters: INV_CHAPTERS,
  },
  {
    id: 'bldc',
    title: t('Variateur de moteur BLDC triphasé', 'متحكّم محرّك BLDC ثلاثي الأطوار', 'Three-phase BLDC motor drive'),
    subtitle: t(
      'Un variateur 24 V : six IRF1405, trois pilotes IR2101 et trois capteurs Hall en commande six-step. On relie rapport cyclique, vitesse et couple, on dimensionne la MLI et le condensateur de bus, on protège contre le blocage, puis on diagnostique trois pannes.',
      'متحكّم 24 V: ستّة IRF1405 وثلاثة مشغّلات IR2101 وثلاثة حسّاسات Hall بتحكّم ستّ خطوات. نربط نسبة الدور بالسرعة والعزم، ونحدّد MLI ومكثّف الخط، ونحمي من التعطّل، ثم نشخّص ثلاثة أعطال.',
      'A 24 V drive: six IRF1405s, three IR2101 drivers and three Hall sensors in six-step control. Link duty cycle, speed and torque, size the PWM and the bus capacitor, protect against stall, then diagnose three faults.'
    ),
    level: t('Niveau avancé', 'مستوى متقدّم', 'Advanced level'),
    tags: ['Onduleur triphasé', 'Six-step', 'Capteurs Hall', 'MLI', 'Limitation de courant'],
    prereq: t('Prérequis : MOSFET, Moteurs, Condensateurs', 'المتطلّبات: MOSFET، المحرّكات، المكثّفات', 'Prerequisites: MOSFET, Motors, Capacitors'),
    chapters: BL_CHAPTERS,
  },
  {
    id: 'mppt',
    title: t('Chargeur solaire MPPT 200 W', 'شاحن شمسي MPPT ‏200 W', '200 W MPPT solar charger'),
    subtitle: t(
      'Deux panneaux de 100 W en série chargent une batterie 12 V à travers un abaisseur synchrone (IRF3205, IR2104, 40 kHz). On lit les courbes I-V et P-V, on compare au régulateur PWM, on règle l’algorithme P&O, on limite la charge à 14,4 V, puis on diagnostique l’ombrage et deux pannes.',
      'لوحان بقدرة 100 W على التسلسل يشحنان بطارية 12 V عبر خافض تزامني (IRF3205 وIR2104 و40 kHz). نقرأ منحنيي I-V وP-V، ونقارن بمنظّم PWM، ونضبط خوارزمية P&O، ونحدّ الشحن عند 14,4 V، ثم نشخّص التظليل وعطلين.',
      'Two 100 W panels in series charge a 12 V battery through a synchronous buck (IRF3205, IR2104, 40 kHz). Read the I-V and P-V curves, compare with a PWM regulator, tune the P&O algorithm, cap the charge at 14.4 V, then diagnose shading and two faults.'
    ),
    level: t('Niveau intermédiaire', 'مستوى متوسّط', 'Intermediate level'),
    tags: ['MPPT', 'Abaisseur synchrone', 'Photovoltaïque', 'P&O', 'Diodes de dérivation'],
    prereq: t('Prérequis : MOSFET, Diodes, Bobines', 'المتطلّبات: MOSFET، الدايودات، الوشائع', 'Prerequisites: MOSFET, Diodes, Inductors'),
    chapters: MP_CHAPTERS,
  },
  {
    id: 'led',
    title: t('Driver LED à courant constant 10 W', 'مشغّل LED بتيار ثابت 10 W', '10 W constant-current LED driver'),
    subtitle: t(
      'Trois LED de puissance alimentées en 24 V par un abaisseur à hystérésis (MOSFET intégré, seuils 85/115 mV sur R_S, diode SS34). On comprend pourquoi une LED se pilote en courant, on lit la fourchette d’hystérésis, on compare gradation PWM et analogique, on dimensionne le radiateur, puis on diagnostique trois pannes.',
      'ثلاثة صمامات للقدرة تُغذّى بـ 24 V عبر خافض بالتخلّف (MOSFET مدمج، عتبتان 85/115 mV على R_S، دايود SS34). نفهم لماذا يُقاد الصمام بالتيار، ونقرأ نطاق التخلّف، ونقارن الإعتام بـ PWM والتناظري، ونحدّد المبدّد، ثم نشخّص ثلاثة أعطال.',
      'Three power LEDs fed from 24 V by a hysteretic buck (integrated MOSFET, 85/115 mV thresholds on R_S, SS34 diode). Understand why an LED is current-driven, read the hysteresis band, compare PWM and analog dimming, size the heatsink, then diagnose three faults.'
    ),
    level: t('Niveau intermédiaire', 'مستوى متوسّط', 'Intermediate level'),
    tags: ['Courant constant', 'Hystérésis', 'Gradation PWM', 'Thermique LED', 'Diode Schottky'],
    prereq: t('Prérequis : Diodes, MOSFET, Bobines', 'المتطلّبات: الدايودات، MOSFET، الوشائع', 'Prerequisites: Diodes, MOSFET, Inductors'),
    chapters: LD_CHAPTERS,
  },
  {
    id: 'thermostat',
    title: t('Thermostat à CTN et relais (couveuse 37 °C)', 'منظّم حرارة بـ CTN ومرحّل (حاضنة 37 °C)', 'NTC thermostat with relay (37 °C incubator)'),
    subtitle: t(
      'Une CTN 10 kΩ dans un pont, un comparateur LM393 avec hystérésis par R_f, un BC337 qui commande un relais 12 V et une résistance chauffante de 100 W. On linéarise la CTN, on règle l’hystérésis, on protège le transistor par une diode de roue libre, on étudie le cycle thermique, puis on diagnostique trois pannes.',
      'مقاومة CTN بـ 10 kΩ في قنطرة، ومقارن LM393 مع تخلّف عبر R_f، وترانزستور BC337 يقود مرحّلاً 12 V وسخّاناً بقدرة 100 W. نخطّط CTN، ونضبط التخلّف، ونحمي الترانزستور بدايود العجلة الحرّة، وندرس الدورة الحرارية، ثم نشخّص ثلاثة أعطال.',
      'A 10 kΩ NTC in a divider, an LM393 comparator with hysteresis set by R_f, a BC337 driving a 12 V relay and a 100 W heater. Linearise the NTC, set the hysteresis, protect the transistor with a freewheel diode, study the thermal cycle, then diagnose three faults.'
    ),
    level: t('Niveau débutant à intermédiaire', 'مستوى مبتدئ إلى متوسّط', 'Beginner to intermediate level'),
    tags: ['CTN', 'Comparateur LM393', 'Hystérésis', 'Relais', 'Diode de roue libre'],
    prereq: t('Prérequis : Diodes, BJT, Condensateurs', 'المتطلّبات: الدايودات، BJT، المكثّفات', 'Prerequisites: Diodes, BJT, Capacitors'),
    chapters: TH_CHAPTERS,
  },
  {
    id: 'inverter600',
    title: t('Onduleur 600 W basse fréquence (24 V → 230 V)', 'عاكس 600 W منخفض التردد (24 V → 230 V)', '600 W low-frequency inverter (24 V → 230 V)'),
    subtitle: t(
      'Deux batteries de 12 V alimentent un pont en H de douze IRF3205 (trois en parallèle par interrupteur) piloté en SPWM par un EG8010 et deux IR2110, suivi d’un transformateur 50 Hz 14 V : 230 V. On fait le bilan de puissance, on comprend la SPWM et le filtre LC, on met des MOSFET en parallèle, on étudie la batterie et la régulation, puis on diagnostique trois pannes.',
      'بطاريتان بـ 12 V تغذّيان جسراً H من اثني عشر IRF3205 (ثلاثة على التوازي لكلّ مفتاح) يقوده EG8010 وIR2110 اثنان بـ SPWM، يليه محوّل 50 Hz بنسبة 14 V : 230 V. نحسب حصيلة القدرة، ونفهم SPWM والمرشّح LC، ونضع MOSFET على التوازي، وندرس البطارية والتنظيم، ثم نشخّص ثلاثة أعطال.',
      'Two 12 V batteries feed an H-bridge of twelve IRF3205s (three in parallel per switch) driven in SPWM by an EG8010 and two IR2110s, followed by a 50 Hz 14 V : 230 V transformer. Draw up the power budget, understand SPWM and the LC filter, parallel MOSFETs, study the battery and regulation, then diagnose three faults.'
    ),
    level: t('Niveau avancé', 'مستوى متقدّم', 'Advanced level'),
    tags: ['Pont en H', 'SPWM', 'MOSFET en parallèle', 'Transformateur 50 Hz', 'Batterie 24 V'],
    prereq: t('Prérequis : MOSFET, Bobines, Condensateurs', 'المتطلّبات: MOSFET، الوشائع، المكثّفات', 'Prerequisites: MOSFET, Inductors, Capacitors'),
    chapters: LF_CHAPTERS,
  },
  {
    id: 'bms',
    title: t('BMS Li-ion 3S / 4S (18650)', 'BMS ليثيوم أيون 3S / 4S ‏(18650)', '3S / 4S Li-ion BMS (18650)'),
    subtitle: t(
      'Trois ou quatre cellules 18650 de 3 Ah en série, surveillées par un AFE type BQ76920 : seuils OV/UV par cellule, shunt de 1 mΩ pour la surintensité et le court-circuit, MOSFET CHG et DSG tête-bêche, équilibrage passif par 39 Ω. On lit la courbe OCV, on déclenche chaque protection, on mesure l’effet de l’équilibrage et du courant sur la capacité, puis on diagnostique trois pannes.',
      'ثلاث أو أربع خلايا 18650 بسعة 3 Ah على التسلسل يراقبها AFE من نوع BQ76920: عتبات OV/UV لكلّ خلية، ومقاومة قياس 1 mΩ لفرط التيار والقصر، وترانزستورا CHG وDSG متعاكسان، وموازنة سلبية عبر 39 Ω. نقرأ منحنى OCV، ونفعّل كلّ حماية، ونقيس أثر الموازنة والتيار على السعة، ثم نشخّص ثلاثة أعطال.',
      'Three or four 3 Ah 18650 cells in series, monitored by a BQ76920-type AFE: per-cell OV/UV thresholds, a 1 mΩ shunt for overcurrent and short circuit, back-to-back CHG and DSG MOSFETs, passive balancing through 39 Ω. Read the OCV curve, trip each protection, measure how balancing and current affect capacity, then diagnose three faults.'
    ),
    level: t('Niveau intermédiaire', 'مستوى متوسّط', 'Intermediate level'),
    tags: ['BMS', 'Équilibrage passif', 'Protection OV/UV', 'MOSFET tête-bêche', 'Li-ion 18650'],
    prereq: t('Prérequis : MOSFET, Diodes, Condensateurs', 'المتطلّبات: MOSFET، الدايودات، المكثّفات', 'Prerequisites: MOSFET, Diodes, Capacitors'),
    chapters: BM_CHAPTERS,
  },
  {
    id: 'induction',
    title: t('Plaque à induction 2 kW', 'موقد حثّ 2 kW', '2 kW Induction Hob'),
    subtitle: t(
      'Un foyer quasi-résonant à un seul IGBT 1200 V : pont redresseur sans gros condensateur, bobine plate de 90 µH en parallèle avec 270 nF, commutation à tension nulle et réglage de la puissance par le temps de conduction. On lit l’arche de V_CE, on règle la puissance jusqu’au mode intermittent, on comprend la détection de casserole, puis on diagnostique trois pannes.',
      'موقد شبه رنيني بـ IGBT واحد 1200 V: قنطرة تقويم دون مكثّف كبير، ووشيعة مسطّحة 90 µH على التوازي مع 270 nF، وتبديل عند جهد صفري، وضبط القدرة بزمن التوصيل. نقرأ قوس V_CE، ونضبط القدرة حتى الوضع المتقطّع، ونفهم كشف القِدر، ثم نشخّص ثلاثة أعطال.',
      'A quasi-resonant single-IGBT (1200 V) hob: a rectifier bridge without a big capacitor, a 90 µH flat coil in parallel with 270 nF, zero-voltage switching and power set by the on-time. Read the V_CE arch, adjust power down to burst mode, understand pan detection, then diagnose three faults.'
    ),
    level: t('Niveau avancé', 'مستوى متقدّم', 'Advanced level'),
    tags: ['IGBT 1200 V', 'Quasi-résonant', 'ZVS', 'Induction', 'Secteur 230 V'],
    prereq: t('Prérequis : IGBT/MOSFET, Bobines, Condensateurs', 'المتطلّبات: IGBT/MOSFET، الوشائع، المكثّفات', 'Prerequisites: IGBT/MOSFET, Inductors, Capacitors'),
    chapters: IN_CHAPTERS,
  },
  {
    id: 'linear5v',
    title: t('Alimentation linéaire 220 V / 5 V', 'تغذية خطية 220 V / 5 V', '220 V / 5 V linear power supply'),
    subtitle: t(
      'Une alimentation classique de bout en bout : transformateur 50 Hz 220 V / 9 V, pont de quatre diodes 1N4007, condensateur réservoir C₁ et régulateur linéaire LM7805 sur radiateur. On suit le redressement 100 Hz, on dimensionne C₁ contre le décrochage à 7 V, on calcule l’échauffement et le rendement, puis on diagnostique trois pannes réelles.',
      'تغذية خطية كلاسيكية من المقبس إلى المخرج: محوّل 50 Hz بنسبة 220 V / 9 V، قنطرة أربعة دايودات 1N4007، مكثّف خزّان C₁ ومنظّم خطي LM7805 على مبدّد حراري. نتابع التقويم 100 Hz ونحدّد C₁ ضد الهبوط عند 7 V ونحسب الحرارة والمردود ثم نشخّص ثلاثة أعطال حقيقية.',
      'A classic linear bench supply from plug to output: 50 Hz 220 V / 9 V transformer, four 1N4007 diodes in a bridge, reservoir capacitor C₁ and an LM7805 regulator on a heatsink. Follow 100 Hz rectification, size C₁ against the 7 V dropout floor, calculate heat and efficiency, then diagnose three real faults.'
    ),
    level: t('Niveau débutant à intermédiaire', 'مستوى مبتدئ إلى متوسّط', 'Beginner to intermediate level'),
    tags: ['Transformateur 50 Hz', 'Pont redresseur', 'Ondulation C₁', 'LM7805', 'Thermique'],
    prereq: t('Prérequis : Diodes, Condensateurs, Bobines', 'المتطلّبات: الدايودات، المكثّفات، الوشائع', 'Prerequisites: Diodes, Capacitors, Inductors'),
    chapters: LN_CHAPTERS,
  },
  {
    id: 'minifly',
    title: t('Mini-module Flyback PSR 220 V / 5 V', 'وحدة Flyback PSR المصغّرة 220 V / 5 V', 'Mini PSR Flyback 220 V / 5 V module'),
    subtitle: t(
      'Un mini-module compact 220 V → 5 V de bout en bout : pont redresseur CMS (MB6S) AVANT le transformateur, condensateur bleu 400 V, petit transformateur ferrite à ruban rouge (65 kHz), condensateur de sécurité bleu CY1, diode rapide D3, résistance R6 et sortie 5 V sur C2. Inclut la comparaison de rendement avec le linéaire 50 Hz.',
      'وحدة مصغّرة 220 V ← 5 V من المدخل إلى المخرج: قنطرة التقويم قبل المحوّل، المكثّف الأزرق 400 V، محوّل الفيريت بالشريط الأحمر (65 kHz)، مكثّف الأمان CY1، دايود شوتكي D3، المقاومة R6، وخرج 5 V.',
      'A compact 220 V → 5 V module end to end: SMD bridge rectifier (MB6S) BEFORE the transformer, blue 400 V cap, red-taped 65 kHz ferrite transformer, blue Y1 safety cap CY1, fast diode D3, preload resistor R6 and 5 V output on C2. Includes an efficiency duel against 50 Hz linear.'
    ),
    level: t('Niveau intermédiaire', 'مستوى متوسّط', 'Intermediate level'),
    tags: ['Flyback PSR', 'Pont avant transfo', '65 kHz', 'D3 / R6', '5 W'],
    prereq: t('Prérequis : Diodes, Condensateurs, Bobines, SMPS', 'المتطلّبات: الدايودات، المكثّفات، الوشائع، SMPS', 'Prerequisites: Diodes, Capacitors, Inductors, SMPS'),
    chapters: MF_CHAPTERS,
  },
];
