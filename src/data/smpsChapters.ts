import { BiText, ChapterDef } from '../types';
import { createDefaultSmpsParams, SmpsSimParams } from '../utils/smpsPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple. */
export function buildSmpsParams(chapterId: number, exampleId?: string): SmpsSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<SmpsSimParams>) => createDefaultSmpsParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      return ex === 'ov-universal' ? d(ex, { vac: 110, probe: 'sw' }) : d('ov-nominal', { probe: 'sw' });
    case 2:
      return ex === 'bus-c2-dry' ? d(ex, { probe: 'dc', fault: 'c2-dry' }) : d('bus-nominal', { probe: 'dc' });
    case 3:
      if (ex === 'rcc-no-start') return d(ex, { probe: 'sw', fault: 'r3-open' });
      if (ex === 'rcc-no-snubber') return d(ex, { probe: 'sw', fault: 'snubber-open' });
      return d('rcc-switch', { probe: 'sw' });
    case 4:
      if (ex === 'fly-cross') return d(ex, { probe: 'sec', i2: 0.2, i1: 0.3 });
      if (ex === 'fly-esr') return d(ex, { probe: 'out', fault: 'c7-esr' });
      if (ex === 'fly-d8') return d(ex, { probe: 'sec', fault: 'd8-short' });
      return d('fly-energy', { probe: 'pri' });
    case 5:
      if (ex === 'fb-trim') return d(ex, { probe: 'fb', r8: 6.8e3 });
      if (ex === 'fb-opto') return d(ex, { probe: 'out', fault: 'opto-open' });
      if (ex === 'fb-c5') return d(ex, { probe: 'fb', fault: 'c5-open' });
      return d('fb-step', { probe: 'fb' });
    default:
      return d('ov-nominal', {});
  }
}

export const SMPS_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'smps-overview',
    pageRef: 'Cas 1 · Vue d’ensemble',
    title: t('Pourquoi découper ? Vue d’ensemble d’une alimentation flyback', 'لماذا نقطّع؟ نظرة عامة على تغذية flyback', 'Why Chop? Overview of a Flyback Power Supply'),
    subtitle: t(
      'Un chargeur de téléphone transforme le $230\\,\\text{V}$ du secteur en $5\\,\\text{V}$ isolés. Au lieu d’un gros transformateur à $50\\,\\text{Hz}$, il **redresse**, puis **découpe** à des dizaines de kHz à travers un petit transformateur, et **régule** grâce à une boucle optique.',
      'يحوّل شاحن الهاتف $230\\,\\text{V}$ من الشبكة إلى $5\\,\\text{V}$ معزولة. بدل محوّل كبير بتردد $50\\,\\text{Hz}$، **يقوّم** ثم **يقطّع** بعشرات kHz عبر محوّل صغير، و**ينظّم** بفضل حلقة ضوئية.',
      'A phone charger turns the $230\\,\\text{V}$ mains into an isolated $5\\,\\text{V}$. Instead of a bulky $50\\,\\text{Hz}$ transformer, it **rectifies**, then **chops** at tens of kHz through a small transformer, and **regulates** through an optical loop.'
    ),
    analogyTitle: t('L’écluse', 'الهويس', 'The Canal Lock'),
    analogyText: t(
      'Pour faire descendre un bateau d’un canal haut vers un canal bas, on ne vide pas le canal : on utilise une **écluse**.\n\n- On remplit le sas (T2 fermé : l’énergie entre dans TR1).\n- On ferme la porte amont, on ouvre la porte aval (T2 ouvert : l’énergie sort au secondaire).\n- Le gardien regarde le niveau en aval et décide de la taille de la prochaine éclusée (le feedback).\n\nLes deux canaux ne se touchent jamais : c’est l’**isolation**.',
      'لإنزال قارب من قناة عالية إلى قناة منخفضة لا نفرغ القناة: نستعمل **هويساً**.\n\n- نملأ الحوض (T2 مغلق: تدخل الطاقة إلى TR1).\n- نغلق الباب العلوي ونفتح السفلي (T2 مفتوح: تخرج الطاقة إلى الثانوي).\n- يراقب الحارس المستوى في الأسفل ويقرّر حجم الدفعة التالية (التغذية الراجعة).\n\nالقناتان لا تتلامسان أبداً: هذا هو **العزل**.',
      'To lower a boat from a high canal to a low one, you do not drain the canal: you use a **lock**.\n\n- Fill the chamber (T2 closed: energy enters TR1).\n- Close the upper gate, open the lower one (T2 open: energy leaves on the secondary).\n- The keeper watches the downstream level and decides the size of the next lockful (the feedback).\n\nThe two canals never touch: that is **isolation**.'
    ),
    theory: [
      {
        fr: "### Quatre blocs, deux mondes\nCe cas pratique suit une vraie carte : un flyback **RCC** (*Ringing Choke Converter*) à deux sorties, $5\\,\\text{V}$ régulée (OUT_2) et $\\approx 12\\,\\text{V}$ (OUT_1).\n\n1. **Côté secteur (HV)** : fusible F1, pont D1–D4, réservoir C2 : on obtient $\\approx 320\\,\\text{V}$ continus.\n2. **Découpage** : T2 hache ce rail ; R3/R4 le démarrent, l’enroulement auxiliaire l’entretient.\n3. **Transformateur TR1** : stocke l’énergie puis la rend au secondaire, à travers une barrière d’isolation.\n4. **Sorties + feedback** : D7/D8, C6/C7, puis TL431 + optocoupleur qui ordonnent à T1 de freiner T2.\n\n[Exemple : sur le banc, à $230\\,\\text{V}$ avec $5\\,\\text{V} \\times 1\\,\\text{A}$ et $12\\,\\text{V} \\times 0{,}1\\,\\text{A}$, la carte prend $7{,}9\\,\\text{W}$ et en rend $6{,}3\\,\\text{W}$ : $\\eta \\approx 79\\,\\%$.]\n\n[À retenir : redresser, découper, transformer, réguler.]",
        ar: "### أربع كتل وعالَمان\nتتبع هذه الحالة التطبيقية بطاقة حقيقية: flyback من نوع **RCC** (*Ringing Choke Converter*) بمخرجين، $5\\,\\text{V}$ منظَّم (OUT_2) و$\\approx 12\\,\\text{V}$ (OUT_1).\n\n1. **جهة الشبكة (HV)**: المصهر F1 والجسر D1–D4 والخزّان C2: نحصل على $\\approx 320\\,\\text{V}$ مستمرة.\n2. **التقطيع**: يقطّع T2 هذا الخط؛ تُقلعه R3/R4 ويُديمه الملف المساعد.\n3. **المحوّل TR1**: يخزّن الطاقة ثم يعيدها إلى الثانوي عبر حاجز عزل.\n4. **المخارج والتغذية الراجعة**: D7/D8 وC6/C7، ثم TL431 والمقرنة الضوئية اللذان يأمران T1 بكبح T2.\n\n[مثال : على المنصّة، عند $230\\,\\text{V}$ مع $5\\,\\text{V} \\times 1\\,\\text{A}$ و$12\\,\\text{V} \\times 0.1\\,\\text{A}$ تأخذ البطاقة $7.9\\,\\text{W}$ وتعطي $6.3\\,\\text{W}$: $\\eta \\approx 79\\,\\%$.]\n\n[للتذكّر : تقويم، تقطيع، تحويل، تنظيم.]",
        en: "### Four blocks, two worlds\nThis practical case follows a real board: a two-output **RCC** (*Ringing Choke Converter*) flyback, a regulated $5\\,\\text{V}$ (OUT_2) and $\\approx 12\\,\\text{V}$ (OUT_1).\n\n1. **Mains side (HV)**: fuse F1, bridge D1–D4, reservoir C2: about $320\\,\\text{V}$ DC.\n2. **Switching**: T2 chops this rail; R3/R4 start it, the auxiliary winding keeps it going.\n3. **Transformer TR1**: stores energy then hands it to the secondary, across an isolation barrier.\n4. **Outputs + feedback**: D7/D8, C6/C7, then a TL431 + optocoupler telling T1 to brake T2.\n\n[Example : on the bench, at $230\\,\\text{V}$ with $5\\,\\text{V} \\times 1\\,\\text{A}$ and $12\\,\\text{V} \\times 0.1\\,\\text{A}$, the board draws $7.9\\,\\text{W}$ and delivers $6.3\\,\\text{W}$: $\\eta \\approx 79\\,\\%$.]\n\n[Key point : rectify, chop, transform, regulate.]",
      },
      {
        fr: "### Pourquoi découper à haute fréquence ?\n- **Taille** : un transformateur doit, à chaque période, encaisser $V \\cdot t$ sans saturer. À $60\\,\\text{kHz}$ la période est $1\\,200$ fois plus courte qu’à $50\\,\\text{Hz}$ : un noyau de ferrite de quelques grammes suffit.\n- **Rendement** : T2 est soit **saturé** ($V \\approx 0$), soit **bloqué** ($I \\approx 0$). Il ne dissipe presque rien, contrairement à un régulateur linéaire qui « brûle » la différence de tension.\n- **Régulation** : on règle l’énergie envoyée à chaque cycle en coupant T2 plus ou moins tôt.\n\n[Exemple : un régulateur linéaire qui sort $5\\,\\text{V}$ depuis $9\\,\\text{V}$ a au mieux $\\eta = 5/9 = 56\\,\\%$ ; le flyback du banc atteint $79\\,\\%$.]\n\n[À retenir : fréquence élevée = petit transformateur ; commutation franche = peu de pertes.]",
        ar: "### لماذا نقطّع بتردد عالٍ؟\n- **الحجم**: يجب على المحوّل أن يتحمّل في كل دور $V \\cdot t$ دون تشبّع. عند $60\\,\\text{kHz}$ يكون الدور أقصر بـ $1\\,200$ مرة منه عند $50\\,\\text{Hz}$: تكفي نواة فيريت ببضعة غرامات.\n- **المردود**: يكون T2 إما **مشبَّعاً** ($V \\approx 0$) أو **محجوباً** ($I \\approx 0$). لا يبدّد شيئاً تقريباً، بخلاف المنظّم الخطي الذي «يحرق» فرق الجهد.\n- **التنظيم**: نضبط الطاقة المرسلة في كل دورة بقطع T2 أبكر أو أبطأ.\n\n[مثال : منظّم خطي يُخرج $5\\,\\text{V}$ من $9\\,\\text{V}$ لا يتجاوز $\\eta = 5/9 = 56\\,\\%$؛ بينما يبلغ flyback المنصّة $79\\,\\%$.]\n\n[للتذكّر : تردد عالٍ = محوّل صغير؛ تبديل حاسم = ضياعات قليلة.]",
        en: "### Why chop at high frequency?\n- **Size**: each period, a transformer must absorb $V \\cdot t$ without saturating. At $60\\,\\text{kHz}$ the period is $1{,}200$ times shorter than at $50\\,\\text{Hz}$: a few grams of ferrite are enough.\n- **Efficiency**: T2 is either **saturated** ($V \\approx 0$) or **off** ($I \\approx 0$). It dissipates almost nothing, unlike a linear regulator that “burns” the voltage difference.\n- **Regulation**: the energy sent each cycle is set by cutting T2 earlier or later.\n\n[Example : a linear regulator making $5\\,\\text{V}$ from $9\\,\\text{V}$ reaches at best $\\eta = 5/9 = 56\\,\\%$; the bench flyback reaches $79\\,\\%$.]\n\n[Key point : high frequency = small transformer; hard switching = low losses.]",
      },
      {
        fr: "### Linéaire ou découpage : le bilan\n| | Linéaire (transfo 50 Hz) | Découpage (flyback) |\n|---|---|---|\n| Rendement | 30 à 60 % | 75 à 90 % |\n| Taille / poids | gros, lourd | petit, léger |\n| Bruit | très faible | parasites HF à filtrer |\n| Complexité | simple | plus de composants |\n\n[À retenir : **DANGER** côté primaire. C2 reste chargé à $\\approx 320\\,\\text{V}$ longtemps après débranchement : le décharger (résistance $\\approx 2{,}2\\,\\text{k}\\Omega / 5\\,\\text{W}$) avant toute mesure.]",
        ar: "### خطي أم تقطيع: الحصيلة\n| | خطي (محوّل 50 Hz) | تقطيع (flyback) |\n|---|---|---|\n| المردود | 30 إلى 60 % | 75 إلى 90 % |\n| الحجم / الوزن | كبير وثقيل | صغير وخفيف |\n| الضجيج | ضعيف جداً | تشويش عالي التردد يجب ترشيحه |\n| التعقيد | بسيط | مكوّنات أكثر |\n\n[للتذكّر : **خطر** في جهة الابتدائي. يبقى C2 مشحوناً بنحو $320\\,\\text{V}$ مدة طويلة بعد الفصل: فرّغه (مقاومة $\\approx 2.2\\,\\text{k}\\Omega / 5\\,\\text{W}$) قبل أي قياس.]",
        en: "### Linear or switching: the balance sheet\n| | Linear (50 Hz transformer) | Switching (flyback) |\n|---|---|---|\n| Efficiency | 30 to 60 % | 75 to 90 % |\n| Size / weight | big, heavy | small, light |\n| Noise | very low | HF noise to filter |\n| Complexity | simple | more parts |\n\n[Key point : **DANGER** on the primary side. C2 stays charged at $\\approx 320\\,\\text{V}$ long after unplugging: discharge it (a $\\approx 2.2\\,\\text{k}\\Omega / 5\\,\\text{W}$ resistor) before any measurement.]",
      },
    ],
    formula: '$\\eta = \\dfrac{P_{out}}{P_{in}} \\quad \\cdot \\quad P_{out} = V_{OUT2} I_2 + V_{OUT1} I_1$',
    formulaVars: [
      { symbol: '$P_{in}$', meaning: t('Puissance prise au secteur', 'القدرة المأخوذة من الشبكة', 'Power drawn from the mains'), unit: '$\\text{W}$' },
      { symbol: '$P_{out}$', meaning: t('Puissance rendue aux sorties', 'القدرة المسلَّمة للمخارج', 'Power delivered to the outputs'), unit: '$\\text{W}$' },
      { symbol: '$\\eta$', meaning: t('Rendement', 'المردود', 'Efficiency'), unit: '$\\%$' },
    ],
    examples: [
      {
        id: 'ov-nominal',
        pageRef: 'Ex. 1.1',
        title: t('Le bloc au travail, à 230 V', 'الكتلة وهي تعمل عند 230 V', 'The Unit at Work, at 230 V'),
        summary: t(
          '$5\\,\\text{V}/1\\,\\text{A}$ et $12\\,\\text{V}/0{,}1\\,\\text{A}$ : T2 découpe à $\\approx 61\\,\\text{kHz}$ avec un rapport cyclique de $20\\,\\%$, $\\eta \\approx 79\\,\\%$.',
          '$5\\,\\text{V}/1\\,\\text{A}$ و$12\\,\\text{V}/0.1\\,\\text{A}$: يقطّع T2 بنحو $61\\,\\text{kHz}$ بنسبة دورة $20\\,\\%$ و$\\eta \\approx 79\\,\\%$.',
          '$5\\,\\text{V}/1\\,\\text{A}$ and $12\\,\\text{V}/0.1\\,\\text{A}$: T2 chops at $\\approx 61\\,\\text{kHz}$ with a $20\\,\\%$ duty cycle, $\\eta \\approx 79\\,\\%$.'
        ),
        howItWorks: t(
          '1. Rail C2 : $\\approx 318\\,\\text{V}$.\n2. T2 conduit $3{,}2\\,\\mu\\text{s}$ : le courant monte jusqu’à $I_p = 0{,}26\\,\\text{A}$.\n3. T2 s’ouvre : TR1 se vide dans les sorties pendant $12{,}5\\,\\mu\\text{s}$.\n4. Le collecteur monte à $\\approx 505\\,\\text{V}$, sous les $700\\,\\text{V}$ du MJE13003.\n\nChangez de point de mesure pour suivre l’énergie de l’entrée à la sortie.',
          '1. خط C2: $\\approx 318\\,\\text{V}$.\n2. يوصل T2 مدة $3.2\\,\\mu\\text{s}$: يصعد التيار حتى $I_p = 0.26\\,\\text{A}$.\n3. ينفتح T2: يفرغ TR1 في المخارج مدة $12.5\\,\\mu\\text{s}$.\n4. يصعد المجمّع إلى $\\approx 505\\,\\text{V}$، تحت $700\\,\\text{V}$ لـ MJE13003.\n\nغيّر نقطة القياس لتتبّع الطاقة من المدخل إلى المخرج.',
          '1. C2 rail: $\\approx 318\\,\\text{V}$.\n2. T2 conducts for $3.2\\,\\mu\\text{s}$: the current ramps to $I_p = 0.26\\,\\text{A}$.\n3. T2 opens: TR1 empties into the outputs for $12.5\\,\\mu\\text{s}$.\n4. The collector rises to $\\approx 505\\,\\text{V}$, below the MJE13003’s $700\\,\\text{V}$.\n\nChange the probe point to follow the energy from input to output.'
        ),
        components: ['230 V ~', 'MJE13003', 'TR1 4 mH', 'TL431', 'PC817'],
      },
      {
        id: 'ov-universal',
        pageRef: 'Ex. 1.2',
        title: t('Même bloc, secteur à 110 V', 'الكتلة نفسها، شبكة 110 V', 'Same Unit, 110 V Mains'),
        summary: t(
          'Le rail tombe à $\\approx 141\\,\\text{V}$ : T2 conduit plus longtemps ($D \\approx 36\\,\\%$) et la fréquence descend à $\\approx 40\\,\\text{kHz}$. OUT_2 reste à $5\\,\\text{V}$.',
          'ينخفض الخط إلى $\\approx 141\\,\\text{V}$: يوصل T2 مدة أطول ($D \\approx 36\\,\\%$) وينخفض التردد إلى $\\approx 40\\,\\text{kHz}$. ويبقى OUT_2 عند $5\\,\\text{V}$.',
          'The rail drops to $\\approx 141\\,\\text{V}$: T2 conducts longer ($D \\approx 36\\,\\%$) and the frequency falls to $\\approx 40\\,\\text{kHz}$. OUT_2 stays at $5\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Même énergie à fournir, mais moins de tension pour charger $L_p$ : $t_{on} = L_p I_p / V_{bus}$ s’allonge à $8{,}9\\,\\mu\\text{s}$.\n- $I_p$ monte à $0{,}31\\,\\text{A}$ : on se rapproche de la limite $I_{p,max} = 0{,}45\\,\\text{A}$.\n- Poussez OUT_2 à $2\\,\\text{A}$ et descendez à $85\\,\\text{V}$ : la carte passe en surcharge.',
          '- الطاقة المطلوبة نفسها لكن بجهد أقل لشحن $L_p$: يطول $t_{on} = L_p I_p / V_{bus}$ إلى $8.9\\,\\mu\\text{s}$.\n- يصعد $I_p$ إلى $0.31\\,\\text{A}$: نقترب من الحدّ $I_{p,max} = 0.45\\,\\text{A}$.\n- ارفع OUT_2 إلى $2\\,\\text{A}$ وانزل إلى $85\\,\\text{V}$: تدخل البطاقة في الحمل الزائد.',
          '- Same energy to deliver, but less voltage to charge $L_p$: $t_{on} = L_p I_p / V_{bus}$ stretches to $8.9\\,\\mu\\text{s}$.\n- $I_p$ rises to $0.31\\,\\text{A}$: closer to the $I_{p,max} = 0.45\\,\\text{A}$ limit.\n- Push OUT_2 to $2\\,\\text{A}$ and drop to $85\\,\\text{V}$: the board goes into overload.'
        ),
        components: ['110 V ~', 'MJE13003', 'TR1'],
      },
    ],
    prediction: {
      question: t(
        'Pourquoi le transformateur d’un chargeur à découpage est-il bien plus petit que celui d’une alimentation linéaire de même puissance ?',
        'لماذا يكون محوّل شاحن التقطيع أصغر بكثير من محوّل تغذية خطية بالقدرة نفسها؟',
        'Why is a switching charger’s transformer much smaller than a linear supply’s of the same power?'
      ),
      options: [
        t('Parce qu’il travaille à haute fréquence', 'لأنه يعمل بتردد عالٍ', 'Because it works at high frequency'),
        t('Parce que le courant est plus faible', 'لأن التيار أضعف', 'Because the current is lower'),
        t('Parce qu’il n’isole pas', 'لأنه لا يعزل', 'Because it does not isolate'),
      ],
      correctIndex: 0,
      explanation: t(
        '**La fréquence fait tout.** À chaque période le noyau doit encaisser $V \\cdot t$ ; avec une période $1\\,000$ fois plus courte, il faut $1\\,000$ fois moins de « spires × section ». L’isolation est conservée.',
        '**التردد هو كل شيء.** في كل دور يجب على النواة تحمّل $V \\cdot t$؛ ومع دور أقصر بـ $1\\,000$ مرة نحتاج «لفّات × مقطع» أقل بـ $1\\,000$ مرة. والعزل محفوظ.',
        '**Frequency does it all.** Each period the core must absorb $V \\cdot t$; with a period $1{,}000$ times shorter, it needs $1{,}000$ times fewer “turns × area”. Isolation is kept.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Commencez par la sécurité : faites repérer la frontière HV / LV sur le schéma et la carte, et la raison d’être de chaque composant qui la traverse (TR1, OK1).',
      '**نصيحة تربوية.** ابدأ بالسلامة: اطلب تحديد الحدّ HV / LV على المخطط والبطاقة، وسبب وجود كل مكوّن يعبره (TR1، OK1).',
      '**Teaching tip.** Start with safety: have students locate the HV / LV boundary on the schematic and board, and why each part that crosses it (TR1, OK1) is there.'
    ),
  },
  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'smps-mains',
    pageRef: 'Cas 2 · Côté secteur',
    title: t('Côté secteur : redresser et filtrer', 'جهة الشبكة: التقويم والترشيح', 'Mains Side: Rectify and Filter'),
    subtitle: t(
      'Le pont D1–D4 rend l’alternatif toujours positif ; C2 en fait un rail continu de $\\approx 320\\,\\text{V}$. Son ondulation dépend de la charge et de la capacité : $\\Delta V \\approx I / (2 f C)$.',
      'يجعل الجسر D1–D4 المتناوب موجباً دائماً؛ ويحوّله C2 إلى خط مستمر $\\approx 320\\,\\text{V}$. يتعلّق تموّجه بالحمل والسعة: $\\Delta V \\approx I / (2 f C)$.',
      'The D1–D4 bridge makes the AC always positive; C2 turns it into a $\\approx 320\\,\\text{V}$ DC rail. Its ripple depends on load and capacitance: $\\Delta V \\approx I / (2 f C)$.'
    ),
    analogyTitle: t('Le château d’eau', 'خزّان الماء العلوي', 'The Water Tower'),
    analogyText: t(
      'La pompe (le pont) ne remplit la cuve que par à-coups, 100 fois par seconde.\n\n- Entre deux coups de pompe, la ville (T2) continue de boire : le niveau baisse un peu.\n- Une grande cuve (gros C2) baisse peu ; une cuve percée (C2 asséché) se vide presque entièrement.',
      'لا تملأ المضخّة (الجسر) الخزّان إلا على دفعات، 100 مرة في الثانية.\n\n- بين دفعتين تواصل المدينة (T2) الشرب: ينخفض المستوى قليلاً.\n- الخزّان الكبير (C2 كبير) ينخفض قليلاً؛ والخزّان المثقوب (C2 جافّ) يفرغ تقريباً كلياً.',
      'The pump (the bridge) only fills the tank in bursts, 100 times a second.\n\n- Between strokes, the town (T2) keeps drinking: the level drops a little.\n- A big tank (large C2) barely drops; a leaky one (dried C2) almost empties.'
    ),
    theory: [
      {
        fr: "### Le pont de Graetz\nÀ chaque alternance, deux diodes en série conduisent : D1 + D4 quand la phase est positive, D2 + D3 sinon. La sortie est toujours positive, en « bosses » à $100\\,\\text{Hz}$.\n\n$V_{pk} = V_{AC} \\sqrt{2} - 2 V_F$\n\n[Exemple : $230 \\times 1{,}414 - 2 \\times 0{,}9 = 323\\,\\text{V}$. Chaque 1N4007 tient $1\\,000\\,\\text{V}$ en inverse.]\n\n[À retenir : deux chutes de diode, pas une.]",
        ar: "### جسر غريتز\nفي كل نصف موجة يوصل صمامان على التوالي: D1 + D4 حين تكون الطور موجبة، وD2 + D3 خلاف ذلك. المخرج موجب دائماً على شكل «حدبات» بتردد $100\\,\\text{Hz}$.\n\n$V_{pk} = V_{AC} \\sqrt{2} - 2 V_F$\n\n[مثال : $230 \\times 1.414 - 2 \\times 0.9 = 323\\,\\text{V}$. كل 1N4007 يتحمّل $1\\,000\\,\\text{V}$ عكسياً.]\n\n[للتذكّر : هبوطا صمامين لا واحد.]",
        en: "### The Graetz bridge\nOn each half-cycle, two diodes in series conduct: D1 + D4 when the line is positive, D2 + D3 otherwise. The output is always positive, in $100\\,\\text{Hz}$ “bumps”.\n\n$V_{pk} = V_{AC} \\sqrt{2} - 2 V_F$\n\n[Example : $230 \\times 1.414 - 2 \\times 0.9 = 323\\,\\text{V}$. Each 1N4007 withstands $1{,}000\\,\\text{V}$ in reverse.]\n\n[Key point : two diode drops, not one.]",
      },
      {
        fr: "### Le réservoir C2 et son ondulation\nC2 se charge au sommet de chaque bosse, puis fournit seul le courant moyen $I = P_{in} / V_{bus}$ jusqu’à la bosse suivante ($10\\,\\text{ms}$ plus tard).\n\n$\\Delta V \\approx \\dfrac{I}{2 f C_2}$\n\nLes diodes ne conduisent que pendant de courtes **pointes** près de la crête : le courant pris au secteur est très impulsionnel.\n\n[Exemple : $7{,}9\\,\\text{W}$ sous $318\\,\\text{V}$ : $I = 25\\,\\text{mA}$ ; avec $22\\,\\mu\\text{F}$, $\\Delta V = 0{,}025 / (100 \\times 22 \\cdot 10^{-6}) \\approx 11\\,\\text{V}$.]\n\n[À retenir : règle pratique en 230 V, environ $1$ à $2\\,\\mu\\text{F}$ par watt.]",
        ar: "### الخزّان C2 وتموّجه\nيشحن C2 عند قمة كل حدبة، ثم يقدّم وحده التيار المتوسط $I = P_{in} / V_{bus}$ حتى الحدبة التالية (بعد $10\\,\\text{ms}$).\n\n$\\Delta V \\approx \\dfrac{I}{2 f C_2}$\n\nلا توصل الصمامات إلا خلال **نبضات** قصيرة قرب القمة: التيار المأخوذ من الشبكة نبضي جداً.\n\n[مثال : $7.9\\,\\text{W}$ تحت $318\\,\\text{V}$: $I = 25\\,\\text{mA}$؛ ومع $22\\,\\mu\\text{F}$ يكون $\\Delta V = 0.025 / (100 \\times 22 \\cdot 10^{-6}) \\approx 11\\,\\text{V}$.]\n\n[للتذكّر : قاعدة عملية عند 230 V: نحو $1$ إلى $2\\,\\mu\\text{F}$ لكل واط.]",
        en: "### The C2 reservoir and its ripple\nC2 charges at the top of each bump, then alone supplies the average current $I = P_{in} / V_{bus}$ until the next bump ($10\\,\\text{ms}$ later).\n\n$\\Delta V \\approx \\dfrac{I}{2 f C_2}$\n\nThe diodes only conduct in short **spikes** near the peak: the current drawn from the mains is very pulsed.\n\n[Example : $7.9\\,\\text{W}$ at $318\\,\\text{V}$: $I = 25\\,\\text{mA}$; with $22\\,\\mu\\text{F}$, $\\Delta V = 0.025 / (100 \\times 22 \\cdot 10^{-6}) \\approx 11\\,\\text{V}$.]\n\n[Key point : rule of thumb at 230 V, about $1$ to $2\\,\\mu\\text{F}$ per watt.]",
      },
      {
        fr: "### Pannes typiques côté secteur\n- **F1 fondu** : cherchez la cause (pont en court-circuit, C2, T2) avant de le remplacer.\n- **C2 asséché** : sa capacité chute, le rail ondule fortement, T2 travaille plus dur dans les creux, ronflement en sortie à forte charge.\n- **Diode du pont ouverte** : redressement simple alternance, ondulation doublée.\n\n[Exemple : en mode diode, chaque diode du pont doit afficher $\\approx 0{,}5\\,\\text{V}$ en direct et OL en inverse ; $0\\,\\text{V}$ dans les deux sens = court-circuit.]\n\n[À retenir : mesures hors tension, C2 déchargé.]",
        ar: "### أعطال نموذجية في جهة الشبكة\n- **F1 محترق**: ابحث عن السبب (جسر في قصر، C2، T2) قبل استبداله.\n- **C2 جافّ**: تنخفض سعته ويتموّج الخط بقوة ويعمل T2 بجهد أكبر في القيعان، مع طنين في المخرج تحت حمل كبير.\n- **صمام جسر مفتوح**: تقويم نصف موجة وتموّج مضاعف.\n\n[مثال : في وضع الصمام يجب أن يعطي كل صمام في الجسر $\\approx 0.5\\,\\text{V}$ أمامياً وOL عكسياً؛ $0\\,\\text{V}$ في الاتجاهين = قصر.]\n\n[للتذكّر : القياسات دون جهد وC2 مفرَّغ.]",
        en: "### Typical mains-side faults\n- **F1 blown**: find the cause (shorted bridge, C2, T2) before replacing it.\n- **C2 dried out**: its capacitance drops, the rail ripples heavily, T2 works harder in the valleys, hum on the output at heavy load.\n- **Open bridge diode**: half-wave rectification, doubled ripple.\n\n[Example : in diode mode, each bridge diode should read $\\approx 0.5\\,\\text{V}$ forward and OL in reverse; $0\\,\\text{V}$ both ways = short.]\n\n[Key point : measure powered down, with C2 discharged.]",
      },
    ],
    formula: '$V_{pk} = V_{AC}\\sqrt{2} - 2V_F \\quad \\cdot \\quad \\Delta V \\approx \\dfrac{P_{in} / V_{bus}}{2 f C_2}$',
    formulaVars: [
      { symbol: '$V_{AC}$', meaning: t('Secteur efficace', 'الشبكة الفعّالة', 'RMS mains'), unit: '$\\text{V}$' },
      { symbol: '$V_F$', meaning: t('Chute d’une diode du pont', 'هبوط صمام الجسر', 'Bridge diode drop'), unit: '$\\approx 0{,}9\\,\\text{V}$' },
      { symbol: '$C_2$', meaning: t('Réservoir', 'الخزّان', 'Reservoir'), unit: '$\\mu\\text{F}$' },
      { symbol: '$f$', meaning: t('Fréquence secteur', 'تردد الشبكة', 'Mains frequency'), unit: '$50\\,\\text{Hz}$' },
    ],
    examples: [
      {
        id: 'bus-nominal',
        pageRef: 'Ex. 2.1',
        title: t('Un rail bien lisse', 'خط أملس', 'A Smooth Rail'),
        summary: t(
          'Avec $22\\,\\mu\\text{F}$ et $7{,}9\\,\\text{W}$, le rail oscille entre $312$ et $323\\,\\text{V}$. Le courant du pont arrive en courtes pointes.',
          'مع $22\\,\\mu\\text{F}$ و$7.9\\,\\text{W}$ يتذبذب الخط بين $312$ و$323\\,\\text{V}$. ويأتي تيار الجسر في نبضات قصيرة.',
          'With $22\\,\\mu\\text{F}$ and $7.9\\,\\text{W}$, the rail swings between $312$ and $323\\,\\text{V}$. The bridge current comes in short spikes.'
        ),
        howItWorks: t(
          '- Observez $v_{C2}$ et le courant de pont : les diodes ne conduisent qu’en haut de chaque bosse.\n- Divisez C2 par deux : l’ondulation double.\n- Montez la charge : $\\Delta V$ suit $P_{in}$.',
          '- راقب $v_{C2}$ وتيار الجسر: لا توصل الصمامات إلا في أعلى كل حدبة.\n- اقسم C2 على اثنين: يتضاعف التموّج.\n- ارفع الحمل: يتبع $\\Delta V$ القدرة $P_{in}$.',
          '- Watch $v_{C2}$ and the bridge current: the diodes only conduct at the top of each bump.\n- Halve C2: the ripple doubles.\n- Raise the load: $\\Delta V$ follows $P_{in}$.'
        ),
        components: ['1N4007 × 4', 'C2 22 µF / 400 V'],
      },
      {
        id: 'bus-c2-dry',
        pageRef: 'Ex. 2.2',
        title: t('Panne : C2 asséché', 'عطل: C2 جافّ', 'Fault: Dried-out C2'),
        summary: t(
          'C2 ne vaut plus que $8\\,\\%$ de sa valeur : le rail plonge à $\\approx 126\\,\\text{V}$ dans les creux, l’ondulation atteint $\\approx 200\\,\\text{V}$.',
          'لم يعد C2 يساوي إلا $8\\,\\%$ من قيمته: يهبط الخط إلى $\\approx 126\\,\\text{V}$ في القيعان ويبلغ التموّج $\\approx 200\\,\\text{V}$.',
          'C2 is down to $8\\,\\%$ of its value: the rail dips to $\\approx 126\\,\\text{V}$ in the valleys, the ripple reaches $\\approx 200\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- La régulation tient encore OUT_2 à faible charge : T2 allonge $t_{on}$ dans les creux.\n- Montez OUT_2 vers $1{,}8\\,\\text{A}$ : dans les creux, il faudrait plus que $I_{p,max}$, la sortie ronfle à $100\\,\\text{Hz}$.\n- Diagnostic : capacimètre ou ESR-mètre, C2 hors circuit.',
          '- ما زال التنظيم يُبقي OUT_2 تحت حمل ضعيف: يطيل T2 زمن $t_{on}$ في القيعان.\n- ارفع OUT_2 نحو $1.8\\,\\text{A}$: في القيعان يلزم أكثر من $I_{p,max}$ فيطنّ المخرج بـ $100\\,\\text{Hz}$.\n- التشخيص: مقياس سعة أو ESR، وC2 خارج الدارة.',
          '- Regulation still holds OUT_2 at light load: T2 stretches $t_{on}$ in the valleys.\n- Raise OUT_2 toward $1.8\\,\\text{A}$: in the valleys more than $I_{p,max}$ would be needed, the output hums at $100\\,\\text{Hz}$.\n- Diagnosis: capacitance or ESR meter, C2 out of circuit.'
        ),
        components: ['C2 asséché', '100 Hz'],
      },
    ],
    prediction: {
      question: t(
        'On double la puissance tirée sur les sorties sans toucher à C2. L’ondulation du rail…',
        'نضاعف القدرة المسحوبة من المخارج دون لمس C2. تموّج الخط…',
        'The power drawn from the outputs is doubled without touching C2. The rail ripple…'
      ),
      options: [
        t('reste la même', 'يبقى كما هو', 'stays the same'),
        t('double environ', 'يتضاعف تقريباً', 'roughly doubles'),
        t('est divisée par deux', 'ينقسم على اثنين', 'is halved'),
      ],
      correctIndex: 1,
      explanation: t(
        '**$\\Delta V \\approx I / (2fC)$ avec $I = P_{in}/V_{bus}$** : à C2 constant, l’ondulation est proportionnelle au courant tiré.',
        '**$\\Delta V \\approx I / (2fC)$ مع $I = P_{in}/V_{bus}$**: عند ثبات C2 يتناسب التموّج مع التيار المسحوب.',
        '**$\\Delta V \\approx I / (2fC)$ with $I = P_{in}/V_{bus}$**: with C2 fixed, the ripple is proportional to the current drawn.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Montrez sur l’oscillogramme que le courant de pont est une suite de pointes : c’est l’origine du mauvais facteur de puissance des petites alimentations.',
      '**نصيحة تربوية.** بيّن على المنحنى أن تيار الجسر سلسلة نبضات: هذا أصل معامل القدرة الضعيف في التغذيات الصغيرة.',
      '**Teaching tip.** Show on the trace that the bridge current is a train of spikes: this is why small supplies have a poor power factor.'
    ),
  },
  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'smps-rcc',
    pageRef: 'Cas 3 · Découpage RCC',
    title: t('Le découpage auto-oscillant (RCC)', 'التقطيع الذاتي الاهتزاز (RCC)', 'Self-Oscillating Switching (RCC)'),
    subtitle: t(
      'Pas de circuit intégré : R3/R4 démarrent T2, l’enroulement auxiliaire et R2/C3 l’entretiennent. T2 conduit tant que le courant monte, puis bascule ; le snubber R5/C4/D5 écrête le pic d’ouverture.',
      'لا دارة متكاملة: تُقلع R3/R4 الترانزستور T2، ويُديمه الملف المساعد مع R2/C3. يوصل T2 ما دام التيار يصعد ثم ينقلب؛ ويقصّ الـ snubber ‏R5/C4/D5 ذروة الانفتاح.',
      'No IC: R3/R4 start T2, the auxiliary winding and R2/C3 keep it going. T2 conducts while the current ramps, then flips; the R5/C4/D5 snubber clips the turn-off spike.'
    ),
    analogyTitle: t('La balançoire relancée', 'الأرجوحة المدفوعة', 'The Pushed Swing'),
    analogyText: t(
      'R3/R4 donnent la première poussée.\n\n- L’enroulement auxiliaire « sent » le mouvement et pousse à nouveau au bon moment (réaction positive) : la balançoire continue seule.\n- Le snubber, c’est le butoir en caoutchouc : il encaisse le choc en bout de course pour que rien ne casse.',
      'تعطي R3/R4 الدفعة الأولى.\n\n- «يحسّ» الملف المساعد بالحركة ويدفع مجدداً في اللحظة المناسبة (تغذية راجعة موجبة): تستمر الأرجوحة وحدها.\n- الـ snubber هو المصدّ المطاطي: يتلقّى الصدمة في نهاية الشوط كي لا ينكسر شيء.',
      'R3/R4 give the first push.\n\n- The auxiliary winding “feels” the motion and pushes again at the right moment (positive feedback): the swing keeps going alone.\n- The snubber is the rubber stop: it takes the hit at the end of travel so nothing breaks.'
    ),
    theory: [
      {
        fr: "### Démarrage puis auto-oscillation\n1. À la mise sous tension, R3 + R4 injectent quelques centaines de µA dans la base de T2 : il commence à conduire.\n2. Le courant monte dans le primaire ; l’enroulement auxiliaire voit une tension qui, via C3/R2, **renforce** le courant de base : T2 se sature franchement.\n3. Quand $I_C$ atteint $\\beta \\cdot I_B$ (ou quand T1 vole la base), T2 sort de saturation ; la tension auxiliaire s’inverse et le **bloque d’un coup**.\n4. TR1 se vide dans les sorties ; quand il est vide, la tension retombe, « sonne », et relance T2.\n\n[Exemple : sur le banc, $t_{on} = 3{,}2\\,\\mu\\text{s}$, $t_{off} = 12{,}5\\,\\mu\\text{s}$, $f \\approx 61\\,\\text{kHz}$.]\n\n[À retenir : T2 redémarre seulement quand TR1 est vide : c’est la conduction critique.]",
        ar: "### الإقلاع ثم الاهتزاز الذاتي\n1. عند التشغيل تحقن R3 + R4 بضع مئات µA في قاعدة T2: فيبدأ بالتوصيل.\n2. يصعد التيار في الابتدائي؛ ويرى الملف المساعد جهداً **يقوّي** تيار القاعدة عبر C3/R2: يتشبّع T2 بوضوح.\n3. حين يبلغ $I_C$ قيمة $\\beta \\cdot I_B$ (أو حين يسرق T1 القاعدة) يخرج T2 من التشبّع؛ وينعكس الجهد المساعد **فيحجبه دفعة واحدة**.\n4. يفرغ TR1 في المخارج؛ وحين يفرغ يهبط الجهد و«يرنّ» ثم يعيد إطلاق T2.\n\n[مثال : على المنصّة $t_{on} = 3.2\\,\\mu\\text{s}$ و$t_{off} = 12.5\\,\\mu\\text{s}$ و$f \\approx 61\\,\\text{kHz}$.]\n\n[للتذكّر : لا يعود T2 إلا حين يفرغ TR1: هذا هو التوصيل الحرج.]",
        en: "### Start-up then self-oscillation\n1. At power-up, R3 + R4 inject a few hundred µA into T2’s base: it starts to conduct.\n2. Current ramps in the primary; the auxiliary winding sees a voltage that, through C3/R2, **reinforces** the base current: T2 saturates hard.\n3. When $I_C$ reaches $\\beta \\cdot I_B$ (or T1 steals the base), T2 leaves saturation; the auxiliary voltage reverses and **snaps it off**.\n4. TR1 empties into the outputs; once empty, the voltage drops, “rings”, and restarts T2.\n\n[Example : on the bench, $t_{on} = 3.2\\,\\mu\\text{s}$, $t_{off} = 12.5\\,\\mu\\text{s}$, $f \\approx 61\\,\\text{kHz}$.]\n\n[Key point : T2 only restarts once TR1 is empty: this is critical conduction.]",
      },
      {
        fr: "### Les temps du cycle\n$t_{on} = \\dfrac{L_p I_p}{V_{bus}} \\qquad t_{off} = \\dfrac{L_p I_p}{V_{OR}}$\n\n$V_{OR} = \\dfrac{N_p}{N_{s2}} (V_{OUT2} + V_F)$ est la tension du secondaire **ramenée au primaire** pendant que T2 est ouvert.\n\nLe collecteur de T2 monte donc au moins à $V_{bus} + V_{OR}$.\n\n[Exemple : $V_{OR} = 15 \\times (5 + 0{,}45) = 82\\,\\text{V}$ ; $t_{on} = 4\\,\\text{mH} \\times 0{,}255 / 318 = 3{,}2\\,\\mu\\text{s}$.]\n\n[À retenir : la fréquence d’un RCC n’est pas fixe : elle monte quand la charge baisse ou que le secteur monte.]",
        ar: "### أزمنة الدورة\n$t_{on} = \\dfrac{L_p I_p}{V_{bus}} \\qquad t_{off} = \\dfrac{L_p I_p}{V_{OR}}$\n\n$V_{OR} = \\dfrac{N_p}{N_{s2}} (V_{OUT2} + V_F)$ هو جهد الثانوي **المنعكس على الابتدائي** بينما T2 مفتوح.\n\nلذا يصعد مجمّع T2 على الأقل إلى $V_{bus} + V_{OR}$.\n\n[مثال : $V_{OR} = 15 \\times (5 + 0.45) = 82\\,\\text{V}$؛ و$t_{on} = 4\\,\\text{mH} \\times 0.255 / 318 = 3.2\\,\\mu\\text{s}$.]\n\n[للتذكّر : تردد RCC غير ثابت: يرتفع حين ينخفض الحمل أو ترتفع الشبكة.]",
        en: "### The cycle times\n$t_{on} = \\dfrac{L_p I_p}{V_{bus}} \\qquad t_{off} = \\dfrac{L_p I_p}{V_{OR}}$\n\n$V_{OR} = \\dfrac{N_p}{N_{s2}} (V_{OUT2} + V_F)$ is the secondary voltage **reflected to the primary** while T2 is open.\n\nSo T2’s collector rises to at least $V_{bus} + V_{OR}$.\n\n[Example : $V_{OR} = 15 \\times (5 + 0.45) = 82\\,\\text{V}$; $t_{on} = 4\\,\\text{mH} \\times 0.255 / 318 = 3.2\\,\\mu\\text{s}$.]\n\n[Key point : an RCC’s frequency is not fixed: it rises when the load falls or the mains rises.]",
      },
      {
        fr: "### Le snubber RCD : protéger T2\nUne petite part de l’énergie du primaire, stockée dans l’**inductance de fuite** $L_{lk}$, ne passe pas au secondaire. À l’ouverture, elle provoque un pic.\n\n- Avec D5/C4/R5 : le pic est écrêté vers $V_{bus} + V_c$, avec $V_c^2 / R_5 = \\tfrac12 L_{lk} I_p^2 f \\cdot V_c / (V_c - V_{OR})$.\n- Sans snubber : $\\Delta V \\approx I_p \\sqrt{L_{lk}/C}$, plusieurs centaines de volts.\n\n[Exemple : avec snubber, $V_{CE,pk} \\approx 505\\,\\text{V}$ ; sans, $\\approx 760\\,\\text{V}$ : au-delà des $700\\,\\text{V}$ du MJE13003.]\n\n[À retenir : D5 rapide (FR107/UF4007), pas une 1N4007.]",
        ar: "### الـ snubber ‏RCD: حماية T2\nجزء صغير من طاقة الابتدائي، مخزَّن في **حثّ التسرّب** $L_{lk}$، لا يمرّ إلى الثانوي. وعند الانفتاح يُحدث ذروة.\n\n- مع D5/C4/R5: تُقصّ الذروة نحو $V_{bus} + V_c$، مع $V_c^2 / R_5 = \\tfrac12 L_{lk} I_p^2 f \\cdot V_c / (V_c - V_{OR})$.\n- دون snubber: $\\Delta V \\approx I_p \\sqrt{L_{lk}/C}$، أي عدة مئات من الفولتات.\n\n[مثال : مع snubber يكون $V_{CE,pk} \\approx 505\\,\\text{V}$؛ ودونه $\\approx 760\\,\\text{V}$: فوق $700\\,\\text{V}$ لـ MJE13003.]\n\n[للتذكّر : D5 سريع (FR107/UF4007) لا 1N4007.]",
        en: "### The RCD snubber: protecting T2\nA small part of the primary energy, stored in the **leakage inductance** $L_{lk}$, does not reach the secondary. At turn-off it causes a spike.\n\n- With D5/C4/R5: the spike is clamped near $V_{bus} + V_c$, with $V_c^2 / R_5 = \\tfrac12 L_{lk} I_p^2 f \\cdot V_c / (V_c - V_{OR})$.\n- Without snubber: $\\Delta V \\approx I_p \\sqrt{L_{lk}/C}$, several hundred volts.\n\n[Example : with the snubber, $V_{CE,pk} \\approx 505\\,\\text{V}$; without, $\\approx 760\\,\\text{V}$: beyond the MJE13003’s $700\\,\\text{V}$.]\n\n[Key point : D5 must be fast (FR107/UF4007), not a 1N4007.]",
      },
    ],
    formula: '$t_{on} = \\dfrac{L_p I_p}{V_{bus}} \\quad \\cdot \\quad t_{off} = \\dfrac{L_p I_p}{V_{OR}} \\quad \\cdot \\quad V_{CE,pk} = V_{bus} + V_{clamp}$',
    formulaVars: [
      { symbol: '$L_p$', meaning: t('Inductance primaire', 'حثّ الابتدائي', 'Primary inductance'), unit: '$4\\,\\text{mH}$' },
      { symbol: '$I_p$', meaning: t('Courant crête primaire', 'التيار الأقصى في الابتدائي', 'Primary peak current'), unit: '$\\text{A}$' },
      { symbol: '$V_{OR}$', meaning: t('Tension réfléchie', 'الجهد المنعكس', 'Reflected voltage'), unit: '$\\text{V}$' },
      { symbol: '$V_{clamp}$', meaning: t('Écrêtage du snubber au-dessus du rail', 'قصّ الـ snubber فوق الخط', 'Snubber clamp above the rail'), unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'rcc-switch',
        pageRef: 'Ex. 3.1',
        title: t('T2 au travail', 'T2 وهو يعمل', 'T2 at Work'),
        summary: t(
          '$v_{CE}$ : $\\approx 0{,}5\\,\\text{V}$ pendant $t_{on}$, pic à $\\approx 505\\,\\text{V}$ à l’ouverture, plateau à $V_{bus} + V_{OR} \\approx 400\\,\\text{V}$, puis sonnerie et redémarrage.',
          '$v_{CE}$: $\\approx 0.5\\,\\text{V}$ أثناء $t_{on}$، وذروة $\\approx 505\\,\\text{V}$ عند الانفتاح، وهضبة عند $V_{bus} + V_{OR} \\approx 400\\,\\text{V}$، ثم رنين وإعادة إقلاع.',
          '$v_{CE}$: $\\approx 0.5\\,\\text{V}$ during $t_{on}$, a $\\approx 505\\,\\text{V}$ spike at turn-off, a plateau at $V_{bus} + V_{OR} \\approx 400\\,\\text{V}$, then ringing and restart.'
        ),
        howItWorks: t(
          '- Le courant $i_C$ monte en rampe pendant $t_{on}$ : c’est l’inductance qui se charge.\n- Baissez la charge : $I_p$ diminue, la fréquence monte ; sous $\\approx 1\\,\\text{W}$ le RCC passe en salves.\n- Montez le secteur à $265\\,\\text{V}$ : le pic approche $560\\,\\text{V}$.',
          '- يصعد التيار $i_C$ على شكل منحدر أثناء $t_{on}$: إنه الملف يُشحن.\n- اخفض الحمل: ينخفض $I_p$ ويرتفع التردد؛ وتحت $\\approx 1\\,\\text{W}$ يعمل RCC بالدفعات.\n- ارفع الشبكة إلى $265\\,\\text{V}$: تقترب الذروة من $560\\,\\text{V}$.',
          '- $i_C$ ramps up during $t_{on}$: the inductance is charging.\n- Lower the load: $I_p$ falls, the frequency rises; below $\\approx 1\\,\\text{W}$ the RCC runs in bursts.\n- Raise the mains to $265\\,\\text{V}$: the spike approaches $560\\,\\text{V}$.'
        ),
        components: ['MJE13003', 'R2/C3', 'Aux'],
      },
      {
        id: 'rcc-no-start',
        pageRef: 'Ex. 3.2',
        title: t('Panne : R3 ouverte, rien ne démarre', 'عطل: R3 مفتوحة، لا شيء يُقلع', 'Fault: R3 Open, Nothing Starts'),
        summary: t(
          'Sortie à $0\\,\\text{V}$, aucun sifflement, F1 intact… mais C2 est chargé à $323\\,\\text{V}$.',
          'المخرج عند $0\\,\\text{V}$، لا صفير، وF1 سليم… لكن C2 مشحون بـ $323\\,\\text{V}$.',
          'Output at $0\\,\\text{V}$, no whine, F1 intact… but C2 is charged to $323\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Le rail est présent : le pont et C2 vont bien.\n2. $v_{CE}$ reste plat à $V_{bus}$ : T2 n’a jamais reçu de courant de base.\n3. Hors tension, C2 déchargé : mesurez R3 et R4 (quelques centaines de kΩ chacune). Une résistance « infinie » est le coupable.',
          '1. الخط موجود: الجسر وC2 سليمان.\n2. يبقى $v_{CE}$ مسطّحاً عند $V_{bus}$: لم يتلقَّ T2 أبداً تيار قاعدة.\n3. دون جهد وC2 مفرَّغ: قِس R3 وR4 (بضع مئات kΩ لكل منهما). المقاومة «اللانهائية» هي المذنبة.',
          '1. The rail is there: the bridge and C2 are fine.\n2. $v_{CE}$ stays flat at $V_{bus}$: T2 never got any base current.\n3. Powered down, C2 discharged: measure R3 and R4 (a few hundred kΩ each). An “infinite” one is the culprit.'
        ),
        components: ['R3 ouverte', 'C2 chargé'],
      },
      {
        id: 'rcc-no-snubber',
        pageRef: 'Ex. 3.3',
        title: t('Panne : snubber absent', 'عطل: snubber غائب', 'Fault: Missing Snubber'),
        summary: t(
          'Sans D5, le pic de fuite pousse $v_{CE}$ vers $760\\,\\text{V}$ : T2 claque et F1 fond. À $110\\,\\text{V}$ il survit de justesse ($\\approx 670\\,\\text{V}$).',
          'دون D5 تدفع ذروة التسرّب $v_{CE}$ نحو $760\\,\\text{V}$: ينهار T2 ويحترق F1. وعند $110\\,\\text{V}$ ينجو بصعوبة ($\\approx 670\\,\\text{V}$).',
          'Without D5, the leakage spike drives $v_{CE}$ toward $760\\,\\text{V}$: T2 fails and F1 blows. At $110\\,\\text{V}$ it barely survives ($\\approx 670\\,\\text{V}$).'
        ),
        howItWorks: t(
          '- $\\Delta V \\approx I_p \\sqrt{L_{lk}/C} = 0{,}25 \\times \\sqrt{100\\,\\mu\\text{H} / 47\\,\\text{pF}} \\approx 360\\,\\text{V}$ au-dessus de $V_{bus} + V_{OR}$.\n- Passez le secteur à $110\\,\\text{V}$ pour voir la marge revenir.\n- Leçon de dépannage : un T2 claqué se remplace **avec** un contrôle de D5, C4, R5.',
          '- $\\Delta V \\approx I_p \\sqrt{L_{lk}/C} = 0.25 \\times \\sqrt{100\\,\\mu\\text{H} / 47\\,\\text{pF}} \\approx 360\\,\\text{V}$ فوق $V_{bus} + V_{OR}$.\n- انتقل بالشبكة إلى $110\\,\\text{V}$ لترى عودة الهامش.\n- درس الصيانة: يُستبدل T2 المنهار **مع** فحص D5 وC4 وR5.',
          '- $\\Delta V \\approx I_p \\sqrt{L_{lk}/C} = 0.25 \\times \\sqrt{100\\,\\mu\\text{H} / 47\\,\\text{pF}} \\approx 360\\,\\text{V}$ above $V_{bus} + V_{OR}$.\n- Set the mains to $110\\,\\text{V}$ to see the margin come back.\n- Repair lesson: a failed T2 is replaced **together with** a check of D5, C4, R5.'
        ),
        components: ['D5 absente', 'L_lk 100 µH'],
      },
    ],
    prediction: {
      question: t(
        'Dans un RCC, que se passe-t-il quand on réduit fortement la charge ?',
        'في RCC، ماذا يحدث حين نخفّض الحمل بشدّة؟',
        'In an RCC, what happens when the load is strongly reduced?'
      ),
      options: [
        t('La fréquence de découpage monte', 'يرتفع تردد التقطيع', 'The switching frequency rises'),
        t('La fréquence reste fixe, seul D change', 'يبقى التردد ثابتاً ولا يتغيّر إلا D', 'The frequency stays fixed, only D changes'),
        t('T2 reste saturé en permanence', 'يبقى T2 مشبَّعاً باستمرار', 'T2 stays saturated all the time'),
      ],
      correctIndex: 0,
      explanation: t(
        '**Moins d’énergie par cycle = $I_p$ plus petit**, donc $t_{on}$ et $t_{off}$ raccourcissent tous les deux : la fréquence monte, jusqu’au fonctionnement en salves.',
        '**طاقة أقل في كل دورة = $I_p$ أصغر**، فيقصر $t_{on}$ و$t_{off}$ كلاهما: يرتفع التردد حتى العمل بالدفعات.',
        '**Less energy per cycle = smaller $I_p$**, so both $t_{on}$ and $t_{off}$ shrink: the frequency rises, up to burst operation.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Comparez avec un contrôleur à fréquence fixe (UC3842) : le RCC économise un circuit intégré mais sa fréquence varie et sa limite de courant dépend de $\\beta$, donc de la température et de l’exemplaire de T2.',
      '**نصيحة تربوية.** قارن مع متحكّم بتردد ثابت (UC3842): يوفّر RCC دارة متكاملة لكن تردده متغيّر وحدّ تياره يتعلّق بـ $\\beta$، أي بالحرارة وبنسخة T2.',
      '**Teaching tip.** Compare with a fixed-frequency controller (UC3842): the RCC saves an IC, but its frequency varies and its current limit depends on $\\beta$, hence on temperature and on the particular T2.'
    ),
  },
  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'smps-flyback',
    pageRef: 'Cas 4 · Flyback & sorties',
    title: t('Le transformateur flyback et les sorties', 'محوّل flyback والمخارج', 'The Flyback Transformer and the Outputs'),
    subtitle: t(
      'TR1 n’est pas un transformateur « classique » : il **stocke** $E = \\tfrac12 L_p I_p^2$ pendant $t_{on}$ et la **restitue** pendant $t_{off}$. D7/D8 conduisent quand T2 est ouvert ; C6/C7 lissent ; OUT_1 suit OUT_2 par régulation croisée.',
      'ليس TR1 محوّلاً «تقليدياً»: إنه **يخزّن** $E = \\tfrac12 L_p I_p^2$ أثناء $t_{on}$ و**يعيدها** أثناء $t_{off}$. يوصل D7/D8 حين يكون T2 مفتوحاً؛ وينعّم C6/C7؛ ويتبع OUT_1 المخرجَ OUT_2 بالتنظيم المتقاطع.',
      'TR1 is not a “classic” transformer: it **stores** $E = \\tfrac12 L_p I_p^2$ during $t_{on}$ and **returns** it during $t_{off}$. D7/D8 conduct while T2 is open; C6/C7 smooth; OUT_1 follows OUT_2 through cross-regulation.'
    ),
    analogyTitle: t('Le ressort derrière le mur', 'النابض خلف الجدار', 'The Spring Behind the Wall'),
    analogyText: t(
      'On comprime un ressort d’un côté d’un mur (T2 fermé), puis on le lâche : il pousse de l’autre côté (T2 ouvert).\n\n- Jamais les deux mains ne se touchent : c’est l’isolation.\n- Plus on comprime fort ($I_p$), plus l’énergie est grande ($\\propto I_p^2$).',
      'نضغط نابضاً في جهة من جدار (T2 مغلق) ثم نطلقه: يدفع في الجهة الأخرى (T2 مفتوح).\n\n- لا تتلامس اليدان أبداً: هذا هو العزل.\n- كلما ضغطنا أقوى ($I_p$) كانت الطاقة أكبر ($\\propto I_p^2$).',
      'You compress a spring on one side of a wall (T2 closed), then let go: it pushes on the other side (T2 open).\n\n- The two hands never touch: that is isolation.\n- The harder you compress ($I_p$), the bigger the energy ($\\propto I_p^2$).'
    ),
    theory: [
      {
        fr: "### Stocker puis rendre\nPendant $t_{on}$, les diodes de sortie sont bloquées (enroulements en opposition, points inversés) : le courant primaire charge le noyau.\n\n$E = \\tfrac12 L_p I_p^2 \\qquad P = \\tfrac12 L_p I_p^2 f$\n\nÀ l’ouverture de T2, la tension de tous les enroulements s’inverse : D7 et D8 conduisent, le courant secondaire part de sa crête et redescend à zéro.\n\n[Exemple : $\\tfrac12 \\times 4\\,\\text{mH} \\times 0{,}255^2 = 130\\,\\mu\\text{J}$ par cycle ; $\\times 61\\,\\text{kHz} = 7{,}9\\,\\text{W}$.]\n\n[À retenir : un flyback est une inductance couplée, d’où l’entrefer dans la ferrite.]",
        ar: "### التخزين ثم الإعادة\nأثناء $t_{on}$ تكون صمامات المخرج محجوبة (ملفات متعاكسة، نقاط معكوسة): يشحن تيار الابتدائي النواة.\n\n$E = \\tfrac12 L_p I_p^2 \\qquad P = \\tfrac12 L_p I_p^2 f$\n\nعند انفتاح T2 ينعكس جهد كل الملفات: يوصل D7 وD8 وينطلق التيار الثانوي من ذروته وينزل إلى الصفر.\n\n[مثال : $\\tfrac12 \\times 4\\,\\text{mH} \\times 0.255^2 = 130\\,\\mu\\text{J}$ في الدورة؛ $\\times 61\\,\\text{kHz} = 7.9\\,\\text{W}$.]\n\n[للتذكّر : flyback ملف مقترن، ومن هنا الفجوة الهوائية في الفيريت.]",
        en: "### Store then return\nDuring $t_{on}$ the output diodes are off (windings phased opposite, dots reversed): the primary current charges the core.\n\n$E = \\tfrac12 L_p I_p^2 \\qquad P = \\tfrac12 L_p I_p^2 f$\n\nWhen T2 opens, every winding voltage reverses: D7 and D8 conduct, the secondary current starts at its peak and falls to zero.\n\n[Example : $\\tfrac12 \\times 4\\,\\text{mH} \\times 0.255^2 = 130\\,\\mu\\text{J}$ per cycle; $\\times 61\\,\\text{kHz} = 7.9\\,\\text{W}$.]\n\n[Key point : a flyback is a coupled inductor, hence the gap in the ferrite.]",
      },
      {
        fr: "### Diodes et condensateurs de sortie\n- Le courant secondaire est **triangulaire** : sa crête vaut $I_{s,pk} \\approx 2 I_{out} / (t_{off} f)$, bien plus que le courant moyen.\n- L’ondulation de sortie est dominée par $I_{s,pk} \\times ESR$ : il faut des condensateurs **faible ESR**.\n- En inverse, D8 voit $V_{bus}/15 + 5 \\approx 30\\,\\text{V}$ (Schottky SR360 60 V) ; D7 voit $V_{bus}/6 + 12 \\approx 75\\,\\text{V}$ (FR107, pas une 1N5819 de 40 V).\n\n[Exemple : $I_{out} = 1\\,\\text{A}$, $t_{off} f = 0{,}76$ → $I_{s,pk} = 2{,}6\\,\\text{A}$ ; avec ESR $0{,}04\\,\\Omega$ : $\\approx 0{,}1\\,\\text{V}$ d’ondulation.]\n\n[À retenir : un condensateur de sortie fatigué se voit à l’oscilloscope bien avant le voltmètre.]",
        ar: "### صمامات ومكثّفات المخرج\n- التيار الثانوي **مثلثي**: ذروته $I_{s,pk} \\approx 2 I_{out} / (t_{off} f)$، أكبر بكثير من التيار المتوسط.\n- يغلب على تموّج المخرج $I_{s,pk} \\times ESR$: نحتاج مكثّفات **بـ ESR منخفض**.\n- عكسياً يرى D8 نحو $V_{bus}/15 + 5 \\approx 30\\,\\text{V}$ (Schottky SR360 بـ 60 V)؛ ويرى D7 نحو $V_{bus}/6 + 12 \\approx 75\\,\\text{V}$ (FR107، لا 1N5819 بـ 40 V).\n\n[مثال : $I_{out} = 1\\,\\text{A}$، $t_{off} f = 0.76$ ← $I_{s,pk} = 2.6\\,\\text{A}$؛ ومع ESR ‏$0.04\\,\\Omega$: نحو $0.1\\,\\text{V}$ تموّجاً.]\n\n[للتذكّر : مكثّف المخرج المتعب يظهر على راسم الإشارة قبل الفولتمتر بكثير.]",
        en: "### Output diodes and capacitors\n- The secondary current is **triangular**: its peak is $I_{s,pk} \\approx 2 I_{out} / (t_{off} f)$, far above the average.\n- Output ripple is dominated by $I_{s,pk} \\times ESR$: **low-ESR** capacitors are needed.\n- In reverse, D8 sees $V_{bus}/15 + 5 \\approx 30\\,\\text{V}$ (SR360 60 V Schottky); D7 sees $V_{bus}/6 + 12 \\approx 75\\,\\text{V}$ (FR107, not a 40 V 1N5819).\n\n[Example : $I_{out} = 1\\,\\text{A}$, $t_{off} f = 0.76$ → $I_{s,pk} = 2.6\\,\\text{A}$; with $0.04\\,\\Omega$ ESR: about $0.1\\,\\text{V}$ of ripple.]\n\n[Key point : a tired output capacitor shows up on the scope long before the voltmeter.]",
      },
      {
        fr: "### Régulation croisée\nSeule OUT_2 est mesurée. OUT_1 en découle par le rapport de spires :\n\n$V_{OUT1} \\approx \\dfrac{N_{s1}}{N_{s2}} (V_{OUT2} + V_{F2}) - V_{F1} - R_{w1} I_1$\n\nSi OUT_1 est très chargée et OUT_2 peu, OUT_1 s’affaisse ; dans le cas inverse, elle monte.\n\n[Exemple : $2{,}5 \\times (4{,}99 + 0{,}45 + 0{,}05) - 0{,}9 - 0{,}15 = 12{,}7\\,\\text{V}$.]\n\n[À retenir : la sortie la plus chargée doit être celle qui est régulée.]",
        ar: "### التنظيم المتقاطع\nوحده OUT_2 يُقاس. ويُشتقّ منه OUT_1 بنسبة اللفّات:\n\n$V_{OUT1} \\approx \\dfrac{N_{s1}}{N_{s2}} (V_{OUT2} + V_{F2}) - V_{F1} - R_{w1} I_1$\n\nإذا كان OUT_1 محمَّلاً كثيراً وOUT_2 قليلاً هبط OUT_1؛ وفي الحالة المعاكسة يرتفع.\n\n[مثال : $2.5 \\times (4.99 + 0.45 + 0.05) - 0.9 - 0.15 = 12.7\\,\\text{V}$.]\n\n[للتذكّر : المخرج الأكثر حملاً يجب أن يكون المنظَّم.]",
        en: "### Cross-regulation\nOnly OUT_2 is measured. OUT_1 follows through the turns ratio:\n\n$V_{OUT1} \\approx \\dfrac{N_{s1}}{N_{s2}} (V_{OUT2} + V_{F2}) - V_{F1} - R_{w1} I_1$\n\nIf OUT_1 is heavily loaded and OUT_2 lightly, OUT_1 sags; the other way round, it rises.\n\n[Example : $2.5 \\times (4.99 + 0.45 + 0.05) - 0.9 - 0.15 = 12.7\\,\\text{V}$.]\n\n[Key point : the most heavily loaded output should be the regulated one.]",
      },
    ],
    formula: '$P = \\tfrac12 L_p I_p^2 f \\quad \\cdot \\quad I_{s,pk} \\approx \\dfrac{2 I_{out}}{t_{off} f} \\quad \\cdot \\quad \\Delta V_{out} \\approx I_{s,pk} \\cdot ESR$',
    formulaVars: [
      { symbol: '$E$', meaning: t('Énergie stockée par cycle', 'الطاقة المخزّنة في الدورة', 'Energy stored per cycle'), unit: '$\\mu\\text{J}$' },
      { symbol: '$I_{s,pk}$', meaning: t('Crête du courant secondaire', 'ذروة التيار الثانوي', 'Secondary peak current'), unit: '$\\text{A}$' },
      { symbol: '$ESR$', meaning: t('Résistance série du condensateur', 'المقاومة التسلسلية للمكثّف', 'Capacitor series resistance'), unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'fly-energy',
        pageRef: 'Ex. 4.1',
        title: t('Le relais primaire → secondaire', 'التسليم من الابتدائي إلى الثانوي', 'The Primary → Secondary Hand-off'),
        summary: t(
          '$i_p$ monte de $0$ à $0{,}255\\,\\text{A}$, puis $i_{s2}$ prend le relais à $2{,}6\\,\\text{A}$ et redescend : jamais les deux en même temps.',
          'يصعد $i_p$ من $0$ إلى $0.255\\,\\text{A}$، ثم يتسلّم $i_{s2}$ بقيمة $2.6\\,\\text{A}$ وينزل: لا يجتمعان أبداً.',
          '$i_p$ ramps from $0$ to $0.255\\,\\text{A}$, then $i_{s2}$ takes over at $2.6\\,\\text{A}$ and ramps down: never both at once.'
        ),
        howItWorks: t(
          '- Rapport des crêtes : $2{,}6 / 0{,}255 \\approx 10$, pas $15$ : l’énergie est partagée avec OUT_1.\n- Montez OUT_2 à $2\\,\\text{A}$ : $I_p \\approx 0{,}40\\,\\text{A}$, on approche la limite.',
          '- نسبة الذروتين: $2.6 / 0.255 \\approx 10$ لا $15$: الطاقة مقسومة مع OUT_1.\n- ارفع OUT_2 إلى $2\\,\\text{A}$: يصبح $I_p \\approx 0.40\\,\\text{A}$، نقترب من الحدّ.',
          '- Peak ratio: $2.6 / 0.255 \\approx 10$, not $15$: the energy is shared with OUT_1.\n- Raise OUT_2 to $2\\,\\text{A}$: $I_p \\approx 0.40\\,\\text{A}$, nearing the limit.'
        ),
        components: ['TR1', 'D8 SR360', 'C7 1000 µF'],
      },
      {
        id: 'fly-cross',
        pageRef: 'Ex. 4.2',
        title: t('La régulation croisée en action', 'التنظيم المتقاطع وهو يعمل', 'Cross-Regulation in Action'),
        summary: t(
          'OUT_2 peu chargée ($0{,}2\\,\\text{A}$), OUT_1 chargée ($0{,}3\\,\\text{A}$) : OUT_2 reste à $5\\,\\text{V}$ mais OUT_1 tombe à $12{,}3\\,\\text{V}$.',
          'OUT_2 بحمل قليل ($0.2\\,\\text{A}$) وOUT_1 محمَّل ($0.3\\,\\text{A}$): يبقى OUT_2 عند $5\\,\\text{V}$ لكن OUT_1 ينزل إلى $12.3\\,\\text{V}$.',
          'OUT_2 lightly loaded ($0.2\\,\\text{A}$), OUT_1 loaded ($0.3\\,\\text{A}$): OUT_2 stays at $5\\,\\text{V}$ but OUT_1 drops to $12.3\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Faites l’inverse ($I_2 = 2\\,\\text{A}$, $I_1 = 0$) : OUT_1 monte à $\\approx 12{,}95\\,\\text{V}$.\n- La boucle ne voit rien : elle ne surveille que OUT_2.',
          '- اعكس ($I_2 = 2\\,\\text{A}$، $I_1 = 0$): يرتفع OUT_1 إلى $\\approx 12.95\\,\\text{V}$.\n- لا ترى الحلقة شيئاً: إنها لا تراقب إلا OUT_2.',
          '- Do the reverse ($I_2 = 2\\,\\text{A}$, $I_1 = 0$): OUT_1 rises to $\\approx 12.95\\,\\text{V}$.\n- The loop sees nothing: it only watches OUT_2.'
        ),
        components: ['N_s1/N_s2 = 2,5', 'D7 FR107'],
      },
      {
        id: 'fly-esr',
        pageRef: 'Ex. 4.3',
        title: t('Panne : C7 fatigué', 'عطل: C7 متعب', 'Fault: Worn C7'),
        summary: t(
          'ESR de C7 passée à $1{,}5\\,\\Omega$ : $\\approx 3{,}9\\,\\text{V}$ crête-crête d’ondulation, alors que le voltmètre affiche toujours $5\\,\\text{V}$.',
          'صار ESR لـ C7 ‏$1.5\\,\\Omega$: نحو $3.9\\,\\text{V}$ تموّجاً قمة-قمة، بينما يعرض الفولتمتر دائماً $5\\,\\text{V}$.',
          'C7’s ESR up to $1.5\\,\\Omega$: $\\approx 3.9\\,\\text{V}$ peak-to-peak ripple, while the voltmeter still reads $5\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- $\\Delta V \\approx 2{,}6\\,\\text{A} \\times 1{,}5\\,\\Omega$.\n- Symptômes : l’appareil plante, la carte siffle, C7 est souvent bombé.\n- Remplacement : même capacité, même tension, gamme **faible ESR** (105 °C).',
          '- $\\Delta V \\approx 2.6\\,\\text{A} \\times 1.5\\,\\Omega$.\n- الأعراض: يتعطّل الجهاز وتصفر البطاقة وغالباً يكون C7 منتفخاً.\n- الاستبدال: السعة نفسها والجهد نفسه من فئة **ESR منخفض** (105 °C).',
          '- $\\Delta V \\approx 2.6\\,\\text{A} \\times 1.5\\,\\Omega$.\n- Symptoms: the device crashes, the board whines, C7 is often bulging.\n- Replacement: same capacitance, same voltage, **low-ESR** range (105 °C).'
        ),
        components: ['C7 ESR 1,5 Ω'],
      },
      {
        id: 'fly-d8',
        pageRef: 'Ex. 4.4',
        title: t('Panne : D8 en court-circuit', 'عطل: D8 في قصر', 'Fault: Shorted D8'),
        summary: t(
          'L’enroulement OUT_2 est court-circuité pendant $t_{on}$ : T2 désature aussitôt, la carte redémarre en boucle (« tic-tic »), sorties à $\\approx 0\\,\\text{V}$.',
          'ملف OUT_2 مقصور أثناء $t_{on}$: يخرج T2 من التشبّع فوراً وتعيد البطاقة الإقلاع باستمرار («تك-تك»)، والمخارج عند $\\approx 0\\,\\text{V}$.',
          'The OUT_2 winding is shorted during $t_{on}$: T2 desaturates at once, the board restarts over and over (“tick-tick”), outputs at $\\approx 0\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Une tentative toutes les $\\approx 250\\,\\text{ms}$ sur l’oscilloscope.\n- Hors tension : D8 affiche $\\approx 0\\,\\text{V}$ dans les deux sens en mode diode.\n- Remplacement : SR360, SB360 ou 1N5822 (40 V : limite, préférez 60 V).',
          '- محاولة كل $\\approx 250\\,\\text{ms}$ على راسم الإشارة.\n- دون جهد: يعرض D8 نحو $0\\,\\text{V}$ في الاتجاهين بوضع الصمام.\n- الاستبدال: SR360 أو SB360 أو 1N5822 (40 V: حدّي، فضّل 60 V).',
          '- One attempt every $\\approx 250\\,\\text{ms}$ on the scope.\n- Powered down: D8 reads $\\approx 0\\,\\text{V}$ both ways in diode mode.\n- Replacement: SR360, SB360 or 1N5822 (40 V: marginal, prefer 60 V).'
        ),
        components: ['D8 court-circuit', 'hoquet'],
      },
    ],
    prediction: {
      question: t(
        'Dans un flyback, à quel moment D8 conduit-elle ?',
        'في flyback، متى يوصل D8؟',
        'In a flyback, when does D8 conduct?'
      ),
      options: [
        t('Pendant que T2 est fermé', 'بينما T2 مغلق', 'While T2 is closed'),
        t('Pendant que T2 est ouvert', 'بينما T2 مفتوح', 'While T2 is open'),
        t('En permanence', 'باستمرار', 'All the time'),
      ],
      correctIndex: 1,
      explanation: t(
        '**C’est le principe du flyback.** T2 fermé : l’énergie est stockée, les diodes sont bloquées. T2 ouvert : les tensions s’inversent et l’énergie part vers les sorties.',
        '**هذا مبدأ flyback.** T2 مغلق: تُخزَّن الطاقة والصمامات محجوبة. T2 مفتوح: تنعكس الجهود وتنطلق الطاقة نحو المخارج.',
        '**That is the flyback principle.** T2 closed: energy is stored, the diodes are off. T2 open: voltages reverse and the energy flows to the outputs.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites comparer $I_{s,pk}$ et le courant moyen de sortie : c’est ce rapport qui explique le choix d’un condensateur faible ESR et d’une diode de $3\\,\\text{A}$ pour une sortie de $1\\,\\text{A}$.',
      '**نصيحة تربوية.** اطلب مقارنة $I_{s,pk}$ بالتيار المتوسط للمخرج: هذه النسبة تفسّر اختيار مكثّف بـ ESR منخفض وصمام $3\\,\\text{A}$ لمخرج $1\\,\\text{A}$.',
      '**Teaching tip.** Have students compare $I_{s,pk}$ with the average output current: this ratio explains the choice of a low-ESR capacitor and a $3\\,\\text{A}$ diode for a $1\\,\\text{A}$ output.'
    ),
  },
  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'smps-feedback',
    pageRef: 'Cas 5 · Régulation',
    title: t('La boucle de régulation : TL431 + optocoupleur', 'حلقة التنظيم: TL431 + مقرنة ضوئية', 'The Regulation Loop: TL431 + Optocoupler'),
    subtitle: t(
      'R9/R8 mesurent OUT_2 ; le TL431 compare à $2{,}5\\,\\text{V}$ et allume plus ou moins la LED de OK1 ; côté primaire, T1 vole la base de T2 et raccourcit $t_{on}$. $V_{OUT} = 2{,}5\\,(1 + R_9/R_8)$.',
      'يقيس R9/R8 المخرجَ OUT_2؛ ويقارن TL431 بـ $2.5\\,\\text{V}$ فيضيء LED الخاص بـ OK1 أكثر أو أقل؛ وفي جهة الابتدائي يسرق T1 قاعدة T2 ويقصّر $t_{on}$. $V_{OUT} = 2.5\\,(1 + R_9/R_8)$.',
      'R9/R8 measure OUT_2; the TL431 compares it with $2.5\\,\\text{V}$ and lights OK1’s LED more or less; on the primary, T1 steals T2’s base and shortens $t_{on}$. $V_{OUT} = 2.5\\,(1 + R_9/R_8)$.'
    ),
    analogyTitle: t('Le thermostat derrière la vitre', 'منظّم الحرارة خلف الزجاج', 'The Thermostat Behind the Glass'),
    analogyText: t(
      'Un thermostat mesure la pièce, compare à la consigne et agit sur le brûleur.\n\n- Ici, la pièce est OUT_2, la consigne est R8, le brûleur est T2.\n- Le message traverse une vitre (l’isolation) sous forme de lumière : la LED de OK1.\n- C5 évite que le chauffage fasse le yo-yo autour de la consigne.',
      'يقيس منظّم الحرارة الغرفة ويقارن بالقيمة المرجعية ويتحكّم في الموقد.\n\n- هنا الغرفة هي OUT_2 والقيمة المرجعية هي R8 والموقد هو T2.\n- تعبر الرسالة زجاجاً (العزل) على شكل ضوء: LED الخاص بـ OK1.\n- يمنع C5 التدفئة من التأرجح حول القيمة المرجعية.',
      'A thermostat measures the room, compares it with the set-point and acts on the burner.\n\n- Here the room is OUT_2, the set-point is R8, the burner is T2.\n- The message crosses a window (the isolation) as light: OK1’s LED.\n- C5 keeps the heating from yo-yoing around the set-point.'
    ),
    theory: [
      {
        fr: "### Le TL431, un comparateur de précision\nLe TL431 conduit entre cathode et anode dès que sa broche R dépasse $V_{ref} = 2{,}495\\,\\text{V}$. Le diviseur R9/R8 fixe la sortie :\n\n$V_{OUT2} = 2{,}5\\,\\left(1 + \\dfrac{R_9}{R_8}\\right)$\n\n[Exemple : $R_9 = R_8 = 10\\,\\text{k}\\Omega$ → $4{,}99\\,\\text{V}$ ; $R_8 = 6{,}8\\,\\text{k}\\Omega$ → $6{,}16\\,\\text{V}$.]\n\n[À retenir : plus R8 est petite, plus la sortie monte. La sortie ne peut pas descendre sous $\\approx 2{,}5\\,\\text{V} + V_{LED} \\approx 4\\,\\text{V}$.]",
        ar: "### TL431: مقارِن دقيق\nيوصل TL431 بين المهبط والمصعد ما إن يتجاوز طرفه R القيمة $V_{ref} = 2.495\\,\\text{V}$. ويحدّد المقسّم R9/R8 المخرج:\n\n$V_{OUT2} = 2.5\\,\\left(1 + \\dfrac{R_9}{R_8}\\right)$\n\n[مثال : $R_9 = R_8 = 10\\,\\text{k}\\Omega$ ← $4.99\\,\\text{V}$؛ و$R_8 = 6.8\\,\\text{k}\\Omega$ ← $6.16\\,\\text{V}$.]\n\n[للتذكّر : كلما صغرت R8 ارتفع المخرج. ولا يمكن أن ينزل المخرج تحت $\\approx 2.5\\,\\text{V} + V_{LED} \\approx 4\\,\\text{V}$.]",
        en: "### The TL431, a precision comparator\nThe TL431 conducts from cathode to anode as soon as its R pin exceeds $V_{ref} = 2.495\\,\\text{V}$. The R9/R8 divider sets the output:\n\n$V_{OUT2} = 2.5\\,\\left(1 + \\dfrac{R_9}{R_8}\\right)$\n\n[Example : $R_9 = R_8 = 10\\,\\text{k}\\Omega$ → $4.99\\,\\text{V}$; $R_8 = 6.8\\,\\text{k}\\Omega$ → $6.16\\,\\text{V}$.]\n\n[Key point : the smaller R8, the higher the output. The output cannot go below $\\approx 2.5\\,\\text{V} + V_{LED} \\approx 4\\,\\text{V}$.]",
      },
      {
        fr: "### Traverser l’isolation, freiner T2\n1. OUT_2 trop haute → le TL431 conduit plus → la LED de OK1 brille plus.\n2. Le phototransistor (alimenté par l’auxiliaire via D6) envoie du courant dans R6 → base de T1.\n3. T1 conduit et **court-circuite la base de T2** : T2 se bloque plus tôt, $I_p$ baisse, moins d’énergie par cycle.\n4. OUT_2 redescend. Si elle est trop basse, c’est l’inverse.\n\n[Exemple : à vide, la LED tire $\\approx 2{,}8\\,\\text{mA}$ (on freine fort) ; à pleine charge, $\\approx 0{,}15\\,\\text{mA}$.]\n\n[À retenir : le courant de LED est **inversement** lié à la charge.]",
        ar: "### عبور العزل وكبح T2\n1. OUT_2 مرتفع جداً ← يوصل TL431 أكثر ← يضيء LED الخاص بـ OK1 أكثر.\n2. يرسل الترانزستور الضوئي (المغذّى من الملف المساعد عبر D6) تياراً في R6 ← قاعدة T1.\n3. يوصل T1 و**يقصر قاعدة T2**: ينحجب T2 أبكر وينخفض $I_p$ وتقلّ الطاقة في كل دورة.\n4. ينخفض OUT_2. وإن كان منخفضاً جداً حدث العكس.\n\n[مثال : دون حمل يسحب LED نحو $2.8\\,\\text{mA}$ (كبح قوي)؛ وتحت الحمل الكامل نحو $0.15\\,\\text{mA}$.]\n\n[للتذكّر : تيار LED مرتبط **عكسياً** بالحمل.]",
        en: "### Crossing the isolation, braking T2\n1. OUT_2 too high → the TL431 conducts more → OK1’s LED glows brighter.\n2. The phototransistor (powered from the auxiliary via D6) sends current through R6 → T1’s base.\n3. T1 conducts and **shorts T2’s base**: T2 turns off earlier, $I_p$ falls, less energy per cycle.\n4. OUT_2 comes back down. If it is too low, the opposite happens.\n\n[Example : at no load the LED draws $\\approx 2.8\\,\\text{mA}$ (hard braking); at full load, $\\approx 0.15\\,\\text{mA}$.]\n\n[Key point : LED current is **inversely** related to the load.]",
      },
      {
        fr: "### Stabilité et pannes de boucle\n- **C5** (et C1) ralentissent la boucle : sans eux, la sortie « sonne » après chaque variation de charge.\n- **Optocoupleur coupé** ou TL431 HS : plus de frein, T2 va toujours jusqu’à $I_{p,max}$ ; la sortie monte et détruit C7, C6 ou l’appareil.\n- **R8 oxydée** : sortie qui dérive au hasard.\n\n[Exemple : OK1 ouvert sur le banc : OUT_2 grimpe vers $16\\,\\text{V}$, OUT_1 vers $40\\,\\text{V}$, $V_{CE}$ dépasse $700\\,\\text{V}$.]\n\n[À retenir : une surtension en sortie = chercher dans la boucle (OK1, U1, R9/R8), pas dans T2.]",
        ar: "### الاستقرار وأعطال الحلقة\n- يبطّئ **C5** (وC1) الحلقة: دونهما «يرنّ» المخرج بعد كل تغيّر في الحمل.\n- **مقرنة ضوئية مقطوعة** أو TL431 معطوب: لا كبح، ويذهب T2 دائماً حتى $I_{p,max}$؛ فيرتفع المخرج ويُتلف C7 أو C6 أو الجهاز.\n- **R8 متأكسدة**: مخرج ينجرف عشوائياً.\n\n[مثال : OK1 مفتوح على المنصّة: يصعد OUT_2 نحو $16\\,\\text{V}$ وOUT_1 نحو $40\\,\\text{V}$ ويتجاوز $V_{CE}$ ‏$700\\,\\text{V}$.]\n\n[للتذكّر : جهد زائد في المخرج = ابحث في الحلقة (OK1، U1، R9/R8) لا في T2.]",
        en: "### Stability and loop faults\n- **C5** (and C1) slow the loop down: without them, the output “rings” after every load change.\n- **Open optocoupler** or dead TL431: no more brake, T2 always goes to $I_{p,max}$; the output climbs and destroys C7, C6 or the device.\n- **Oxidised R8**: an output that drifts randomly.\n\n[Example : OK1 open on the bench: OUT_2 climbs toward $16\\,\\text{V}$, OUT_1 toward $40\\,\\text{V}$, $V_{CE}$ exceeds $700\\,\\text{V}$.]\n\n[Key point : an output overvoltage = look in the loop (OK1, U1, R9/R8), not at T2.]",
      },
    ],
    formula: '$V_{OUT2} = V_{ref}\\left(1 + \\dfrac{R_9}{R_8}\\right) \\quad \\cdot \\quad V_{ref} = 2{,}495\\,\\text{V}$',
    formulaVars: [
      { symbol: '$V_{ref}$', meaning: t('Référence interne du TL431', 'المرجع الداخلي لـ TL431', 'TL431 internal reference'), unit: '$2{,}495\\,\\text{V}$' },
      { symbol: '$R_9$', meaning: t('Diviseur haut', 'المقسّم العلوي', 'Top divider'), unit: '$10\\,\\text{k}\\Omega$' },
      { symbol: '$R_8$', meaning: t('Ajustable bas', 'المقاومة السفلية القابلة للضبط', 'Bottom trimmer'), unit: '$\\text{k}\\Omega$' },
    ],
    examples: [
      {
        id: 'fb-step',
        pageRef: 'Ex. 5.1',
        title: t('Un échelon de charge', 'قفزة في الحمل', 'A Load Step'),
        summary: t(
          'À $t = 2\\,\\text{ms}$, OUT_2 passe de $0{,}2$ à $1\\,\\text{A}$ : la sortie plonge d’environ $70\\,\\text{mV}$ puis revient en moins de $2\\,\\text{ms}$ ; le courant de LED de OK1 passe de $2{,}2$ à $1{,}3\\,\\text{mA}$.',
          'عند $t = 2\\,\\text{ms}$ ينتقل OUT_2 من $0.2$ إلى $1\\,\\text{A}$: يهبط المخرج نحو $70\\,\\text{mV}$ ثم يعود في أقل من $2\\,\\text{ms}$؛ وينتقل تيار LED في OK1 من $2.2$ إلى $1.3\\,\\text{mA}$.',
          'At $t = 2\\,\\text{ms}$, OUT_2 steps from $0.2$ to $1\\,\\text{A}$: the output dips by about $70\\,\\text{mV}$ then recovers in under $2\\,\\text{ms}$; OK1’s LED current goes from $2.2$ to $1.3\\,\\text{mA}$.'
        ),
        howItWorks: t(
          '- Plus de charge = moins de frein : $I_{LED}$ baisse pour laisser T2 conduire plus longtemps.\n- Réponse amortie grâce à C5 : un léger dépassement, puis stabilisation.',
          '- حمل أكبر = كبح أقل: ينخفض $I_{LED}$ ليترك T2 يوصل مدة أطول.\n- استجابة مُخمَّدة بفضل C5: تجاوز طفيف ثم استقرار.',
          '- More load = less braking: $I_{LED}$ drops to let T2 conduct longer.\n- A damped response thanks to C5: a slight overshoot, then it settles.'
        ),
        components: ['TL431', 'PC817', 'C5'],
      },
      {
        id: 'fb-trim',
        pageRef: 'Ex. 5.2',
        title: t('Régler la consigne avec R8', 'ضبط القيمة المرجعية بـ R8', 'Setting the Output with R8'),
        summary: t(
          '$R_8 = 6{,}8\\,\\text{k}\\Omega$ : OUT_2 passe à $6{,}16\\,\\text{V}$… et OUT_1 suit à $15{,}6\\,\\text{V}$.',
          '$R_8 = 6.8\\,\\text{k}\\Omega$: يصبح OUT_2 ‏$6.16\\,\\text{V}$… ويتبعه OUT_1 إلى $15.6\\,\\text{V}$.',
          '$R_8 = 6.8\\,\\text{k}\\Omega$: OUT_2 moves to $6.16\\,\\text{V}$… and OUT_1 follows to $15.6\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- $V_{OR}$ monte avec la sortie ($99\\,\\text{V}$) : T2 voit davantage de tension.\n- Descendez R8 vers $2{,}2\\,\\text{k}\\Omega$ : OUT_2 vise $13{,}8\\,\\text{V}$, OUT_1 dépasse les $25\\,\\text{V}$ de C6 et T2 dépasse $700\\,\\text{V}$ à $265\\,\\text{V}$.',
          '- يرتفع $V_{OR}$ مع المخرج ($99\\,\\text{V}$): يرى T2 جهداً أكبر.\n- انزل بـ R8 نحو $2.2\\,\\text{k}\\Omega$: يستهدف OUT_2 ‏$13.8\\,\\text{V}$ ويتجاوز OUT_1 ‏$25\\,\\text{V}$ لـ C6 ويتجاوز T2 ‏$700\\,\\text{V}$ عند $265\\,\\text{V}$.',
          '- $V_{OR}$ rises with the output ($99\\,\\text{V}$): T2 sees more voltage.\n- Turn R8 down toward $2.2\\,\\text{k}\\Omega$: OUT_2 aims for $13.8\\,\\text{V}$, OUT_1 exceeds C6’s $25\\,\\text{V}$ and T2 exceeds $700\\,\\text{V}$ at $265\\,\\text{V}$.'
        ),
        components: ['R8 6,8 kΩ', 'R9 10 kΩ'],
      },
      {
        id: 'fb-opto',
        pageRef: 'Ex. 5.3',
        title: t('Panne : optocoupleur coupé', 'عطل: مقرنة ضوئية مقطوعة', 'Fault: Open Optocoupler'),
        summary: t(
          'Plus de lumière, plus de frein : OUT_2 s’emballe vers $16\\,\\text{V}$, OUT_1 vers $40\\,\\text{V}$.',
          'لا ضوء ولا كبح: ينطلق OUT_2 نحو $16\\,\\text{V}$ وOUT_1 نحو $40\\,\\text{V}$.',
          'No light, no brake: OUT_2 runs away toward $16\\,\\text{V}$, OUT_1 toward $40\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- $I_p$ reste collé à $I_{p,max} \\approx 0{,}45\\,\\text{A}$ quelle que soit la charge.\n- Test : en mode diode, la LED de OK1 (broches 1-2) doit afficher $\\approx 1{,}1\\,\\text{V}$.\n- Remplacement : PC817, LTV-817, EL817 (DIP-4, même brochage).',
          '- يبقى $I_p$ ملتصقاً بـ $I_{p,max} \\approx 0.45\\,\\text{A}$ مهما كان الحمل.\n- الاختبار: في وضع الصمام يجب أن يعطي LED الخاص بـ OK1 (الطرفان 1-2) نحو $1.1\\,\\text{V}$.\n- الاستبدال: PC817 أو LTV-817 أو EL817 (DIP-4، الترتيب نفسه).',
          '- $I_p$ stays stuck at $I_{p,max} \\approx 0.45\\,\\text{A}$ whatever the load.\n- Test: in diode mode, OK1’s LED (pins 1-2) should read $\\approx 1.1\\,\\text{V}$.\n- Replacement: PC817, LTV-817, EL817 (DIP-4, same pinout).'
        ),
        components: ['OK1 ouvert', 'surtension'],
      },
      {
        id: 'fb-c5',
        pageRef: 'Ex. 5.4',
        title: t('Panne : C5 absent', 'عطل: C5 غائب', 'Fault: Missing C5'),
        summary: t(
          'Sans compensation, la boucle est à peine amortie : après l’échelon, OUT_2 oscille longtemps autour de $5\\,\\text{V}$.',
          'دون تعويض تكاد الحلقة لا تُخمَّد: بعد القفزة يتذبذب OUT_2 طويلاً حول $5\\,\\text{V}$.',
          'Without compensation the loop is barely damped: after the step, OUT_2 rings for a long time around $5\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Comparez avec l’exemple 5.1 : même dépassement initial, mais l’oscillation ne s’éteint plus.\n- Symptôme réel : sifflement audible, sortie instable sous charge variable.',
          '- قارن مع المثال 5.1: التجاوز الأوّلي نفسه لكن التذبذب لا يخمد.\n- العرض الحقيقي: صفير مسموع ومخرج غير مستقر تحت حمل متغيّر.',
          '- Compare with example 5.1: same initial overshoot, but the ringing no longer dies out.\n- Real symptom: audible whine, unstable output under a varying load.'
        ),
        components: ['C5 absent'],
      },
    ],
    prediction: {
      question: t(
        'OUT_2 dépasse la consigne. Que fait la LED de l’optocoupleur ?',
        'يتجاوز OUT_2 القيمة المرجعية. ماذا يفعل LED المقرنة الضوئية؟',
        'OUT_2 is above the set-point. What does the optocoupler LED do?'
      ),
      options: [
        t('Elle s’éteint', 'ينطفئ', 'It turns off'),
        t('Elle brille davantage', 'يضيء أكثر', 'It glows brighter'),
        t('Rien : elle ne réagit qu’au secteur', 'لا شيء: لا يتفاعل إلا مع الشبكة', 'Nothing: it only reacts to the mains'),
      ],
      correctIndex: 1,
      explanation: t(
        '**Plus de lumière = plus de frein.** Le TL431 conduit davantage, la LED brille, T1 vole la base de T2, $t_{on}$ raccourcit et la sortie redescend.',
        '**ضوء أكثر = كبح أكثر.** يوصل TL431 أكثر فيضيء LED ويسرق T1 قاعدة T2 ويقصر $t_{on}$ فينخفض المخرج.',
        '**More light = more braking.** The TL431 conducts harder, the LED glows, T1 steals T2’s base, $t_{on}$ shortens and the output comes down.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites tracer le chemin complet de la boucle, de OUT_2 à la base de T2, en nommant chaque composant : c’est le meilleur exercice de lecture de schéma de ce cas pratique.',
      '**نصيحة تربوية.** اطلب رسم المسار الكامل للحلقة من OUT_2 إلى قاعدة T2 مع تسمية كل مكوّن: إنه أفضل تمرين لقراءة المخطط في هذه الحالة التطبيقية.',
      '**Teaching tip.** Have students trace the full loop path, from OUT_2 to T2’s base, naming each part: it is the best schematic-reading exercise of this practical case.'
    ),
  },
];
