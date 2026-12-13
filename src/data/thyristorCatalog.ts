import { CatalogCircuit } from '../types';
import { createDefaultThyristorParams, ThyristorSimParams } from '../utils/thyristorPhysics';

const LAMP_60W = (230 * 230) / 60; // ≈ 882 Ω (filament chaud)
const HEATER_1KW = (230 * 230) / 1000; // 52,9 Ω
const HEATER_2KW = (230 * 230) / 2000; // 26,45 Ω

/** Préréglages du simulateur pour chaque exemple de la filière Thyristors. */
export function buildThyristorParams(chapterId: number, exampleId?: string): ThyristorSimParams {
  const ex = exampleId ?? '';
  const d = (o: Partial<ThyristorSimParams>) => createDefaultThyristorParams({ chapterId, exampleId: ex, ...o });
  switch (chapterId) {
    case 1:
      return ex === 'scr-holding'
        ? d({ topology: 'scr-dc', supplyV: 12, loadOhm: 1500, ig: 5e-3, latched: false })
        : d({ exampleId: ex || 'scr-latch', topology: 'scr-dc', supplyV: 12, loadOhm: 60, ig: 5e-3, latched: false });
    case 2:
      return ex === 'iv-triac'
        ? d({ topology: 'iv', device: 'triac', ig: 0 })
        : d({ exampleId: ex || 'iv-scr-gate', topology: 'iv', device: 'scr', ig: 1e-3 });
    case 3:
      return ex === 'scr-ac-0'
        ? d({ topology: 'scr-ac', loadOhm: HEATER_1KW, alphaDeg: 0 })
        : d({ exampleId: ex || 'scr-ac-90', topology: 'scr-ac', loadOhm: HEATER_1KW, alphaDeg: 90 });
    case 4:
      return ex === 'sidac-relax'
        ? d({ topology: 'relax', relaxDev: 'sidac', supplyV: 200, rTrig: 100e3, cTrig: 1e-6 })
        : d({ exampleId: ex || 'diac-relax', topology: 'relax', relaxDev: 'diac', supplyV: 60, rTrig: 100e3, cTrig: 100e-9 });
    case 5:
      return ex === 'triac-q4'
        ? d({ topology: 'quadrant', supplyV: 12, loadOhm: 60, mt2Pos: false, gatePos: true, ig: 10e-3 })
        : d({ exampleId: ex || 'triac-q1', topology: 'quadrant', supplyV: 12, loadOhm: 60, mt2Pos: true, gatePos: true, ig: 10e-3 });
    case 6:
      return ex === 'dimmer-low'
        ? d({ topology: 'dimmer', rTrig: 220e3, cTrig: 100e-9, loadOhm: LAMP_60W })
        : d({ exampleId: ex || 'dimmer-mid', topology: 'dimmer', rTrig: 100e3, cTrig: 100e-9, loadOhm: LAMP_60W });
    case 7:
      return ex === 'phase-60'
        ? d({ topology: 'phase', loadOhm: HEATER_2KW, alphaDeg: 60 })
        : d({ exampleId: ex || 'phase-half', topology: 'phase', loadOhm: HEATER_2KW, alphaDeg: 90 });
    case 8:
      return ex === 'motor-snub'
        ? d({ topology: 'inductive', loadOhm: 20, loadL: 0.1, alphaDeg: 90, snubber: true, rSnub: 100, cSnub: 100e-9 })
        : d({ exampleId: ex || 'motor-nosnub', topology: 'inductive', loadOhm: 20, loadL: 0.1, alphaDeg: 90, snubber: false, rSnub: 100, cSnub: 100e-9 });
    case 9:
      return ex === 'opto-3v3'
        ? d({ topology: 'burst', loadOhm: HEATER_2KW, nOn: 10, nTot: 10, mcuV: 3.3, rLed: 330, opto: 'moc3052' })
        : d({ exampleId: ex || 'burst-heater', topology: 'burst', loadOhm: HEATER_2KW, nOn: 3, nTot: 10, mcuV: 5, rLed: 330, opto: 'moc3063' });
    case 10:
      return ex === 'therm-heater'
        ? d({ topology: 'thermal', loadOhm: HEATER_2KW, part: 'bta16', heatsink: true, rthSa: 5, ambientC: 40 })
        : d({ exampleId: ex || 'therm-lamp', topology: 'thermal', loadOhm: LAMP_60W, part: 'bt136', heatsink: false, ambientC: 25 });
    case 11: {
      const r = (o: Partial<ThyristorSimParams>) => d({ topology: 'rectifier', ...o });
      if (ex === 'rect-mixed') return r({ rectKind: 'mixed', loadOhm: 10, loadL: 0.5, alphaDeg: 60, emfV: 0 });
      if (ex === 'rect-full') return r({ rectKind: 'full', loadOhm: 10, loadL: 0.5, alphaDeg: 45, emfV: 0 });
      if (ex === 'rect-inverter') return r({ rectKind: 'full', loadOhm: 10, loadL: 0.5, alphaDeg: 120, emfV: -150 });
      return r({ exampleId: ex || 'rect-half-rl', rectKind: 'half', loadOhm: 20, loadL: 0.2, alphaDeg: 60, freewheel: false, emfV: 0 });
    }
    default:
      return d({});
  }
}

/** Lien entre un montage du catalogue et le préréglage du simulateur. */
export const THYRISTOR_CATALOG_PRESETS: Record<string, { chapterId: number; exampleId: string; overrides?: Partial<ThyristorSimParams> }> = {
  'thy-alarm': { chapterId: 1, exampleId: 'scr-latch', overrides: { latched: true } },
  'thy-crowbar': { chapterId: 1, exampleId: 'scr-latch', overrides: { supplyV: 12, loadOhm: 0.5, ig: 10e-3, latched: true } },
  'thy-half-heat': { chapterId: 3, exampleId: 'scr-ac-0', overrides: { loadOhm: (230 * 230) / 1200 } },
  'thy-diac-pulse': { chapterId: 4, exampleId: 'diac-relax' },
  'thy-sidac-igniter': { chapterId: 4, exampleId: 'sidac-relax' },
  'thy-mcu-gate': { chapterId: 5, exampleId: 'triac-q1', overrides: { gatePos: false, ig: 10e-3 } },
  'thy-lamp-dimmer': { chapterId: 6, exampleId: 'dimmer-mid' },
  'thy-halogen': { chapterId: 7, exampleId: 'phase-half', overrides: { loadOhm: (230 * 230) / 500, alphaDeg: 120 } },
  'thy-fan': { chapterId: 8, exampleId: 'motor-snub', overrides: { loadOhm: 60, loadL: 0.3, alphaDeg: 70 } },
  'thy-heater-burst': { chapterId: 9, exampleId: 'burst-heater' },
  'thy-ssr': { chapterId: 9, exampleId: 'burst-heater', overrides: { nOn: 10, nTot: 10, loadOhm: HEATER_1KW } },
  'thy-heatsink': { chapterId: 10, exampleId: 'therm-heater' },
};

export function buildThyristorCatalogParams(circuitId: string): ThyristorSimParams {
  const preset = THYRISTOR_CATALOG_PRESETS[circuitId];
  if (!preset) return buildThyristorParams(1);
  return { ...buildThyristorParams(preset.chapterId, preset.exampleId), ...preset.overrides };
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

export const THYRISTOR_CATALOG: CatalogCircuit[] = [
  c(
    'thy-alarm',
    1,
    'Latching Alarm',
    { fr: 'Alarme à mémoire (SCR)', ar: 'إنذار بذاكرة (SCR)', en: 'Latching Alarm (SCR)' },
    'basics',
    ['SCR', 'BT151', 'Accrochage'],
    '12 V',
    ['BT151', 'Lampe 12 V', 'Contact de porte', '1 kΩ'],
    {
      fr: 'Le contact de porte envoie une brève impulsion dans la gâchette : le SCR s’accroche et l’alarme reste allumée même porte refermée. Seul le bouton de réarmement (coupure de l’alimentation) l’éteint.',
      ar: 'يرسل تماسّ الباب نبضة قصيرة إلى البوابة: يُمسك SCR ويبقى الإنذار مشتغلاً حتى لو أُغلق الباب. لا يطفئه إلا زرّ إعادة التسليح (قطع التغذية).',
      en: 'The door contact sends a brief pulse into the gate: the SCR latches and the alarm stays on even after the door is closed. Only the reset button (supply cut) turns it off.',
    },
    { fr: 'La souricière', ar: 'مصيدة الفئران', en: 'The mousetrap' },
    {
      fr: 'Une petite pression déclenche le piège, qui reste fermé tout seul. Pour le réarmer, il faut intervenir à la main.',
      ar: 'ضغطة صغيرة تُطلق المصيدة التي تبقى مغلقة وحدها. ولإعادة تسليحها لا بدّ من التدخّل يدوياً.',
      en: 'A light touch springs the trap, which then stays shut on its own. Resetting it takes a deliberate action.',
    }
  ),
  c(
    'thy-crowbar',
    1,
    'Crowbar Over-Voltage Protection',
    { fr: 'Protection « crowbar » contre les surtensions', ar: 'حماية « crowbar » من الجهد الزائد', en: 'Crowbar Over-Voltage Protection' },
    'power',
    ['SCR', 'Zener', 'Fusible'],
    '12 V',
    ['BT151', 'Zener 13 V', 'Fusible 2 A', '100 Ω'],
    {
      fr: 'Si l’alimentation dépasse $13\\,\\text{V}$, la Zener conduit et amorce le SCR, qui court-circuite la ligne : plus de $20\\,\\text{A}$ font fondre le fusible en quelques millisecondes et le circuit protégé ne voit jamais la surtension.',
      ar: 'إذا تجاوزت التغذية $13\\,\\text{V}$ يوصل الزينر ويقدح SCR الذي يقصّر الخط: أكثر من $20\\,\\text{A}$ تُذيب المنصهر في بضعة ميلي ثوانٍ ولا ترى الدارة المحمية الجهد الزائد أبداً.',
      en: 'If the supply exceeds $13\\,\\text{V}$, the Zener conducts and fires the SCR, which shorts the line: over $20\\,\\text{A}$ blow the fuse within milliseconds and the protected circuit never sees the over-voltage.',
    },
    { fr: 'La barre à mine dans les rails', ar: 'العتلة على السكّة', en: 'The crowbar on the rails' },
    {
      fr: 'Plutôt que de freiner un train trop rapide, on court-circuite la voie : le disjoncteur saute et tout s’arrête net. Brutal mais sûr.',
      ar: 'بدلاً من كبح قطار سريع جداً نقصّر السكّة: يفصل القاطع ويتوقّف كل شيء فوراً. أسلوب عنيف لكنه آمن.',
      en: 'Rather than braking a runaway train, you short the track: the breaker trips and everything stops at once. Brutal but safe.',
    }
  ),
  c(
    'thy-half-heat',
    3,
    'Half-Power Heater Setting',
    { fr: 'Position « demi-chauffe » d’un sèche-cheveux', ar: 'وضع « نصف التسخين » لمجفّف الشعر', en: 'Hair-Dryer Half-Heat Setting' },
    'power',
    ['SCR', 'Simple alternance'],
    '230 V~',
    ['BT151-650', 'Résistance 1 200 W'],
    {
      fr: 'Un SCR amorcé dès le début de chaque alternance positive ($\\alpha = 0$) ne laisse passer qu’une demi-onde : $600\\,\\text{W}$ au lieu de $1\\,200\\,\\text{W}$. En retardant l’amorçage, on descend encore.',
      ar: 'SCR مقدوح منذ بداية كل نصف موجب ($\\alpha = 0$) لا يمرّر إلا نصف موجة: $600\\,\\text{W}$ بدلاً من $1\\,200\\,\\text{W}$. وبتأخير القدح ننزل أكثر.',
      en: 'An SCR fired at the start of every positive half-cycle ($\\alpha = 0$) passes only half the wave: $600\\,\\text{W}$ instead of $1\\,200\\,\\text{W}$. Delaying the firing lowers it further.',
    },
    { fr: 'Le clapet anti-retour', ar: 'صمّام عدم الرجوع', en: 'The check valve' },
    {
      fr: 'Le flux qui va et vient ne passe que dans un sens : la moitié du travail seulement arrive au radiateur.',
      ar: 'التدفّق الذي يذهب ويعود لا يمرّ إلا في اتجاه واحد: لا يصل إلى المسخّن إلا نصف العمل.',
      en: 'The back-and-forth flow passes one way only: only half the work reaches the heater.',
    }
  ),
  c(
    'thy-diac-pulse',
    4,
    'DIAC Pulse Generator',
    { fr: 'Générateur d’impulsions à DIAC', ar: 'مولّد نبضات بـ DIAC', en: 'DIAC Pulse Generator' },
    'testers',
    ['DIAC', 'DB3', 'Relaxation'],
    '60 V',
    ['DB3', '100 kΩ', '100 nF', '47 Ω'],
    {
      fr: 'Le condensateur se charge jusqu’à $32\\,\\text{V}$, le DB3 bascule et vide $15\\,\\mu\\text{J}$ en une impulsion brève, environ $600$ fois par seconde : la source de déclenchement typique d’un TRIAC.',
      ar: 'يُشحن المكثّف حتى $32\\,\\text{V}$ فينقلب DB3 ويفرغ $15\\,\\mu\\text{J}$ في نبضة قصيرة، نحو $600$ مرة في الثانية: إنه مصدر القدح النموذجي لـ TRIAC.',
      en: 'The capacitor charges to $32\\,\\text{V}$, the DB3 switches and dumps $15\\,\\mu\\text{J}$ in a short pulse, about $600$ times per second: the typical trigger source for a TRIAC.',
    },
    { fr: 'Le seau basculant', ar: 'الدلو القلّاب', en: 'The tipping bucket' },
    {
      fr: 'Un filet d’eau remplit un seau qui bascule d’un coup quand il est plein, puis se redresse et recommence.',
      ar: 'خيط من الماء يملأ دلواً ينقلب دفعة واحدة حين يمتلئ ثم يستقيم ويعيد الكرّة.',
      en: 'A trickle fills a bucket that tips over all at once when full, then rights itself and starts again.',
    }
  ),
  c(
    'thy-sidac-igniter',
    4,
    'SIDAC Igniter',
    { fr: 'Allumeur à SIDAC (lampe à décharge, brûleur)', ar: 'مُشعل بـ SIDAC (مصباح تفريغ، موقد)', en: 'SIDAC Igniter (Discharge Lamp, Burner)' },
    'power',
    ['SIDAC', 'K1200', 'Relaxation'],
    '200 V=',
    ['K1200', '100 kΩ', '1 µF 250 V', 'Transfo d’allumage'],
    {
      fr: 'Le SIDAC ne bascule qu’à $120\\,\\text{V}$ puis retombe à $1\\,\\text{V}$ : il vide presque tout le condensateur ($7\\,\\text{mJ}$) dans un transformateur élévateur qui produit l’étincelle, une dizaine de fois par seconde.',
      ar: 'لا ينقلب SIDAC إلا عند $120\\,\\text{V}$ ثم ينخفض إلى $1\\,\\text{V}$: فيفرغ المكثّف كلّه تقريباً ($7\\,\\text{mJ}$) في محوّل رافع يولّد الشرارة، نحو عشر مرات في الثانية.',
      en: 'The SIDAC switches only at $120\\,\\text{V}$ then drops to $1\\,\\text{V}$: it empties almost all the capacitor ($7\\,\\text{mJ}$) into a step-up transformer that makes the spark, about ten times per second.',
    },
    { fr: 'La chasse d’eau', ar: 'سيفون المرحاض', en: 'The flush tank' },
    {
      fr: 'Le réservoir se remplit lentement puis se vide entièrement d’un coup : un gros volume libéré en peu de temps.',
      ar: 'يمتلئ الخزّان ببطء ثم يفرغ كلّه دفعة واحدة: حجم كبير يُحرَّر في وقت قصير.',
      en: 'The tank fills slowly then empties completely at once: a large volume released in a short time.',
    }
  ),
  c(
    'thy-mcu-gate',
    5,
    'TRIAC Driven by a Microcontroller',
    { fr: 'TRIAC piloté par un microcontrôleur (gâchette négative)', ar: 'TRIAC يقوده متحكّم دقيق (بوابة سالبة)', en: 'TRIAC Driven by a Microcontroller (Negative Gate)' },
    'basics',
    ['TRIAC', 'BT136', 'Q2/Q3'],
    '5 V / 12 V',
    ['BT136-600', '330 Ω', 'Lampe 12 V'],
    {
      fr: 'La broche du microcontrôleur **absorbe** le courant de gâchette : la gâchette est toujours négative par rapport à MT1, on travaille en Q2 et Q3, les deux quadrants sensibles, quelle que soit la polarité de MT2.',
      ar: 'منفذ المتحكّم **يمتصّ** تيار البوابة: تكون البوابة دائماً سالبة بالنسبة إلى MT1 فنعمل في Q2 و Q3، وهما الربعان الحسّاسان، مهما كانت قطبية MT2.',
      en: 'The microcontroller pin **sinks** the gate current: the gate is always negative with respect to MT1, so we work in Q2 and Q3, the two sensitive quadrants, whatever the polarity of MT2.',
    },
    { fr: 'Tirer plutôt que pousser', ar: 'السحب بدل الدفع', en: 'Pull rather than push' },
    {
      fr: 'Le verrou s’ouvre aussi bien en tirant qu’en poussant, mais tirer marche dans les deux sens du flux : on choisit le geste qui fonctionne toujours.',
      ar: 'ينفتح المزلاج بالسحب أو بالدفع، لكن السحب يصلح في اتجاهي التدفّق: نختار الحركة التي تنجح دائماً.',
      en: 'The latch opens by pulling or pushing, but pulling works for both flow directions: pick the move that always works.',
    }
  ),
  c(
    'thy-lamp-dimmer',
    6,
    'Incandescent Lamp Dimmer',
    { fr: 'Variateur de lampe 230 V', ar: 'مُخفِّت مصباح 230 V', en: '230 V Lamp Dimmer' },
    'power',
    ['TRIAC', 'DIAC', 'RC'],
    '230 V~',
    ['BT136-600', 'DB3', '220 kΩ lin.', '100 nF X2', 'Lampe 60 W'],
    {
      fr: 'Le potentiomètre règle le retard du condensateur ; quand il atteint $32\\,\\text{V}$, le DIAC amorce le TRIAC. À $100\\,\\text{k}\\Omega$ : $\\alpha \\approx 91°$ et la lampe reçoit environ $29\\,\\text{W}$.',
      ar: 'تضبط المقاومة المتغيّرة تأخّر المكثّف؛ وحين يبلغ $32\\,\\text{V}$ يقدح DIAC الـ TRIAC. عند $100\\,\\text{k}\\Omega$: $\\alpha \\approx 91°$ ويتلقّى المصباح نحو $29\\,\\text{W}$.',
      en: 'The pot sets the capacitor’s lag; when it reaches $32\\,\\text{V}$, the DIAC fires the TRIAC. At $100\\,\\text{k}\\Omega$: $\\alpha \\approx 91°$ and the lamp gets about $29\\,\\text{W}$.',
    },
    { fr: 'L’écluse qu’on ouvre en retard', ar: 'الهويس الذي يُفتح متأخّراً', en: 'The lock opened late' },
    {
      fr: 'À chaque marée, on attend un moment avant d’ouvrir l’écluse : plus on attend, moins d’eau passe avant la marée suivante.',
      ar: 'مع كل مدّ ننتظر لحظة قبل فتح الهويس: كلّما انتظرنا أكثر مرّ ماء أقلّ قبل المدّ التالي.',
      en: 'At every tide you wait a while before opening the lock: the longer you wait, the less water passes before the next tide.',
    }
  ),
  c(
    'thy-halogen',
    7,
    'Halogen Soft Start',
    { fr: 'Allumage progressif d’un projecteur halogène', ar: 'إشعال تدريجي لكشّاف هالوجين', en: 'Halogen Floodlight Soft Start' },
    'leds',
    ['TRIAC', 'Angle de phase', 'µC'],
    '230 V~',
    ['BTA16-600', 'MOC3052', 'Projecteur 500 W'],
    {
      fr: 'Un filament froid a une résistance dix fois plus faible : un démarrage brutal crée une pointe de courant. Le microcontrôleur part de $\\alpha = 120°$ (environ $20\\,\\%$ de la puissance) puis réduit $\\alpha$ en une seconde.',
      ar: 'للفتيل البارد مقاومة أضعف بعشر مرات: الإشعال المفاجئ يولّد ذروة تيار. يبدأ المتحكّم من $\\alpha = 120°$ (نحو $20\\,\\%$ من القدرة) ثم يقلّص $\\alpha$ خلال ثانية.',
      en: 'A cold filament has ten times less resistance: a hard start creates a current spike. The microcontroller starts at $\\alpha = 120°$ (about $20\\,\\%$ of the power) then reduces $\\alpha$ over one second.',
    },
    { fr: 'Ouvrir la vanne doucement', ar: 'فتح الصمّام بلطف', en: 'Opening the valve gently' },
    {
      fr: 'On ouvre progressivement une vanne sur une conduite froide pour éviter le coup de bélier.',
      ar: 'نفتح صمّاماً على قناة باردة تدريجياً لتفادي المطرقة المائية.',
      en: 'You open a valve on a cold pipe gradually to avoid water hammer.',
    }
  ),
  c(
    'thy-fan',
    8,
    'Fan Speed Control',
    { fr: 'Variateur de vitesse de ventilateur', ar: 'مغيّر سرعة المروحة', en: 'Fan Speed Controller' },
    'power',
    ['TRIAC', 'Charge inductive', 'Snubber'],
    '230 V~',
    ['BT136-600', 'Snubber 100 Ω + 100 nF X2', 'Moteur de ventilateur'],
    {
      fr: 'Le moteur est une charge inductive : le courant s’annule en retard sur la tension. Le snubber RC ralentit la remontée de tension aux bornes du TRIAC pour qu’il se bloque à chaque alternance.',
      ar: 'المحرّك حمل حثّي: ينعدم التيار متأخّراً عن الجهد. يبطّئ snubber RC صعود الجهد بين طرفي TRIAC حتى ينحجب في كل نصف موجة.',
      en: 'The motor is an inductive load: the current reaches zero later than the voltage. The RC snubber slows the voltage rise across the TRIAC so that it blocks every half-cycle.',
    },
    { fr: 'L’amortisseur de porte', ar: 'مخمّد الباب', en: 'The door damper' },
    {
      fr: 'Sans amortisseur, la porte claque et rebondit ; avec, elle se referme posément. Le snubber évite que la tension « claque » sur le TRIAC.',
      ar: 'دون مخمّد يُصفق الباب ويرتدّ؛ ومعه ينغلق بهدوء. يمنع الـ snubber الجهد من « الصفق » على TRIAC.',
      en: 'Without a damper the door slams and bounces; with one, it closes calmly. The snubber stops the voltage from “slamming” onto the TRIAC.',
    }
  ),
  c(
    'thy-heater-burst',
    9,
    'Burst-Fired Heater Thermostat',
    { fr: 'Thermostat de radiateur à train d’ondes', ar: 'منظّم حرارة مدفأة بقطار موجات', en: 'Burst-Fired Heater Thermostat' },
    'power',
    ['TRIAC', 'MOC3063', 'Zéro de tension'],
    '230 V~ / 5 V',
    ['BTA16-600', 'MOC3063', '330 Ω', '360 Ω', 'Radiateur 2 kW'],
    {
      fr: 'Le microcontrôleur laisse passer $3$ périodes sur $10$ : $600\\,\\text{W}$ en moyenne. L’optotriac à détection de zéro ne commute qu’au passage par zéro de la tension, sans parasites.',
      ar: 'يمرّر المتحكّم $3$ أدوار من كل $10$: $600\\,\\text{W}$ في المتوسط. والمقرنة الضوئية بكاشف الصفر لا تبدّل إلا عند مرور الجهد بالصفر، دون تشويش.',
      en: 'The microcontroller lets $3$ cycles out of $10$ through: $600\\,\\text{W}$ on average. The zero-cross optotriac switches only at the voltage zero, with no interference.',
    },
    { fr: 'Le robinet ouvert par intermittence', ar: 'الصنبور المفتوح بشكل متقطّع', en: 'The tap opened in bursts' },
    {
      fr: 'Plutôt que d’ouvrir le robinet à moitié, on l’ouvre en grand trois secondes sur dix : le seau se remplit au même rythme moyen.',
      ar: 'بدلاً من فتح الصنبور إلى النصف نفتحه كلياً ثلاث ثوانٍ من كل عشر: يمتلئ الدلو بالإيقاع المتوسط نفسه.',
      en: 'Instead of opening the tap halfway, open it fully three seconds out of ten: the bucket fills at the same average rate.',
    }
  ),
  c(
    'thy-ssr',
    9,
    'Solid-State Relay',
    { fr: 'Relais statique (SSR)', ar: 'مرحّل الحالة الصلبة (SSR)', en: 'Solid-State Relay (SSR)' },
    'basics',
    ['SSR', 'Optotriac', 'TRIAC'],
    '230 V~ / 5 V',
    ['MOC3063', 'BTA16-600', 'Snubber', 'Charge 1 kW'],
    {
      fr: 'Optotriac + TRIAC + snubber dans un boîtier : un relais sans contact mobile, silencieux, sans usure ni étincelle. Il chauffe en revanche (environ $1\\,\\text{W}$ par ampère) et ne coupe jamais à $100\\,\\%$ (courant de fuite du snubber).',
      ar: 'مقرنة ضوئية + TRIAC + snubber في علبة واحدة: مرحّل دون تماسّ متحرّك، صامت، بلا تآكل ولا شرارة. لكنه يسخن (نحو $1\\,\\text{W}$ لكل أمبير) ولا يقطع بنسبة $100\\,\\%$ أبداً (تيار تسرّب الـ snubber).',
      en: 'Optotriac + TRIAC + snubber in one package: a relay with no moving contact, silent, no wear, no spark. It does heat up (about $1\\,\\text{W}$ per amp) and never cuts $100\\,\\%$ (snubber leakage).',
    },
    { fr: 'La vanne télécommandée', ar: 'الصمّام عن بُعد', en: 'The remote-controlled valve' },
    {
      fr: 'Un faisceau lumineux commande la vanne à distance : aucun lien mécanique entre la commande et le gros débit.',
      ar: 'شعاع ضوئي يتحكّم في الصمّام عن بُعد: لا رابط ميكانيكي بين الأمر والتدفّق الكبير.',
      en: 'A light beam controls the valve remotely: no mechanical link between the command and the heavy flow.',
    }
  ),
  c(
    'thy-heatsink',
    10,
    '2 kW Water-Heater TRIAC and Heatsink',
    { fr: 'TRIAC de chauffe-eau 2 kW et son dissipateur', ar: 'TRIAC سخّان ماء 2 kW ومبدّده', en: '2 kW Water-Heater TRIAC and Heatsink' },
    'power',
    ['BTA16', 'Dissipateur', 'Thermique'],
    '230 V~',
    ['BTA16-600', 'Dissipateur 5 K/W', 'Graisse thermique'],
    {
      fr: '$8{,}7\\,\\text{A}$ efficaces font dissiper $8{,}5\\,\\text{W}$ au BTA16 : sans dissipateur, la jonction dépasserait $500\\,°\\text{C}$. Un dissipateur de $5\\,\\text{K/W}$ la maintient vers $97\\,°\\text{C}$ dans un coffret à $40\\,°\\text{C}$.',
      ar: '$8.7\\,\\text{A}$ فعّالة تجعل BTA16 يبدّد $8.5\\,\\text{W}$: دون مبدّد تتجاوز الوصلة $500\\,°\\text{C}$. ومبدّد $5\\,\\text{K/W}$ يبقيها نحو $97\\,°\\text{C}$ في علبة بـ $40\\,°\\text{C}$.',
      en: '$8.7\\,\\text{A}$ RMS make the BTA16 dissipate $8.5\\,\\text{W}$: without a heatsink the junction would exceed $500\\,°\\text{C}$. A $5\\,\\text{K/W}$ heatsink keeps it near $97\\,°\\text{C}$ in a $40\\,°\\text{C}$ enclosure.',
    },
    { fr: 'Le radiateur de voiture', ar: 'مشعّ السيارة', en: 'The car radiator' },
    {
      fr: 'Le moteur produit de la chaleur en continu ; sans radiateur pour la céder à l’air, il surchauffe en quelques minutes.',
      ar: 'ينتج المحرّك حرارة باستمرار؛ ودون مشعّ يسلّمها إلى الهواء يسخن أكثر من اللازم في دقائق.',
      en: 'The engine makes heat continuously; without a radiator to shed it to the air, it overheats within minutes.',
    }
  ),
];
