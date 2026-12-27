import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  Calculator,
  CircuitBoard,
  FlaskConical,
  Keyboard,
  Library,
  Lightbulb,
  ListChecks,
  PanelLeft,
  PlayCircle,
  Presentation,
  Sigma,
  Trophy,
  Wrench,
} from 'lucide-react';
import { ChapterDef, Lang, tr } from '../../types';
import { readLastLesson, shortTitle, trackProgress } from '../lesson/lessonSteps';
import { HOME_TRACKS, HomeTrackId, KEY_FORMULAS, LEVELS } from './homeData';
import { TRACK_EMBLEMS } from './TrackEmblems';
import { PRACTICAL_CASES, PracticalCaseId } from '../../data/practicalCases';
import { HeroCoursePcbFigure } from './HeroCoursePcbFigure';
import { CASE_EMBLEMS } from '../cases/CaseEmblems';

export interface HomeViewProps {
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
  smpsChapterCount: number;
  smpsCatalogCount: number;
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

const SectionHeading: React.FC<{
  index: string;
  kicker: string;
  title: string;
  lead?: string;
  ar?: boolean;
}> = ({ index, kicker, title, lead, ar }) => (
  <div className="border-b-[1.5px] border-[#0078BF] dark:border-sky-400/60 pb-3 flex flex-col gap-1.5">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <span className="font-mono-num text-xs font-bold text-[#00875A] dark:text-emerald-400">{index}</span>
        <span
          className={`text-[11px] font-bold text-[#0078BF] dark:text-sky-300 ${
            ar ? '' : 'font-mono-num uppercase tracking-[.14em]'
          }`}
        >
          {kicker}
        </span>
      </div>
    </div>
    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0078BF] dark:text-sky-100">
      {title}
    </h2>
    {lead && (
      <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#005892] dark:text-sky-100/90">
        {lead}
      </p>
    )}
  </div>
);

export const RisoHomeView: React.FC<HomeViewProps> = (props) => {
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
    smps: [props.smpsChapterCount, props.smpsCatalogCount],
  };

  const totalChapters = Object.values(counts).reduce((s, [c]) => s + c, 0);
  const totalCircuits = Object.values(counts).reduce((s, [, m]) => s + m, 0);
  const byNum = Object.fromEntries(HOME_TRACKS.map((t) => [t.num, t]));
  const byId = Object.fromEntries(HOME_TRACKS.map((t) => [t.id, t])) as Record<HomeTrackId, (typeof HOME_TRACKS)[number]>;

  const scrollToPath = () => document.getElementById('parcours')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const launchpadCards: {
    id: HomeTrackId;
    num: string;
    tag: string;
    title: string;
    formula: string;
    variant: 'green' | 'blue';
    waveType: 'ohm' | 'rc' | 'pn' | 'pwm';
  }[] = [
    {
      id: 'resistor',
      num: '01',
      tag: 'OHM',
      title: tr(lang, 'Courant continu', 'تيار مستمر', 'DC Current'),
      formula: 'U = R · I',
      variant: 'green',
      waveType: 'ohm',
    },
    {
      id: 'capacitor',
      num: '03',
      tag: 'RC',
      title: tr(lang, 'Charge exponentielle', 'شحن أُسّي', 'Exponential charge'),
      formula: 'τ = R · C',
      variant: 'blue',
      waveType: 'rc',
    },
    {
      id: 'diode',
      num: '05',
      tag: 'PN',
      title: tr(lang, 'Redressement AC→DC', 'تقويم AC→DC', 'AC→DC rectification'),
      formula: 'V_F ≈ 0,7 V',
      variant: 'green',
      waveType: 'pn',
    },
    {
      id: 'mosfet',
      num: '09',
      tag: 'PWM',
      title: tr(lang, 'Commutation puissance', 'تبديل القدرة', 'Power switching'),
      formula: 'V_GS > V_th',
      variant: 'blue',
      waveType: 'pwm',
    },
  ];

  const steps = [
    {
      icon: <Lightbulb className="w-4 h-4" />,
      title: tr(lang, 'Principe', 'المبدأ', 'Principle'),
      text: tr(
        lang,
        'Une image concrète du quotidien pour saisir l’intuition avant toute équation.',
        'صورة يومية ملموسة لاستيعاب الفكرة قبل أي معادلة.',
        'An everyday picture to grasp the core intuition before any equation.'
      ),
    },
    {
      icon: <BookOpenCheck className="w-4 h-4" />,
      title: tr(lang, 'Théorie', 'النظرية', 'Theory'),
      text: tr(
        lang,
        'Une notion claire avec le banc juste à côté : bougez un curseur, voyez l’effet.',
        'مفهوم واضح والمنصّة بجانبه: حرّك مؤشراً وشاهد الأثر فوراً.',
        'One crisp concept beside the live bench: move a slider and watch it react.'
      ),
    },
    {
      icon: <Sigma className="w-4 h-4" />,
      title: tr(lang, 'Formule', 'الصيغة', 'Formula'),
      text: tr(
        lang,
        'Chaque lettre expliquée avec son unité pour relier les mesures à la loi physique.',
        'كل رمز مشروح مع وحدته لربط القياسات بالقانون الفيزيائي.',
        'Every variable and unit explained to connect meter readings to physics.'
      ),
    },
    {
      icon: <CircuitBoard className="w-4 h-4" />,
      title: tr(lang, 'Montage', 'التركيب', 'Circuit'),
      text: tr(
        lang,
        'Un vrai circuit en carte PCB animée, schéma électrique et oscilloscope synchronisé.',
        'دارة حقيقية كلوحة PCB متحرّكة ومخطط وراسم إشارة متزامن.',
        'A real animated PCB board, schematic diagram and synchronized scope.'
      ),
    },
    {
      icon: <Calculator className="w-4 h-4" />,
      title: tr(lang, 'Calcul', 'الحساب', 'Calculation'),
      text: tr(
        lang,
        'Le calcul pas à pas avec les valeurs exactes affichées par les instruments.',
        'الحساب خطوة بخطوة بالقيم نفسها التي تعرضها أجهزة القياس.',
        'Step-by-step math using the exact live numbers on the instruments.'
      ),
    },
    {
      icon: <Trophy className="w-4 h-4" />,
      title: tr(lang, 'Défi', 'التحدّي', 'Challenge'),
      text: tr(
        lang,
        'Une question ciblée pour valider l’acquis avec retour immédiat et détaillé.',
        'سؤال مركّز للتحقق من الفهم مع تصحيح فوري ومفصّل.',
        'A focused question to lock in understanding with instant feedback.'
      ),
    },
  ];

  const extras = [
    {
      icon: <Library className="w-4 h-4 text-[#00875A] dark:text-emerald-400" />,
      title: tr(lang, 'Catalogue complet', 'دليل الدارات الكامل', 'Full Circuit Catalog'),
      text: tr(
        lang,
        `${totalCircuits} montages réels à simuler : alimentation, capteur, commande de moteur…`,
        `${totalCircuits} دارة حقيقية للمحاكاة: تغذية، حساسات، قيادة محركات…`,
        `${totalCircuits} real circuits to simulate: supplies, sensors, motor drives…`
      ),
    },
    {
      icon: <Wrench className="w-4 h-4 text-[#0078BF] dark:text-sky-400" />,
      title: tr(lang, 'Outils d’atelier', 'أدوات الورشة', 'Workbench Tools'),
      text: tr(
        lang,
        'Calculateurs, décodeurs de marquage couleur/CMS et testeurs interactifs.',
        'حاسبات، مفكّكات رموز الألوان/CMS وفاحصات تفاعلية.',
        'Calculators, color/SMD marking decoders and interactive testers.'
      ),
    },
    {
      icon: <Presentation className="w-4 h-4 text-[#00875A] dark:text-emerald-400" />,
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
    <div className="flex flex-col gap-12 pt-2 pb-6">
      {/* 1 · Swiss Grid × Risographie Hero */}
      <section className="relative grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-8 lg:gap-10 items-start pt-2 pb-4">
        {/* Background animated sinusoidal & square wave signals (from classic studio hero) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-60 sm:h-64 overflow-hidden opacity-[0.14] dark:opacity-[0.20] z-0"
          aria-hidden="true"
        >
          <svg className="h-full w-full" viewBox="0 0 800 160" preserveAspectRatio="none">
            <g className="hw-wave-scroll">
              <path
                d="M 0 80 Q 40 -12, 80 80 T 160 80 T 240 80 T 320 80 T 400 80 T 480 80 T 560 80 T 640 80 T 720 80 T 800 80 T 880 80 T 960 80"
                fill="none"
                className="stroke-[#0078BF] dark:stroke-sky-400"
                strokeWidth="3.2"
              />
              <path
                d="M 0 118 H 40 V 36 H 80 V 118 H 120 V 36 H 160 V 118 H 200 V 36 H 240 V 118 H 280 V 36 H 320 V 118 H 360 V 36 H 400 V 118 H 440 V 36 H 480 V 118 H 520 V 36 H 560 V 118 H 600 V 36 H 640 V 118 H 680 V 36 H 720 V 118 H 760 V 36 H 800 V 118 H 840 V 36 H 880 V 118 H 920 V 36 H 960"
                fill="none"
                className="stroke-[#00875A] dark:stroke-emerald-400"
                strokeWidth="2.4"
                strokeDasharray="8 5"
              />
            </g>
          </svg>
        </div>

        {/* Left Column */}
        <div className="relative z-10 flex flex-col justify-between gap-7">
          <div>
            <div className="flex items-start gap-2 text-[11px] font-mono-num font-bold tracking-[0.09em] uppercase text-[#0078BF] dark:text-sky-300">
              <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[#00875A] dark:bg-emerald-400 shrink-0" aria-hidden="true" />
              <div className="leading-[1.35]">
                <div>{tr(lang, 'STUDIO D’ÉLECTRONIQUE EN DIRECT', 'استوديو الإلكترونيات الحيّ', 'LIVE ELECTRONICS STUDIO')}</div>
                <div className="opacity-85">FR / EN / AR — {tr(lang, 'DE LA LOI D’OHM AUX TRANSFORMATEURS', 'من قانون أوم إلى المحوّلات', 'FROM OHM’S LAW TO TRANSFORMERS')}</div>
              </div>
            </div>

            <h1 className="mt-5 text-[2.45rem] sm:text-[3.35rem] xl:text-[3.95rem] font-extrabold leading-[1.01] tracking-[-0.035em] text-[#0078BF] dark:text-sky-100 [text-wrap:balance]">
              {lang === 'fr' ? (
                <>
                  De la loi d’Ohm <span className="text-[#00875A] dark:text-emerald-400">aux</span>{' '}
                  <span className="inline-block bg-[#00875A] dark:bg-emerald-600 text-white px-2.5 pb-1 pt-0.5 leading-none">
                    transformateurs
                  </span>{' '}
                  : maîtrisez l’électronique de puissance.
                </>
              ) : lang === 'ar' ? (
                <>
                  من قانون أوم <span className="text-[#00875A] dark:text-emerald-400">إلى</span>{' '}
                  <span className="inline-block bg-[#00875A] dark:bg-emerald-600 text-white px-2.5 pb-1 pt-0.5 leading-none">
                    المحوّلات
                  </span>{' '}
                  : تعلّم إلكترونيات القدرة مباشرة.
                </>
              ) : (
                <>
                  From Ohm’s law <span className="text-[#00875A] dark:text-emerald-400">to</span>{' '}
                  <span className="inline-block bg-[#00875A] dark:bg-emerald-600 text-white px-2.5 pb-1 pt-0.5 leading-none">
                    transformers
                  </span>
                  : master power electronics live.
                </>
              )}
            </h1>
          </div>

          {/* Sub-split: intro paragraph + stacked dual-action box */}
          <div className="grid grid-cols-1 sm:grid-cols-[1.08fr_0.92fr] gap-5 items-end pt-1">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#005288] dark:text-sky-100 font-medium">
              {tr(
                lang,
                'Des bases essentielles — loi d’Ohm, lois de Kirchhoff, condensateurs et bobines — jusqu’à l’électronique de puissance, aux transformateurs et aux alimentations à découpage : réglez chaque composant et observez tensions, courants et oscillogrammes en direct.',
                'من الأساسيات — قانون أوم وقوانين كيرشوف والمكثّفات والوشائع — وصولاً إلى إلكترونيات القدرة والمحوّلات والتغذيات بالتقطيع: اضبط كل مكوّن وشاهد الجهود والتيارات ومنحنيات راسم الإشارة مباشرة.',
                'From essential fundamentals — Ohm’s law, Kirchhoff’s laws, capacitors and inductors — up to power electronics, transformers and switch-mode supplies: tune any component and watch voltages, currents and oscilloscope waveforms react live.'
              )}
            </p>

            <div className="border-[1.5px] border-[#0078BF] dark:border-sky-400/70 bg-white dark:bg-[#0d1b2c]">
              {last ? (
                <button
                  type="button"
                  onClick={() => onResume(last.id, last.chapter.id)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 font-bold text-sm hover:bg-[#0066a4] dark:hover:bg-sky-400 transition-colors cursor-pointer text-start"
                >
                  <span className="min-w-0">
                    <span className="block truncate">{tr(lang, 'Reprendre la leçon', 'تابع الدرس', 'Resume lesson')}</span>
                    <span className="block text-[11px] font-mono-num opacity-85 truncate">
                      {L(byId[last.id].short)} · {tr(lang, 'Ch.', 'ف.', 'Ch.')} {last.index + 1} · {shortTitle(L(last.chapter.title))}
                    </span>
                  </span>
                  <PlayCircle className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectTrack('resistor')}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 font-bold text-sm hover:bg-[#0066a4] dark:hover:bg-sky-400 transition-colors cursor-pointer text-start"
                >
                  <span className="whitespace-nowrap">{tr(lang, 'Démarrer : la loi d’Ohm', 'ابدأ: قانون أوم', 'Start: Ohm’s law')}</span>
                  <ArrowRight className={arrow} />
                </button>
              )}

              <button
                type="button"
                onClick={scrollToPath}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 border-t-[1.5px] border-[#0078BF] dark:border-sky-400/70 text-[#0078BF] dark:text-sky-200 font-bold text-sm hover:bg-[#0078BF]/8 dark:hover:bg-sky-400/10 transition-colors cursor-pointer text-start"
              >
                <span className="whitespace-nowrap">{tr(lang, 'Explorer les 10 filières', 'استكشف المسارات العشرة', 'Explore all 10 tracks')}</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Static Translucent Exploded SMPS PCB in Course 2.5D Style */}
        <div className="relative z-10 flex items-center justify-center">
          <div
            className="riso-halftone pointer-events-none absolute -top-8 -end-6 h-40 w-40 z-0 opacity-60"
            aria-hidden="true"
          />
          <figure className="relative z-10 w-full max-w-[560px]">
            <HeroCoursePcbFigure lang={lang} />
          </figure>
        </div>
      </section>

      {/* 2 · Crisp 4-Column Framed Stats Strip */}
      <section aria-label={tr(lang, 'Chiffres clés', 'أرقام أساسية', 'Key metrics')}>
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t-[2.5px] border-b border-[#0078BF] dark:border-sky-400/70">
          {[
            {
              val: HOME_TRACKS.length,
              letter: 'A',
              label: tr(lang, 'FILIÈRES', 'مسارات', 'TRACKS'),
              greenNum: false,
            },
            {
              val: totalChapters,
              letter: 'B',
              label: tr(lang, 'CHAPITRES', 'فصلاً', 'CHAPTERS'),
              greenNum: true,
            },
            {
              val: totalCircuits,
              letter: 'C',
              label: tr(lang, 'MONTAGES RÉELS', 'دارة حقيقية', 'REAL CIRCUITS'),
              greenNum: false,
            },
            {
              val: 3,
              letter: 'D',
              label: tr(lang, 'LANGUES', 'لغات', 'LANGUAGES'),
              greenNum: true,
            },
          ].map((stat, idx) => (
            <div
              key={stat.letter}
              className={`py-4 px-3 sm:px-5 flex flex-col justify-between ${
                idx < 3 ? 'lg:border-e border-[#0078BF]/55 dark:border-sky-400/35' : ''
              } ${idx % 2 === 0 ? 'border-e border-[#0078BF]/55 dark:border-sky-400/35 lg:border-e' : ''} ${
                idx < 2 ? 'border-b border-[#0078BF]/40 dark:border-sky-400/25 lg:border-b-0' : ''
              }`}
            >
              <dd
                className={`font-sans text-5xl sm:text-6xl font-extrabold leading-none tracking-tight tabular-nums ${
                  stat.greenNum ? 'text-[#00875A] dark:text-emerald-400' : 'text-[#0078BF] dark:text-sky-300'
                }`}
              >
                {stat.val}
              </dd>
              <dt className="mt-2.5 flex items-center gap-2 text-[11px] font-mono-num font-bold tracking-wider uppercase">
                <span className={stat.greenNum ? 'text-[#0078BF] dark:text-sky-300' : 'text-[#00875A] dark:text-emerald-400'}>
                  {stat.letter}
                </span>
                <span className="text-[#0078BF] dark:text-sky-200">{stat.label}</span>
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* 3 · "Les filières" 4-Card Launchpad Row */}
      <section aria-label={tr(lang, 'Aperçu des filières', 'نظرة على المسارات', 'Tracks overview')} className="flex flex-col gap-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-[1.5px] border-[#0078BF] dark:border-sky-400/60 pb-2">
          <h2 className="text-2xl sm:text-[1.85rem] font-extrabold tracking-tight text-[#0078BF] dark:text-sky-100">
            {tr(lang, 'Les filières', 'المسارات', 'The tracks')}
          </h2>
          <span className="font-mono-num text-[11px] font-bold uppercase tracking-[0.12em] text-[#0078BF] dark:text-sky-300">
            {tr(lang, '01–10 · DU COURANT CONTINU AU MOSFET', '01–10 · من التيار المستمر إلى MOSFET', '01–10 · FROM DC TO POWER MOSFET')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {launchpadCards.map((card) => {
            const isGreen = card.variant === 'green';
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectTrack(card.id)}
                className={`riso-card text-start p-4 flex flex-col justify-between gap-4 cursor-pointer ${
                  isGreen ? 'riso-shadow-green' : 'riso-shadow-blue'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-4xl sm:text-[2.6rem] font-extrabold leading-none tracking-tight tabular-nums ${
                        isGreen ? 'text-[#00875A] dark:text-emerald-400' : 'text-[#0078BF] dark:text-sky-300'
                      }`}
                    >
                      {card.num}
                    </span>
                    <span className="border border-[#0078BF] dark:border-sky-400/70 px-1.5 py-0.5 font-mono-num text-[10px] font-bold uppercase tracking-wider text-[#0078BF] dark:text-sky-200">
                      {card.tag}
                    </span>
                  </div>

                  <div className="mt-4 text-base font-extrabold text-[#0078BF] dark:text-sky-100 leading-snug">
                    {card.title}
                  </div>
                  <div className="mt-1 font-mono-num text-xs font-medium text-[#005892] dark:text-sky-200" dir="ltr">
                    {card.formula}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#0078BF]/35 dark:border-sky-400/30">
                  <svg viewBox="0 0 180 42" className="w-full h-10 block" aria-hidden="true">
                    {card.waveType === 'ohm' && (
                      <>
                        <line x1="8" y1="36" x2="172" y2="36" className="stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="1.3" />
                        <path d="M 10 34 L 166 8" fill="none" className="stroke-[#00875A] dark:stroke-emerald-400" strokeWidth="3.2" strokeLinecap="round" />
                      </>
                    )}
                    {card.waveType === 'rc' && (
                      <>
                        <line x1="8" y1="36" x2="172" y2="36" className="stroke-[#00875A] dark:stroke-emerald-400" strokeWidth="1.3" />
                        <path d="M 10 34 Q 34 8, 168 8" fill="none" className="stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="3.2" strokeLinecap="round" />
                      </>
                    )}
                    {card.waveType === 'pn' && (
                      <path
                        d="M 10 35 Q 29 4, 48 35 Q 67 4, 86 35 Q 105 4, 124 35 Q 143 4, 162 35"
                        fill="none"
                        className="stroke-[#00875A] dark:stroke-emerald-400"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {card.waveType === 'pwm' && (
                      <path
                        d="M 10 35 H 32 V 8 H 66 V 35 H 92 V 8 H 126 V 35 H 152 V 8 H 170"
                        fill="none"
                        className="stroke-[#0078BF] dark:stroke-sky-400"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                    )}
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3b · Formula Ticker Strip */}
      <div
        className="hk-ticker border-y border-[#0078BF]/45 dark:border-sky-400/35 py-2.5 bg-white/95 dark:bg-[#0b1827]/80"
        dir="ltr"
        aria-hidden="true"
      >
        <div className="hk-ticker-track">
          {[0, 1].map((rep) => (
            <span key={rep} className="flex shrink-0 items-center gap-8 pe-8">
              {KEY_FORMULAS.map((k, idx) => (
                <span key={`${rep}-${k.f}`} className="inline-flex items-center gap-2 font-mono-num text-xs whitespace-nowrap" dir="ltr">
                  <span
                    className={`h-2 w-2 ${idx % 2 === 0 ? 'bg-[#00875A]' : 'bg-[#0078BF] dark:bg-sky-400'}`}
                  />
                  <span className="text-[#00875A] dark:text-emerald-400 font-bold">{k.track}</span>
                  <span className="font-bold text-[#0078BF] dark:text-sky-100">{k.f}</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 4 · Full 4-Level 10-Track Grid */}
      <section id="parcours" className="scroll-mt-24 flex flex-col gap-9">
        <SectionHeading
          ar={lang === 'ar'}
          index="01"
          kicker={tr(lang, 'Parcours complet', 'المسار الكامل', 'Complete curriculum')}
          title={tr(
            lang,
            `${HOME_TRACKS.length} filières progressives en ${LEVELS.length} paliers`,
            `${HOME_TRACKS.length} مسارات متدرّجة في ${LEVELS.length} مستويات`,
            `${HOME_TRACKS.length} progressive tracks across ${LEVELS.length} levels`
          )}
          lead={tr(
            lang,
            'Chaque filière combine schémas animés, carte PCB interactive, calcul pas à pas et indicateur de progression.',
            'يجمع كل مسار بين المخططات المتحرّكة وبطاقة PCB التفاعلية والحساب خطوة بخطوة ومتابعة التقدّم.',
            'Every track pairs animated schematics, interactive PCB boards, step-by-step math and progress tracking.'
          )}
        />

        <div className="flex flex-col gap-10">
          {LEVELS.map((lv) => {
            const tracks = HOME_TRACKS.filter((t) => t.level === lv.level);
            return (
              <div key={lv.level} className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-5 lg:gap-8">
                <div className="lg:pt-1">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center font-mono-num text-sm font-extrabold text-white ${
                        lv.level % 2 === 1
                          ? 'bg-[#0078BF] dark:bg-sky-500 dark:text-slate-950'
                          : 'bg-[#00875A] dark:bg-emerald-600'
                      }`}
                    >
                      0{lv.level}
                    </span>
                    <div>
                      <div
                        className={`text-[11px] font-bold text-[#00875A] dark:text-emerald-400 ${
                          lang === 'ar' ? '' : 'font-mono-num uppercase tracking-wider'
                        }`}
                      >
                        {tr(lang, 'Niveau', 'المستوى', 'Level')} {lv.level}
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0078BF] dark:text-sky-100 leading-tight">
                        {L(lv.title)}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#005892] dark:text-sky-100/90">
                    {L(lv.aim)}
                  </p>
                </div>

                <div className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${tracks.length === 3 ? 'xl:grid-cols-3' : ''}`}>
                  {tracks.map((t, idx) => {
                    const [ch, ci] = counts[t.id];
                    const pr = progress[t.id];
                    const started = pr.done > 0;
                    const pct = pr.total ? Math.round((pr.done / pr.total) * 100) : 0;
                    const greenAccent = idx % 2 === 0;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onSelectTrack(t.id)}
                        className={`riso-card group text-start flex flex-col cursor-pointer ${
                          greenAccent ? 'riso-shadow-green' : 'riso-shadow-blue'
                        }`}
                      >
                        <div className="p-5 flex flex-col gap-3 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-xs font-mono-num font-bold text-[#00875A] dark:text-emerald-400 uppercase tracking-wider">
                                {t.num} · {L(t.kicker)}
                              </div>
                              <h4 className="mt-1 text-lg font-extrabold leading-snug text-[#0078BF] dark:text-sky-100">
                                {L(t.title)}
                              </h4>
                            </div>
                            <div className={`track-emblem shrink-0 overflow-hidden rounded-[2px] border p-0.5 transition-transform group-hover:scale-105 ${
                              greenAccent
                                ? 'border-[#00875A]/30 bg-white dark:border-emerald-400/50 dark:bg-[#eef4f8]'
                                : 'border-[#0078BF]/30 bg-white dark:border-sky-400/50 dark:bg-[#eef4f8]'
                            }`}>
                              {TRACK_EMBLEMS[t.id]('w-14 h-14 shrink-0')}
                            </div>
                          </div>

                          <p className="text-sm leading-relaxed text-[#005288] dark:text-sky-100/95">
                            <span className="font-bold text-[#0078BF] dark:text-sky-100">
                              {tr(lang, 'Objectif : ', 'الهدف: ', 'Goal: ')}
                            </span>
                            {L(t.goal)}
                          </p>

                          <div className="mt-auto pt-1 text-[11px] font-mono-num font-semibold text-[#005892] dark:text-sky-200">
                            {t.prereq.length === 0 ? (
                              <span className="text-[#00875A] dark:text-emerald-400 font-bold">
                                {tr(lang, '★ Point de départ recommandé', '★ نقطة البداية الموصى بها', '★ Recommended starting point')}
                              </span>
                            ) : (
                              <span>
                                {tr(lang, 'Prérequis : ', 'المتطلّبات: ', 'Requires: ')}
                                <span className="text-[#0078BF] dark:text-sky-100 font-bold">
                                  {t.prereq.map((n) => `${n} ${L(byNum[n].short)}`).join(' · ')}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="border-t-[1.5px] border-[#0078BF] dark:border-sky-400/50 px-5 py-3 text-xs flex flex-col gap-2 bg-[#0078BF]/[0.04] dark:bg-sky-950/35">
                          <div className="flex items-center gap-1" aria-hidden="true">
                            {pr.leds.map((st, k) => (
                              <span
                                key={k}
                                className={`h-1.5 flex-1 transition-all ${
                                  st === 2
                                    ? 'bg-[#00875A] dark:bg-emerald-400'
                                    : st === 1
                                    ? 'bg-[#0078BF] dark:bg-sky-400'
                                    : 'bg-[#0078BF]/20 dark:bg-sky-400/20'
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono-num font-medium text-[#005892] dark:text-sky-100/90">
                              {started
                                ? tr(
                                    lang,
                                    `${pr.chaptersDone}/${ch} ch. · ${pct} %`,
                                    `${pr.chaptersDone}/${ch} ف. · ${pct} %`,
                                    `${pr.chaptersDone}/${ch} ch. · ${pct} %`
                                  )
                                : `${ch} ${tr(lang, 'chapitres', 'فصول', 'chapters')} · ${ci} ${tr(lang, 'montages', 'دارة', 'circuits')}`}
                            </span>
                            <span className="inline-flex items-center gap-1 font-extrabold text-[#00875A] dark:text-emerald-400">
                              {pct === 100
                                ? tr(lang, 'Revoir', 'راجع', 'Review')
                                : started
                                ? tr(lang, 'Continuer', 'تابع', 'Continue')
                                : tr(lang, 'Ouvrir', 'ابدأ', 'Open')}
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

      {/* 5 · Cas pratiques : appareils réels étudiés de bout en bout */}
      <section id="cas-pratiques" className="scroll-mt-24 flex flex-col gap-6">
        <SectionHeading
          ar={lang === 'ar'}
          index="02"
          kicker={tr(lang, 'Cas pratiques', 'حالات تطبيقية', 'Practical cases')}
          title={tr(
            lang,
            'Des cartes réelles, étudiées de bout en bout',
            'بطاقات حقيقية تُدرس من البداية إلى النهاية',
            'Real boards, studied end to end'
          )}
          lead={tr(
            lang,
            'Après les composants, un appareil complet : carte PCB, schéma animé, oscilloscope et pannes à diagnostiquer.',
            'بعد المكوّنات، جهاز كامل: بطاقة PCB ومخطط متحرّك وراسم إشارة وأعطال للتشخيص.',
            'After individual components, inspect a complete device: PCB layout, live schematic, oscilloscope and faults to diagnose.'
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PRACTICAL_CASES.map((pc, idx) => {
            const prog = trackProgress(`case-${pc.id}`, pc.chapters);
            const pct = prog.total ? Math.round((100 * prog.done) / prog.total) : 0;
            const greenCard = idx % 2 === 0;
            return (
              <button
                key={pc.id}
                type="button"
                onClick={() => onOpenCase(pc.id)}
                className={`riso-card group text-start p-5 sm:p-6 flex flex-col gap-3 cursor-pointer ${
                  greenCard ? 'riso-shadow-green' : 'riso-shadow-blue'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
                      <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                      <span>{String(idx + 1).padStart(2, '0')} · {pc.level[lang]} · {pc.chapters.length} {tr(lang, 'ch.', 'ف.', 'ch.')}</span>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0078BF] dark:text-sky-100 leading-snug">
                      {pc.title[lang]}
                    </h3>
                  </div>
                  <div className="w-16 h-16 shrink-0 rounded-md bg-white dark:bg-[#eef4f8] border border-[#0078BF]/25 dark:border-sky-400/30 p-1.5 grid place-items-center overflow-hidden">
                    {CASE_EMBLEMS[pc.id]('w-full h-full')}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#005288] dark:text-sky-100/95 line-clamp-3">
                  {pc.subtitle[lang]}
                </p>

                <div className="text-[11px] font-mono-num font-semibold text-[#005892] dark:text-sky-200">
                  {pc.tags.join(' / ')}
                </div>

                <p className="text-xs text-[#005892]/90 dark:text-sky-200/90">{pc.prereq[lang]}</p>

                <div className="mt-auto pt-2 border-t border-[#0078BF]/30 dark:border-sky-400/25 flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-[#0078BF]/20 dark:bg-sky-400/20 overflow-hidden">
                    <div className="h-full bg-[#00875A] dark:bg-emerald-400" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-mono-num font-bold tabular-nums text-[#0078BF] dark:text-sky-200">
                    {pct} %
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#00875A] dark:text-emerald-400">
                    {prog.done > 0 ? tr(lang, 'Continuer', 'تابع', 'Continue') : tr(lang, 'Ouvrir', 'افتح', 'Open')}
                    <ArrowRight className={`${arrow} transition-transform group-hover:translate-x-1`} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6 · 6-Step Blueprint Method Deck */}
      <section className="flex flex-col gap-6">
        <SectionHeading
          ar={lang === 'ar'}
          index="03"
          kicker={tr(lang, 'Méthode', 'المنهجية', 'Method')}
          title={tr(lang, 'Une leçon en 6 étapes actives', 'درس في 6 خطوات نشطة', 'A lesson in 6 active steps')}
          lead={tr(
            lang,
            'Le banc de mesure reste allumé et connecté à chaque étape du cours pour voir la physique en direct.',
            'تبقى منصّة القياس مشتغلة ومربوطة بكل خطوة من الدرس لرؤية الفيزياء مباشرة.',
            'The measurement bench stays live at every step so you see the physics happen in real time.'
          )}
        />

        <ol className="riso-blueprint-dark grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 p-6 sm:p-7">
          {steps.map((s, k) => (
            <li key={k} className="relative flex flex-col items-start">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-9 w-9 items-center justify-center font-mono-num text-xs font-extrabold ${
                    k % 2 === 0
                      ? 'bg-[#00875A] text-white'
                      : 'bg-white text-[#005892]'
                  }`}
                >
                  {String(k + 1).padStart(2, '0')}
                </span>
                <span className="text-sky-200">{s.icon}</span>
              </div>
              <h3 className="mt-3.5 font-extrabold text-white text-base">{s.title}</h3>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-sky-100/85">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono-num text-[#005892] dark:text-sky-200">
          <span className="inline-flex items-center gap-1.5">
            <PanelLeft className="w-4 h-4 text-[#00875A] dark:text-emerald-400" />
            {tr(lang, 'Sommaire repliable à gauche', 'فهرس قابل للطيّ على الجانب', 'Collapsible contents')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Keyboard className="w-4 h-4 text-[#0078BF] dark:text-sky-300" />
            <kbd className="border border-[#0078BF] dark:border-sky-400/60 px-1.5 py-0.5 font-mono-num">←</kbd>
            <kbd className="border border-[#0078BF] dark:border-sky-400/60 px-1.5 py-0.5 font-mono-num">→</kbd>
            {tr(lang, 'changer d’étape', 'تغيير الخطوة', 'change step')}
            <kbd className="ms-2 border border-[#0078BF] dark:border-sky-400/60 px-1.5 py-0.5 font-mono-num">R</kbd>
            {tr(lang, 'remettre le banc à zéro', 'إعادة ضبط المنصّة', 'reset the bench')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ListChecks className="w-4 h-4 text-[#00875A] dark:text-emerald-400" />
            {tr(lang, 'Progression enregistrée sur cet appareil', 'التقدّم محفوظ على هذا الجهاز', 'Progress saved on this device')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {extras.map((x) => (
            <div key={x.title} className="riso-card p-4 flex gap-3.5">
              <span className="mt-0.5 shrink-0">{x.icon}</span>
              <div>
                <div className="text-sm font-extrabold text-[#0078BF] dark:text-sky-100">{x.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#005892] dark:text-sky-100/90">{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7 · Formula Matrix */}
      <section className="flex flex-col gap-6">
        <SectionHeading
          ar={lang === 'ar'}
          index="04"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_FORMULAS.map((k, idx) => {
            const t = byNum[k.track];
            const green = idx % 2 === 0;
            return (
              <button
                key={k.f}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className={`riso-card text-start p-4 cursor-pointer ${
                  green ? 'riso-shadow-green' : 'riso-shadow-blue'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono-num">
                  <span className="font-bold text-[#0078BF] dark:text-sky-200">{L(k.name)}</span>
                  <span className="font-extrabold text-[#00875A] dark:text-emerald-400">{k.track}</span>
                </div>
                <div className="mt-2.5 font-mono-num text-[15px] font-bold text-[#0078BF] dark:text-white" dir="ltr">
                  {k.f}
                </div>
                <div className="mt-1 text-[11px] font-mono-num text-[#005892]/90 dark:text-sky-200/90" dir="ltr">
                  {k.units}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 8 · Quick Reference Table */}
      <section className="riso-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b-[1.5px] border-[#0078BF] dark:border-sky-400/50">
          <h2 className="text-lg font-extrabold text-[#0078BF] dark:text-sky-100">
            {tr(lang, 'Repère comparatif des filières', 'مقارنة سريعة بين المسارات', 'Track quick reference')}
          </h2>
          <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
            {tr(lang, 'INDEX 01 — 10', 'الفهرس 01 — 10', 'INDEX 01 — 10')}
          </span>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-[#0078BF]/50 dark:border-sky-400/40 text-xs font-mono-num text-[#0078BF] dark:text-sky-300">
                <th className="py-2.5 pe-4 text-start font-bold uppercase">{tr(lang, 'Filière', 'المسار', 'Track')}</th>
                <th className="py-2.5 pe-4 text-start font-bold uppercase">{tr(lang, 'Grandeurs clés', 'المقادير الأساسية', 'Key quantities')}</th>
                <th className="py-2.5 pe-4 text-start font-bold uppercase">{tr(lang, 'Principe', 'المبدأ', 'Principle')}</th>
                <th className="py-2.5 text-start font-bold uppercase">{tr(lang, 'Outils du labo', 'أدوات المختبر', 'Lab tools')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0078BF]/20 dark:divide-sky-400/20 text-[#005288] dark:text-sky-100">
              {HOME_TRACKS.map((t, idx) => (
                <tr key={t.id} className="hover:bg-[#0078BF]/[0.05] dark:hover:bg-sky-400/10 transition-colors">
                  <td className="py-2.5 pe-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectTrack(t.id)}
                      className="inline-flex items-center gap-2 font-bold text-[#0078BF] dark:text-sky-100 hover:text-[#00875A] dark:hover:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <span
                        className={`font-mono-num text-xs font-extrabold ${
                          idx % 2 === 0 ? 'text-[#00875A] dark:text-emerald-400' : 'text-[#0078BF] dark:text-sky-300'
                        }`}
                      >
                        {t.num}
                      </span>
                      <span>{L(t.title)}</span>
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

      {/* 9 · Swiss Grid × Risographie Colophon Strip */}
      <div className="border-t-[2px] border-[#0078BF] dark:border-sky-400/60 pt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#0078BF] dark:text-sky-300">
        <span>LE LIVRE VIVANT — SWISS GRID × RISOGRAPHIE</span>
        <span className="text-[#005892] dark:text-sky-200">
          VERT PCB #00875A · BLEU RISO #0078BF · PAPIER #FAF8F2
        </span>
        <span>12 COLONNES · SURIMPRESSION MULTIPLY</span>
      </div>
    </div>
  );
};
