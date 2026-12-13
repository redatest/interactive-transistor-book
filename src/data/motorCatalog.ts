import { CatalogCircuit } from '../types';
import { createDefaultMotorParams, MotorSimParams } from '../utils/motorPhysics';

/** Simulator presets for every chapter example of the electric-motor track. */
export function buildMotorParams(chapterId: number, exampleId?: string): MotorSimParams {
  const ex = exampleId ?? '';
  const d = (o: Partial<MotorSimParams>) => createDefaultMotorParams({ chapterId, exampleId: ex, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'no-commutator') return d({ topology: 'principle', commutator: false, angleDeg: 240 });
      if (ex === 'three-coils') return d({ topology: 'principle', coils: 3, angleDeg: 15 });
      return d({ exampleId: ex || 'laplace', topology: 'principle', angleDeg: 90 });
    case 2:
      if (ex === 'family-ac') return d({ topology: 'classification', kind: 'induction' });
      if (ex === 'family-special') return d({ topology: 'classification', kind: 'stepper' });
      return d({ exampleId: ex || 'family-dc', topology: 'classification', kind: 'dc' });
    case 3:
      if (ex === 'dc-startup') return d({ topology: 'dc', plotMode: 'alt' });
      if (ex === 'dc-overload') return d({ topology: 'dc', loadNm: 0.3 });
      return d({ exampleId: ex || 'dc-load', topology: 'dc' });
    case 4:
      if (ex === 'async-start') return d({ topology: 'induction', plotMode: 'alt', loadNm: 10 });
      if (ex === 'async-overload') return d({ topology: 'induction', loadNm: 35 });
      return d({ exampleId: ex || 'async-nominal', topology: 'induction', loadNm: 10 });
    case 5:
      if (ex === 'sync-pullout') return d({ topology: 'synchronous', loadNm: 40 });
      if (ex === 'sync-vcurve') return d({ topology: 'synchronous', plotMode: 'alt', loadNm: 15, excitationV: 280 });
      return d({ exampleId: ex || 'sync-load', topology: 'synchronous', loadNm: 15 });
    case 6:
      if (ex === 'step-fast') return d({ topology: 'stepper', stepRateHz: 6000, loadNm: 0.25 });
      if (ex === 'step-micro') return d({ topology: 'stepper', microsteps: 16, stepRateHz: 3200, loadNm: 0.1, plotMode: 'alt' });
      return d({ exampleId: ex || 'step-basic', topology: 'stepper', stepRateHz: 1000, loadNm: 0.1 });
    case 7:
      if (ex === 'bldc-half') return d({ topology: 'bldc', supplyV: 11.1, throttle: 0.5 });
      if (ex === 'bldc-commutation') return d({ topology: 'bldc', supplyV: 11.1, plotMode: 'alt', throttle: 0.7, angleDeg: 100 });
      return d({ exampleId: ex || 'bldc-drone', topology: 'bldc', supplyV: 11.1, throttle: 1 });
    case 8:
      if (ex === 'eff-best') return d({ topology: 'efficiency', loadNm: 0.0304 });
      if (ex === 'eff-max-power') return d({ topology: 'efficiency', loadNm: 0.1225, plotMode: 'alt' });
      return d({ exampleId: ex || 'eff-nominal', topology: 'efficiency', loadNm: 0.05 });
    case 9:
      if (ex === 'pwm-slow') return d({ topology: 'drive', driveMode: 'pwm', duty: 0.5, pwmHz: 500, loadNm: 0.02 });
      if (ex === 'vfd-25hz') return d({ topology: 'drive', driveMode: 'vf', freqHz: 25, loadNm: 10 });
      return d({ exampleId: ex || 'pwm-20k', topology: 'drive', driveMode: 'pwm', duty: 0.5, pwmHz: 20000 });
    case 10:
      if (ex === 'app-hoist') return d({ topology: 'application', app: 'hoist', massKg: 200, liftMs: 0.5, drumCm: 10, gear: 20, gearEff: 0.85 });
      if (ex === 'app-printer') return d({ topology: 'stepper', microsteps: 16, stepRateHz: 8000, loadNm: 0.15 });
      return d({ exampleId: ex || 'app-fan', topology: 'application', app: 'fan', freqHz: 35 });
    case 11: {
      const st = { topology: 'stage' as const, duty: 0.5, pwmHz: 20000 };
      if (ex === 'stage-high') return d({ ...st, stage: 'high' });
      if (ex === 'stage-half') return d({ ...st, stage: 'half' });
      if (ex === 'stage-full') return d({ ...st, stage: 'full', bridgeCmd: 'rev' });
      return d({ ...st, exampleId: ex || 'stage-low', stage: 'low' });
    }
    default:
      return d({});
  }
}

/** Link between a catalog circuit and the simulator preset it opens. */
export const MOTOR_CATALOG_PRESETS: Record<string, { chapterId: number; exampleId: string; overrides?: Partial<MotorSimParams> }> = {
  'mot-toy-dc': { chapterId: 3, exampleId: 'dc-load' },
  'mot-wiper-stall': { chapterId: 3, exampleId: 'dc-overload' },
  'mot-drill': { chapterId: 8, exampleId: 'eff-max-power' },
  'mot-pump': { chapterId: 4, exampleId: 'async-nominal' },
  'mot-dol-start': { chapterId: 4, exampleId: 'async-start' },
  'mot-conveyor': { chapterId: 9, exampleId: 'vfd-25hz' },
  'mot-fan': { chapterId: 10, exampleId: 'app-fan' },
  'mot-sync-pf': { chapterId: 5, exampleId: 'sync-vcurve' },
  'mot-3d-printer': { chapterId: 10, exampleId: 'app-printer' },
  'mot-cnc-missed': { chapterId: 6, exampleId: 'step-fast' },
  'mot-drone': { chapterId: 7, exampleId: 'bldc-drone' },
  'mot-pwm-rc': { chapterId: 9, exampleId: 'pwm-20k' },
  'mot-hoist': { chapterId: 10, exampleId: 'app-hoist' },
  'mot-robot-hbridge': { chapterId: 11, exampleId: 'stage-full', overrides: { bridgeCmd: 'fwd', duty: 0.7 } },
};

export function buildMotorCatalogParams(circuitId: string): MotorSimParams {
  const preset = MOTOR_CATALOG_PRESETS[circuitId];
  if (!preset) return buildMotorParams(1);
  return { ...buildMotorParams(preset.chapterId, preset.exampleId), ...preset.overrides };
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

export const MOTOR_CATALOG: CatalogCircuit[] = [
  c(
    'mot-toy-dc',
    3,
    '12 V Hobby DC Motor',
    { fr: 'Petit moteur à courant continu 12 V', ar: 'محرّك تيار مستمر صغير 12 V', en: 'Small 12 V DC Motor' },
    'basics',
    ['DC', 'k = 0.025'],
    '12 V',
    ['R = 1.2 Ω', 'k = 0.025 V·s/rad', 'T_L = 50 mN·m'],
    {
      fr: 'Un moteur de type « 555 » chargé par $50\\,\\text{mN·m}$ : il tourne à $\\approx 3575\\,\\text{min}^{-1}$ et absorbe $2{,}2\\,\\text{A}$. La f.c.é.m. $E = 9{,}36\\,\\text{V}$ ne laisse que $2{,}64\\,\\text{V}$ aux bornes de $R$.',
      ar: 'محرّك من نوع « 555 » بحمل $50\\,\\text{mN·m}$: يدور بـ $\\approx 3575\\,\\text{min}^{-1}$ ويمتصّ $2.2\\,\\text{A}$. القوة ض.ك.ع $E = 9.36\\,\\text{V}$ لا تترك إلا $2.64\\,\\text{V}$ على $R$.',
      en: 'A “555”-type motor loaded with $50\\,\\text{mN·m}$: it turns at $\\approx 3575\\,\\text{min}^{-1}$ and draws $2.2\\,\\text{A}$. The back-EMF $E = 9.36\\,\\text{V}$ leaves only $2.64\\,\\text{V}$ across $R$.',
    },
    { fr: 'La roue à aubes', ar: 'العجلة المائية', en: 'The water wheel' },
    {
      fr: 'Plus la roue tourne vite, plus elle « repousse » l’eau : le débit (courant) diminue tout seul.',
      ar: 'كلما دارت العجلة أسرع « دفعت » الماء أكثر: فيقلّ التدفّق (التيار) من تلقاء نفسه.',
      en: 'The faster the wheel turns, the more it “pushes back” the water: the flow (current) drops by itself.',
    }
  ),
  c(
    'mot-wiper-stall',
    3,
    'Stalled Wiper Motor',
    { fr: 'Essuie-glace bloqué par la neige', ar: 'ماسحة زجاج عالقة بالثلج', en: 'Wiper Blocked by Snow' },
    'testers',
    ['DC', 'Ω = 0'],
    '12 V',
    ['R = 1.2 Ω', 'T_L = 300 mN·m', 'I_d = 10 A'],
    {
      fr: 'Bloqué, le moteur n’a plus de f.c.é.m. : $I = U/R = 10\\,\\text{A}$ et toute la puissance $R \\cdot I^2 = 120\\,\\text{W}$ chauffe le bobinage. D’où les protections thermiques des moteurs d’essuie-glace.',
      ar: 'عندما يتوقّف المحرّك تنعدم القوة ض.ك.ع: $I = U/R = 10\\,\\text{A}$ وكل القدرة $R \\cdot I^2 = 120\\,\\text{W}$ تسخّن اللفّ. لذلك تُجهَّز محرّكات الماسحات بحماية حرارية.',
      en: 'Once blocked, the motor has no back-EMF: $I = U/R = 10\\,\\text{A}$ and all the power $R \\cdot I^2 = 120\\,\\text{W}$ heats the winding. Hence the thermal protection in wiper motors.',
    },
    { fr: 'La roue coincée', ar: 'العجلة العالقة', en: 'The jammed wheel' },
    {
      fr: 'La roue ne tourne plus : toute l’eau passe sans rien produire et se perd.',
      ar: 'لم تعد العجلة تدور: يمرّ كل الماء دون أن ينتج شيئاً ويضيع.',
      en: 'The wheel no longer turns: all the water rushes through, produces nothing and is lost.',
    }
  ),
  c(
    'mot-drill',
    8,
    'Cordless Drill at Full Power',
    { fr: 'Perceuse sans fil à pleine puissance', ar: 'مثقاب لاسلكي بكامل قدرته', en: 'Cordless Drill at Full Power' },
    'power',
    ['DC', 'P_max'],
    '12 V',
    ['T = 123 mN·m', 'I = 5.1 A', 'η = 47 %'],
    {
      fr: 'Au point de puissance maximale ($\\approx$ moitié du couple de démarrage) le moteur fournit $28{,}8\\,\\text{W}$ mais n’a qu’un rendement de $47\\,\\%$ : la batterie se vide et le moteur chauffe. À faible charge, le rendement monte à $73{,}7\\,\\%$.',
      ar: 'عند نقطة القدرة القصوى ($\\approx$ نصف عزم الإقلاع) يعطي المحرّك $28.8\\,\\text{W}$ بمردود $47\\,\\%$ فقط: تفرغ البطارية ويسخن المحرّك. وفي الحمل الخفيف يرتفع المردود إلى $73.7\\,\\%$.',
      en: 'At the maximum-power point ($\\approx$ half the stall torque) the motor delivers $28.8\\,\\text{W}$ but only at $47\\,\\%$ efficiency: the battery drains and the motor heats up. At light load the efficiency rises to $73.7\\,\\%$.',
    },
    { fr: 'Pousser fort, mais mal', ar: 'دفع قوي لكن غير فعّال', en: 'Pushing hard, but badly' },
    {
      fr: 'Freiner fort la roue donne beaucoup de travail par seconde, mais la moitié de l’eau déborde sans servir.',
      ar: 'كبح العجلة بقوّة يعطي عملاً كثيراً في الثانية، لكن نصف الماء يفيض دون فائدة.',
      en: 'Braking the wheel hard yields a lot of work per second, but half the water spills over uselessly.',
    }
  ),
  c(
    'mot-pump',
    4,
    '1.5 kW Pump Motor',
    { fr: 'Pompe : moteur asynchrone 1,5 kW, 4 pôles', ar: 'مضخّة: محرّك لاتزامني 1.5 kW بأربعة أقطاب', en: 'Pump: 1.5 kW 4-Pole Induction Motor' },
    'power',
    ['3~ IM', '2p = 4'],
    '400 V 3~ 50 Hz',
    ['n_s = 1500 min⁻¹', 'T = 10 N·m', 'cos φ = 0.77'],
    {
      fr: 'Le moteur le plus répandu de l’industrie. À $10\\,\\text{N·m}$ il tourne à $1447\\,\\text{min}^{-1}$ (glissement $3{,}5\\,\\%$), absorbe $3{,}2\\,\\text{A}$ par phase et atteint $\\eta \\approx 86\\,\\%$.',
      ar: 'أكثر المحرّكات انتشاراً في الصناعة. عند $10\\,\\text{N·m}$ يدور بـ $1447\\,\\text{min}^{-1}$ (انزلاق $3.5\\,\\%$) ويمتصّ $3.2\\,\\text{A}$ لكل طور ويبلغ $\\eta \\approx 86\\,\\%$.',
      en: 'The most common motor in industry. At $10\\,\\text{N·m}$ it turns at $1447\\,\\text{min}^{-1}$ ($3.5\\,\\%$ slip), draws $3.2\\,\\text{A}$ per phase and reaches $\\eta \\approx 86\\,\\%$.',
    },
    { fr: 'Courir derrière le champ', ar: 'الجري خلف الحقل', en: 'Chasing the field' },
    {
      fr: 'Le rotor court après le champ tournant sans jamais le rattraper : c’est l’écart qui crée le couple.',
      ar: 'يجري الدوّار خلف الحقل الدوّار دون أن يدركه أبداً: هذا الفارق هو ما يولّد العزم.',
      en: 'The rotor chases the rotating field without ever catching it: the gap is what creates the torque.',
    }
  ),
  c(
    'mot-dol-start',
    4,
    'Direct-On-Line Start',
    { fr: 'Démarrage direct d’un moteur asynchrone', ar: 'الإقلاع المباشر لمحرّك لاتزامني', en: 'Direct-On-Line Induction Start' },
    'testers',
    ['3~ IM', 'g = 1'],
    '400 V 3~',
    ['I_d = 17.5 A', 'I_n = 3.2 A', 'T_d = 15 N·m'],
    {
      fr: 'À l’arrêt ($g = 1$), le moteur se comporte comme un transformateur en court-circuit : $I_d \\approx 17{,}5\\,\\text{A}$, soit $5{,}5$ fois le courant nominal, avec un $\\cos \\varphi$ faible. D’où les démarreurs étoile-triangle et progressifs.',
      ar: 'عند التوقّف ($g = 1$) يتصرّف المحرّك كمحوّل في قصر: $I_d \\approx 17.5\\,\\text{A}$ أي $5.5$ أضعاف التيار الاسمي بـ $\\cos \\varphi$ ضعيف. ومن هنا مُقلِعات نجمة-مثلث والمُقلِعات التدريجية.',
      en: 'At standstill ($s = 1$) the motor acts like a short-circuited transformer: $I_d \\approx 17.5\\,\\text{A}$, i.e. $5.5$ times the rated current, at a low $\\cos \\varphi$. Hence star-delta and soft starters.',
    },
    { fr: 'La vanne grande ouverte', ar: 'الصمام المفتوح تماماً', en: 'The wide-open valve' },
    {
      fr: 'Roue immobile : l’eau passe à plein débit tant qu’elle n’a pas pris de vitesse.',
      ar: 'العجلة ساكنة: يمرّ الماء بكامل التدفّق ما لم تكتسب سرعة.',
      en: 'Wheel still: the water rushes through at full flow until it picks up speed.',
    }
  ),
  c(
    'mot-conveyor',
    9,
    'Conveyor on a V/f Drive',
    { fr: 'Convoyeur sur variateur U/f (25 Hz)', ar: 'ناقل على مغيّر U/f (25 Hz)', en: 'Conveyor on a V/f Drive (25 Hz)' },
    'power',
    ['VFD', 'U/f'],
    '400 V 3~ → 25 Hz',
    ['f = 25 Hz', 'V = 115 V', 'T = 10 N·m'],
    {
      fr: 'À $25\\,\\text{Hz}$ et $115\\,\\text{V}$ par phase, le convoyeur tourne à $693\\,\\text{min}^{-1}$ au lieu de $1447$ : le flux reste constant, le couple nominal reste disponible.',
      ar: 'عند $25\\,\\text{Hz}$ و $115\\,\\text{V}$ لكل طور يدور الناقل بـ $693\\,\\text{min}^{-1}$ بدل $1447$: يبقى التدفّق ثابتاً ويبقى العزم الاسمي متاحاً.',
      en: 'At $25\\,\\text{Hz}$ and $115\\,\\text{V}$ per phase, the conveyor runs at $693\\,\\text{min}^{-1}$ instead of $1447$: the flux stays constant and rated torque remains available.',
    },
    { fr: 'Ralentir le champ', ar: 'إبطاء الحقل', en: 'Slowing the field' },
    {
      fr: 'On fait tourner le champ moins vite : le rotor le suit, avec le même petit retard.',
      ar: 'نجعل الحقل يدور أبطأ: فيتبعه الدوّار بالتأخّر الصغير نفسه.',
      en: 'Make the field turn slower: the rotor follows it with the same small lag.',
    }
  ),
  c(
    'mot-fan',
    10,
    'Fan Energy Saving',
    { fr: 'Économie d’énergie sur un ventilateur', ar: 'توفير الطاقة في مروحة', en: 'Energy Saving on a Fan' },
    'power',
    ['VFD', 'P ∝ n³'],
    '400 V 3~ → 35 Hz',
    ['T ∝ n²', 'f = 35 Hz', 'P = 37 %'],
    {
      fr: 'À $35\\,\\text{Hz}$ le ventilateur tourne à $1024\\,\\text{min}^{-1}$ ($70\\,\\%$ de la vitesse) et le moteur n’absorbe plus que $650\\,\\text{W}$, soit $37\\,\\%$ de sa consommation à $50\\,\\text{Hz}$.',
      ar: 'عند $35\\,\\text{Hz}$ تدور المروحة بـ $1024\\,\\text{min}^{-1}$ ($70\\,\\%$ من السرعة) ولا يمتصّ المحرّك إلا $650\\,\\text{W}$، أي $37\\,\\%$ من استهلاكه عند $50\\,\\text{Hz}$.',
      en: 'At $35\\,\\text{Hz}$ the fan turns at $1024\\,\\text{min}^{-1}$ ($70\\,\\%$ of the speed) and the motor draws only $650\\,\\text{W}$, i.e. $37\\,\\%$ of its consumption at $50\\,\\text{Hz}$.',
    },
    { fr: 'Le cube de la vitesse', ar: 'مكعّب السرعة', en: 'The cube of speed' },
    {
      fr: 'Brasser l’air deux fois moins vite demande huit fois moins de puissance.',
      ar: 'تحريك الهواء بنصف السرعة يتطلّب ثُمن القدرة.',
      en: 'Moving air half as fast needs one eighth of the power.',
    }
  ),
  c(
    'mot-sync-pf',
    5,
    'Over-Excited Synchronous Motor',
    { fr: 'Moteur synchrone surexcité (cos φ)', ar: 'محرّك تزامني فوق التهييج (cos φ)', en: 'Over-Excited Synchronous Motor (cos φ)' },
    'power',
    ['3~ SM', 'Q < 0'],
    '400 V 3~ 50 Hz',
    ['E = 280 V', 'δ = 21.5°', 'Q = −0.70 kvar'],
    {
      fr: 'En poussant l’excitation à $E = 280\\,\\text{V} > V$, le moteur synchrone **fournit** de la puissance réactive ($Q \\approx -0{,}70\\,\\text{kvar}$) tout en entraînant sa charge : il compense les moteurs asynchrones voisins.',
      ar: 'برفع التهييج إلى $E = 280\\,\\text{V} > V$ **يعطي** المحرّك التزامني قدرة ردّية ($Q \\approx -0.70\\,\\text{kvar}$) وهو يدير حمله: فيعوّض المحرّكات اللاتزامنية المجاورة.',
      en: 'Raising the excitation to $E = 280\\,\\text{V} > V$ makes the synchronous motor **supply** reactive power ($Q \\approx -0.70\\,\\text{kvar}$) while driving its load: it compensates nearby induction motors.',
    },
    { fr: 'L’aimant tiré par le champ', ar: 'المغنطيس المسحوب بالحقل', en: 'The magnet pulled by the field' },
    {
      fr: 'Le rotor est un aimant accroché au champ tournant par un ressort : la charge étire le ressort (δ), sans changer la vitesse.',
      ar: 'الدوّار مغنطيس مربوط بالحقل الدوّار بنابض: يمطّ الحملُ النابض (δ) دون تغيير السرعة.',
      en: 'The rotor is a magnet tied to the rotating field by a spring: the load stretches the spring (δ) without changing the speed.',
    }
  ),
  c(
    'mot-3d-printer',
    6,
    '3D Printer Axis',
    { fr: 'Axe d’imprimante 3D (NEMA 17, 1/16)', ar: 'محور طابعة ثلاثية الأبعاد (NEMA 17، 1/16)', en: '3D Printer Axis (NEMA 17, 1/16)' },
    'sensors',
    ['NEMA 17', '1/16'],
    '24 V',
    ['α = 1.8°', 'μ = 16', 'f = 8 kHz'],
    {
      fr: 'En micro-pas $1/16$, chaque impulsion tourne l’axe de $0{,}1125°$. À $8\\,\\text{kHz}$ le moteur tourne à $150\\,\\text{min}^{-1}$ et dispose encore de $445\\,\\text{mN·m}$ : pas de perte de pas.',
      ar: 'في الخطوة الدقيقة $1/16$ تدير كل نبضة المحور بـ $0.1125°$. عند $8\\,\\text{kHz}$ يدور المحرّك بـ $150\\,\\text{min}^{-1}$ ويبقى لديه $445\\,\\text{mN·m}$: لا ضياع للخطوات.',
      en: 'In $1/16$ microstepping, each pulse turns the axis by $0.1125°$. At $8\\,\\text{kHz}$ the motor runs at $150\\,\\text{min}^{-1}$ with $445\\,\\text{mN·m}$ still available: no missed steps.',
    },
    { fr: 'L’escalier', ar: 'الدرج', en: 'The staircase' },
    {
      fr: 'Le rotor monte un escalier marche par marche : on sait où il est en comptant les marches.',
      ar: 'يصعد الدوّار درجاً درجةً درجة: نعرف موضعه بعدّ الدرجات.',
      en: 'The rotor climbs a staircase one step at a time: you know where it is by counting the steps.',
    }
  ),
  c(
    'mot-cnc-missed',
    6,
    'CNC Losing Steps',
    { fr: 'CNC qui perd des pas', ar: 'آلة CNC تضيّع الخطوات', en: 'CNC Losing Steps' },
    'testers',
    ['NEMA 17', 'T < T_L'],
    '24 V',
    ['f = 6 kHz', 'T_L = 250 mN·m', 'T_po = 212 mN·m'],
    {
      fr: 'À $6\\,\\text{kHz}$ ($1800\\,\\text{min}^{-1}$) l’inductance limite le courant : le couple disponible tombe à $212\\,\\text{mN·m}$, sous la charge de $250\\,\\text{mN·m}$. Le moteur décroche et la pièce est ratée, sans alarme.',
      ar: 'عند $6\\,\\text{kHz}$ ($1800\\,\\text{min}^{-1}$) تحدّ المحاثة التيار: ينخفض العزم المتاح إلى $212\\,\\text{mN·m}$ دون الحمل $250\\,\\text{mN·m}$. ينفلت المحرّك وتفسد القطعة دون إنذار.',
      en: 'At $6\\,\\text{kHz}$ ($1800\\,\\text{min}^{-1}$) the inductance limits the current: available torque drops to $212\\,\\text{mN·m}$, below the $250\\,\\text{mN·m}$ load. The motor pulls out and the part is ruined, with no alarm.',
    },
    { fr: 'Rater une marche', ar: 'تفويت درجة', en: 'Missing a step' },
    {
      fr: 'On monte l’escalier trop vite avec un sac trop lourd : on rate des marches sans s’en rendre compte.',
      ar: 'نصعد الدرج بسرعة كبيرة بكيس ثقيل: نفوّت درجات دون أن ننتبه.',
      en: 'Running up the stairs too fast with a heavy bag: you miss steps without noticing.',
    }
  ),
  c(
    'mot-drone',
    7,
    'Drone Motor',
    { fr: 'Moteur de drone BLDC 920 K_v', ar: 'محرّك طائرة مسيّرة BLDC بـ 920 K_v', en: '920 K_v BLDC Drone Motor' },
    'power',
    ['BLDC', '3S'],
    '11.1 V (3S LiPo)',
    ['K_v = 920', 'R = 0.1 Ω', 'T ∝ Ω²'],
    {
      fr: 'Plein gaz sur une batterie 3S ($11{,}1\\,\\text{V}$), le moteur entraîne son hélice à $9230\\,\\text{min}^{-1}$ (contre $10\\,212$ à vide), absorbe $10{,}7\\,\\text{A}$ ($118\\,\\text{W}$) avec $\\eta \\approx 86\\,\\%$.',
      ar: 'بكامل الخانق على بطارية 3S ($11.1\\,\\text{V}$) يدير المحرّك مروحته بـ $9230\\,\\text{min}^{-1}$ (مقابل $10\\,212$ على الفراغ) ويمتصّ $10.7\\,\\text{A}$ ($118\\,\\text{W}$) بمردود $\\eta \\approx 86\\,\\%$.',
      en: 'At full throttle on a 3S battery ($11.1\\,\\text{V}$), the motor spins its propeller at $9230\\,\\text{min}^{-1}$ (versus $10\\,212$ unloaded), drawing $10.7\\,\\text{A}$ ($118\\,\\text{W}$) at $\\eta \\approx 86\\,\\%$.',
    },
    { fr: 'Le chef d’orchestre', ar: 'قائد الأوركسترا', en: 'The conductor' },
    {
      fr: 'L’électronique donne le tempo : elle alimente toujours la bonne bobine au bon moment.',
      ar: 'تضبط الإلكترونيات الإيقاع: تغذّي دائماً الوشيعة المناسبة في الوقت المناسب.',
      en: 'The electronics set the tempo: they always feed the right coil at the right moment.',
    }
  ),
  c(
    'mot-pwm-rc',
    9,
    'PWM Speed Control',
    { fr: 'Variation de vitesse MLI d’un MCC', ar: 'التحكّم في السرعة بـ PWM لمحرّك تيار مستمر', en: 'PWM Speed Control of a DC Motor' },
    'power',
    ['PWM', '20 kHz'],
    '12 V',
    ['α = 50 %', 'f = 20 kHz', 'L = 1 mH'],
    {
      fr: 'Un MOSFET hache $12\\,\\text{V}$ à $20\\,\\text{kHz}$ avec $\\alpha = 50\\,\\%$ : le moteur voit $\\langle u \\rangle = 6\\,\\text{V}$, tourne à $1283\\,\\text{min}^{-1}$ et l’ondulation du courant n’est que de $150\\,\\text{mA}$.',
      ar: 'يقطّع MOSFET جهد $12\\,\\text{V}$ بـ $20\\,\\text{kHz}$ مع $\\alpha = 50\\,\\%$: يرى المحرّك $\\langle u \\rangle = 6\\,\\text{V}$ ويدور بـ $1283\\,\\text{min}^{-1}$ ولا يتجاوز تموّج التيار $150\\,\\text{mA}$.',
      en: 'A MOSFET chops $12\\,\\text{V}$ at $20\\,\\text{kHz}$ with $\\alpha = 50\\,\\%$: the motor sees $\\langle u \\rangle = 6\\,\\text{V}$, runs at $1283\\,\\text{min}^{-1}$ and the current ripple is only $150\\,\\text{mA}$.',
    },
    { fr: 'Le robinet ouvert-fermé', ar: 'الصنبور المفتوح-المغلق', en: 'The on-off tap' },
    {
      fr: 'On ouvre et ferme le robinet très vite : la roue, lourde, ne voit que le débit moyen.',
      ar: 'نفتح الصنبور ونغلقه بسرعة كبيرة: العجلة الثقيلة لا ترى إلا التدفّق المتوسّط.',
      en: 'The tap is opened and closed very fast: the heavy wheel only sees the average flow.',
    }
  ),
  c(
    'mot-hoist',
    10,
    'Hoist Sizing',
    { fr: 'Treuil de 200 kg à 0,5 m/s', ar: 'رافعة 200 kg بسرعة 0.5 m/s', en: '200 kg Hoist at 0.5 m/s' },
    'power',
    ['m·g·v', 'i = 20'],
    '400 V 3~',
    ['m = 200 kg', 'v = 0.5 m/s', 'η = 85 %'],
    {
      fr: 'Lever $200\\,\\text{kg}$ à $0{,}5\\,\\text{m/s}$ demande $981\\,\\text{W}$ utiles, donc $1{,}15\\,\\text{kW}$ au moteur avec un réducteur à $85\\,\\%$. On choisit un moteur normalisé de $1{,}5\\,\\text{kW}$ tournant à $955\\,\\text{min}^{-1}$ côté réducteur.',
      ar: 'رفع $200\\,\\text{kg}$ بسرعة $0.5\\,\\text{m/s}$ يتطلّب $981\\,\\text{W}$ نافعة، أي $1.15\\,\\text{kW}$ عند المحرّك مع مخفّض مردوده $85\\,\\%$. نختار محرّكاً قياسياً بـ $1.5\\,\\text{kW}$ يدور بـ $955\\,\\text{min}^{-1}$ من جهة المخفّض.',
      en: 'Lifting $200\\,\\text{kg}$ at $0.5\\,\\text{m/s}$ needs $981\\,\\text{W}$ of useful power, so $1.15\\,\\text{kW}$ at the motor with an $85\\,\\%$ gearbox. Pick a standard $1.5\\,\\text{kW}$ motor turning at $955\\,\\text{min}^{-1}$ on the gearbox side.',
    },
    { fr: 'Le vélo et ses vitesses', ar: 'الدرّاجة وتروسها', en: 'The bicycle gears' },
    {
      fr: 'Comme un petit braquet : on pédale vite et sans forcer, la roue avance lentement mais avec force.',
      ar: 'مثل ترس صغير: ندوّس بسرعة ودون جهد، فتتقدّم العجلة ببطء لكن بقوّة.',
      en: 'Like a low gear: you pedal fast and easily, the wheel moves slowly but with force.',
    }
  ),
  c(
    'mot-robot-hbridge',
    11,
    'Robot Wheel on an H-Bridge',
    { fr: 'Roue de robot sur pont en H', ar: 'عجلة روبوت على جسر H', en: 'Robot Wheel on an H-Bridge' },
    'power',
    ['H-bridge', 'α = 70 %'],
    '12 V',
    ['Q1–Q4 IRFZ44N', 'α = 70 %', 'f = 20 kHz'],
    {
      fr: 'Un pont en H à MOSFET pilote la roue d’un robot à $\\alpha = 70\\,\\%$ : $8{,}31\\,\\text{V}$ moyens, $2164\\,\\text{min}^{-1}$ et seulement $234\\,\\text{mW}$ perdus. Pour s’arrêter net, le freinage (Q3 + Q4) stoppe la roue en $45\\,\\text{ms}$, contre $82\\,\\text{ms}$ en roue libre.',
      ar: 'يقود جسر H بترانزستورات MOSFET عجلة روبوت عند $\\alpha = 70\\,\\%$: $8.31\\,\\text{V}$ في المتوسّط و$2164\\,\\text{min}^{-1}$ و$234\\,\\text{mW}$ فقط من الضياع. وللتوقّف الفوري يوقف الكبح (Q3 + Q4) العجلة في $45\\,\\text{ms}$، مقابل $82\\,\\text{ms}$ في الدوران الحرّ.',
      en: 'A MOSFET H-bridge drives a robot wheel at $\\alpha = 70\\,\\%$: $8.31\\,\\text{V}$ average, $2164\\,\\text{min}^{-1}$ and only $234\\,\\text{mW}$ lost. To stop sharply, braking (Q3 + Q4) halts the wheel in $45\\,\\text{ms}$, versus $82\\,\\text{ms}$ coasting.',
    },
    { fr: 'Les quatre vannes en croix', ar: 'الصمّامات الأربعة المتقاطعة', en: 'The four crossed valves' },
    {
      fr: 'En ouvrant deux vannes en diagonale, l’eau traverse la roue dans un sens ou dans l’autre ; en ouvrant les deux du bas, la roue tourne sur elle-même et freine.',
      ar: 'بفتح صمّامين قطرياً يعبر الماء العجلة في هذا الاتجاه أو ذاك؛ وبفتح الصمّامين السفليين تدور العجلة على نفسها فتكبح.',
      en: 'Opening two valves on a diagonal sends the water through the wheel one way or the other; opening the two bottom ones loops the wheel on itself and brakes it.',
    }
  ),
];
