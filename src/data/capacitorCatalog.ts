import { CatalogCircuit } from '../types';
import { CapSimParams, createDefaultCapParams } from '../utils/capacitorPhysics';

/** Simulator presets for every chapter example of the capacitor track. */
export function buildCapParams(chapterId: number, exampleId?: string): CapSimParams {
  const ex = exampleId ?? '';
  const d = (o: Partial<CapSimParams>) => createDefaultCapParams({ chapterId, exampleId: ex, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'plates-dielectric') return d({ topology: 'principle', epsR: 4 });
      if (ex === 'plates-isolated') return d({ topology: 'principle', epsR: 4, connected: false, plotMode: 'alt' });
      return d({ exampleId: ex || 'plates-air', topology: 'principle' });
    case 2:
      if (ex === 'cap-mlcc') return d({ topology: 'capacitance', areaCm2: 0.01, gapUm: 5, epsR: 2000, layers: 100, plotMode: 'alt' });
      if (ex === 'cap-electrolytic') return d({ topology: 'capacitance', areaCm2: 500, gapUm: 0.014, epsR: 9.5 });
      return d({ exampleId: ex || 'cap-plates', topology: 'capacitance' });
    case 3:
      if (ex === 'didt-sine') return d({ topology: 'didt', wave: 'sine', capUF: 10, supplyV: 5, freqHz: 100 });
      if (ex === 'didt-step') return d({ topology: 'didt', wave: 'square', capUF: 10, supplyV: 5, freqHz: 100, riseUs: 1 });
      return d({ exampleId: ex || 'didt-triangle', topology: 'didt', wave: 'triangle', capUF: 10, supplyV: 5, freqHz: 100 });
    case 4:
      if (ex === 'energy-flash') return d({ topology: 'energy', capUF: 120, supplyV: 330, resOhm: 100, plotMode: 'alt' });
      if (ex === 'energy-supercap') return d({ topology: 'energy', capUF: 1e7, supplyV: 2.7, resOhm: 1 });
      return d({ exampleId: ex || 'energy-half', topology: 'energy', capUF: 1000, supplyV: 12, resOhm: 10 });
    case 5:
      if (ex === 'comb-series') return d({ topology: 'combination', combo: 'series', supplyV: 30, plotMode: 'alt' });
      if (ex === 'comb-mixed') return d({ topology: 'combination', combo: 'mixed', supplyV: 12 });
      return d({ exampleId: ex || 'comb-parallel', topology: 'combination', combo: 'parallel', supplyV: 12 });
    case 6:
      if (ex === 'dcac-ac') return d({ topology: 'dc-ac', sourceMode: 'ac', supplyV: 12, freqHz: 50, resOhm: 100, capUF: 100 });
      if (ex === 'dcac-coupling') return d({ topology: 'dc-ac', sourceMode: 'mixed', supplyV: 0.707, dcOffsetV: 5, freqHz: 100, resOhm: 10000, capUF: 1 });
      return d({ exampleId: ex || 'dcac-dc', topology: 'dc-ac', sourceMode: 'dc', supplyV: 12, resOhm: 100, capUF: 100 });
    case 7:
      if (ex === 'xc-1khz') return d({ topology: 'reactance', capUF: 10, freqHz: 1000, supplyV: 12 });
      if (ex === 'xc-dropper') return d({ topology: 'reactance', capUF: 0.47, freqHz: 50, supplyV: 230 });
      return d({ exampleId: ex || 'xc-50hz', topology: 'reactance', capUF: 10, freqHz: 50, supplyV: 12 });
    case 8:
      if (ex === 'rc-discharge') return d({ topology: 'rc', rcMode: 'discharge', resOhm: 10000, capUF: 100, supplyV: 9 });
      if (ex === 'rc-square') return d({ topology: 'rc', rcMode: 'square', resOhm: 1000, capUF: 0.1, supplyV: 5, squareHz: 1000 });
      return d({ exampleId: ex || 'rc-charge', topology: 'rc', rcMode: 'charge', resOhm: 10000, capUF: 100, supplyV: 9 });
    case 9:
      if (ex === 'real-mlcc') return d({ topology: 'real', capUF: 0.1, esrOhm: 0.01, eslNH: 1, leakMOhm: 10000, freqHz: 1e7, rippleA: 0.1, supplyV: 5 });
      if (ex === 'real-leak') return d({ topology: 'real', capUF: 100, esrOhm: 0.1, eslNH: 10, leakMOhm: 10, freqHz: 100, rippleA: 0.2, supplyV: 12, plotMode: 'alt' });
      return d({ exampleId: ex || 'real-electro', topology: 'real', capUF: 1000, esrOhm: 0.05, eslNH: 20, leakMOhm: 0.1, freqHz: 100, rippleA: 2, supplyV: 25 });
    case 10:
      if (ex === 'app-timer') return d({ topology: 'application', app: 'timer', resOhm: 100000, capUF: 100, supplyV: 9 });
      if (ex === 'app-lowpass') return d({ topology: 'application', app: 'lowpass', resOhm: 1600, capUF: 0.1, freqHz: 10000 });
      return d({ exampleId: ex || 'app-smoothing', topology: 'application', app: 'smoothing', transformerV: 12, capUF: 2200, loadA: 0.5, freqHz: 50 });
    default:
      return d({});
  }
}

/** Link between a catalog circuit and the simulator preset it opens. */
export const CAP_CATALOG_PRESETS: Record<string, { chapterId: number; exampleId: string; overrides?: Partial<CapSimParams> }> = {
  'cap-flash': { chapterId: 4, exampleId: 'energy-flash' },
  'cap-supercap': { chapterId: 4, exampleId: 'energy-supercap' },
  'cap-inrush': { chapterId: 3, exampleId: 'didt-step' },
  'cap-series-bank': { chapterId: 5, exampleId: 'comb-series' },
  'cap-coupling': { chapterId: 6, exampleId: 'dcac-coupling' },
  'cap-dropper': { chapterId: 7, exampleId: 'xc-dropper' },
  'cap-motor-run': { chapterId: 7, exampleId: 'xc-50hz', overrides: { capUF: 8, supplyV: 230 } },
  'cap-debounce': { chapterId: 8, exampleId: 'rc-charge', overrides: { resOhm: 10000, capUF: 0.1, supplyV: 5 } },
  'cap-pwm-dac': { chapterId: 8, exampleId: 'rc-square', overrides: { resOhm: 10000, capUF: 10, squareHz: 1000 } },
  'cap-decoupling': { chapterId: 9, exampleId: 'real-mlcc' },
  'cap-bulging': { chapterId: 9, exampleId: 'real-electro', overrides: { esrOhm: 0.5 } },
  'cap-psu': { chapterId: 10, exampleId: 'app-smoothing' },
  'cap-555': { chapterId: 10, exampleId: 'app-timer' },
};

export function buildCapCatalogParams(circuitId: string): CapSimParams {
  const preset = CAP_CATALOG_PRESETS[circuitId];
  if (!preset) return buildCapParams(1);
  return { ...buildCapParams(preset.chapterId, preset.exampleId), ...preset.overrides };
}

const c = (
  id: string,
  page: number,
  title: string,
  titleBi: CatalogCircuit['titleBi'],
  category: CatalogCircuit['category'],
  tags: string[],
  supply: string,
  parts: string[],
  concept: CatalogCircuit['concept'],
  analogyTitle: CatalogCircuit['analogyTitle'],
  analogyText: CatalogCircuit['analogyText']
): CatalogCircuit => ({ id, page, title, titleBi, category, transistors: tags, supply, parts, concept, analogyTitle, analogyText });

export const CAP_CATALOG: CatalogCircuit[] = [
  c(
    'cap-flash',
    4,
    'Camera Flash Capacitor',
    { fr: 'Condensateur de flash photo', ar: 'مكثّف وميض آلة التصوير', en: 'Camera Flash Capacitor' },
    'power',
    ['W = ½CU²', 'xenon'],
    '330 V',
    ['C = 120 µF', 'U = 330 V', 'R = 100 Ω'],
    {
      fr: 'Un flash stocke $W = \\tfrac12 C U^2 = 6{,}5\\,\\text{J}$ en $\\approx 60\\,\\text{ms}$, puis le libère dans le tube au xénon en $\\approx 1\\,\\text{ms}$ : une puissance crête de plusieurs kilowatts tirée d’une simple pile.',
      ar: 'يخزّن الوميض $W = \\tfrac12 C U^2 = 6.5\\,\\text{J}$ في $\\approx 60\\,\\text{ms}$ ثم يحرّرها في أنبوب الزينون في $\\approx 1\\,\\text{ms}$: قدرة ذروة من عدّة كيلوواط مأخوذة من بطارية بسيطة.',
      en: 'A flash stores $W = \\tfrac12 C U^2 = 6.5\\,\\text{J}$ in $\\approx 60\\,\\text{ms}$, then releases it into the xenon tube in $\\approx 1\\,\\text{ms}$: a peak power of several kilowatts drawn from a simple battery.',
    },
    { fr: 'Le barrage', ar: 'السدّ', en: 'The dam' },
    {
      fr: 'On remplit lentement un réservoir avec un petit ruisseau, puis on ouvre la vanne d’un coup : un torrent bref.',
      ar: 'نملأ خزّاناً ببطء من جدول صغير ثم نفتح البوابة دفعة واحدة: سيل قصير.',
      en: 'A reservoir is slowly filled by a small stream, then the gate is opened all at once: a brief torrent.',
    }
  ),
  c(
    'cap-supercap',
    4,
    'Supercapacitor Backup',
    { fr: 'Supercondensateur de sauvegarde', ar: 'مكثّف فائق للحفظ الاحتياطي', en: 'Supercapacitor Backup' },
    'power',
    ['10 F', 'EDLC'],
    '2.7 V',
    ['C = 10 F', 'U = 2.7 V', 'R = 1 Ω'],
    {
      fr: '$10\\,\\text{F}$ sous $2{,}7\\,\\text{V}$ : $36{,}5\\,\\text{J}$, de quoi garder une horloge ou une mémoire alimentée pendant des heures. La tension maximale est faible : on en met plusieurs en série.',
      ar: '$10\\,\\text{F}$ تحت $2.7\\,\\text{V}$: $36.5\\,\\text{J}$، ما يكفي لإبقاء ساعة أو ذاكرة مغذّاة ساعات. الجهد الأقصى ضعيف: نضع عدّة مكثّفات على التوالي.',
      en: '$10\\,\\text{F}$ at $2.7\\,\\text{V}$: $36.5\\,\\text{J}$, enough to keep a clock or memory powered for hours. The maximum voltage is low: several are put in series.',
    },
    { fr: 'La gourde', ar: 'القربة', en: 'The water bottle' },
    {
      fr: 'Une batterie est un grand bidon qu’on remplit lentement ; un supercondensateur est une gourde qui se remplit et se vide en quelques secondes.',
      ar: 'البطارية برميل كبير يُملأ ببطء؛ والمكثّف الفائق قربة تُملأ وتُفرغ في بضع ثوانٍ.',
      en: 'A battery is a big drum filled slowly; a supercapacitor is a bottle that fills and empties in seconds.',
    }
  ),
  c(
    'cap-inrush',
    3,
    'Hot-Plug Inrush Current',
    { fr: 'Courant d’appel au branchement', ar: 'تيار الاندفاع عند التوصيل', en: 'Hot-Plug Inrush Current' },
    'testers',
    ['i = C·du/dt', '100 A'],
    '5 V',
    ['C = 10 µF', 'du = 10 V', 'dt = 1 µs'],
    {
      fr: 'Brancher brutalement un condensateur de $10\\,\\mu\\text{F}$ sur une alimentation : si la tension monte en $1\\,\\mu\\text{s}$, $i = C\\,du/dt$ atteint en théorie $100\\,\\text{A}$. Étincelles sur les connecteurs, disjoncteurs qui sautent : on ajoute une résistance ou une thermistance CTN de limitation.',
      ar: 'توصيل مكثّف $10\\,\\mu\\text{F}$ فجأة بتغذية: إذا ارتفع الجهد في $1\\,\\mu\\text{s}$ يبلغ $i = C\\,du/dt$ نظرياً $100\\,\\text{A}$. شرارات على الموصلات وقواطع تنفصل: نضيف مقاومة أو مقاوماً حرارياً NTC للتحديد.',
      en: 'Abruptly connecting a $10\\,\\mu\\text{F}$ capacitor to a supply: if the voltage rises in $1\\,\\mu\\text{s}$, $i = C\\,du/dt$ reaches $100\\,\\text{A}$ in theory. Sparks on connectors, tripped breakers: a limiting resistor or NTC thermistor is added.',
    },
    { fr: 'Le seau vide', ar: 'الدلو الفارغ', en: 'The empty bucket' },
    {
      fr: 'Ouvrir à fond un robinet au-dessus d’un seau vide : le premier jet est violent.',
      ar: 'فتح الصنبور كلياً فوق دلو فارغ: الدفقة الأولى عنيفة.',
      en: 'Opening a tap fully over an empty bucket: the first gush is violent.',
    }
  ),
  c(
    'cap-series-bank',
    5,
    'Unbalanced Series Bank',
    { fr: 'Condensateurs en série déséquilibrés', ar: 'مكثّفات على التوالي غير متوازنة', en: 'Unbalanced Series Bank' },
    'testers',
    ['16 V', 'U = Q/C'],
    '30 V',
    ['10 µF', '22 µF', '47 µF', '16 V each'],
    {
      fr: 'Trois condensateurs $16\\,\\text{V}$ en série « pour tenir » $30\\,\\text{V}$ : comme la charge est la même, le plus petit ($10\\,\\mu\\text{F}$) prend $18\\,\\text{V}$ et claque. La somme des tensions nominales ne suffit pas.',
      ar: 'ثلاثة مكثّفات $16\\,\\text{V}$ على التوالي « لتحمّل » $30\\,\\text{V}$: بما أن الشحنة نفسها، يأخذ أصغرها ($10\\,\\mu\\text{F}$) $18\\,\\text{V}$ وينهار. مجموع الجهود الاسمية لا يكفي.',
      en: 'Three $16\\,\\text{V}$ capacitors in series “to withstand” $30\\,\\text{V}$: since the charge is the same, the smallest ($10\\,\\mu\\text{F}$) takes $18\\,\\text{V}$ and fails. The sum of the ratings is not enough.',
    },
    { fr: 'Les ressorts', ar: 'النوابض', en: 'The springs' },
    {
      fr: 'Trois ressorts de raideurs différentes tirés bout à bout : le plus souple s’allonge le plus.',
      ar: 'ثلاثة نوابض مختلفة الصلابة تُشدّ متتالية: أكثرها ليونة يستطيل أكثر.',
      en: 'Three springs of different stiffness pulled end to end: the softest one stretches the most.',
    }
  ),
  c(
    'cap-coupling',
    6,
    'Audio Coupling Capacitor',
    { fr: 'Condensateur de liaison audio', ar: 'مكثّف ربط صوتي', en: 'Audio Coupling Capacitor' },
    'audio',
    ['high-pass', 'f_c = 15.9 Hz'],
    '5 V + 1 V~',
    ['C = 1 µF', 'R = 10 kΩ'],
    {
      fr: 'Entre deux étages d’amplificateur, $1\\,\\mu\\text{F}$ et $10\\,\\text{k}\\Omega$ forment un passe-haut à $15{,}9\\,\\text{Hz}$ : les $5\\,\\text{V}$ continus de polarisation sont bloqués, le signal de $100\\,\\text{Hz}$ passe à $98{,}8\\,\\%$.',
      ar: 'بين طابقي مضخّم يشكّل $1\\,\\mu\\text{F}$ و $10\\,\\text{k}\\Omega$ مرشّحاً ممرّراً للعالي عند $15.9\\,\\text{Hz}$: تُحجب $5\\,\\text{V}$ المستمرّة للاستقطاب وتمرّ الإشارة $100\\,\\text{Hz}$ بنسبة $98.8\\,\\%$.',
      en: 'Between two amplifier stages, $1\\,\\mu\\text{F}$ and $10\\,\\text{k}\\Omega$ form a $15.9\\,\\text{Hz}$ high-pass: the $5\\,\\text{V}$ DC bias is blocked, the $100\\,\\text{Hz}$ signal passes at $98.8\\,\\%$.',
    },
    { fr: 'La membrane', ar: 'الغشاء', en: 'The membrane' },
    {
      fr: 'Une membrane dans un tuyau transmet les vibrations de l’eau mais pas une poussée permanente.',
      ar: 'غشاء في أنبوب ينقل اهتزازات الماء لكن لا ينقل دفعاً دائماً.',
      en: 'A membrane in a pipe passes the water’s vibrations but not a steady push.',
    }
  ),
  c(
    'cap-dropper',
    7,
    'Capacitive Dropper',
    { fr: 'Alimentation capacitive sans transformateur', ar: 'تغذية سعوية دون محوّل', en: 'Capacitive Dropper' },
    'power',
    ['X2', 'X_C = 6.77 kΩ'],
    '230 V ~',
    ['C = 470 nF X2', 'f = 50 Hz'],
    {
      fr: 'Un condensateur X2 de $470\\,\\text{nF}$ en série avec le secteur limite le courant à $34\\,\\text{mA}$ sans chauffer ($X_C = 6{,}77\\,\\text{k}\\Omega$, puissance réactive). Utilisé dans les veilleuses et compteurs ; le montage n’est pas isolé du secteur.',
      ar: 'مكثّف X2 بسعة $470\\,\\text{nF}$ على التوالي مع الشبكة يحدّ التيار إلى $34\\,\\text{mA}$ دون تسخين ($X_C = 6.77\\,\\text{k}\\Omega$، قدرة ردّية). يُستعمل في المصابيح الليلية والعدّادات؛ والتركيب غير معزول عن الشبكة.',
      en: 'A $470\\,\\text{nF}$ X2 capacitor in series with the mains limits the current to $34\\,\\text{mA}$ without heating ($X_C = 6.77\\,\\text{k}\\Omega$, reactive power). Used in night lights and meters; the circuit is not isolated from the mains.',
    },
    { fr: 'La porte battante', ar: 'الباب المتأرجح', en: 'The swinging door' },
    {
      fr: 'Une porte battante laisse passer un va-et-vient limité sans freiner personne : pas de frottement, donc pas de chaleur.',
      ar: 'يسمح الباب المتأرجح بذهاب وإياب محدود دون أن يكبح أحداً: لا احتكاك، فلا حرارة.',
      en: 'A swinging door lets a limited back-and-forth through without braking anyone: no friction, hence no heat.',
    }
  ),
  c(
    'cap-motor-run',
    7,
    'Single-Phase Motor Run Capacitor',
    { fr: 'Condensateur permanent de moteur monophasé', ar: 'مكثّف دائم لمحرّك أحادي الطور', en: 'Single-Phase Motor Run Capacitor' },
    'power',
    ['8 µF', '450 V~'],
    '230 V ~',
    ['C = 8 µF', 'f = 50 Hz'],
    {
      fr: 'Le condensateur de $8\\,\\mu\\text{F}$ d’un ventilateur ou d’une pompe fait passer $0{,}58\\,\\text{A}$ en avance de $90°$ dans le bobinage auxiliaire : ce décalage crée le champ tournant qui fait démarrer le moteur.',
      ar: 'يمرّر المكثّف $8\\,\\mu\\text{F}$ لمروحة أو مضخّة تياراً $0.58\\,\\text{A}$ متقدّماً بـ $90°$ في اللفّ المساعد: هذا الإزاحة تخلق الحقل الدوّار الذي يُقلع المحرّك.',
      en: 'The $8\\,\\mu\\text{F}$ capacitor of a fan or pump drives $0.58\\,\\text{A}$, leading by $90°$, into the auxiliary winding: this shift creates the rotating field that starts the motor.',
    },
    { fr: 'Le deuxième rameur', ar: 'المجدّف الثاني', en: 'The second rower' },
    {
      fr: 'Deux rameurs décalés d’un quart de cadence font avancer le bateau sans à-coups ; un seul ne ferait que le balancer.',
      ar: 'مجدّفان متخالفان بربع إيقاع يدفعان القارب بسلاسة؛ ومجدّف واحد لا يفعل إلا أرجحته.',
      en: 'Two rowers a quarter-stroke apart move the boat smoothly; a single one would only rock it.',
    }
  ),
  c(
    'cap-debounce',
    8,
    'Push-Button Debounce',
    { fr: 'Anti-rebond de bouton-poussoir', ar: 'مانع ارتداد الزرّ الضاغط', en: 'Push-Button Debounce' },
    'sensors',
    ['τ = 1 ms', 'RC'],
    '5 V',
    ['R = 10 kΩ', 'C = 100 nF'],
    {
      fr: 'Un contact mécanique rebondit pendant quelques centaines de microsecondes. Avec $10\\,\\text{k}\\Omega$ et $100\\,\\text{nF}$ ($\\tau = 1\\,\\text{ms}$), $u_C$ n’a pas le temps de suivre ces rebonds : le microcontrôleur ne voit qu’un seul appui.',
      ar: 'يرتدّ التماس الميكانيكي بضع مئات من الميكروثواني. مع $10\\,\\text{k}\\Omega$ و $100\\,\\text{nF}$ ($\\tau = 1\\,\\text{ms}$) لا يجد $u_C$ وقتاً ليتبع هذه الارتدادات: لا يرى المتحكّم الدقيق إلا ضغطة واحدة.',
      en: 'A mechanical contact bounces for a few hundred microseconds. With $10\\,\\text{k}\\Omega$ and $100\\,\\text{nF}$ ($\\tau = 1\\,\\text{ms}$), $u_C$ has no time to follow the bounces: the microcontroller sees a single press.',
    },
    { fr: 'L’amortisseur de porte', ar: 'مخمّد الباب', en: 'The door damper' },
    {
      fr: 'Un ferme-porte hydraulique ignore les petites secousses : seule une poussée qui dure fait bouger la porte.',
      ar: 'يتجاهل مُغلق الباب الهيدروليكي الهزّات الصغيرة: وحده الدفع الذي يدوم يحرّك الباب.',
      en: 'A hydraulic door closer ignores small jolts: only a lasting push moves the door.',
    }
  ),
  c(
    'cap-pwm-dac',
    8,
    'PWM to Analog Voltage',
    { fr: 'MLI vers tension analogique', ar: 'من PWM إلى جهد تماثلي', en: 'PWM to Analog Voltage' },
    'basics',
    ['τ ≫ T', 'integrator'],
    '5 V',
    ['R = 10 kΩ', 'C = 10 µF', 'f = 1 kHz'],
    {
      fr: 'Un créneau de $1\\,\\text{kHz}$ à $50\\,\\%$ filtré par $10\\,\\text{k}\\Omega$ et $10\\,\\mu\\text{F}$ ($\\tau = 100\\,\\text{ms}$, 200 fois la demi-période) donne $2{,}5\\,\\text{V}$ avec seulement $12{,}5\\,\\text{mV}$ d’ondulation : un convertisseur numérique-analogique très simple.',
      ar: 'مربّع $1\\,\\text{kHz}$ بنسبة $50\\,\\%$ يُرشَّح بـ $10\\,\\text{k}\\Omega$ و $10\\,\\mu\\text{F}$ ($\\tau = 100\\,\\text{ms}$، 200 مرّة نصف الدور) يعطي $2.5\\,\\text{V}$ بتموّج $12.5\\,\\text{mV}$ فقط: محوّل رقمي-تماثلي بسيط جداً.',
      en: 'A $1\\,\\text{kHz}$, $50\\,\\%$ square wave filtered by $10\\,\\text{k}\\Omega$ and $10\\,\\mu\\text{F}$ ($\\tau = 100\\,\\text{ms}$, 200 times the half-period) gives $2.5\\,\\text{V}$ with only $12.5\\,\\text{mV}$ of ripple: a very simple digital-to-analog converter.',
    },
    { fr: 'Le grand bassin', ar: 'الحوض الكبير', en: 'The large pool' },
    {
      fr: 'Un robinet qu’on ouvre et ferme vite au-dessus d’un grand bassin percé : le niveau reste presque immobile, à mi-hauteur.',
      ar: 'صنبور يُفتح ويُغلق بسرعة فوق حوض كبير مثقوب: يبقى المستوى شبه ثابت في المنتصف.',
      en: 'A tap switched on and off quickly over a large, leaking pool: the level stays almost still, halfway up.',
    }
  ),
  c(
    'cap-decoupling',
    9,
    'IC Decoupling Capacitor',
    { fr: 'Découplage d’un circuit intégré', ar: 'فصل التغذية لدارة متكاملة', en: 'IC Decoupling Capacitor' },
    'basics',
    ['MLCC', 'f₀ = 15.9 MHz'],
    '5 V',
    ['C = 100 nF', 'ESL = 1 nH', 'ESR = 10 mΩ'],
    {
      fr: 'Le $100\\,\\text{nF}$ céramique placé au ras des broches d’alimentation fournit les pointes de courant rapides. Son ESL de $1\\,\\text{nH}$ fixe sa résonance à $15{,}9\\,\\text{MHz}$ : au-delà, il devient inductif. D’où des pistes courtes et parfois plusieurs valeurs en parallèle.',
      ar: 'يقدّم المكثّف الخزفي $100\\,\\text{nF}$ الموضوع ملاصقاً لأطراف التغذية نبضات التيار السريعة. يحدّد ESL بقيمة $1\\,\\text{nH}$ رنينه عند $15.9\\,\\text{MHz}$: بعده يصبح محاثياً. لذلك مسارات قصيرة وأحياناً عدّة قيم على التوازي.',
      en: 'The $100\\,\\text{nF}$ ceramic placed right at the supply pins provides the fast current spikes. Its $1\\,\\text{nH}$ ESL sets its resonance at $15.9\\,\\text{MHz}$: above that it turns inductive. Hence short traces and sometimes several values in parallel.',
    },
    { fr: 'Le seau près du feu', ar: 'الدلو قرب النار', en: 'The bucket by the fire' },
    {
      fr: 'Un petit seau posé juste à côté du feu sert plus vite que le grand réservoir au bout du tuyau.',
      ar: 'دلو صغير موضوع قرب النار مباشرة يخدم أسرع من الخزّان الكبير في آخر الأنبوب.',
      en: 'A small bucket right next to the fire helps faster than the big tank at the end of the hose.',
    }
  ),
  c(
    'cap-bulging',
    9,
    'Bulging Electrolytic (High ESR)',
    { fr: 'Électrolytique gonflé (ESR élevée)', ar: 'مكثّف كهركيميائي منتفخ (ESR مرتفعة)', en: 'Bulging Electrolytic (High ESR)' },
    'testers',
    ['ESR = 0.5 Ω', 'I²·ESR'],
    '25 V',
    ['C = 1000 µF', 'I_rms = 2 A', '100 Hz'],
    {
      fr: 'Vieilli, un $1000\\,\\mu\\text{F}$ voit son ESR passer de $0{,}05$ à $0{,}5\\,\\Omega$ : avec $2\\,\\text{A}$ d’ondulation, il dissipe $2\\,\\text{W}$ au lieu de $0{,}2\\,\\text{W}$. Il chauffe, l’électrolyte s’évapore, le boîtier gonfle : panne classique des alimentations et des cartes mères.',
      ar: 'بالتقادم ترتفع ESR لمكثّف $1000\\,\\mu\\text{F}$ من $0.05$ إلى $0.5\\,\\Omega$: مع $2\\,\\text{A}$ تموّج يبدّد $2\\,\\text{W}$ بدل $0.2\\,\\text{W}$. يسخن ويتبخّر الإلكتروليت وينتفخ الغلاف: عطل كلاسيكي في التغذيات واللوحات الأم.',
      en: 'When aged, a $1000\\,\\mu\\text{F}$ part sees its ESR rise from $0.05$ to $0.5\\,\\Omega$: with $2\\,\\text{A}$ of ripple it dissipates $2\\,\\text{W}$ instead of $0.2\\,\\text{W}$. It heats, the electrolyte evaporates, the can bulges: a classic failure in power supplies and motherboards.',
    },
    { fr: 'La membrane usée', ar: 'الغشاء البالي', en: 'The worn membrane' },
    {
      fr: 'Une membrane usée frotte à chaque va-et-vient : l’énergie se perd en chaleur au lieu d’être rendue.',
      ar: 'غشاء بالٍ يحتكّ عند كل ذهاب وإياب: تضيع الطاقة حرارةً بدل أن تُعاد.',
      en: 'A worn membrane rubs at each back-and-forth: energy is lost as heat instead of being returned.',
    }
  ),
  c(
    'cap-psu',
    10,
    'Linear Power-Supply Smoothing',
    { fr: 'Lissage d’alimentation linéaire', ar: 'تنعيم تغذية خطّية', en: 'Linear Power-Supply Smoothing' },
    'power',
    ['bridge', 'ΔU = I/(2fC)'],
    '12 V ~',
    ['C = 2200 µF', 'I = 0.5 A', '4 × 1N4007'],
    {
      fr: 'Transformateur $12\\,\\text{V}$, pont de diodes et $2200\\,\\mu\\text{F}$ : crête $15{,}6\\,\\text{V}$, ondulation $\\approx 1{,}9\\,\\text{V}$ sous $0{,}5\\,\\text{A}$ (la formule $I/(2fC)$ donne $2{,}3\\,\\text{V}$, une estimation prudente). Un régulateur 7812 peut ensuite stabiliser.',
      ar: 'محوّل $12\\,\\text{V}$ وجسر دايودات و $2200\\,\\mu\\text{F}$: الذروة $15.6\\,\\text{V}$ والتموّج $\\approx 1.9\\,\\text{V}$ تحت $0.5\\,\\text{A}$ (الصيغة $I/(2fC)$ تعطي $2.3\\,\\text{V}$، تقدير حذر). ثم يمكن لمنظّم 7812 أن يثبّت الجهد.',
      en: '$12\\,\\text{V}$ transformer, diode bridge and $2200\\,\\mu\\text{F}$: $15.6\\,\\text{V}$ peak, $\\approx 1.9\\,\\text{V}$ ripple at $0.5\\,\\text{A}$ (the $I/(2fC)$ formula gives $2.3\\,\\text{V}$, a conservative estimate). A 7812 regulator can then stabilise it.',
    },
    { fr: 'Le château d’eau', ar: 'خزّان الماء المرتفع', en: 'The water tower' },
    {
      fr: 'La pompe ne marche que par à-coups, mais le château d’eau garde une pression presque constante au robinet.',
      ar: 'لا تعمل المضخّة إلا بدفعات، لكن الخزّان المرتفع يحافظ على ضغط شبه ثابت عند الصنبور.',
      en: 'The pump only works in bursts, but the water tower keeps a nearly constant pressure at the tap.',
    }
  ),
  c(
    'cap-555',
    10,
    '555 Staircase Light Timer',
    { fr: 'Minuterie d’escalier à 555', ar: 'مؤقّت إنارة الدرج بـ 555', en: '555 Staircase Light Timer' },
    'leds',
    ['NE555', 'T = 1.1RC'],
    '9 V',
    ['R = 100 kΩ', 'C = 100 µF', 'NE555'],
    {
      fr: 'Un appui sur le bouton déclenche le 555 : la lumière reste allumée tant que $u_C$ n’a pas atteint $2/3$ de l’alimentation, soit $T = 1{,}1 \\cdot R \\cdot C = 11\\,\\text{s}$, quelle que soit la tension de la pile.',
      ar: 'ضغطة على الزرّ تشغّل 555: يبقى الضوء مضاءً ما دام $u_C$ لم يبلغ $2/3$ من التغذية، أي $T = 1.1 \\cdot R \\cdot C = 11\\,\\text{s}$، مهما كان جهد البطارية.',
      en: 'Pressing the button triggers the 555: the light stays on until $u_C$ reaches $2/3$ of the supply, i.e. $T = 1.1 \\cdot R \\cdot C = 11\\,\\text{s}$, whatever the battery voltage.',
    },
    { fr: 'Le sablier', ar: 'الساعة الرملية', en: 'The hourglass' },
    {
      fr: 'Le sable (charge) s’écoule par un col étroit (R) dans un bulbe (C) ; quand il atteint un repère, on sonne.',
      ar: 'يتدفّق الرمل (الشحنة) عبر عنق ضيّق (R) إلى بصيلة (C)؛ وحين يبلغ علامة يرنّ الجرس.',
      en: 'Sand (charge) flows through a narrow neck (R) into a bulb (C); when it reaches a mark, the bell rings.',
    }
  ),
];
