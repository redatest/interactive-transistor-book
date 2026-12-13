import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  ChevronDown,
  CircuitBoard,
  FlaskConical,
  Keyboard,
  Library,
  Lightbulb,
  PanelLeft,
  Play,
  Trophy,
  ListChecks,
  Presentation,
  Route,
  Sigma,
  Wrench,
  Zap,
} from 'lucide-react';
import { ChapterDef, Lang, tr } from '../types';
import { readLastLesson, shortTitle, trackProgress } from './lesson/lessonSteps';
import { HOME_TRACKS, HomeTrackId, KEY_FORMULAS, LEVEL_GRAD, LEVELS, TRACK_HEX } from './home/homeData';
import { TrackSignature } from './home/TrackSignature';
import { TRACK_EMBLEMS } from './home/TrackEmblems';
import { OhmMiniLab } from './home/OhmMiniLab';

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
  trackChapters: Record<HomeTrackId, ChapterDef[]>;
}

/** Per-chapter state for the LED bargraph: 0 untouched, 1 started, 2 complete. */
function chapterStates(trackKey: string, chapters: ChapterDef[]): number[] {
  return chapters.map((ch) => {
    const p = trackProgress(trackKey, [ch]);
    return p.done === 0 ? 0 : p.done === p.total ? 2 : 1;
  });
}

const SectionTitle: React.FC<{ icon: React.ReactNode; kicker: string; title: string; lead?: string; ar?: boolean; color?: string }> = ({ icon, kicker, title, lead, ar, color = '#f97316' }) => (
  <div className="max-w-3xl">
    <p className={`flex items-center gap-2 text-xs font-bold ${ar ? '' : 'font-mono-num uppercase tracking-[.16em]'}`} style={{ color }}>
      <span className="h-[3px] w-6 rounded-full" style={{ background: color }} aria-hidden="true" />
      {icon}
      {kicker}
    </p>
    <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">{title}</h2>
    {lead && <p className="mt-2 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-300">{lead}</p>}
  </div>
);

export const TrackSelectorView: React.FC<Props> = (props) => {
  const { lang, onSelectTrack, onResume, trackChapters } = props;
  // Read once per visit of the home page (it remounts each time).
  const [progress] = useState(() =>
    Object.fromEntries(
      (Object.keys(trackChapters) as HomeTrackId[]).map((id) => [id, { ...trackProgress(id, trackChapters[id]), leds: chapterStates(id, trackChapters[id]) }])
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

  // The six stops every lesson goes through (same order as the step timeline in a chapter).
  const steps = [
    {
      icon: <Lightbulb className="w-5 h-5" />,
      color: '#f97316',
      title: tr(lang, 'Principe', 'المبدأ', 'Principle'),
      text: tr(lang, 'On part d’une image du quotidien (l’eau dans un tuyau, une vanne qui s’ouvre) pour saisir l’idée avant toute formule. Une fois l’image claire, le reste suit.', 'ننطلق من صورة يومية (الماء في أنبوب، صنبور يُفتح) لفهم الفكرة قبل أي معادلة. إذا وضحت الصورة، سهل الباقي.', 'We start from an everyday picture (water in a pipe, a valve opening) to grasp the idea before any formula. Once the picture is clear, the rest follows.'),
    },
    {
      icon: <BookOpenCheck className="w-5 h-5" />,
      color: '#3b82f6',
      title: tr(lang, 'Théorie', 'النظرية', 'Theory'),
      text: tr(lang, 'Une seule notion par étape, en quelques lignes, avec le banc juste à côté. Vous lisez, bougez un curseur et voyez l’effet aussitôt.', 'مفهوم واحد في كل خطوة، في بضعة أسطر، والمنصّة بجانبه. تقرأ، تحرّك مؤشراً، وترى الأثر فوراً.', 'A single idea per step, in a few lines, with the bench right beside it. Read, move a slider, see the effect at once.'),
    },
    {
      icon: <Sigma className="w-5 h-5" />,
      color: '#d946ef',
      title: tr(lang, 'Formule', 'الصيغة', 'Formula'),
      text: tr(lang, 'La relation à retenir, avec le sens de chaque lettre et son unité. Elle résume ce que vous venez de voir : rien de nouveau à apprendre par cœur.', 'العلاقة الواجب تذكّرها، مع معنى كل رمز ووحدته. إنها تلخّص ما رأيته للتوّ: لا شيء جديد للحفظ.', 'The relation to remember, with what each letter means and its unit. It sums up what you just saw: nothing new to memorise.'),
    },
    {
      icon: <CircuitBoard className="w-5 h-5" />,
      color: '#22c55e',
      title: tr(lang, 'Montage', 'التركيب', 'Circuit'),
      text: tr(lang, 'Un vrai circuit, vu en carte PCB animée, en schéma et à l’oscilloscope. Changez une valeur et regardez où passe le courant.', 'دارة حقيقية تُعرض كلوحة PCB متحرّكة ومخطط وراسم إشارة. غيّر قيمة وشاهد أين يمرّ التيار.', 'A real circuit, shown as an animated PCB, a schematic and on the scope. Change a value and watch where the current flows.'),
    },
    {
      icon: <Calculator className="w-5 h-5" />,
      color: '#06b6d4',
      title: tr(lang, 'Calcul', 'الحساب', 'Calculation'),
      text: tr(lang, 'Le calcul refait pas à pas avec les valeurs exactes du banc. Chaque résultat se compare à ce qu’affichent les instruments.', 'الحساب خطوة بخطوة بقيم المنصّة نفسها. كل نتيجة تُقارن بما تعرضه أجهزة القياس.', 'The calculation redone step by step with the bench’s exact values. Each result can be checked against the meters.'),
    },
    {
      icon: <Trophy className="w-5 h-5" />,
      color: '#ef4444',
      title: tr(lang, 'Défi', 'التحدّي', 'Challenge'),
      text: tr(lang, 'Une question courte pour vérifier que c’est acquis. L’explication s’affiche dès que vous répondez, juste ou faux.', 'سؤال قصير للتأكّد من الفهم. يظهر الشرح بمجرّد أن تجيب، صواباً أو خطأ.', 'A short question to check it has stuck. The explanation appears as soon as you answer, right or wrong.'),
    },
  ];

  const extras = [
    {
      icon: <Library className="w-4 h-4" />,
      color: '#06b6d4',
      title: tr(lang, 'Catalogue complet', 'الدليل الكامل', 'Full catalog'),
      text: tr(lang, `${totalCircuits} montages réels à simuler : alimentation, capteur, commande de moteur…`, `${totalCircuits} دارة حقيقية للمحاكاة: تغذية، حساسات، قيادة محركات…`, `${totalCircuits} real circuits to simulate: supplies, sensors, motor drives…`),
    },
    {
      icon: <Wrench className="w-4 h-4" />,
      color: '#eab308',
      title: tr(lang, 'Outils d’atelier', 'أدوات الورشة', 'Workshop tools'),
      text: tr(lang, 'Calculateurs, décodeurs de marquage et testeurs pour l’atelier.', 'حاسبات، مفكّكات رموز وفاحصات للورشة.', 'Calculators, marking decoders and testers for the workbench.'),
    },
    {
      icon: <Presentation className="w-4 h-4" />,
      color: '#22c55e',
      title: tr(lang, 'Mode enseignant', 'وضع المعلّم', 'Teacher mode'),
      text: tr(lang, 'Affichage épuré et agrandi pour projeter un chapitre en classe.', 'عرض مبسّط ومكبّر لعرض الفصل في القسم.', 'A clean, enlarged layout to project a chapter in class.'),
    },
  ];

  const heroLine = {
    fr: ['Comprenez l’électronique ', 'en faisant vibrer chaque circuit.'],
    en: ['Understand electronics ', 'by making every circuit come alive.'],
    ar: ['افهم الإلكترونيات ', 'بتشغيل كل دارة بنفسك.'],
  }[lang];
  const stats: [number, string, string][] = [
    [HOME_TRACKS.length, tr(lang, 'filières', 'مسارات', 'tracks'), '#fb923c'],
    [totalChapters, tr(lang, 'chapitres', 'فصلاً', 'chapters'), '#facc15'],
    [totalCircuits, tr(lang, 'montages réels', 'دارة حقيقية', 'real circuits'), '#4ade80'],
    [3, tr(lang, 'langues', 'لغات', 'languages'), '#22d3ee'],
  ];

  return (
    <div className="flex flex-col gap-16 py-2">
      {/* 1 · Hero with a live Ohm's-law bench */}
      <section className="hw-lab-hero hk-hero relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-[1fr_1.05fr] gap-8 lg:gap-10 items-center">
          <div>
            <p className={`inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-[11px] font-bold text-amber-100 ${lang === 'ar' ? '' : 'uppercase tracking-[.16em]'}`}>
              <span className="hw-live-dot" />
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              {tr(lang, 'Studio d’électronique en direct · FR / EN / AR', 'استوديو إلكترونيات مباشر · FR / EN / AR', 'Live electronics studio · FR / EN / AR')}
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.04] tracking-tight text-white">
              {heroLine[0]}
              <span className="hk-grad-text">{heroLine[1]}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
              {tr(
                lang,
                'Bougez la tension, changez une résistance et observez instantanément le courant, la puissance et les courbes d’oscilloscope — de la loi d’Ohm aux transistors de puissance.',
                'حرّك الجهد، غيّر مقاومة، وشاهد فوراً التيار والقدرة ومنحنيات راسم الإشارة — من قانون أوم إلى ترانزستورات القدرة.',
                'Move the voltage, swap a resistor and instantly watch the current, the power and the scope traces — from Ohm’s law to power transistors.'
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {last ? (
                <button
                  type="button"
                  onClick={() => onResume(last.id, last.chapter.id)}
                  className="hk-cta inline-flex items-center gap-3 rounded-2xl ps-3 pe-5 py-2.5 text-start text-stone-950 cursor-pointer"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-950/85 text-amber-300">
                    <Play className="w-4 h-4 fill-current" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-extrabold">{tr(lang, 'Reprendre la leçon', 'تابع الدرس', 'Resume lesson')}</span>
                    <span className="text-xs font-medium opacity-80">
                      {L(byId[last.id].title)} · {tr(lang, 'Ch.', 'ف.', 'Ch.')} {last.index + 1} · {shortTitle(L(last.chapter.title))}
                    </span>
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectTrack('resistor')}
                  className="hk-cta inline-flex items-center gap-3 rounded-2xl ps-3 pe-5 py-2.5 text-sm font-extrabold text-stone-950 cursor-pointer"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-950/85 text-amber-300">
                    <Play className="w-4 h-4 fill-current" />
                  </span>
                  {tr(lang, 'Commencer : la loi d’Ohm', 'ابدأ: قانون أوم', 'Start: Ohm’s law')}
                </button>
              )}
              <button
                type="button"
                onClick={scrollToPath}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer transition-colors"
              >
                {tr(lang, `Explorer les ${HOME_TRACKS.length} filières`, `استكشف المسارات ${HOME_TRACKS.length}`, `Explore the ${HOME_TRACKS.length} tracks`)}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <div className="relative mt-9 max-w-2xl">
              <svg className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-12 pointer-events-none" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,30 H30 V10 H70 V30 H110 V10 H150 V30 H190 V10 H230 V30 H270 V10 H310 V30 H350 V10 H390 V30 H400" fill="none" stroke="rgba(250,204,21,.28)" strokeWidth="1.5" className="hw-signal-trace" />
              </svg>
              <dl className="relative grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map(([v, l, c]) => (
                  <div key={l} className="flex gap-3 items-stretch">
                    <span className="w-1 rounded-full" style={{ background: c, boxShadow: `0 0 10px ${c}` }} aria-hidden="true" />
                    <div>
                      <dd className="font-mono-num text-3xl font-extrabold text-white">{v}</dd>
                      <dt className="text-xs text-slate-300">{l}</dt>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <OhmMiniLab lang={lang} onOpen={() => onSelectTrack('resistor')} />
        </div>
        <div className="hw-hero-orbit" aria-hidden="true" />
      </section>

      {/* 1b · Formula ticker */}
      <div className="hk-ticker -mt-8" dir="ltr" aria-hidden="true">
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

      {/* 2 · Learning path by level */}
      <section id="parcours" className="scroll-mt-24 flex flex-col gap-10">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<Route className="w-4 h-4" />}
          kicker={tr(lang, 'Parcours interactif', 'مسار تفاعلي', 'Interactive path')}
          title={tr(lang, `${HOME_TRACKS.length} filières haute couleur, ${LEVELS.length} niveaux progressifs`, `${HOME_TRACKS.length} مسارات ملوّنة و${LEVELS.length} مستويات متدرّجة`, `${HOME_TRACKS.length} high-colour tracks, ${LEVELS.length} progressive levels`)}
          lead={tr(
            lang,
            'Chaque filière possède sa propre signature électrique, ses prérequis et son bargraphe à LED.',
            'لكل مسار بصمته الكهربائية ومتطلّباته المسبقة وشريط LED الخاص به.',
            'Each track has its own electrical signature, its prerequisites and its LED bargraph.'
          )}
        />

        {LEVELS.map((lv) => {
          const tracks = HOME_TRACKS.filter((t) => t.level === lv.level);
          const [g1, g2] = LEVEL_GRAD[lv.level];
          return (
            <div key={lv.level} className="relative grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4 lg:gap-8">
              <span className="hidden lg:block absolute start-[22px] top-14 bottom-0 w-[3px] rounded-full" style={{ background: `linear-gradient(${g1}, ${g2}00)` }} aria-hidden="true" />
              <div className="lg:pt-1">
                <div className="flex items-center gap-3">
                  <span className="hk-level flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono-num text-base font-extrabold text-white" style={{ background: `linear-gradient(135deg, ${g1}, ${g2})`, boxShadow: `0 8px 22px ${g1}55` }}>
                    {String(lv.level).padStart(2, '0')}
                  </span>
                  <div>
                    <div className={`text-[11px] font-bold ${lang === 'ar' ? '' : 'font-mono-num uppercase tracking-wider'}`} style={{ color: g1 }}>
                      {tr(lang, 'Niveau', 'المستوى', 'Level')} {lv.level}
                    </div>
                    <h3 className="text-lg font-extrabold text-stone-900 dark:text-stone-50 leading-tight">{L(lv.title)}</h3>
                  </div>
                </div>
                <p className="mt-3 lg:ps-14 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{L(lv.aim)}</p>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${tracks.length === 3 ? 'xl:grid-cols-3' : ''}`}>
                {tracks.map((t) => {
                  const [ch, ci] = counts[t.id];
                  const pr = progress[t.id];
                  const hex = TRACK_HEX[t.id];
                  const started = pr.done > 0;
                  const pct = pr.total ? Math.round((pr.done / pr.total) * 100) : 0;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSelectTrack(t.id)}
                      className="hk-card group relative text-start rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/80 overflow-hidden flex flex-col cursor-pointer"
                      style={{ ['--hk' as string]: hex } as React.CSSProperties}
                    >
                      <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: hex }} aria-hidden="true" />
                      <div className="p-5 pt-6 flex flex-col gap-3 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-xs font-bold" style={{ color: hex }}>
                              <span className="font-mono-num">{t.num}</span> · {L(t.kicker)}
                            </div>
                            <h4 className="mt-1 text-lg font-extrabold leading-snug text-stone-900 dark:text-stone-50">{L(t.title)}</h4>
                          </div>
                          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-900 dark:bg-slate-950 ring-1 ring-white/10 transition-transform group-hover:rotate-3 group-hover:scale-105" style={{ boxShadow: `0 6px 18px ${hex}40` }}>
                            {TRACK_EMBLEMS[t.id]('w-14 h-14')}
                          </span>
                        </div>
                        <span className="flex items-center gap-3">
                          <span className="rounded-lg bg-slate-950 px-2 py-1.5 ring-1 ring-white/10">
                            <TrackSignature id={t.id} color={hex} className="block h-9 w-[154px] text-cyan-200" />
                          </span>
                          <span className={`text-[10px] leading-tight text-stone-500 dark:text-stone-400 ${lang === 'ar' ? '' : 'font-mono-num uppercase tracking-wider'}`}>{tr(lang, 'Signature', 'البصمة', 'Signature')}<br /><span className="normal-case tracking-normal">{L(t.sig)}</span></span>
                        </span>
                        <p className="self-start rounded-lg px-2.5 py-1 text-xs font-mono-num font-semibold text-stone-800 dark:text-stone-100" style={{ background: `${hex}1f` }} dir="ltr">
                          {t.formulas}
                        </p>
                        <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-200">
                          <span className="font-bold">{tr(lang, 'Objectif : ', 'الهدف: ', 'Goal: ')}</span>
                          {L(t.goal)}
                        </p>
                        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                          {t.prereq.length === 0 ? (
                            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                              {tr(lang, 'Point de départ idéal', 'نقطة البداية المثالية', 'Ideal starting point')}
                            </span>
                          ) : (
                            <>
                              <span className="text-stone-500 dark:text-stone-400">{tr(lang, 'Prérequis :', 'المتطلّبات:', 'Requires:')}</span>
                              {t.prereq.map((n) => (
                                <span key={n} className="rounded-full border px-2 py-0.5 font-semibold text-stone-700 dark:text-stone-300" style={{ borderColor: `${TRACK_HEX[byNum[n].id]}66` }} title={L(byNum[n].title)}>
                                  <span className="font-mono-num" style={{ color: TRACK_HEX[byNum[n].id] }}>{n}</span> {L(byNum[n].short)}
                                </span>
                              ))}
                            </>
                          )}
                        </div>
                      </div>
                      <div className="border-t border-stone-100 dark:border-stone-800 px-5 py-3 text-xs flex flex-col gap-2">
                        <div className="flex items-center gap-[3px]" aria-hidden="true">
                          {pr.leds.map((st, k) => (
                            <span
                              key={k}
                              className="h-2 flex-1 rounded-[2px]"
                              style={
                                st === 0
                                  ? { background: 'rgba(120,130,140,.22)' }
                                  : { background: hex, opacity: st === 2 ? 1 : 0.45, boxShadow: st === 2 ? `0 0 6px ${hex}` : 'none' }
                              }
                            />
                          ))}
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono-num text-stone-500 dark:text-stone-400">
                            {started
                              ? tr(lang, `${pr.chaptersDone}/${ch} chapitres · ${pct} %`, `${pr.chaptersDone}/${ch} فصول · ${pct} %`, `${pr.chaptersDone}/${ch} chapters · ${pct} %`)
                              : `${ch} ${tr(lang, 'chapitres', 'فصول', 'chapters')} · ${ci} ${tr(lang, 'montages', 'دارة', 'circuits')}`}
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold" style={{ color: hex }}>
                            {pct === 100 ? tr(lang, 'Revoir', 'راجع', 'Review') : started ? tr(lang, 'Continuer', 'تابع', 'Continue') : tr(lang, 'Lancer', 'ابدأ', 'Launch')}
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
      </section>

      {/* 3 · How a lesson works */}
      <section className="flex flex-col gap-6">
        <SectionTitle
          ar={lang === 'ar'}
          color="#3b82f6"
          icon={<ListChecks className="w-4 h-4" />}
          kicker={tr(lang, 'Méthode', 'المنهجية', 'Method')}
          title={tr(lang, 'Une leçon en 6 étapes actives', 'درس في 6 خطوات تفاعلية', 'A lesson in 6 active steps')}
          lead={tr(
            lang,
            'Le banc de mesure reste allumé et connecté à chaque étape du cours pour voir la physique en direct.',
            'تبقى منصّة القياس مشغّلة ومتّصلة في كل خطوة من الدرس لترى الفيزياء مباشرة.',
            'The measurement bench stays on and connected at every step of the lesson, so you see the physics live.'
          )}
        />
        <ol className="hk-method hw-trace relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 rounded-3xl p-6 sm:p-8">
          {steps.map((s, k) => (
            <li key={k} className="relative flex flex-col items-start">
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-white" style={{ background: s.color, boxShadow: `0 0 0 4px ${s.color}33, 0 0 20px ${s.color}88` }}>
                {s.icon}
              </span>
              <h3 className="mt-3 font-extrabold text-white">
                <span className="font-mono-num text-xs me-1.5" style={{ color: s.color }}>
                  {String(k + 1).padStart(2, '0')}
                </span>
                {s.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-600 dark:text-stone-400">
          <span className="inline-flex items-center gap-1.5">
            <PanelLeft className="w-4 h-4" />
            {tr(lang, 'Sommaire repliable à gauche', 'فهرس قابل للطيّ على الجانب', 'Collapsible contents')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Keyboard className="w-4 h-4" />
            <kbd className="rounded border border-stone-300 dark:border-stone-700 px-1 font-mono-num">←</kbd>
            <kbd className="rounded border border-stone-300 dark:border-stone-700 px-1 font-mono-num">→</kbd>
            {tr(lang, 'changer d’étape', 'تغيير الخطوة', 'change step')}
            <kbd className="ms-2 rounded border border-stone-300 dark:border-stone-700 px-1 font-mono-num">R</kbd>
            {tr(lang, 'remettre le banc à zéro', 'إعادة ضبط المنصّة', 'reset the bench')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FlaskConical className="w-4 h-4" />
            {tr(lang, 'Progression enregistrée sur cet appareil', 'التقدّم محفوظ على هذا الجهاز', 'Progress saved on this device')}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {extras.map((x) => (
            <div key={x.title} className="flex gap-3 rounded-2xl border p-4" style={{ background: `${x.color}14`, borderColor: `${x.color}40` }}>
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white" style={{ background: x.color }}>
                {x.icon}
              </span>
              <div>
                <div className="text-sm font-extrabold text-stone-900 dark:text-stone-100">{x.title}</div>
                <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 · Key formulas */}
      <section className="flex flex-col gap-6">
        <SectionTitle
          ar={lang === 'ar'}
          color="#d946ef"
          icon={<Sigma className="w-4 h-4" />}
          kicker={tr(lang, 'Aide-mémoire', 'ملخّص', 'Cheat sheet')}
          title={tr(lang, `Les ${KEY_FORMULAS.length} relations à connaître`, `العلاقات الأساسية (${KEY_FORMULAS.length})`, `The ${KEY_FORMULAS.length} relations to know`)}
          lead={tr(lang, 'Cliquez sur une formule pour ouvrir la filière où elle est expliquée.', 'انقر على معادلة لفتح المسار الذي يشرحها.', 'Click a formula to open the track that explains it.')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {KEY_FORMULAS.map((k) => {
            const t = byNum[k.track];
            const hex = TRACK_HEX[t.id];
            return (
              <button
                key={k.f}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className="hk-card text-start rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/80 p-4 cursor-pointer"
                style={{ borderInlineStartColor: hex, borderInlineStartWidth: 5, ['--hk' as string]: hex } as React.CSSProperties}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-stone-700 dark:text-stone-300">{L(k.name)}</span>
                  <span className="rounded-md px-1.5 font-mono-num font-bold" style={{ color: hex, background: `${hex}1a` }}>
                    {k.track}
                  </span>
                </div>
                <div className="mt-2 font-mono-num text-[15px] font-bold text-stone-900 dark:text-stone-50" dir="ltr">
                  {k.f}
                </div>
                <div className="mt-1 text-[11px] font-mono-num text-stone-500 dark:text-stone-400" dir="ltr">
                  {k.units}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5 · Quick reference, one row per track */}
      <section className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-5 sm:p-6">
        <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-50">
          {tr(lang, 'Repère comparatif des filières', 'مقارنة سريعة بين المسارات', 'Track quick reference')}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400">
                <th className="py-2 pe-4 text-start font-semibold">{tr(lang, 'Filière', 'المسار', 'Track')}</th>
                <th className="py-2 pe-4 text-start font-semibold">{tr(lang, 'Grandeurs clés', 'المقادير الأساسية', 'Key quantities')}</th>
                <th className="py-2 pe-4 text-start font-semibold">{tr(lang, 'Principe', 'المبدأ', 'Principle')}</th>
                <th className="py-2 text-start font-semibold">{tr(lang, 'Outils du labo', 'أدوات المختبر', 'Lab tools')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70 text-stone-700 dark:text-stone-300">
              {HOME_TRACKS.map((t) => (
                <tr key={t.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/40">
                  <td className="py-2.5 pe-4 whitespace-nowrap">
                    <button type="button" onClick={() => onSelectTrack(t.id)} className="inline-flex items-center gap-2 font-bold hover:underline cursor-pointer" style={{ color: TRACK_HEX[t.id] }}>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: TRACK_HEX[t.id], boxShadow: `0 0 6px ${TRACK_HEX[t.id]}` }} />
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
