import { BiText, ChapterDef, ChapterFormulaVar } from '../types';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

interface GlossaryEntry {
  symbol: string;
  meaning: BiText;
  unit: string;
}

const g = (symbol: string, fr: string, ar: string, en: string, unit = ''): GlossaryEntry => ({
  symbol,
  meaning: t(fr, ar, en),
  unit,
});

/**
 * Dictionnaire trilingue des symboles et abréviations mathématiques utilisés dans les formules
 * des 10 filières et des 13 cas pratiques. Les clés sont normalisées (sans `$`, espaces ni
 * accolades superflues autour d'un indice d'un seul caractère).
 */
const SYMBOL_GLOSSARY: Record<string, GlossaryEntry> = {
  // Grandeurs fondamentales
  U: g('$U$', 'Tension électrique', 'الجهد الكهربائي', 'Voltage', '$\\text{V}$'),
  V: g('$V$', 'Tension / potentiel électrique', 'الجهد الكهربائي', 'Voltage / electric potential', '$\\text{V}$'),
  E: g('$E$', 'Tension d’alimentation (source)', 'جهد التغذية (المصدر)', 'Supply voltage (source)', '$\\text{V}$'),
  I: g('$I$', 'Courant électrique', 'التيار الكهربائي', 'Electric current', '$\\text{A}$'),
  R: g('$R$', 'Résistance électrique', 'المقاومة الكهربائية', 'Resistance', '$\\Omega$'),
  G: g('$G$', 'Conductance ($1/R$)', 'الموصلية ($1/R$)', 'Conductance ($1/R$)', '$\\text{S}$'),
  P: g('$P$', 'Puissance électrique', 'القدرة الكهربائية', 'Electric power', '$\\text{W}$'),
  S: g('$S$', 'Puissance apparente', 'القدرة الظاهرية', 'Apparent power', '$\\text{VA}$'),
  Q: g('$Q$', 'Charge électrique / facteur de qualité', 'الشحنة الكهربائية / معامل الجودة', 'Electric charge / quality factor', '$\\text{C}$'),
  W: g('$W$', 'Énergie', 'الطاقة', 'Energy', '$\\text{J}$'),
  C: g('$C$', 'Capacité du condensateur', 'سعة المكثّف', 'Capacitance', '$\\text{F}$'),
  L: g('$L$', 'Inductance de la bobine', 'محاثة الوشيعة', 'Inductance', '$\\text{H}$'),
  M: g('$M$', 'Inductance mutuelle', 'المحاثة المتبادلة', 'Mutual inductance', '$\\text{H}$'),
  Z: g('$Z$', 'Impédance', 'الممانعة', 'Impedance', '$\\Omega$'),
  X_C: g('$X_C$', 'Réactance capacitive ($1/\\omega C$)', 'المفاعلة السعوية', 'Capacitive reactance', '$\\Omega$'),
  X_L: g('$X_L$', 'Réactance inductive ($\\omega L$)', 'المفاعلة الحثّية', 'Inductive reactance', '$\\Omega$'),
  X_s: g('$X_s$', 'Réactance série', 'المفاعلة التسلسلية', 'Series reactance', '$\\Omega$'),
  f: g('$f$', 'Fréquence', 'التردد', 'Frequency', '$\\text{Hz}$'),
  T: g('$T$', 'Période / température (selon contexte)', 'الدور / درجة الحرارة', 'Period / temperature', '$\\text{s} / °\\text{C}$'),
  t: g('$t$', 'Temps', 'الزمن', 'Time', '$\\text{s}$'),
  D: g('$D$', 'Rapport cyclique (0 à 1)', 'نسبة الدور (0 إلى 1)', 'Duty cycle (0 to 1)', '—'),
  D_max: g('$D_{max}$', 'Rapport cyclique maximal', 'أقصى نسبة دور', 'Maximum duty cycle', '—'),
  D_DIM: g('$D_{DIM}$', 'Rapport cyclique de gradation', 'نسبة دور الإعتام', 'Dimming duty cycle', '—'),
  k: g('$k$', 'Coefficient de couplage / facteur', 'معامل الاقتران / ثابت', 'Coupling coefficient / factor', '—'),
  N: g('$N$', 'Nombre de spires / périodes', 'عدد اللفات / الأدوار', 'Number of turns / cycles', '—'),
  N_1: g('$N_1$', 'Nombre de spires au primaire', 'عدد لفات الملف الأولي', 'Primary turns', '—'),
  N_2: g('$N_2$', 'Nombre de spires au secondaire', 'عدد لفات الملف الثانوي', 'Secondary turns', '—'),
  N_p: g('$N_p$', 'Nombre de spires du primaire', 'عدد لفات الأولي', 'Primary winding turns', '—'),
  N_r: g('$N_r$', 'Vitesse de rotation', 'سرعة الدوران', 'Rotational speed', '$\\text{tr/min}$'),
  n: g('$n$', 'Nombre d’éléments / rapport de transformation', 'عدد العناصر / نسبة التحويل', 'Count / turns ratio', '—'),
  n_s: g('$n_s$', 'Nombre de cellules / LED en série', 'عدد الخلايا على التسلسل', 'Series count', '—'),
  n_S: g('$n_S$', 'Nombre de cellules en série', 'عدد الخلايا على التسلسل', 'Cells in series', '—'),
  u: g('$u$', 'Tension instantanée', 'الجهد اللحظي', 'Instantaneous voltage', '$\\text{V}$'),
  i: g('$i$', 'Courant instantané', 'التيار اللحظي', 'Instantaneous current', '$\\text{A}$'),
  v: g('$v$', 'Tension instantanée', 'الجهد اللحظي', 'Instantaneous voltage', '$\\text{V}$'),
  x: g('$x$', 'Position relative / variable (0 à 1)', 'الموضع النسبي (0 إلى 1)', 'Normalized position (0 to 1)', '—'),
  B: g('$B$', 'Constante thermique CTN / induction', 'ثابت CTN / الحث المغناطيسي', 'NTC B constant / flux density', ''),
  A_v: g('$A_v$', 'Gain en tension', 'كسب الجهد', 'Voltage gain', '—'),
  FP: g('$FP$', 'Facteur de puissance', 'عامل القدرة', 'Power factor', '—'),
  THD: g('$THD$', 'Taux de distorsion harmonique', 'نسبة التشويه التوافقي', 'Total harmonic distortion', '$\\%$'),
  ESR: g('$ESR$', 'Résistance série équivalente', 'المقاومة التسلسلية المكافئة', 'Equivalent series resistance', '$\\Omega$'),
  RC: g('$RC$', 'Constante de temps résistive-capacitive', 'ثابت الزمن RC', 'RC time constant', '$\\text{s}$'),
  RL: g('$RL$', 'Constante de temps inductive-résistive', 'ثابت الزمن RL', 'RL time constant', '$\\text{s}$'),

  // Lettres grecques et écarts
  '\\alpha': g('$\\alpha$', 'Angle d’amorçage / coeff. de température', 'زاوية القدح / معامل الحرارة', 'Firing angle / temp. coeff.', '$°$'),
  '\\beta': g('$\\beta$', 'Gain en courant du BJT ($I_C / I_B$)', 'كسب التيار للترانزستور ($I_C / I_B$)', 'BJT current gain ($I_C / I_B$)', '—'),
  '\\eta': g('$\\eta$', 'Rendement ($P_{out} / P_{in}$)', 'المردود ($P_{out} / P_{in}$)', 'Efficiency ($P_{out} / P_{in}$)', '$\\%$'),
  '\\tau': g('$\\tau$', 'Constante de temps', 'ثابت الزمن', 'Time constant', '$\\text{s}$'),
  '\\omega': g('$\\omega$', 'Pulsation angulaire ($2\\pi f$)', 'النبض الزاوي ($2\\pi f$)', 'Angular frequency ($2\\pi f$)', '$\\text{rad/s}$'),
  '\\varphi': g('$\\varphi$', 'Déphasage tension-courant', 'إزاحة الطور بين الجهد والتيار', 'Phase shift', '$°$'),
  '\\phi': g('$\\phi$', 'Flux magnétique / angle de phase', 'الفيض المغناطيسي / زاوية الطور', 'Magnetic flux / phase angle', '$\\text{Wb}$'),
  '\\theta': g('$\\theta$', 'Angle électrique / phase', 'الزاوية الكهربائية', 'Electrical angle', '$°$'),
  '\\delta': g('$\\delta$', 'Constante de dissipation / écart', 'ثابت التبديد الحراري', 'Dissipation constant', '$\\text{mW/K}$'),
  '\\Delta T': g('$\\Delta T$', 'Variation de température', 'تغيّر درجة الحرارة', 'Temperature difference', '$\\text{K}$'),
  '\\Delta V': g('$\\Delta V$', 'Variation / ondulation de tension', 'تغيّر أو تموّج الجهد', 'Voltage ripple / step', '$\\text{V}$'),
  '\\Delta I': g('$\\Delta I$', 'Variation / ondulation de courant', 'تغيّر أو تموّج التيار', 'Current ripple / step', '$\\text{A}$'),
  '\\Delta R': g('$\\Delta R$', 'Variation de résistance', 'تغيّر المقاومة', 'Resistance change', '$\\Omega$'),

  // Courants (indices)
  I_0: g('$I_0$', 'Courant initial / de repos / saturation', 'التيار الابتدائي / تيار الإشباع', 'Initial / quiescent / saturation current', '$\\text{A}$'),
  I_1: g('$I_1$', 'Courant de la branche 1 / primaire', 'تيار الفرع 1 / الأولي', 'Branch 1 / primary current', '$\\text{A}$'),
  I_2: g('$I_2$', 'Courant de la branche 2 / secondaire', 'تيار الفرع 2 / الثانوي', 'Branch 2 / secondary current', '$\\text{A}$'),
  I_A: g('$I_A$', 'Courant d’anode (thyristor / diode)', 'تيار المصعد (Anode)', 'Anode current', '$\\text{A}$'),
  I_B: g('$I_B$', 'Courant de base (BJT)', 'تيار القاعدة (BJT)', 'Base current (BJT)', '$\\text{mA}$'),
  I_C: g('$I_C$', 'Courant de collecteur (BJT)', 'تيار المجمّع (BJT)', 'Collector current (BJT)', '$\\text{mA}$'),
  I_D: g('$I_D$', 'Courant de drain (MOSFET)', 'تيار المصرف (MOSFET)', 'Drain current (MOSFET)', '$\\text{A}$'),
  I_F: g('$I_F$', 'Courant direct (diode / LED)', 'التيار المباشر (دايود / LED)', 'Forward current (diode / LED)', '$\\text{mA}$'),
  I_FT: g('$I_{FT}$', 'Courant LED de déclenchement (optotriac)', 'تيار قدح LED للمقرنة الضوئية', 'Optotriac LED trigger current', '$\\text{mA}$'),
  I_G: g('$I_G$', 'Courant de gâchette (gate)', 'تيار البوابة (Gate)', 'Gate current', '$\\text{mA}$'),
  I_GT: g('$I_{GT}$', 'Courant de gâchette minimal d’amorçage', 'أدنى تيار بوابة للقدح', 'Gate trigger threshold current', '$\\text{mA}$'),
  I_H: g('$I_H$', 'Courant de maintien (thyristor)', 'تيار الإمساك (Holding)', 'Holding current', '$\\text{mA}$'),
  I_L: g('$I_L$', 'Courant de charge (ou d’accrochage)', 'تيار الحمل (أو التعلّق)', 'Load current (or latching current)', '$\\text{A}$'),
  I_N: g('$I_N$', 'Courant nominal / de Norton', 'التيار الاسمي / نورتون', 'Rated / Norton current', '$\\text{A}$'),
  I_R: g('$I_R$', 'Courant dans la résistance série / inverse', 'التيار في المقاومة / العكسي', 'Series resistor / reverse current', '$\\text{A}$'),
  I_S: g('$I_S$', 'Courant de source / saturation inverse', 'تيار المنبع / الإشباع العكسي', 'Source / reverse saturation current', '$\\text{A}$'),
  I_Z: g('$I_Z$', 'Courant inverse dans la diode Zener', 'التيار العكسي في دايود زينر', 'Zener reverse current', '$\\text{mA}$'),
  I_ZK: g('$I_{ZK}$', 'Courant de coude Zener (minimum utile)', 'تيار منعطف زينر (الأدنى)', 'Zener knee current', '$\\text{mA}$'),
  I_ZM: g('$I_{ZM}$', 'Courant Zener maximal admissible', 'أقصى تيار زينر مسموح', 'Maximum Zener current', '$\\text{mA}$'),
  I_ZT: g('$I_{ZT}$', 'Courant d’essai Zener (datasheet)', 'تيار اختبار زينر', 'Zener test current', '$\\text{mA}$'),
  'I_{Z,min}': g('$I_{Z,min}$', 'Courant Zener minimal', 'أدنى تيار زينر', 'Minimum Zener current', '$\\text{mA}$'),
  'I_{L,max}': g('$I_{L,max}$', 'Courant de charge maximal', 'أقصى تيار حمل', 'Maximum load current', '$\\text{A}$'),
  'I_{L,min}': g('$I_{L,min}$', 'Courant de charge minimal', 'أدنى تيار حمل', 'Minimum load current', '$\\text{A}$'),
  I_d: g('$I_d$', 'Courant moyen redressé', 'التيار المتوسط المقوّم', 'Average rectified current', '$\\text{A}$'),
  I_k: g('$I_k$', 'Courant dans la branche $k$', 'تيار الفرع $k$', 'Current in branch $k$', '$\\text{A}$'),
  I_p: g('$I_p$', 'Courant primaire / crête', 'التيار الأولي / الذروي', 'Primary / peak current', '$\\text{A}$'),
  I_q: g('$I_q$', 'Courant de repos (quiescent)', 'تيار السكون', 'Quiescent current', '$\\text{mA}$'),
  I_tot: g('$I_{tot}$', 'Courant total', 'التيار الكلّي', 'Total current', '$\\text{A}$'),
  I_DC: g('$I_{DC}$', 'Courant continu (moyen)', 'التيار المستمر', 'DC current', '$\\text{A}$'),
  I_CC: g('$I_{CC}$', 'Courant de court-circuit', 'تيار القصر', 'Short-circuit current', '$\\text{A}$'),
  I_LED: g('$I_{LED}$', 'Courant dans la LED', 'تيار الصمام الضوئي LED', 'LED current', '$\\text{mA}$'),
  I_bal: g('$I_{bal}$', 'Courant d’équilibrage (BMS)', 'تيار الموازنة (BMS)', 'Balancing current (BMS)', '$\\text{mA}$'),
  I_bat: g('$I_{bat}$', 'Courant de batterie', 'تيار البطارية', 'Battery current', '$\\text{A}$'),
  I_eff: g('$I_{eff}$', 'Courant efficace (RMS)', 'التيار الفعّال (RMS)', 'RMS current', '$\\text{A}$'),
  I_moy: g('$I_{moy}$', 'Courant moyen', 'التيار المتوسط', 'Average current', '$\\text{A}$'),
  I_mp: g('$I_{mp}$', 'Courant au point de puissance maximale (MPPT)', 'تيار نقطة القدرة العظمى', 'Maximum power point current', '$\\text{A}$'),
  I_on: g('$I_{on}$', 'Courant à l’état passant', 'تيار حالة التوصيل', 'On-state current', '$\\text{A}$'),
  I_out: g('$I_{out}$', 'Courant de sortie', 'تيار الخرج', 'Output current', '$\\text{A}$'),
  I_pk: g('$I_{pk}$', 'Courant crête (pic)', 'تيار الذروة', 'Peak current', '$\\text{A}$'),
  I_pic: g('$I_{pic}$', 'Courant crête (pic)', 'تيار الذروة', 'Peak current', '$\\text{A}$'),
  I_sat: g('$I_{sat}$', 'Courant de saturation', 'تيار الإشباع', 'Saturation current', '$\\text{A}$'),
  I_lim: g('$I_{lim}$', 'Courant de limitation', 'تيار التحديد', 'Current limit', '$\\text{A}$'),
  I_fuite: g('$I_{fuite}$', 'Courant de fuite', 'تيار التسرّب', 'Leakage current', '$\\mu\\text{A}$'),
  i_L: g('$i_L$', 'Courant instantané dans la bobine', 'التيار اللحظي في الوشيعة', 'Instantaneous inductor current', '$\\text{A}$'),
  i_bat: g('$i_{bat}$', 'Courant instantané de batterie', 'التيار اللحظي للبطارية', 'Instantaneous battery current', '$\\text{A}$'),

  // Tensions (indices)
  U_1: g('$U_1$', 'Tension aux bornes du dipôle 1', 'الجهد على العنصر 1', 'Voltage across element 1', '$\\text{V}$'),
  U_2: g('$U_2$', 'Tension aux bornes du dipôle 2', 'الجهد على العنصر 2', 'Voltage across element 2', '$\\text{V}$'),
  U_k: g('$U_k$', 'Tension aux bornes de l’élément $k$', 'الجهد على العنصر $k$', 'Voltage across element $k$', '$\\text{V}$'),
  U_M: g('$U_M$', 'Tension aux bornes du moteur', 'الجهد على المحرّك', 'Motor voltage', '$\\text{V}$'),
  U_cc: g('$U_{cc}$', 'Tension de court-circuit / bus continu', 'جهد القصر / الخط المستمر', 'Short-circuit / DC bus voltage', '$\\text{V}$'),
  u_C: g('$u_C$', 'Tension aux bornes du condensateur', 'الجهد على طرفي المكثّف', 'Capacitor voltage', '$\\text{V}$'),
  u_L: g('$u_L$', 'Tension aux bornes de la bobine', 'الجهد على طرفي الوشيعة', 'Inductor voltage', '$\\text{V}$'),
  u_R: g('$u_R$', 'Tension aux bornes de la résistance', 'الجهد على طرفي المقاومة', 'Resistor voltage', '$\\text{V}$'),
  V_A: g('$V_A$', 'Potentiel / tension au nœud A', 'الجهد عند العقدة A', 'Node A voltage', '$\\text{V}$'),
  V_B: g('$V_B$', 'Tension de base (BJT) / nœud B', 'جهد القاعدة / العقدة B', 'Base / node B voltage', '$\\text{V}$'),
  V_C: g('$V_C$', 'Tension de collecteur / condensateur', 'جهد المجمّع / المكثّف', 'Collector / capacitor voltage', '$\\text{V}$'),
  V_D: g('$V_D$', 'Tension de drain (MOSFET)', 'جهد المصرف (MOSFET)', 'Drain voltage', '$\\text{V}$'),
  V_F: g('$V_F$', 'Tension directe de seuil (diode / LED)', 'الجهد المباشر (دايود / LED)', 'Forward voltage drop', '$\\text{V}$'),
  V_G: g('$V_G$', 'Tension de gâchette / grille (gate)', 'جهد البوابة (Gate)', 'Gate voltage', '$\\text{V}$'),
  V_L: g('$V_L$', 'Tension de charge', 'جهد الحمل', 'Load voltage', '$\\text{V}$'),
  V_T: g('$V_T$', 'Tension à l’état passant / thermique', 'جهد التوصيل / الجهد الحراري', 'On-state / thermal voltage', '$\\text{V}$'),
  V_Z: g('$V_Z$', 'Tension Zener', 'جهد زينر', 'Zener voltage', '$\\text{V}$'),
  V_Z0: g('$V_{Z0}$', 'Tension Zener extrapolée à courant nul', 'جهد زينر عند تيار معدوم', 'Zero-current Zener voltage', '$\\text{V}$'),
  V_d: g('$V_d$', 'Tension moyenne redressée', 'الجهد المتوسط المقوّم', 'Average rectified voltage', '$\\text{V}$'),
  V_s: g('$V_s$', 'Tension de sortie / saut de tension', 'جهد الخرج / قفزة الجهد', 'Output / step voltage', '$\\text{V}$'),
  V_o: g('$V_o$', 'Tension de sortie', 'جهد الخرج', 'Output voltage', '$\\text{V}$'),
  V_m: g('$V_m$', 'Tension maximale (crête)', 'أقصى جهد (ذروة)', 'Peak voltage', '$\\text{V}$'),
  V_BE: g('$V_{BE}$', 'Tension base-émetteur (BJT, ≈ 0,7 V)', 'الجهد قاعدة-باعث (BJT)', 'Base-emitter voltage (BJT)', '$\\text{V}$'),
  V_BO: g('$V_{BO}$', 'Tension de retournement (DIAC / thyristor)', 'جهد الانقلاب (DIAC)', 'Breakover voltage', '$\\text{V}$'),
  V_CC: g('$V_{CC}$', 'Tension d’alimentation continue', 'جهد التغذية المستمر', 'DC supply voltage', '$\\text{V}$'),
  V_CE: g('$V_{CE}$', 'Tension collecteur-émetteur (BJT)', 'الجهد مجمّع-باعث (BJT)', 'Collector-emitter voltage', '$\\text{V}$'),
  'V_{CE,sat}': g('$V_{CE,sat}$', 'Tension collecteur-émetteur en saturation', 'جهد التشبّع مجمّع-باعث', 'Collector-emitter saturation voltage', '$\\text{V}$'),
  'V_{CE,pk}': g('$V_{CE,pk}$', 'Tension crête collecteur-émetteur', 'ذروة جهد مجمّع-باعث', 'Peak collector-emitter voltage', '$\\text{V}$'),
  'V_{CE,max}': g('$V_{CE,max}$', 'Tension maximale collecteur-émetteur', 'أقصى جهد مجمّع-باعث', 'Max collector-emitter voltage', '$\\text{V}$'),
  V_DS: g('$V_{DS}$', 'Tension drain-source (MOSFET)', 'الجهد مصرف-منبع (MOSFET)', 'Drain-source voltage', '$\\text{V}$'),
  V_GS: g('$V_{GS}$', 'Tension grille-source (gate-source, MOSFET)', 'الجهد بوابة-منبع (MOSFET)', 'Gate-source voltage', '$\\text{V}$'),
  V_th: g('$V_{th}$', 'Tension de seuil (MOSFET) / Thévenin', 'جهد العتبة / ثيفينان', 'Threshold / Thévenin voltage', '$\\text{V}$'),
  V_IN: g('$V_{IN}$', 'Tension d’entrée', 'جهد الدخل', 'Input voltage', '$\\text{V}$'),
  V_in: g('$V_{in}$', 'Tension d’entrée', 'جهد الدخل', 'Input voltage', '$\\text{V}$'),
  V_out: g('$V_{out}$', 'Tension de sortie', 'جهد الخرج', 'Output voltage', '$\\text{V}$'),
  V_AC: g('$V_{AC}$', 'Tension alternative', 'الجهد المتناوب', 'AC voltage', '$\\text{V}$'),
  V_BAT: g('$V_{BAT}$', 'Tension de la batterie', 'جهد البطارية', 'Battery voltage', '$\\text{V}$'),
  V_bat: g('$V_{bat}$', 'Tension de la batterie', 'جهد البطارية', 'Battery voltage', '$\\text{V}$'),
  V_bus: g('$V_{bus}$', 'Tension du bus continu', 'جهد الخط المستمر', 'DC bus voltage', '$\\text{V}$'),
  V_cell: g('$V_{cell}$', 'Tension d’une cellule', 'جهد الخلية الواحدة', 'Single cell voltage', '$\\text{V}$'),
  V_clamp: g('$V_{clamp}$', 'Tension d’écrêtage (snubber)', 'جهد القصّ (Snubber)', 'Clamp voltage', '$\\text{V}$'),
  V_eff: g('$V_{eff}$', 'Tension efficace (RMS)', 'الجهد الفعّال (RMS)', 'RMS voltage', '$\\text{V}$'),
  V_moy: g('$V_{moy}$', 'Tension moyenne', 'الجهد المتوسط', 'Average voltage', '$\\text{V}$'),
  V_fin: g('$V_{fin}$', 'Tension finale après décharge', 'الجهد النهائي بعد التفريغ', 'Final voltage after discharge', '$\\text{V}$'),
  V_LED: g('$V_{LED}$', 'Tension directe de la LED', 'جهد تشغيل الصمام LED', 'LED forward voltage', '$\\text{V}$'),
  V_MT2: g('$V_{MT2}$', 'Tension sur MT2 par rapport à MT1 (TRIAC)', 'الجهد على MT2 بالنسبة لـ MT1', 'MT2 voltage relative to MT1', '$\\text{V}$'),
  V_OCV: g('$V_{OCV}$', 'Tension en circuit ouvert (batterie)', 'جهد الدارة المفتوحة', 'Open-circuit voltage', '$\\text{V}$'),
  V_oc: g('$V_{oc}$', 'Tension en circuit ouvert', 'جهد الدارة المفتوحة', 'Open-circuit voltage', '$\\text{V}$'),
  V_mp: g('$V_{mp}$', 'Tension au point de puissance maximale', 'جهد نقطة القدرة العظمى', 'Maximum power point voltage', '$\\text{V}$'),
  V_OV: g('$V_{OV}$', 'Seuil de surtension (OV)', 'عتبة فرط الجهد', 'Overvoltage threshold', '$\\text{V}$'),
  V_UV: g('$V_{UV}$', 'Seuil de sous-tension (UV)', 'عتبة انخفاض الجهد', 'Undervoltage threshold', '$\\text{V}$'),
  V_pic: g('$V_{pic}$', 'Tension crête (pic)', 'جهد الذروة', 'Peak voltage', '$\\text{V}$'),
  V_pk: g('$V_{pk}$', 'Tension crête (pic)', 'جهد الذروة', 'Peak voltage', '$\\text{V}$'),
  V_ref: g('$V_{ref}$', 'Tension de référence', 'الجهد المرجعي', 'Reference voltage', '$\\text{V}$'),
  V_seuil: g('$V_{seuil}$', 'Tension de seuil', 'جهد العتبة', 'Threshold voltage', '$\\text{V}$'),
  V_spike: g('$V_{spike}$', 'Surtension de commutation (pic)', 'ذروة جهد التبديل', 'Switching voltage spike', '$\\text{V}$'),
  E_th: g('$E_{th}$', 'Tension équivalente de Thévenin', 'جهد ثيفينان المكافئ', 'Thévenin equivalent voltage', '$\\text{V}$'),
  E_1: g('$E_1$', 'Tension de la source 1', 'جهد المصدر 1', 'Source 1 voltage', '$\\text{V}$'),
  E_2: g('$E_2$', 'Tension de la source 2', 'جهد المصدر 2', 'Source 2 voltage', '$\\text{V}$'),
  v_in: g('$v_{in}$', 'Signal / tension d’entrée', 'إشارة الدخل', 'Input signal / voltage', '$\\text{V}$'),
  v_out: g('$v_{out}$', 'Signal / tension de sortie', 'إشارة الخرج', 'Output signal / voltage', '$\\text{V}$'),
  v_pri: g('$v_{pri}$', 'Tension au primaire', 'جهد الملف الأولي', 'Primary voltage', '$\\text{V}$'),

  // Résistances (indices)
  R_0: g('$R_0$', 'Résistance de référence', 'المقاومة المرجعية', 'Reference resistance', '$\\Omega$'),
  R_1: g('$R_1$', 'Résistance 1', 'المقاومة 1', 'Resistor 1', '$\\Omega$'),
  R_2: g('$R_2$', 'Résistance 2', 'المقاومة 2', 'Resistor 2', '$\\Omega$'),
  R_3: g('$R_3$', 'Résistance 3', 'المقاومة 3', 'Resistor 3', '$\\Omega$'),
  R_B: g('$R_B$', 'Résistance de base (BJT)', 'مقاومة القاعدة (BJT)', 'Base resistor', '$\\Omega$'),
  R_C: g('$R_C$', 'Résistance de collecteur (BJT)', 'مقاومة المجمّع (BJT)', 'Collector resistor', '$\\Omega$'),
  R_E: g('$R_E$', 'Résistance d’émetteur (BJT)', 'مقاومة الباعث (BJT)', 'Emitter resistor', '$\\Omega$'),
  R_G: g('$R_G$', 'Résistance de grille / gâchette (gate)', 'مقاومة البوابة (Gate)', 'Gate resistor', '$\\Omega$'),
  R_g: g('$R_g$', 'Résistance de grille / gâchette (gate)', 'مقاومة البوابة (Gate)', 'Gate resistor', '$\\Omega$'),
  R_L: g('$R_L$', 'Résistance de charge', 'مقاومة الحمل', 'Load resistance', '$\\Omega$'),
  R_N: g('$R_N$', 'Résistance de Norton', 'مقاومة نورتون', 'Norton resistance', '$\\Omega$'),
  R_P: g('$R_P$', 'Résistance totale du potentiomètre', 'المقاومة الكلية للمقياس', 'Potentiometer track resistance', '$\\Omega$'),
  R_S: g('$R_S$', 'Résistance de mesure (shunt)', 'مقاومة قياس التيار', 'Current sense resistor', '$\\Omega$'),
  R_s: g('$R_s$', 'Résistance série / de butée', 'مقاومة تسلسلية', 'Series resistor', '$\\Omega$'),
  R_f: g('$R_f$', 'Résistance de contre-réaction / hystérésis', 'مقاومة التغذية العكسية', 'Feedback resistor', '$\\Omega$'),
  R_a: g('$R_a$', 'Résistance haute du diviseur', 'المقاومة العليا للمقسّم', 'Upper divider resistor', '$\\Omega$'),
  R_b: g('$R_b$', 'Résistance basse du diviseur', 'المقاومة السفلى للمقسّم', 'Lower divider resistor', '$\\Omega$'),
  R_25: g('$R_{25}$', 'Résistance à 25 °C', 'المقاومة عند 25 °C', 'Resistance at 25 °C', '$\\Omega$'),
  R_CTN: g('$R_{CTN}$', 'Résistance de la thermistance CTN', 'مقاومة الثرمستور CTN', 'NTC thermistor resistance', '$\\Omega$'),
  R_Pt: g('$R_{Pt}$', 'Résistance de la sonde Pt100', 'مقاومة حساس Pt100', 'Pt100 probe resistance', '$\\Omega$'),
  R_bas: g('$R_{bas}$', 'Résistance inférieure du pont diviseur', 'المقاومة السفلى للمقسّم', 'Lower divider resistance', '$\\Omega$'),
  R_haut: g('$R_{haut}$', 'Résistance supérieure du pont diviseur', 'المقاومة العليا للمقسّم', 'Upper divider resistance', '$\\Omega$'),
  R_bal: g('$R_{bal}$', 'Résistance d’équilibrage passif', 'مقاومة الموازنة', 'Passive balancing resistor', '$\\Omega$'),
  R_bob: g('$R_{bob}$', 'Résistance du bobinage', 'مقاومة الملف', 'Winding resistance', '$\\Omega$'),
  R_eq: g('$R_{eq}$', 'Résistance équivalente', 'المقاومة المكافئة', 'Equivalent resistance', '$\\Omega$'),
  R_eff: g('$R_{eff}$', 'Résistance efficace', 'المقاومة الفعّالة', 'Effective resistance', '$\\Omega$'),
  R_int: g('$R_{int}$', 'Résistance interne', 'المقاومة الداخلية', 'Internal resistance', '$\\Omega$'),
  R_in: g('$R_{in}$', 'Résistance d’entrée', 'مقاومة الدخل', 'Input resistance', '$\\Omega$'),
  R_sense: g('$R_{sense}$', 'Résistance de mesure (shunt)', 'مقاومة القياس', 'Sense resistor', '$\\Omega$'),
  R_shunt: g('$R_{shunt}$', 'Résistance shunt de mesure de courant', 'مقاومة الشنت لقياس التيار', 'Current shunt resistor', '$\\Omega$'),
  R_th: g('$R_{th}$', 'Résistance thermique (ou de Thévenin)', 'المقاومة الحرارية / ثيفينان', 'Thermal (or Thévenin) resistance', '$\\text{K/W}$'),
  'R_{DS(on)}': g('$R_{DS(on)}$', 'Résistance drain-source à l’état passant', 'مقاومة مصرف-منبع عند التوصيل', 'On-state drain-source resistance', '$\\text{m}\\Omega$'),
  R_DS: g('$R_{DS}$', 'Résistance drain-source (MOSFET)', 'مقاومة مصرف-منبع', 'Drain-source resistance', '$\\Omega$'),
  R_PROG: g('$R_{PROG}$', 'Résistance de programmation du courant', 'مقاومة برمجة التيار', 'Charge current programming resistor', '$\\text{k}\\Omega$'),
  'R_{\\theta JA}': g('$R_{\\theta JA}$', 'Résistance thermique jonction-air', 'المقاومة الحرارية وصلة-هواء', 'Junction-to-air thermal resistance', '$\\text{K/W}$'),
  'R_{th,jc}': g('$R_{th,jc}$', 'Résistance thermique jonction-boîtier', 'المقاومة الحرارية وصلة-غلاف', 'Junction-to-case thermal resistance', '$\\text{K/W}$'),
  'R_{th,cs}': g('$R_{th,cs}$', 'Résistance thermique boîtier-radiateur', 'المقاومة الحرارية غلاف-مشتّت', 'Case-to-heatsink thermal resistance', '$\\text{K/W}$'),
  'R_{th,sa}': g('$R_{th,sa}$', 'Résistance thermique radiateur-air', 'المقاومة الحرارية مشتّت-هواء', 'Heatsink-to-ambient thermal resistance', '$\\text{K/W}$'),
  r_z: g('$r_z$', 'Résistance dynamique Zener', 'المقاومة الديناميكية لزينر', 'Zener dynamic resistance', '$\\Omega$'),
  r_e: g('$r_e$', 'Résistance dynamique d’émetteur ($25\\text{ mV}/I_C$)', 'المقاومة الديناميكية للباعث', 'Dynamic emitter resistance', '$\\Omega$'),
  r_i: g('$r_i$', 'Résistance interne de la source', 'المقاومة الداخلية للمصدر', 'Internal source resistance', '$\\Omega$'),

  // Puissances et températures
  P_n: g('$P_n$', 'Puissance nominale', 'القدرة الاسمية', 'Rated power', '$\\text{W}$'),
  P_adm: g('$P_{adm}$', 'Puissance maximale admissible', 'أقصى قدرة مسموحة', 'Max admissible power', '$\\text{W}$'),
  P_max: g('$P_{max}$', 'Puissance maximale', 'القدرة القصوى', 'Maximum power', '$\\text{W}$'),
  P_min: g('$P_{min}$', 'Puissance minimale', 'القدرة الدنيا', 'Minimum power', '$\\text{W}$'),
  P_in: g('$P_{in}$', 'Puissance d’entrée', 'قدرة الدخل', 'Input power', '$\\text{W}$'),
  P_out: g('$P_{out}$', 'Puissance de sortie', 'قدرة الخرج', 'Output power', '$\\text{W}$'),
  P_loss: g('$P_{loss}$', 'Puissance perdue (dissipée)', 'القدرة الضائعة', 'Power losses', '$\\text{W}$'),
  P_pertes: g('$P_{pertes}$', 'Puissance perdue (chaleur)', 'القدرة الضائعة (حرارة)', 'Power losses (heat)', '$\\text{W}$'),
  P_cond: g('$P_{cond}$', 'Pertes par conduction', 'ضياعات التوصيل', 'Conduction losses', '$\\text{W}$'),
  P_sw: g('$P_{sw}$', 'Pertes de commutation', 'ضياعات التبديل', 'Switching losses', '$\\text{W}$'),
  P_Cu: g('$P_{Cu}$', 'Pertes cuivre (effet Joule dans les bobines)', 'ضياعات النحاس', 'Copper winding losses', '$\\text{W}$'),
  P_ESR: g('$P_{ESR}$', 'Pertes dans la résistance série ESR', 'ضياعات ESR', 'ESR dissipation loss', '$\\text{W}$'),
  P_T: g('$P_T$', 'Puissance dissipée par le thyristor/TRIAC', 'القدرة المبدّدة في الثايرستور', 'Thyristor/TRIAC power dissipation', '$\\text{W}$'),
  P_Z: g('$P_Z$', 'Puissance dissipée par la Zener', 'القدرة المبدّدة في زينر', 'Zener power dissipation', '$\\text{W}$'),
  P_D: g('$P_D$', 'Puissance dissipée par la diode / le MOSFET', 'القدرة المبدّدة', 'Dissipated power', '$\\text{W}$'),
  P_Q: g('$P_Q$', 'Puissance dissipée par le transistor', 'القدرة المبدّدة في الترانزستور', 'Transistor power dissipation', '$\\text{W}$'),
  P_LED: g('$P_{LED}$', 'Puissance des LED', 'قدرة الصمامات LED', 'LED power', '$\\text{W}$'),
  P_clamp: g('$P_{clamp}$', 'Puissance absorbée par la pince RCD', 'قدرة دارة القصّ RCD', 'RCD clamp dissipation', '$\\text{W}$'),
  P_tot: g('$P_{tot}$', 'Puissance totale', 'القدرة الكلّية', 'Total power', '$\\text{W}$'),
  P_u: g('$P_u$', 'Puissance utile', 'القدرة المفيدة', 'Useful output power', '$\\text{W}$'),
  P_a: g('$P_a$', 'Puissance absorbée', 'القدرة الممتصّة', 'Input absorbed power', '$\\text{W}$'),
  T_a: g('$T_a$', 'Température ambiante', 'درجة الحرارة المحيطة', 'Ambient temperature', '$°\\text{C}$'),
  T_j: g('$T_j$', 'Température de jonction', 'حرارة الوصلة', 'Junction temperature', '$°\\text{C}$'),
  'T_{j,max}': g('$T_{j,max}$', 'Température maximale de jonction', 'أقصى حرارة مسموحة للوصلة', 'Max junction temperature', '$°\\text{C}$'),
  T_c: g('$T_c$', 'Température du boîtier', 'حرارة الغلاف', 'Case temperature', '$°\\text{C}$'),
  T_25: g('$T_{25}$', 'Température de référence (25 °C = 298 K)', 'درجة الحرارة المرجعية (25 °C)', 'Reference temperature (25 °C)', '$\\text{K}$'),
  T_0: g('$T_0$', 'Période propre / température initiale', 'الدور الذاتي / الحرارة الابتدائية', 'Natural period / initial temp.', ''),
  T_L: g('$T_L$', 'Couple résistant de charge', 'عزم الحمل المقاوم', 'Load torque', '$\\text{N·m}$'),
  T_m: g('$T_m$', 'Couple moteur', 'عزم المحرّك', 'Motor torque', '$\\text{N·m}$'),

  // Condensateurs, bobines, fréquences, temps
  C_1: g('$C_1$', 'Condensateur 1', 'المكثّف 1', 'Capacitor 1', '$\\text{F}$'),
  C_2: g('$C_2$', 'Condensateur 2', 'المكثّف 2', 'Capacitor 2', '$\\text{F}$'),
  C_p: g('$C_p$', 'Capacité parallèle', 'السعة التفرّعية', 'Parallel capacitance', '$\\text{F}$'),
  C_s: g('$C_s$', 'Capacité série', 'السعة التسلسلية', 'Series capacitance', '$\\text{F}$'),
  C_r: g('$C_r$', 'Condensateur de résonance', 'مكثّف الرنين', 'Resonant capacitor', '$\\text{nF}$'),
  C_eff: g('$C_{eff}$', 'Capacité effective', 'السعة الفعّالة', 'Effective capacitance', '$\\text{F}$'),
  C_iss: g('$C_{iss}$', 'Capacité d’entrée de grille (MOSFET)', 'سعة دخل البوابة (MOSFET)', 'Gate input capacitance', '$\\text{pF}$'),
  L_0: g('$L_0$', 'Inductance nominale', 'المحاثة الاسمية', 'Nominal inductance', '$\\text{H}$'),
  L_1: g('$L_1$', 'Inductance 1 (ou primaire)', 'المحاثة 1 (أو الأولي)', 'Inductance 1 (or primary)', '$\\text{H}$'),
  L_2: g('$L_2$', 'Inductance 2 (ou secondaire)', 'المحاثة 2 (أو الثانوي)', 'Inductance 2 (or secondary)', '$\\text{H}$'),
  L_a: g('$L_a$', 'Inductance d’induit du moteur', 'محاثة المتحرّض', 'Armature inductance', '$\\text{mH}$'),
  L_f: g('$L_f$', 'Inductance de filtrage', 'وشيعة الترشيح', 'Filter inductor', '$\\text{H}$'),
  L_p: g('$L_p$', 'Inductance primaire', 'محاثة الملف الأولي', 'Primary inductance', '$\\text{H}$'),
  L_lk: g('$L_{lk}$', 'Inductance de fuite', 'محاثة التسرّب', 'Leakage inductance', '$\\mu\\text{H}$'),
  L_m: g('$L_m$', 'Inductance magnétisante', 'محاثة المغنطة', 'Magnetising inductance', '$\\mu\\text{H}$'),
  L_o: g('$L_o$', 'Inductance de sortie', 'وشيعة المخرج', 'Output inductor', '$\\mu\\text{H}$'),
  f_0: g('$f_0$', 'Fréquence de résonance', 'تردد الرنين', 'Resonant frequency', '$\\text{Hz}$'),
  f_c: g('$f_c$', 'Fréquence de coupure (−3 dB)', 'تردد القطع (−3 dB)', 'Cutoff frequency (−3 dB)', '$\\text{Hz}$'),
  f_e: g('$f_e$', 'Fréquence d’entrée / d’échantillonnage', 'تردد الدخل / التقطيع', 'Input / sampling frequency', '$\\text{Hz}$'),
  f_r: g('$f_r$', 'Fréquence de résonance', 'تردد الرنين', 'Resonant frequency', '$\\text{Hz}$'),
  f_sw: g('$f_{sw}$', 'Fréquence de découpage', 'تردد التقطيع', 'Switching frequency', '$\\text{kHz}$'),
  f_out: g('$f_{out}$', 'Fréquence de sortie', 'تردد الخرج', 'Output frequency', '$\\text{Hz}$'),
  t_on: g('$t_{on}$', 'Temps de conduction', 'زمن التوصيل', 'On-time', '$\\mu\\text{s}$'),
  t_off: g('$t_{off}$', 'Temps de blocage', 'زمن الحجب', 'Off-time', '$\\mu\\text{s}$'),
  t_sw: g('$t_{sw}$', 'Durée de commutation', 'مدة التبديل', 'Switching transition time', '$\\text{ns}$'),
  t_dead: g('$t_{dead}$', 'Temps mort entre commandes', 'الزمن الميت', 'Dead time', '$\\text{ns}$'),
  t_r: g('$t_r$', 'Temps de montée', 'زمن الصعود', 'Rise time', '$\\text{ns}$'),
  t_c: g('$t_c$', 'Temps de charge', 'زمن الشحن', 'Charge time', '$\\text{s}$'),
  t_st: g('$t_{st}$', 'Temps de démarrage', 'زمن الإقلاع', 'Start-up time', '$\\text{ms}$'),
  K_e: g('$K_e$', 'Constante de f.é.m. du moteur', 'ثابت القوة الدافعة العكسية', 'Back-EMF constant', '$\\text{V·s/rad}$'),
  K_t: g('$K_t$', 'Constante de couple du moteur', 'ثابت العزم', 'Torque constant', '$\\text{N·m/A}$'),
  K_v: g('$K_v$', 'Constante de vitesse du moteur', 'ثابت السرعة', 'Speed constant', '$\\text{tr/min/V}$'),
  Z_0: g('$Z_0$', 'Impédance caractéristique', 'الممانعة المميّزة', 'Characteristic impedance', '$\\Omega$'),
  Z_ZT: g('$Z_{ZT}$', 'Impédance dynamique Zener à $I_{ZT}$', 'الممانعة الديناميكية لزينر', 'Zener dynamic impedance', '$\\Omega$'),
  Q_sw: g('$Q_{sw}$', 'Charge commutée', 'الشحنة المبدّلة', 'Switched charge', '$\\text{nC}$'),
};

function normalizeKey(raw: string): string {
  return raw
    .replace(/\$/g, '')
    .replace(/\s+/g, '')
    .replace(/^\\(?:hat|tilde|vec|bar)\{?([a-zA-Z])\}?/, '$1')
    .replace(/_\{([a-zA-Z0-9]+)\}/g, '_$1')
    .trim();
}

/** Extrait les clés symboliques déjà couvertes par une liste `formulaVars`. */
function coveredKeys(vars: ChapterFormulaVar[]): Set<string> {
  const set = new Set<string>();
  for (const v of vars) {
    const cleaned = v.symbol.replace(/\$/g, '').replace(/\\,|\\;|\\ /g, ' ');
    for (const part of cleaned.split(',')) {
      const k = normalizeKey(part);
      if (k) set.add(k);
    }
  }
  return set;
}

/** Extrait les abréviations et symboles réellement présents dans `formula` (en ignorant les mots `\text{...}`). */
function extractFormulaKeys(formula: string): string[] {
  // Retirer les mots explicatifs `\text{...}` mais garder quelques sigles électriques explicites
  const preservedSigils: string[] = [];
  const sigilRe = /\\text\{(FP|THD|ESR|CTN|LDR|PWM)\}/g;
  let sm: RegExpExecArray | null;
  while ((sm = sigilRe.exec(formula)) !== null) {
    preservedSigils.push(sm[1]);
  }

  const stripped = formula
    .replace(/\\text\{[^}]*\}/g, ' ')
    .replace(/\\mathrm\{[^}]*\}/g, ' ')
    .replace(/\\operatorname\{[^}]*\}/g, ' ')
    .replace(/\\overline\{[^}]*\}/g, ' ')
    .replace(/\\(?:dfrac|frac|tfrac|sqrt|ln|log|exp|sin|cos|tan|arctan|max|min|sum|int|left|right|big|Big|approx|geq|leq|neq|parallel|quad|qquad|cdot|times|to|Rightarrow|Leftrightarrow|searrow|nearrow|infty|pm|mp|in|forall|exists|partial|propto|sim|equiv|ll|gg)\b/g, ' ');

  const found: string[] = [];
  const seen = new Set<string>();
  const tokenRe = /\\Delta\s*[A-Za-z]|\\[a-zA-Z]+(?:_\{[^}]+\}|_[A-Za-z0-9]+)?|[A-Za-z](?:_\{[^}]+\}|_[A-Za-z0-9]+)?/g;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(stripped)) !== null) {
    const key = normalizeKey(m[0]);
    if (!key || seen.has(key)) continue;
    // Ignorer 'e' (constante d'Euler) ou lettres isolées qui ne sont pas des grandeurs physiques connues
    if (SYMBOL_GLOSSARY[key]) {
      seen.add(key);
      found.push(key);
    }
  }
  for (const s of preservedSigils) {
    if (!seen.has(s) && SYMBOL_GLOSSARY[s]) {
      seen.add(s);
      found.push(s);
    }
  }
  // Cas particulier : constante de temps RC ou RL écrite côte à côte
  if (/\bRC\b/.test(stripped) && !seen.has('RC') && SYMBOL_GLOSSARY.RC) {
    found.push('RC');
  }
  return found;
}

/**
 * Construit la légende complète des abréviations d'une formule de chapitre :
 * 1. Conserve toutes les définitions spécifiques du chapitre (`chapter.formulaVars`) en premier.
 * 2. Complète automatiquement avec chaque abréviation reconnue dans `chapter.formula` qui manquait.
 */
export function buildChapterAbbreviations(chapter: ChapterDef): ChapterFormulaVar[] {
  const result: ChapterFormulaVar[] = [...chapter.formulaVars];
  const covered = coveredKeys(result);
  for (const key of extractFormulaKeys(chapter.formula)) {
    if (covered.has(key)) continue;
    const entry = SYMBOL_GLOSSARY[key];
    if (entry) {
      covered.add(key);
      result.push(entry);
    }
  }
  return result;
}
