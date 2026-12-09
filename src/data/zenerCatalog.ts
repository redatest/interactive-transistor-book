import { CatalogCircuit } from '../types';
import { createDefaultZenerParams, ZenerSimParams } from '../utils/zenerPhysics';

/** Simulator presets for every chapter example of the Zener track. */
export function buildZenerParams(chapterId: number, exampleId?: string): ZenerSimParams {
  const ex = exampleId ?? '';
  const d = (o: Partial<ZenerSimParams>) => createDefaultZenerParams({ chapterId, exampleId: ex, ...o });
  switch (chapterId) {
    case 1:
      return ex === 'below-vz'
        ? d({ topology: 'principle', sourceV: -3, resistanceOhm: 470 })
        : d({ exampleId: ex || 'reverse-pin', topology: 'principle', sourceV: -12, resistanceOhm: 470 });
    case 2:
      return ex === 'iv-knee'
        ? d({ topology: 'principle', plotMode: 'alt', sourceV: -6, resistanceOhm: 1000 })
        : d({ exampleId: ex || 'iv-full', topology: 'principle', sourceV: -12, resistanceOhm: 470 });
    case 3:
      if (ex === 'tc-zener') return d({ topology: 'breakdown', vz: 3.3, rz: 10, iztMA: 76, tempC: 85 });
      if (ex === 'tc-map') return d({ topology: 'breakdown', plotMode: 'alt', vz: 5.6, rz: 5, iztMA: 45, tempC: 85 });
      return d({ exampleId: ex || 'tc-avalanche', topology: 'breakdown', vz: 12, rz: 9, iztMA: 21, tempC: 85 });
    case 4:
      return ex === 'reverse'
        ? d({ topology: 'principle', sourceV: -9, resistanceOhm: 470 })
        : d({ exampleId: ex || 'forward', topology: 'principle', sourceV: 5, resistanceOhm: 470 });
    case 5:
      return ex === 'load-reg'
        ? d({ topology: 'regulator', plotMode: 'alt', sourceV: 12, resistanceOhm: 220, loadOhm: 470, loadOn: true })
        : d({ exampleId: ex || 'line-reg', topology: 'regulator', sourceV: 12, resistanceOhm: 220, loadOhm: 470, loadOn: true });
    case 6:
      return d({
        exampleId: ex || 'design-ok',
        topology: 'design',
        plotMode: ex === 'design-too-small' ? 'alt' : 'default',
        vinMinV: 9,
        vinMaxV: 15,
        ilMinMA: 0,
        ilMaxMA: 30,
        izkMA: 1,
        pmaxW: 1,
        resistanceOhm: ex === 'design-too-small' ? 47 : 120,
      });
    case 7:
      return ex === 'hot-box'
        ? d({ topology: 'power', plotMode: 'alt', sourceV: 18, resistanceOhm: 68, loadOn: false, tempC: 70 })
        : d({ exampleId: ex || 'no-load', topology: 'power', sourceV: 15, resistanceOhm: 100, loadOhm: 220, loadOn: false, tempC: 25 });
    case 8:
      return ex === 'below-izk'
        ? d({ topology: 'params', partIndex: 4, testCurrentMA: 0.1 })
        : d({ exampleId: ex || 'datasheet-4733', topology: 'params', partIndex: 1, testCurrentMA: 49 });
    case 9:
      if (ex === 'zener-diode-ref') return d({ topology: 'association', assoc: 'zener-diode', vz: 6.2, rz: 2, iztMA: 41, sourceV: 12, resistanceOhm: 680, tempC: 25 });
      if (ex === 'parallel-hog') return d({ topology: 'association', assoc: 'parallel', vz: 5.1, vz2: 5.4, sourceV: 12, resistanceOhm: 47 });
      if (ex === 'back-to-back') return d({ topology: 'clipper', clipMode: 'double', vz: 5.1, amplitudeV: 12, freqHz: 50, resistanceOhm: 1000, loadOhm: 10000, loadOn: true });
      return d({ exampleId: ex || 'series-2x', topology: 'association', assoc: 'series', vz: 12, vz2: 12, rz: 9, iztMA: 21, sourceV: 30, resistanceOhm: 330 });
    case 10:
      if (ex === 'input-protect') return d({ topology: 'clipper', clipMode: 'single', vz: 5.1, amplitudeV: 12, freqHz: 50, resistanceOhm: 1000, loadOhm: 10000, loadOn: true });
      if (ex === 'ref-compensated') return d({ topology: 'association', assoc: 'zener-diode', vz: 6.2, rz: 2, iztMA: 41, sourceV: 15, resistanceOhm: 1000, tempC: 70 });
      return d({ exampleId: ex || 'ballast-reg', topology: 'ballast', vz: 12, rz: 9, iztMA: 21, izkMA: 0.25, sourceV: 18, resistanceOhm: 680, loadOhm: 47, beta: 100 });
    default:
      return d({});
  }
}

/** Link between a catalog circuit and the simulator preset it opens. */
export const ZENER_CATALOG_PRESETS: Record<string, { chapterId: number; exampleId: string; overrides?: Partial<ZenerSimParams> }> = {
  'zen-shunt-5v1': { chapterId: 5, exampleId: 'line-reg', overrides: { resistanceOhm: 330, loadOhm: 1000 } },
  'zen-gate-clamp': { chapterId: 5, exampleId: 'line-reg', overrides: { vz: 15, rz: 14, iztMA: 17, izkMA: 0.25, sourceV: 24, resistanceOhm: 1000, loadOhm: 1e6 } },
  'zen-ballast-12v': { chapterId: 10, exampleId: 'ballast-reg' },
  'zen-ref-6v2': { chapterId: 9, exampleId: 'zener-diode-ref' },
  'zen-ac-clipper': { chapterId: 9, exampleId: 'back-to-back', overrides: { vz: 3.3, rz: 10, iztMA: 76, amplitudeV: 10 } },
  'zen-adc-protect': { chapterId: 10, exampleId: 'input-protect', overrides: { vz: 3.3, rz: 10, iztMA: 76, resistanceOhm: 4700, loadOhm: 100000, amplitudeV: 12 } },
  'zen-series-24v': { chapterId: 9, exampleId: 'series-2x' },
  'zen-parallel-hog': { chapterId: 9, exampleId: 'parallel-hog' },
  'zen-hot-enclosure': { chapterId: 7, exampleId: 'hot-box' },
  'zen-no-load': { chapterId: 7, exampleId: 'no-load' },
  'zen-car-design': { chapterId: 6, exampleId: 'design-ok', overrides: { vinMinV: 11, vinMaxV: 14.5, ilMaxMA: 20, resistanceOhm: 220 } },
  'zen-temp-drift': { chapterId: 3, exampleId: 'tc-avalanche' },
};

export function buildZenerCatalogParams(circuitId: string): ZenerSimParams {
  const preset = ZENER_CATALOG_PRESETS[circuitId];
  if (!preset) return buildZenerParams(1);
  return { ...buildZenerParams(preset.chapterId, preset.exampleId), ...preset.overrides };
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

export const ZENER_CATALOG: CatalogCircuit[] = [
  c(
    'zen-shunt-5v1',
    5,
    '5.1 V Shunt Regulator',
    { fr: 'Régulateur shunt 12 V → 5,1 V', ar: 'منظّم تفرّعي 12 V ← 5.1 V', en: '12 V → 5.1 V Shunt Regulator' },
    'power',
    ['Shunt', 'V_Z = 5.1 V'],
    '12 V',
    ['R = 330 Ω', 'Zener 5.1 V / 1 W', 'R_L = 1 kΩ'],
    {
      fr: 'Le montage de base : $R$ limite le courant, la Zener absorbe ce que la charge ne prend pas. Sortie $\\approx 5{,}1\\,\\text{V}$ pour quelques milliampères.',
      ar: 'التركيب الأساسي: تحدّ $R$ التيار ويمتصّ زينر ما لا يأخذه الحمل. خرج $\\approx 5.1\\,\\text{V}$ لبضعة ميلي أمبير.',
      en: 'The basic circuit: $R$ limits the current, the Zener absorbs whatever the load does not take. Output $\\approx 5.1\\,\\text{V}$ for a few milliamps.',
    },
    { fr: 'Le trop-plein', ar: 'فتحة الفائض', en: 'The overflow' },
    {
      fr: 'Le réservoir déborde en permanence : le niveau reste fixe, quelle que soit la consommation.',
      ar: 'يفيض الخزّان باستمرار: يبقى المستوى ثابتاً مهما كان الاستهلاك.',
      en: 'The tank overflows all the time: the level stays fixed whatever the consumption.',
    }
  ),
  c(
    'zen-gate-clamp',
    10,
    'MOSFET Gate Clamp',
    { fr: 'Protection de grille de MOSFET (15 V)', ar: 'حماية بوابة MOSFET (15 V)', en: 'MOSFET Gate Clamp (15 V)' },
    'power',
    ['Clamp', 'V_GS ≤ 15 V'],
    '24 V',
    ['R = 1 kΩ', 'Zener 15 V', 'R_G ≈ 1 MΩ'],
    {
      fr: 'Une commande de $24\\,\\text{V}$ détruirait la grille d’un MOSFET ($V_{GS,max} \\approx 20\\,\\text{V}$). Une Zener $15\\,\\text{V}$ entre grille et source limite $V_{GS}$ à $\\approx 14{,}9\\,\\text{V}$.',
      ar: 'تحكّم بـ $24\\,\\text{V}$ يتلف بوابة MOSFET ($V_{GS,max} \\approx 20\\,\\text{V}$). زينر $15\\,\\text{V}$ بين البوابة والمنبع يحدّ $V_{GS}$ عند $\\approx 14.9\\,\\text{V}$.',
      en: 'A $24\\,\\text{V}$ drive would destroy a MOSFET gate ($V_{GS,max} \\approx 20\\,\\text{V}$). A $15\\,\\text{V}$ Zener between gate and source limits $V_{GS}$ to $\\approx 14.9\\,\\text{V}$.',
    },
    { fr: 'La soupape de sécurité', ar: 'صمام الأمان', en: 'The safety valve' },
    {
      fr: 'La grille est un petit récipient fragile : la soupape s’ouvre avant qu’il n’éclate.',
      ar: 'البوابة وعاء صغير هشّ: ينفتح الصمام قبل أن ينفجر.',
      en: 'The gate is a small fragile vessel: the valve opens before it bursts.',
    }
  ),
  c(
    'zen-ballast-12v',
    10,
    'Zener + Ballast Transistor Supply',
    { fr: 'Alimentation Zener + transistor ballast', ar: 'تغذية زينر + ترانزستور تمرير', en: 'Zener + Ballast Transistor Supply' },
    'power',
    ['NPN', 'V_Z − V_BE'],
    '18 V',
    ['Zener 12 V', 'BD139', 'R = 680 Ω', 'R_L = 47 Ω'],
    {
      fr: 'La Zener fixe la base, le transistor fournit le courant : $\\approx 11{,}1\\,\\text{V}$ sous $\\approx 240\\,\\text{mA}$, la Zener ne voyant que le courant de base.',
      ar: 'يثبّت زينر القاعدة ويوفّر الترانزستور التيار: $\\approx 11.1\\,\\text{V}$ تحت $\\approx 240\\,\\text{mA}$، ولا يرى زينر إلا تيار القاعدة.',
      en: 'The Zener sets the base, the transistor supplies the current: $\\approx 11.1\\,\\text{V}$ at $\\approx 240\\,\\text{mA}$, with the Zener only seeing the base current.',
    },
    { fr: 'Le niveau qui pilote la vanne', ar: 'المستوى الذي يقود الصمام', en: 'The level that drives the valve' },
    {
      fr: 'Un petit réservoir à niveau constant commande une grosse vanne : c’est elle qui débite.',
      ar: 'خزّان صغير بمستوى ثابت يتحكّم في صمام كبير: وهو الذي يضخّ.',
      en: 'A small constant-level tank controls a big valve: the valve does the delivering.',
    }
  ),
  c(
    'zen-ref-6v2',
    9,
    'Temperature-Compensated Reference',
    { fr: 'Référence compensée 6,2 V + diode', ar: 'مرجع معوَّض 6.2 V + دايود', en: 'Compensated 6.2 V + Diode Reference' },
    'sensors',
    ['TC ≈ 0', 'V_ref ≈ 6.8 V'],
    '12 V',
    ['Zener 6.2 V', '1N4148', 'R = 680 Ω'],
    {
      fr: 'La dérive positive de la Zener ($\\approx +2\\,\\text{mV/K}$) est annulée par celle, négative, d’une diode en direct : $V_{ref} \\approx 6{,}8\\,\\text{V}$ quasi insensible à la température.',
      ar: 'يُلغي الانجرافُ السالب لدايود مباشر الانجرافَ الموجب لزينر ($\\approx +2\\,\\text{mV/K}$): $V_{ref} \\approx 6.8\\,\\text{V}$ شبه مستقل عن الحرارة.',
      en: 'The Zener’s positive drift ($\\approx +2\\,\\text{mV/K}$) is cancelled by the negative drift of a forward diode: $V_{ref} \\approx 6.8\\,\\text{V}$, nearly temperature-independent.',
    },
    { fr: 'Deux dilatations opposées', ar: 'تمدّدان متعاكسان', en: 'Two opposite expansions' },
    {
      fr: 'Un bord qui monte avec la chaleur, posé sur un socle qui descend : la hauteur totale ne bouge pas.',
      ar: 'حافّة ترتفع مع الحرارة فوق قاعدة تنخفض: فلا يتغيّر الارتفاع الكلي.',
      en: 'An edge that rises with heat, sitting on a base that sinks: the total height stays put.',
    }
  ),
  c(
    'zen-ac-clipper',
    9,
    'Symmetric Zener Clipper',
    { fr: 'Écrêteur symétrique ±4 V (tête-bêche)', ar: 'قاصّ متناظر ±4 V (متعاكس)', en: '±4 V Symmetric Clipper (Back-to-Back)' },
    'audio',
    ['±(V_Z + V_F)', '50 Hz'],
    '10 V~',
    ['2 × Zener 3.3 V', 'R = 1 kΩ', 'R_L = 10 kΩ'],
    {
      fr: 'Deux Zener $3{,}3\\,\\text{V}$ tête-bêche écrêtent un signal de $10\\,\\text{V}$ crête. Le seuil théorique $\\pm 4\\,\\text{V}$ n’est pas atteint ($\\approx \\pm 3{,}2\\,\\text{V}$ ici) : le coude des Zener basse tension est mou.',
      ar: 'ثنائيا زينر $3.3\\,\\text{V}$ متعاكسان يقصّان إشارة قمّتها $10\\,\\text{V}$. ولا تُبلغ العتبة النظرية $\\pm 4\\,\\text{V}$ ($\\approx \\pm 3.2\\,\\text{V}$ هنا): منعطف ثنائيات زينر المنخفضة الجهد ليّن.',
      en: 'Two back-to-back $3.3\\,\\text{V}$ Zeners clip a $10\\,\\text{V}$ peak signal. The theoretical $\\pm 4\\,\\text{V}$ threshold is not reached ($\\approx \\pm 3.2\\,\\text{V}$ here): the knee of low-voltage Zeners is soft.',
    },
    { fr: 'Deux déversoirs face à face', ar: 'فتحتا فائض متقابلتان', en: 'Two weirs facing each other' },
    {
      fr: 'Que la vague monte ou descende, elle déborde à la même hauteur.',
      ar: 'سواء ارتفعت الموجة أو انخفضت فإنها تفيض عند الارتفاع نفسه.',
      en: 'Whether the wave rises or falls, it spills at the same height.',
    }
  ),
  c(
    'zen-adc-protect',
    10,
    '3.3 V ADC Input Protection',
    { fr: 'Protection d’une entrée CAN 3,3 V', ar: 'حماية دخل محوّل تماثلي-رقمي 3.3 V', en: '3.3 V ADC Input Protection' },
    'sensors',
    ['Clamp', 'I_Z ≈ 2 mA'],
    '±12 V',
    ['R = 4.7 kΩ', 'Zener 3.3 V', 'R_in = 100 kΩ'],
    {
      fr: 'Un capteur qui peut sortir $\\pm 12\\,\\text{V}$ attaque un microcontrôleur $3{,}3\\,\\text{V}$. Avec seulement $\\approx 2\\,\\text{mA}$, la Zener $3{,}3\\,\\text{V}$ commence à conduire bien avant $3{,}3\\,\\text{V}$ : la mesure est déformée dès $\\approx 2{,}2\\,\\text{V}$ dans ce modèle.',
      ar: 'حسّاس قد يُخرج $\\pm 12\\,\\text{V}$ يصل إلى متحكّم دقيق $3.3\\,\\text{V}$. ومع $\\approx 2\\,\\text{mA}$ فقط يبدأ زينر $3.3\\,\\text{V}$ بالتوصيل قبل $3.3\\,\\text{V}$ بكثير: يتشوّه القياس من $\\approx 2.2\\,\\text{V}$ في هذا النموذج.',
      en: 'A sensor that may output $\\pm 12\\,\\text{V}$ drives a $3.3\\,\\text{V}$ microcontroller. With only $\\approx 2\\,\\text{mA}$, the $3.3\\,\\text{V}$ Zener starts conducting well below $3.3\\,\\text{V}$: the reading is distorted from $\\approx 2.2\\,\\text{V}$ in this model.',
    },
    { fr: 'Un déversoir en pente douce', ar: 'فتحة فائض بمنحدر لطيف', en: 'A gently sloping weir' },
    {
      fr: 'Le bord n’est pas net : l’eau commence à fuir bien avant d’atteindre le sommet.',
      ar: 'الحافّة غير حادّة: يبدأ الماء بالتسرّب قبل بلوغ القمّة بكثير.',
      en: 'The edge is not sharp: water starts leaking well before it reaches the top.',
    }
  ),
  c(
    'zen-series-24v',
    9,
    'Two 12 V Zeners in Series',
    { fr: 'Deux Zener 12 V en série (24 V)', ar: 'ثنائيا زينر 12 V على التوالي (24 V)', en: 'Two 12 V Zeners in Series (24 V)' },
    'basics',
    ['Z₁ + Z₂', '24 V'],
    '30 V',
    ['2 × Zener 12 V', 'R = 330 Ω'],
    {
      fr: 'Les tensions s’ajoutent ($\\approx 24\\,\\text{V}$) et la chaleur se partage entre deux boîtiers ($\\approx 0{,}22\\,\\text{W}$ chacun). Les dérives thermiques s’ajoutent aussi.',
      ar: 'تُجمع الجهود ($\\approx 24\\,\\text{V}$) وتتوزّع الحرارة على علبتين ($\\approx 0.22\\,\\text{W}$ لكلّ منهما). وتُجمع الانجرافات الحرارية أيضاً.',
      en: 'The voltages add ($\\approx 24\\,\\text{V}$) and the heat is shared between two packages ($\\approx 0.22\\,\\text{W}$ each). The thermal drifts add as well.',
    },
    { fr: 'Deux déversoirs empilés', ar: 'فتحتا فائض متراكبتان', en: 'Two stacked weirs' },
    {
      fr: 'Un bord posé sur un autre : la hauteur totale est la somme.',
      ar: 'حافّة فوق أخرى: الارتفاع الكلي هو المجموع.',
      en: 'One edge on top of another: the total height is the sum.',
    }
  ),
  c(
    'zen-parallel-hog',
    9,
    'Parallel Zeners Current Hogging',
    { fr: 'Zener en parallèle : la plus basse prend tout', ar: 'زينر على التوازي: الأدنى يأخذ كل شيء', en: 'Parallel Zeners: the Lowest Takes All' },
    'testers',
    ['Z₁ ∥ Z₂', 'ΔV_Z = 0.3 V'],
    '12 V',
    ['Zener 5.1 V', 'Zener 5.4 V', 'R = 47 Ω'],
    {
      fr: 'Deux Zener d’une même référence, mais de lots différents ($5{,}1$ et $5{,}4\\,\\text{V}$) : la première absorbe $\\approx 72\\,\\%$ du courant. À ne jamais faire pour « doubler la puissance ».',
      ar: 'ثنائيا زينر من المرجع نفسه لكن من دفعتين مختلفتين ($5.1$ و $5.4\\,\\text{V}$): يمتصّ الأوّل $\\approx 72\\,\\%$ من التيار. لا تفعل ذلك أبداً « لمضاعفة القدرة ».',
      en: 'Two Zeners with the same part number but from different batches ($5.1$ and $5.4\\,\\text{V}$): the first absorbs $\\approx 72\\,\\%$ of the current. Never do this to “double the power”.',
    },
    { fr: 'Deux déversoirs côte à côte', ar: 'فتحتا فائض متجاورتان', en: 'Two weirs side by side' },
    {
      fr: 'L’eau passe par le bord le plus bas, même s’il ne l’est que d’un cheveu.',
      ar: 'يمرّ الماء من الحافّة الأدنى، حتى لو كانت أدنى بشعرة.',
      en: 'Water goes over the lower edge, even if it is lower by a hair.',
    }
  ),
  c(
    'zen-hot-enclosure',
    7,
    'Zener in a Hot Enclosure',
    { fr: 'Zener dans un boîtier à 70 °C', ar: 'زينر في علبة عند 70 °C', en: 'Zener in a 70 °C Enclosure' },
    'testers',
    ['P_max(T_a)', '70 °C'],
    '18 V',
    ['Zener 5.1 V / 1 W', 'R = 68 Ω', 'T_a = 70 °C'],
    {
      fr: 'À $70\\,°\\text{C}$ d’ambiance, une Zener « $1\\,\\text{W}$ » ne supporte plus que $\\approx 0{,}87\\,\\text{W}$. Le montage à vide lui en impose $\\approx 1\\,\\text{W}$ : surcharge.',
      ar: 'عند محيط حرارته $70\\,°\\text{C}$ لا يتحمّل زينر « $1\\,\\text{W}$ » إلا $\\approx 0.87\\,\\text{W}$. ويفرض عليه التركيب دون حمل $\\approx 1\\,\\text{W}$: حمل زائد.',
      en: 'At a $70\\,°\\text{C}$ ambient, a “$1\\,\\text{W}$” Zener can only take $\\approx 0.87\\,\\text{W}$. The no-load circuit forces $\\approx 1\\,\\text{W}$ on it: overload.',
    },
    { fr: 'Le déversoir déjà chaud', ar: 'فتحة الفائض الساخنة أصلاً', en: 'The already-hot weir' },
    {
      fr: 'Un béton déjà chauffé par le soleil s’érode plus vite sous le même débit.',
      ar: 'الإسمنت الذي سخّنته الشمس أصلاً يتآكل أسرع تحت التدفق نفسه.',
      en: 'Concrete already heated by the sun erodes faster under the same flow.',
    }
  ),
  c(
    'zen-no-load',
    7,
    'No-Load Dissipation',
    { fr: 'Dissipation à vide d’un régulateur shunt', ar: 'التبديد دون حمل لمنظّم تفرّعي', en: 'No-Load Dissipation of a Shunt Regulator' },
    'power',
    ['R_L = ∞', 'P_Z = V_Z·I_R'],
    '15 V',
    ['R = 100 Ω', 'Zener 5.1 V / 1 W', 'R_L = ∞'],
    {
      fr: 'Débranchez la charge : tout le courant de $R$ passe dans la Zener, qui dissipe $\\approx 0{,}52\\,\\text{W}$ pendant que la résistance en dissipe $\\approx 0{,}9\\,\\text{W}$. Rendement : zéro.',
      ar: 'افصل الحمل: يمرّ كل تيار $R$ في زينر فيبدّد $\\approx 0.52\\,\\text{W}$ بينما تبدّد المقاومة $\\approx 0.9\\,\\text{W}$. المردود: صفر.',
      en: 'Disconnect the load: all of $R$’s current goes through the Zener, which dissipates $\\approx 0.52\\,\\text{W}$ while the resistor dissipates $\\approx 0.9\\,\\text{W}$. Efficiency: zero.',
    },
    { fr: 'Tout part au trop-plein', ar: 'كل شيء يذهب إلى الفائض', en: 'Everything goes to the overflow' },
    {
      fr: 'Personne ne consomme, mais le robinet reste ouvert : tout déborde.',
      ar: 'لا أحد يستهلك لكن الصنبور يبقى مفتوحاً: فيفيض كل شيء.',
      en: 'Nobody draws any water, but the tap stays open: everything spills.',
    }
  ),
  c(
    'zen-car-design',
    6,
    'Car Battery to 5.1 V Design',
    { fr: 'Dimensionner R : batterie de voiture → 5,1 V', ar: 'حساب R: بطارية سيارة ← 5.1 V', en: 'Sizing R: Car Battery → 5.1 V' },
    'power',
    ['R_min … R_max', 'E12'],
    '11…14.5 V',
    ['Zener 5.1 V / 1 W', 'I_L = 0…20 mA', 'R = 220 Ω'],
    {
      fr: 'Batterie de $11$ à $14{,}5\\,\\text{V}$, capteur de $0$ à $20\\,\\text{mA}$ : la fenêtre va de $\\approx 48$ à $\\approx 281\\,\\Omega$. Avec $220\\,\\Omega$, $I_Z$ reste entre $\\approx 7$ et $\\approx 43\\,\\text{mA}$.',
      ar: 'بطارية من $11$ إلى $14.5\\,\\text{V}$ وحسّاس من $0$ إلى $20\\,\\text{mA}$: تمتدّ النافذة من $\\approx 48$ إلى $\\approx 281\\,\\Omega$. ومع $220\\,\\Omega$ يبقى $I_Z$ بين $\\approx 7$ و $\\approx 43\\,\\text{mA}$.',
      en: 'Battery from $11$ to $14.5\\,\\text{V}$, sensor from $0$ to $20\\,\\text{mA}$: the window runs from $\\approx 48$ to $\\approx 281\\,\\Omega$. With $220\\,\\Omega$, $I_Z$ stays between $\\approx 7$ and $\\approx 43\\,\\text{mA}$.',
    },
    { fr: 'Le bon diamètre de tuyau', ar: 'القطر المناسب للأنبوب', en: 'The right pipe diameter' },
    {
      fr: 'Assez large pour la pression la plus basse, assez étroit pour la plus haute.',
      ar: 'واسع بما يكفي لأدنى ضغط وضيّق بما يكفي لأعلاه.',
      en: 'Wide enough for the lowest pressure, narrow enough for the highest.',
    }
  ),
  c(
    'zen-temp-drift',
    3,
    '12 V Zener Thermal Drift',
    { fr: 'Dérive thermique d’une Zener 12 V', ar: 'الانجراف الحراري لزينر 12 V', en: 'Thermal Drift of a 12 V Zener' },
    'testers',
    ['TC > 0', 'Avalanche'],
    '—',
    ['Zener 12 V', 'TC ≈ +8.4 mV/K', 'T = 85 °C'],
    {
      fr: 'Sous un capot moteur à $85\\,°\\text{C}$, une Zener $12\\,\\text{V}$ (avalanche) monte à $\\approx 12{,}5\\,\\text{V}$ : $+4\\,\\%$, autant que sa tolérance.',
      ar: 'تحت غطاء محرّك حرارته $85\\,°\\text{C}$ يرتفع زينر $12\\,\\text{V}$ (انهيار جليدي) إلى $\\approx 12.5\\,\\text{V}$: $+4\\,\\%$، بقدر تفاوته.',
      en: 'Under a car bonnet at $85\\,°\\text{C}$, a $12\\,\\text{V}$ (avalanche) Zener rises to $\\approx 12.5\\,\\text{V}$: $+4\\,\\%$, as much as its tolerance.',
    },
    { fr: 'Le bord qui gonfle au soleil', ar: 'الحافّة التي تنتفخ في الشمس', en: 'The edge that swells in the sun' },
    {
      fr: 'Chauffé, le déversoir se dilate et le niveau d’équilibre monte.',
      ar: 'عند تسخينها تتمدّد فتحة الفائض ويرتفع مستوى التوازن.',
      en: 'When heated, the weir expands and the equilibrium level rises.',
    }
  ),
];
