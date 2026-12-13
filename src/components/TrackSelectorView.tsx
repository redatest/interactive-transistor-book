import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpenCheck,
  Calculator,
  ChevronDown,
  CircuitBoard,
  FlaskConical,
  Keyboard,
  Library,
  Lightbulb,
  ListChecks,
  PanelLeft,
  PlayCircle,
  Presentation,
  Route,
  Sigma,
  Trophy,
  Wrench,
  Zap,
} from 'lucide-react';
import { ChapterDef, Lang, tr } from '../types';
import { readLastLesson, shortTitle, trackProgress } from './lesson/lessonSteps';
import { HOME_TRACKS, HomeTrackId, KEY_FORMULAS, LEVELS, TRACK_HEX } from './home/homeData';
import { TRACK_EMBLEMS } from './home/TrackEmblems';
import { OhmMiniLab } from './home/OhmMiniLab';
import { PRACTICAL_CASES, PracticalCaseId } from '../data/practicalCases';

interface Props {
  lang: Lang;
  bjtChapterCount: number;
  bjtCatalogCount: number;
  mosfetChapterCount: number;
  mosfetCatalogCount: number;
  kirchhoffChapterCount: number;
  kirchhoffCatalogCount: number;
  inductorChapterCount: number;
  inductorCatalogCount: number;
  zenerChapterCount: number;
  zenerCatalogCount: number;
  motorChapterCount: number;
  motorCatalogCount: number;
  capacitorChapterCount: number;
  capacitorCatalogCount: number;
  diodeChapterCount: number;
  diodeCatalogCount: number;
  resistorChapterCount: number;
  resistorCatalogCount: number;
  thyristorChapterCount: number;
  thyristorCatalogCount: number;
  onSelectTrack: (track: HomeTrackId) => void;
  onResume: (track: HomeTrackId, chapterId: number) => void;
  onOpenCase: (id: PracticalCaseId) => void;
  trackChapters: Record<HomeTrackId, ChapterDef[]>;
}

/** Per-chapter state for the LED bargraph: 0 untouched, 1 started, 2 complete. */
function chapterStates(trackKey: string, chapters: ChapterDef[]): number[] {
  return chapters.map((ch) => {
    const p = trackProgress(trackKey, [ch]);
    return p.done === 0 ? 0 : p.done === p.total ? 2 : 1;
  });
}

const LEVEL_BADGES: Record<1 | 2 | 3 | 4, string> = {
  1: 'from-rose-500 to-amber-500 shadow-rose-500/35',
  2: 'from-fuchsia-500 to-violet-500 shadow-fuchsia-500/35',
  3: 'from-indigo-500 to-teal-500 shadow-indigo-500/35',
  4: 'from-orange-500 to-cyan-500 shadow-cyan-500/35',
};

const STEP_RING_STYLES = [
  'bg-amber-500 text-stone-950 ring-amber-400/40 shadow-amber-500/35',
  'bg-sky-500 text-stone-950 ring-sky-400/40 shadow-sky-500/35',
  'bg-fuchsia-500 text-white ring-fuchsia-400/40 shadow-fuchsia-500/35',
  'bg-emerald-400 text-stone-950 ring-emerald-400/40 shadow-emerald-500/35',
  'bg-cyan-400 text-stone-950 ring-cyan-400/40 shadow-cyan-400/35',
  'bg-rose-500 text-white ring-rose-400/40 shadow-rose-500/35',
];

const SectionTitle: React.FC<{ icon: React.ReactNode; kicker: string; title: string; lead?: string; ar?: boolean }> = ({
  icon,
  kicker,
  title,
  lead,
  ar,
}) => (
  <div className="max-w-3xl">
    <p
      className={`flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 ${
        ar ? '' : 'font-mono-num uppercase tracking-[.15em]'
      }`}
    >
      {icon}
      <span>{kicker}</span>
    </p>
    <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">{title}</h2>
    {lead && <p className="mt-2 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-300">{lead}</p>}
  </div>
);

export const TrackSelectorView: React.FC<Props> = (props) => {
  const { lang, onSelectTrack, onResume, onOpenCase, trackChapters } = props;
  const [progress] = useState(() =>
    Object.fromEntries(
      (Object.keys(trackChapters) as HomeTrackId[]).map((id) => [
        id,
        { ...trackProgress(id, trackChapters[id]), leds: chapterStates(id, trackChapters[id]) },
      ])
    ) as Record<HomeTrackId, ReturnType<typeof trackProgress> & { leds: number[] }>
  );
  const [last] = useState(() => {
    const l = readLastLesson();
    if (!l || !(l.track in trackChapters)) return null;
    const id = l.track as HomeTrackId;
    const ch = trackChapters[id].find((c) => c.id === l.chapterId);
    return ch ? { id, chapter: ch, index: trackChapters[id].indexOf(ch) } : null;
  });

  const L = (t: { fr: string; ar: string; en: string }) => t[lang];
  const arrow = `w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`;

  const counts: Record<HomeTrackId, [number, number]> = {
    resistor: [props.resistorChapterCount, props.resistorCatalogCount],
    kirchhoff: [props.kirchhoffChapterCount, props.kirchhoffCatalogCount],
    capacitor: [props.capacitorChapterCount, props.capacitorCatalogCount],
    inductor: [props.inductorChapterCount, props.inductorCatalogCount],
    diode: [props.diodeChapterCount, props.diodeCatalogCount],
    zener: [props.zenerChapterCount, props.zenerCatalogCount],
    motor: [props.motorChapterCount, props.motorCatalogCount],
    bjt: [props.bjtChapterCount, props.bjtCatalogCount],
    mosfet: [props.mosfetChapterCount, props.mosfetCatalogCount],
    thyristor: [props.thyristorChapterCount, props.thyristorCatalogCount],
  };

  const totalChapters = Object.values(counts).reduce((s, [c]) => s + c, 0);
  const totalCircuits = Object.values(counts).reduce((s, [, m]) => s + m, 0);
  const byNum = Object.fromEntries(HOME_TRACKS.map((t) => [t.num, t]));
  const byId = Object.fromEntries(HOME_TRACKS.map((t) => [t.id, t])) as Record<HomeTrackId, (typeof HOME_TRACKS)[number]>;

  const scrollToPath = () => document.getElementById('parcours')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const liveSignals: {
    id: HomeTrackId;
    badge: string;
    title: string;
    sub: string;
    color: string;
    barClass: string;
    wave: string;
  }[] = [
    {
      id: 'resistor',
      badge: '01 · OHM',
      title: tr(lang, 'Courant continu', 'تيار مستمر', 'DC Current'),
      sub: 'U = R · I',
      color: '#f43f5e',
      barClass: 'bg-rose-500',
      wave: 'M 4 28 L 76 6',
    },
    {
      id: 'capacitor',
      badge: '03 · RC',
      title: tr(lang, 'Charge exponentielle', 'شحن أُسّي', 'Exponential charge'),
      sub: 'τ = R · C',
      color: '#d946ef',
      barClass: 'bg-fuchsia-500',
      wave: 'M 4 28 Q 16 8, 76 6',
    },
    {
      id: 'diode',
      badge: '05 · PN',
      title: tr(lang, 'Redressement AC→DC', 'تقويم AC→DC', 'AC→DC rectification'),
      sub: 'V_F ≈ 0,7 V',
      color: '#6366f1',
      barClass: 'bg-indigo-500',
      wave: 'M 4 26 Q 14 4, 24 26 L 44 26 Q 54 4, 64 26 L 76 26',
    },
    {
      id: 'mosfet',
      badge: '09 · PWM',
      title: tr(lang, 'Commutation puissance', 'تبديل القدرة', 'Power switching'),
      sub: 'V_GS > V_th',
      color: '#0ea5e9',
      barClass: 'bg-sky-500',
      wave: 'M 4 26 V 7 H 22 V 26 H 38 V 7 H 56 V 26 H 74',
    },
  ];

  const steps = [
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: tr(lang, 'Principe', 'المبدأ', 'Principle'),
      text: tr(
        lang,
        'On part d’une image du quotidien (l’eau dans un tuyau, une vanne qui s’ouvre) pour saisir l’idée avant toute formule.',
        'ننطلق من صورة يومية (الماء في أنبوب، صنبور يُفتح) لفهم الفكرة قبل أي معادلة.',
        'Start from an everyday picture (water in a pipe, a valve opening) to grasp the idea before any formula.'
      ),
    },
    {
      icon: <BookOpenCheck className="w-5 h-5" />,
      title: tr(lang, 'Théorie', 'النظرية', 'Theory'),
      text: tr(
        lang,
        'Une notion claire en quelques lignes, avec le banc juste à côté : bougez un curseur et voyez l’effet aussitôt.',
        'مفهوم واضح في بضعة أسطر، والمنصّة بجانبه: حرّك مؤشراً وشاهد الأثر فوراً.',
        'One crisp idea in a few lines, with the bench right beside it: move a slider and see the effect at once.'
      ),
    },
    {
      icon: <Sigma className="w-5 h-5" />,
      title: tr(lang, 'Formule', 'الصيغة', 'Formula'),
      text: tr(
        lang,
        'La relation à retenir avec le sens de chaque lettre et son unité : elle résume visuellement ce que vous venez de tester.',
        'العلاقة الواجب تذكّرها مع معنى كل رمز ووحدته: تلخّص ما اختبرته للتوّ.',
        'The relation to remember with every symbol and unit: it sums up what you just tested.'
      ),
    },
    {
      icon: <CircuitBoard className="w-5 h-5" />,
      title: tr(lang, 'Montage', 'التركيب', 'Circuit'),
      text: tr(
        lang,
        'Un vrai circuit en PCB animé, schéma et oscilloscope. Modifiez une valeur et suivez le courant en direct.',
        'دارة حقيقية كلوحة PCB متحرّكة ومخطط وراسم إشارة. غيّر قيمة وتابع التيار مباشرة.',
        'A real circuit in animated PCB, schematic and scope views. Change a value and track current live.'
      ),
    },
    {
      icon: <Calculator className="w-5 h-5" />,
      title: tr(lang, 'Calcul', 'الحساب', 'Calculation'),
      text: tr(
        lang,
        'Le calcul refait pas à pas avec les valeurs du banc pour relier chaque résultat à ce qu’affichent les instruments.',
        'الحساب خطوة بخطوة بقيم المنصّة نفسها لربط النتيجة بما تعرضه أجهزة القياس.',
        'Step-by-step math using the bench’s live values so numbers match the meters.'
      ),
    },
    {
      icon: <Trophy className="w-5 h-5" />,
      title: tr(lang, 'Défi', 'التحدّي', 'Challenge'),
      text: tr(
        lang,
        'Une question courte pour valider l’acquis, avec explication immédiate dès votre réponse.',
        'سؤال قصير للتحقق من الفهم مع شرح فوري بمجرّد الإجابة.',
        'A quick challenge question to lock it in, with instant explanation.'
      ),
    },
  ];

  const extras = [
    {
      icon: <Library className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      accent: 'border-cyan-500/40 bg-cyan-50/75 dark:bg-cyan-950/25',
      title: tr(lang, 'Catalogue complet', 'دليل الدارات الكامل', 'Full Circuit Catalog'),
      text: tr(
        lang,
        `${totalCircuits} montages réels à simuler : alimentation, capteur, commande de moteur…`,
        `${totalCircuits} دارة حقيقية للمحاكاة: تغذية، حساسات، قيادة محركات…`,
        `${totalCircuits} real circuits to simulate: supplies, sensors, motor drives…`
      ),
    },
    {
      icon: <Wrench className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      accent: 'border-amber-500/40 bg-amber-50/75 dark:bg-amber-950/25',
      title: tr(lang, 'Outils d’atelier', 'أدوات الورشة', 'Workbench Tools'),
      text: tr(
        lang,
        'Calculateurs, décodeurs de marquage couleur/CMS et testeurs interactifs.',
        'حاسبات، مفكّكات رموز الألوان/CMS وفاحصات تفاعلية.',
        'Calculators, color/SMD marking decoders and interactive testers.'
      ),
    },
    {
      icon: <Presentation className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      accent: 'border-emerald-500/40 bg-emerald-50/75 dark:bg-emerald-950/25',
      title: tr(lang, 'Mode enseignant', 'وضع المعلّم', 'Teacher Mode'),
      text: tr(
        lang,
        'Affichage épuré et agrandi pour projeter chaque expérience en classe.',
        'عرض مبسّط ومكبّر لعرض التجارب في القسم.',
        'A clean, enlarged layout designed for classroom projection.'
      ),
    },
  ];

  return (
    <div className="hw-home-canvas flex flex-col gap-12 py-1">
      {/* 1 · Ultra-Vivid Kinetic Hero */}
      <section className="hw-vivid-hero rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden">
        {/* Continuous animated oscilloscope backdrop wave */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-25"
          viewBox="0 0 800 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g className="hw-wave-scroll">
            <path
              d="M 0 70 Q 40 15, 80 70 T 160 70 T 240 70 T 320 70 T 400 70 T 480 70 T 560 70 T 640 70 T 720 70 T 800 70 T 880 70 T 960 70"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.5"
            />
            <path
              d="M 0 85 H 40 V 45 H 80 V 85 H 120 V 45 H 160 V 85 H 200 V 45 H 240 V 85 H 280 V 45 H 320 V 85 H 360 V 45 H 400 V 85 H 440 V 45 H 480 V 85 H 520 V 45 H 560 V 85 H 600 V 45 H 640 V 85 H 680 V 45 H 720 V 85 H 760 V 45 H 800 V 85 H 840 V 45 H 880 V 85 H 920 V 45 H 960"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1.6"
              strokeDasharray="6 4"
            />
          </g>
        </svg>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_.8fr] gap-8 lg:gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs font-mono-num text-cyan-300">
              <span className="hw-live-dot" />
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span className={lang === 'ar' ? 'font-sans font-bold text-sm' : 'uppercase tracking-[.16em] font-bold'}>
                {tr(
                  lang,
                  'Studio d’électronique en direct · FR / EN / AR',
                  'استوديو الإلكترونيات الحيّ · FR / EN / AR',
                  'Live Electronics Studio · FR / EN / AR'
                )}
              </span>
            </div>

            <h1 className="mt-4 max-w-2xl text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight text-white">
              {tr(lang, 'Comprenez l’électronique ', 'افهم الإلكترونيات ', 'Master electronics ')}
              <span className="hw-hero-gradient-text">
                {tr(
                  lang,
                  'en faisant vibrer chaque circuit.',
                  'بتشغيل كل دارة أمامك.',
                  'by bringing every circuit alive.'
                )}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-sky-100/85">
              {tr(
                lang,
                'Bougez la tension, changez une résistance et observez instantanément le courant, la puissance et les courbes d’oscilloscope — de la loi d’Ohm aux transistors de puissance.',
                'حرّك الجهد، بدّل المقاومة وشاهد فوراً التيار والقدرة ومنحنيات راسم الإشارة — من قانون أوم إلى ترانزستورات القدرة.',
                'Sweep voltage, swap a resistor and watch current, power and oscilloscope traces react instantly — from Ohm’s law to power transistors.'
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {last ? (
                <button
                  type="button"
                  onClick={() => onResume(last.id, last.chapter.id)}
                  className="hw-vivid-cta inline-flex items-center gap-3 rounded-xl px-5 py-3 text-start cursor-pointer"
                >
                  <PlayCircle className="w-6 h-6 shrink-0" />
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-extrabold">{tr(lang, 'Reprendre la leçon', 'تابع الدرس', 'Resume lesson')}</span>
                    <span className="text-xs font-semibold opacity-85">
                      {L(byId[last.id].title)} · {tr(lang, 'Ch.', 'ف.', 'Ch.')} {last.index + 1} · {shortTitle(L(last.chapter.title))}
                    </span>
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectTrack('resistor')}
                  className="hw-vivid-cta inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold cursor-pointer"
                >
                  {tr(lang, 'Démarrer : la loi d’Ohm', 'ابدأ: قانون أوم', 'Start: Ohm’s law')}
                  <ArrowRight className={arrow} />
                </button>
              )}

              <button
                type="button"
                onClick={scrollToPath}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-400/10 px-5 py-3.5 text-sm font-bold text-cyan-200 hover:bg-cyan-400/20 cursor-pointer transition-colors"
              >
                {tr(lang, 'Explorer les 10 filières', 'استكشف المسارات العشرة', 'Explore all 10 tracks')}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
              {[
                { v: HOME_TRACKS.length, l: tr(lang, 'filières', 'مسارات', 'tracks'), c: 'border-cyan-400 text-cyan-300' },
                { v: totalChapters, l: tr(lang, 'chapitres', 'فصلاً', 'chapters'), c: 'border-amber-400 text-amber-300' },
                { v: totalCircuits, l: tr(lang, 'montages réels', 'دارة حقيقية', 'real circuits'), c: 'border-emerald-400 text-emerald-300' },
                { v: 3, l: tr(lang, 'langues', 'لغات', 'languages'), c: 'border-fuchsia-400 text-fuchsia-300' },
              ].map((s) => (
                <div key={s.l} className={`border-s-2 ${s.c} ps-3`}>
                  <dd className="font-mono-num text-2xl font-extrabold">{s.v}</dd>
                  <dt className="text-xs text-slate-300 font-medium">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>

          <OhmMiniLab lang={lang} onOpen={() => onSelectTrack('resistor')} />
        </div>
      </section>

      {/* 1b · Formula ticker */}
      <div className="hk-ticker -mt-6" dir="ltr" aria-hidden="true">
        <div className="hk-ticker-track">
          {[0, 1].map((rep) => (
            <span key={rep} className="flex shrink-0 items-center gap-8 pe-8">
              {KEY_FORMULAS.map((k) => (
                <span key={k.f} className="inline-flex items-center gap-2 font-mono-num text-sm whitespace-nowrap" dir="ltr">
                  <span className="h-2 w-2 rounded-full" style={{ background: TRACK_HEX[byNum[k.track].id] }} />
                  <span className="text-stone-500 dark:text-stone-400">{k.track}</span>
                  <span className="font-semibold text-stone-800 dark:text-stone-100">{k.f}</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 2 · Live Interactive Signal Launchpad Strip */}
      <section aria-label={tr(lang, 'Signaux clés en direct', 'إشارات حيّة', 'Live key signals')}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {liveSignals.map((sig) => (
            <button
              key={sig.id}
              type="button"
              onClick={() => onSelectTrack(sig.id)}
              className="hw-signal-tile group text-start rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer overflow-hidden"
            >
              <span className={`absolute inset-y-0 start-0 w-1.5 ${sig.barClass}`} aria-hidden="true" />
              <div className="ps-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] font-mono-num font-bold uppercase tracking-wider" style={{ color: sig.color }}>
                  <Activity className="w-3.5 h-3.5" />
                  <span>{sig.badge}</span>
                </div>
                <div className="mt-1 font-bold text-sm text-stone-900 dark:text-stone-50 truncate">{sig.title}</div>
                <div className="mt-0.5 font-mono-num text-xs text-stone-500 dark:text-slate-400" dir="ltr">
                  {sig.sub}
                </div>
              </div>

              <svg viewBox="0 0 80 34" className="w-20 h-9 shrink-0 rounded-lg bg-slate-950 p-1 border border-slate-800" direction="ltr" aria-hidden="true">
                <line x1="0" y1="17" x2="80" y2="17" stroke="rgba(148,163,184,0.2)" strokeDasharray="2 2" />
                <path d={sig.wave} fill="none" stroke={sig.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </section>

      {/* 3 · Electrified 4-Level Track Grid */}
      <section id="parcours" className="scroll-mt-24 flex flex-col gap-9">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<Route className="w-4 h-4" />}
          kicker={tr(lang, 'Parcours interactif', 'المسار التفاعلي', 'Interactive path')}
          title={tr(
            lang,
            `${HOME_TRACKS.length} filières haute couleur, ${LEVELS.length} niveaux progressifs`,
            `${HOME_TRACKS.length} مسارات حيوية و${LEVELS.length} مستويات متدرّجة`,
            `${HOME_TRACKS.length} vivid tracks, ${LEVELS.length} progressive levels`
          )}
          lead={tr(
            lang,
            'Chaque filière possède sa propre couleur, ses prérequis et son barregraphe à LED.',
            'لكل مسار لونه الكهربائي الخاص، متطلّباته المسبقة وشريط LED لمتابعة تقدّمك.',
            'Every track has its own signature color, prerequisites and glowing LED progress meter.'
          )}
        />

        <div className="relative flex flex-col gap-10">
          <div
            className="hidden lg:block absolute top-6 bottom-6 start-[17px] w-[3px] rounded-full bg-gradient-to-b from-rose-500 via-fuchsia-500 via-indigo-500 to-cyan-400 opacity-70 pointer-events-none"
            aria-hidden="true"
          />

          {LEVELS.map((lv) => {
            const tracks = HOME_TRACKS.filter((t) => t.level === lv.level);
            return (
              <div key={lv.level} className="relative grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-5 lg:gap-8">
                <div className="lg:pt-1">
                  <div className="flex items-center gap-3">
                    <span
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${LEVEL_BADGES[lv.level]} shadow-lg font-mono-num text-sm font-extrabold text-white`}
                    >
                      0{lv.level}
                    </span>
                    <div>
                      <div
                        className={`text-[11px] font-bold text-stone-500 dark:text-cyan-300/80 ${
                          lang === 'ar' ? '' : 'font-mono-num uppercase tracking-wider'
                        }`}
                      >
                        {tr(lang, 'Niveau', 'المستوى', 'Level')} {lv.level}
                      </div>
                      <h3 className="text-lg font-extrabold text-stone-900 dark:text-stone-50 leading-tight">{L(lv.title)}</h3>
                    </div>
                  </div>
                  <p className="mt-2 ps-12 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{L(lv.aim)}</p>
                </div>

                <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${tracks.length === 3 ? 'xl:grid-cols-3' : ''}`}>
                  {tracks.map((t) => {
                    const [ch, ci] = counts[t.id];
                    const pr = progress[t.id];
                    const started = pr.done > 0;
                    const pct = pr.total ? Math.round((pr.done / pr.total) * 100) : 0;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onSelectTrack(t.id)}
                        style={{ ['--track-glow' as string]: `${t.hex}4a` } as React.CSSProperties}
                        className={`hw-vivid-card group relative text-start rounded-2xl overflow-hidden flex flex-col cursor-pointer ${t.hover}`}
                      >
                        <span className={`h-1.5 w-full ${t.bar}`} aria-hidden="true" />
                        <div className="p-5 flex flex-col gap-3 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className={`text-xs font-extrabold ${t.text}`}>
                                <span className="font-mono-num">{t.num}</span> · {L(t.kicker)}
                              </div>
                              <h4 className="mt-1 text-lg font-extrabold leading-snug text-stone-900 dark:text-stone-50">
                                {L(t.title)}
                              </h4>
                            </div>
                            <div className="rounded-xl bg-slate-950/90 p-1 shadow-md ring-1 ring-white/10 group-hover:scale-105 transition-transform">
                              {TRACK_EMBLEMS[t.id]('w-12 h-12 shrink-0')}
                            </div>
                          </div>


                          <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-200">
                            <span className="font-bold">{tr(lang, 'Objectif : ', 'الهدف: ', 'Goal: ')}</span>
                            {L(t.goal)}
                          </p>

                          <div className="mt-auto pt-1 text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                            {t.prereq.length === 0 ? (
                              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                {tr(lang, 'Point de départ idéal', 'نقطة بداية مثالية', 'Ideal starting point')}
                              </span>
                            ) : (
                              <span>
                                {tr(lang, 'Prérequis : ', 'المتطلّبات: ', 'Requires: ')}
                                <span className="font-mono-num text-stone-800 dark:text-stone-200">
                                  {t.prereq.map((n) => `${n} ${L(byNum[n].short)}`).join(' · ')}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-stone-200/80 dark:border-white/10 px-5 py-3 text-xs flex flex-col gap-2 bg-stone-50/75 dark:bg-black/25">
                          <div className="flex items-center gap-1" aria-hidden="true">
                            {pr.leds.map((st, k) => (
                              <span
                                key={k}
                                style={st === 2 ? { boxShadow: `0 0 8px ${t.hex}` } : undefined}
                                className={`h-2 flex-1 rounded-sm transition-all ${
                                  st === 2 ? t.bar : st === 1 ? `${t.bar} opacity-45` : 'bg-stone-300/80 dark:bg-slate-700'
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-medium text-stone-600 dark:text-slate-300">
                              {started
                                ? tr(
                                    lang,
                                    `${pr.chaptersDone}/${ch} chapitres · ${pct} %`,
                                    `${pr.chaptersDone}/${ch} فصول · ${pct} %`,
                                    `${pr.chaptersDone}/${ch} chapters · ${pct} %`
                                  )
                                : `${ch} ${tr(lang, 'chapitres', 'فصول', 'chapters')} · ${ci} ${tr(lang, 'montages', 'دارة', 'circuits')}`}
                            </span>
                            <span className={`inline-flex items-center gap-1 font-extrabold ${t.text}`}>
                              {pct === 100
                                ? tr(lang, 'Revoir', 'راجع', 'Review')
                                : started
                                ? tr(lang, 'Continuer', 'تابع', 'Continue')
                                : tr(lang, 'Lancer', 'ابدأ', 'Launch')}
                              <ArrowRight className={`${arrow} transition-transform group-hover:translate-x-1`} />
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3b · Cas pratiques : appareils réels étudiés de bout en bout */}
      <section id="cas-pratiques" className="scroll-mt-24 flex flex-col gap-6">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<FlaskConical className="w-4 h-4" />}
          kicker={tr(lang, 'Cas pratiques', 'حالات تطبيقية', 'Practical cases')}
          title={tr(lang, 'Des cartes réelles, étudiées de bout en bout', 'بطاقات حقيقية تُدرس من البداية إلى النهاية', 'Real boards, studied end to end')}
          lead={tr(
            lang,
            'Après les composants, un appareil complet : carte PCB, schéma animé, oscilloscope et pannes à diagnostiquer.',
            'بعد المكوّنات، جهاز كامل: بطاقة PCB ومخطط متحرّك وراسم إشارة وأعطال للتشخيص.',
            'After the components, a complete device: PCB board, animated schematic, oscilloscope and faults to diagnose.'
          )}
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PRACTICAL_CASES.map((pc) => {
            const prog = trackProgress(`case-${pc.id}`, pc.chapters);
            const pct = prog.total ? Math.round((100 * prog.done) / prog.total) : 0;
            return (
              <button
                key={pc.id}
                type="button"
                onClick={() => onOpenCase(pc.id)}
                className="hw-vivid-card group text-start rounded-2xl p-5 sm:p-6 flex flex-col gap-3 cursor-pointer border border-orange-300/60 dark:border-orange-500/30 hover:border-orange-500 transition-colors"
              >
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-300">
                  <CircuitBoard className="w-4 h-4" />
                  {pc.level[lang]} · {pc.chapters.length} {tr(lang, 'chapitres', 'فصول', 'chapters')}
                </div>
                <h3 className="text-xl font-extrabold text-stone-900 dark:text-stone-50">{pc.title[lang]}</h3>
                <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300 line-clamp-3">{pc.subtitle[lang]}</p>
                <div className="flex flex-wrap gap-1.5">
                  {pc.tags.map((tg) => (
                    <span key={tg} className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-200">
                      {tg}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400">{pc.prereq[lang]}</p>
                <div className="mt-1 flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                    <div className="h-full bg-orange-500" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-stone-600 dark:text-stone-300">{pct} %</span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-orange-700 dark:text-orange-300">
                    {prog.done > 0 ? tr(lang, 'Continuer', 'تابع', 'Continue') : tr(lang, 'Ouvrir', 'افتح', 'Open')}
                    <ArrowRight className={`${arrow} transition-transform group-hover:translate-x-1`} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4 · Vivid 6-Step Kinetic Method Deck */}
      <section className="flex flex-col gap-6">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<ListChecks className="w-4 h-4" />}
          kicker={tr(lang, 'Méthode', 'المنهجية', 'Method')}
          title={tr(lang, 'Une leçon en 6 étapes actives', 'درس في 6 خطوات نشطة', 'A lesson in 6 active steps')}
          lead={tr(
            lang,
            'Le banc de mesure reste allumé et connecté à chaque étape du cours pour voir la physique en direct.',
            'تبقى منصّة القياس مشتغلة ومربوطة بكل خطوة من الدرس لرؤية الفيزياء مباشرة.',
            'The measurement bench stays live at every step so you see the physics happen in real time.'
          )}
        />

        <ol className="hw-method-deck hw-trace relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 rounded-3xl p-6 sm:p-7">
          {steps.map((s, k) => (
            <li key={k} className="relative flex flex-col items-start">
              <span
                className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full ring-4 shadow-lg ${STEP_RING_STYLES[k]}`}
              >
                {s.icon}
              </span>
              <h3 className="mt-3.5 font-extrabold text-white">
                <span className="font-mono-num text-xs text-cyan-300 me-1.5">{String(k + 1).padStart(2, '0')}</span>
                {s.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-600 dark:text-stone-400">
          <span className="inline-flex items-center gap-1.5">
            <PanelLeft className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            {tr(lang, 'Sommaire repliable à gauche', 'فهرس قابل للطيّ على الجانب', 'Collapsible contents')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Keyboard className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <kbd className="rounded border border-stone-300 dark:border-stone-700 px-1 font-mono-num">←</kbd>
            <kbd className="rounded border border-stone-300 dark:border-stone-700 px-1 font-mono-num">→</kbd>
            {tr(lang, 'changer d’étape', 'تغيير الخطوة', 'change step')}
            <kbd className="ms-2 rounded border border-stone-300 dark:border-stone-700 px-1 font-mono-num">R</kbd>
            {tr(lang, 'remettre le banc à zéro', 'إعادة ضبط المنصّة', 'reset the bench')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FlaskConical className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {tr(lang, 'Progression enregistrée sur cet appareil', 'التقدّم محفوظ على هذا الجهاز', 'Progress saved on this device')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {extras.map((x) => (
            <div key={x.title} className={`flex gap-3.5 rounded-2xl border p-4 shadow-sm ${x.accent}`}>
              <span className="mt-0.5 shrink-0">{x.icon}</span>
              <div>
                <div className="text-sm font-extrabold text-stone-900 dark:text-stone-50">{x.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5 · Backlit Formula Matrix */}
      <section className="flex flex-col gap-6">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<Sigma className="w-4 h-4" />}
          kicker={tr(lang, 'Aide-mémoire', 'ملخّص', 'Cheat sheet')}
          title={tr(
            lang,
            `Les ${KEY_FORMULAS.length} relations à connaître`,
            `العلاقات الـ ${KEY_FORMULAS.length} الأساسية`,
            `The ${KEY_FORMULAS.length} relations to know`
          )}
          lead={tr(
            lang,
            'Cliquez sur une formule pour ouvrir immédiatement la filière correspondante.',
            'انقر على معادلة لفتح المسار المقابل لها فوراً.',
            'Click any formula to jump straight into the track that teaches it.'
          )}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {KEY_FORMULAS.map((k) => {
            const t = byNum[k.track];
            return (
              <button
                key={k.f}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                style={{ ['--track-glow' as string]: `${t.hex}3b` } as React.CSSProperties}
                className={`hw-vivid-card relative text-start rounded-xl p-4 ps-5 overflow-hidden cursor-pointer ${t.hover}`}
              >
                <span className={`absolute inset-y-0 start-0 w-1.5 ${t.bar}`} aria-hidden="true" />
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-stone-700 dark:text-stone-200">{L(k.name)}</span>
                  <span className={`font-mono-num font-extrabold ${t.text}`}>{k.track}</span>
                </div>
                <div className="mt-2 font-mono-num text-[15px] font-bold text-stone-900 dark:text-white" dir="ltr">
                  {k.f}
                </div>
                <div className="mt-1 text-[11px] font-mono-num text-stone-500 dark:text-slate-400" dir="ltr">
                  {k.units}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6 · Quick reference */}
      <section className="hw-vivid-card rounded-2xl p-5 sm:p-6">
        <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-50">
          {tr(lang, 'Repère comparatif des filières', 'مقارنة سريعة بين المسارات', 'Track quick reference')}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-stone-200 dark:border-white/10 text-xs text-stone-500 dark:text-slate-400">
                <th className="py-2.5 pe-4 text-start font-bold">{tr(lang, 'Filière', 'المسار', 'Track')}</th>
                <th className="py-2.5 pe-4 text-start font-bold">{tr(lang, 'Grandeurs clés', 'المقادير الأساسية', 'Key quantities')}</th>
                <th className="py-2.5 pe-4 text-start font-bold">{tr(lang, 'Principe', 'المبدأ', 'Principle')}</th>
                <th className="py-2.5 text-start font-bold">{tr(lang, 'Outils du labo', 'أدوات المختبر', 'Lab tools')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-white/10 text-stone-700 dark:text-slate-300">
              {HOME_TRACKS.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/90 dark:hover:bg-white/5 transition-colors">
                  <td className="py-2.5 pe-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectTrack(t.id)}
                      className={`inline-flex items-center gap-2 font-bold hover:underline cursor-pointer ${t.text}`}
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${t.bar}`} aria-hidden="true" />
                      <span className="font-mono-num">{t.num}</span> {L(t.title)}
                    </button>
                  </td>
                  <td className="py-2.5 pe-4 font-mono-num text-xs">{L(t.focus)}</td>
                  <td className="py-2.5 pe-4 text-xs">{L(t.principle)}</td>
                  <td className="py-2.5 font-mono-num text-xs">{L(t.tools)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
