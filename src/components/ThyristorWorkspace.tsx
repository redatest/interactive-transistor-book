import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Droplets, GraduationCap, HelpCircle, ListOrdered, Cpu } from 'lucide-react';
import { RichText } from './RichText';
import { ChapterDef, Lang, tr } from '../types';
import { buildThyristorReport, computeThyristorSimulation, ThyristorSimParams } from '../utils/thyristorPhysics';
import { buildThyristorParams } from '../data/thyristorCatalog';
import { playPageFlip, playTickSound } from '../utils/sound';
import { ExampleOperationBox } from './ExampleOperationBox';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { ThyristorBench } from './ThyristorBench';
import { buildLessonSteps, estimateMinutes, splitHeading, theoryHeading, useLessonProgress } from './lesson/lessonSteps';
import { Kbd, LessonSidebar, LessonStepper } from './lesson/LessonNav';

interface Props {
  chapters: ChapterDef[];
  activeChapterId: number;
  activeExampleId?: string;
  onSelectChapter: (chapterId: number, exampleId?: string) => void;
  lang: Lang;
  teacherMode: boolean;
  muted: boolean;
  onToggleMute: () => void;
}

export const ThyristorWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const chapterIndex = chapters.indexOf(chapter);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  // Bench parameters and quiz state belong to the current chapter + example.
  // They are reset while rendering (not in an effect) so fast navigation never cascades updates.
  const benchKey = `${chapter.id}|${exId ?? ''}`;
  const [bench, setBench] = useState<{ key: string; params: ThyristorSimParams }>(() => ({ key: benchKey, params: buildThyristorParams(chapter.id, exId) }));
  const [quiz, setQuiz] = useState<{ chapterId: number; choice: number | null }>({ chapterId: chapter.id, choice: null });
  if (bench.key !== benchKey) setBench({ key: benchKey, params: buildThyristorParams(chapter.id, exId) });
  const params = bench.key === benchKey ? bench.params : buildThyristorParams(chapter.id, exId);
  const setParams: React.Dispatch<React.SetStateAction<ThyristorSimParams>> = useCallback(
    (u) => setBench((b) => ({ key: b.key, params: typeof u === 'function' ? (u as (p: ThyristorSimParams) => ThyristorSimParams)(b.params) : u })),
    []
  );
  const selectedChoice = quiz.chapterId === chapter.id ? quiz.choice : null;
  const quizRevealed = selectedChoice !== null;

  const steps = useMemo(() => buildLessonSteps(chapter), [chapter]);
  const [cursor, setCursor] = useState<{ chapterId: number; step: number }>({ chapterId: chapter.id, step: 0 });
  const step = cursor.chapterId === chapter.id ? Math.min(cursor.step, steps.length - 1) : 0;
  const current = steps[step];
  const { visited, markVisited, reset: resetProgress } = useLessonProgress('thyristor');
  const seen = useMemo(() => visited(chapter.id), [visited, chapter.id]);

  // Steps are recorded when navigated to; this only covers a chapter opened from outside (first step).
  useEffect(() => {
    if (step === 0) markVisited(chapter.id, 0);
  }, [chapter.id, step, markVisited]);

  const sim = useMemo(() => computeThyristorSimulation(params), [params]);
  const activeExample = chapter.examples.find((e) => e.id === exId) ?? chapter.examples[0];

  const goTo = useCallback(
    (chapterId: number, nextStep: number) => {
      if (chapterId !== chapter.id) {
        playPageFlip(muted);
        const target = chapters.find((c) => c.id === chapterId);
        onSelectChapter(chapterId, target?.examples[0]?.id);
      } else {
        playTickSound(muted, 660, 0.03);
      }
      setCursor({ chapterId, step: nextStep });
      markVisited(chapterId, nextStep);
    },
    [chapter.id, chapters, muted, onSelectChapter, markVisited]
  );

  const prevChapter = chapters[chapterIndex - 1];
  const nextChapter = chapters[chapterIndex + 1];
  const canBack = step > 0 || !!prevChapter;
  const canNext = step < steps.length - 1 || !!nextChapter;

  const back = useCallback(() => {
    if (step > 0) goTo(chapter.id, step - 1);
    else if (prevChapter) goTo(prevChapter.id, buildLessonSteps(prevChapter).length - 1);
  }, [step, chapter.id, prevChapter, goTo]);

  const next = useCallback(() => {
    if (step < steps.length - 1) goTo(chapter.id, step + 1);
    else if (nextChapter) goTo(nextChapter.id, 0);
  }, [step, steps.length, chapter.id, nextChapter, goTo]);

  const resetBench = useCallback(() => setBench({ key: benchKey, params: buildThyristorParams(chapter.id, exId) }), [benchKey, chapter.id, exId]);

  // Keyboard: ← / → change step (mirrored in Arabic), R resets the bench.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))) return;
      const rtl = lang === 'ar';
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (rtl) back();
        else next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (rtl) next();
        else back();
      } else if (e.key === 'r' || e.key === 'R') {
        resetBench();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lang, back, next, resetBench]);

  const nextLabel =
    step < steps.length - 1
      ? `${tr(lang, 'Suivant', 'التالي', 'Next')} : ${steps[step + 1].label[lang]}`
      : nextChapter
        ? tr(lang, 'Chapitre suivant', 'الفصل التالي', 'Next chapter')
        : tr(lang, 'Fin de la filière', 'نهاية المسار', 'End of track');

  const minutes = estimateMinutes(chapter, lang);

  /* ------------------------------------------------------------ step content */
  const renderStep = () => {
    switch (current.kind) {
      case 'intro':
        return (
          <>
            <p className="text-[15px] text-stone-700 dark:text-stone-200 leading-relaxed max-w-3xl">
              <RichText inline text={chapter.subtitle[lang]} />
            </p>
            <div className="mt-4 max-w-3xl rounded-lg bg-cyan-50/70 dark:bg-cyan-950/25 border border-cyan-200 dark:border-cyan-900/50 p-3.5">
              <div className="text-xs font-bold text-cyan-800 dark:text-cyan-300 flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 shrink-0" />
                <span>{chapter.analogyTitle[lang]}</span>
              </div>
              <div className="text-sm text-stone-700 dark:text-stone-300 mt-1.5 leading-relaxed">
                <RichText text={chapter.analogyText[lang]} />
              </div>
            </div>
          </>
        );
      case 'theory': {
        const { body } = splitHeading(chapter.theory[current.theoryIndex ?? 0][lang]);
        return (
          <div className="text-[14.5px] text-stone-700 dark:text-stone-200 leading-7 max-w-3xl">
            <RichText text={body} />
          </div>
        );
      }
      case 'formula':
        return (
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 p-3.5">
            <div className="font-mono-num text-sm font-bold text-stone-900 dark:text-stone-100 overflow-x-auto" dir="ltr">
              <RichText inline text={chapter.formula} />
            </div>
            <div className="mt-3 grid grid-cols-1 gap-1.5 text-xs">
              {chapter.formulaVars.map((v) => (
                <div key={v.symbol} className="flex items-center justify-between gap-2 text-stone-600 dark:text-stone-400">
                  <span className="font-mono-num font-bold text-cyan-700 dark:text-cyan-400">
                    <RichText inline text={v.symbol} />
                  </span>
                  <span className="flex-1">
                    <RichText inline text={v.meaning[lang]} />
                  </span>
                  <span className="font-mono-num">
                    <RichText inline text={v.unit} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'example':
        return (
          <div className="flex flex-col gap-3">
            {chapter.examples.length > 1 && (
              <div className="flex flex-col gap-1.5">
                {chapter.examples.map((ex) => {
                  const isSelected = exId === ex.id;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => {
                        playPageFlip(muted);
                        onSelectChapter(chapter.id, ex.id);
                      }}
                      className={`w-full text-start px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        isSelected ? 'border-cyan-500 bg-cyan-50/70 dark:bg-cyan-950/25 font-semibold' : 'border-stone-200 dark:border-stone-800 hover:border-stone-400'
                      }`}
                    >
                      <span className="text-stone-900 dark:text-stone-100">{ex.title[lang]}</span>
                      <span className="font-mono-num text-cyan-700 dark:text-cyan-400 shrink-0">{ex.pageRef}</span>
                    </button>
                  );
                })}
              </div>
            )}
            {activeExample && (
              <p className="text-xs text-stone-600 dark:text-stone-300">
                <RichText inline text={activeExample.summary[lang]} />
              </p>
            )}
            {activeExample && <ExampleOperationBox example={activeExample} lang={lang} accent="cyan" />}
          </div>
        );
      case 'calc':
        return (
          <>
            <p className="text-xs text-stone-500 dark:text-stone-400 mb-3">
              {tr(
                lang,
                'Ces valeurs suivent le banc en direct : modifiez un réglage et regardez le calcul changer.',
                'هذه القيم تتبع المنصّة مباشرة: غيّر ضبطاً وشاهد الحساب يتغيّر.',
                'These values follow the bench live: change a setting and watch the calculation update.'
              )}
            </p>
            <VoltageCalculationCard report={buildThyristorReport(sim, lang)} lang={lang} accent="cyan" />
          </>
        );
      case 'quiz':
        return (
          <>
            <p className="text-sm font-medium text-stone-900 dark:text-stone-100">
              <RichText inline text={chapter.prediction.question[lang]} />
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {chapter.prediction.options.map((opt, idx) => {
                const picked = selectedChoice === idx;
                const isRight = idx === chapter.prediction.correctIndex;
                let style = 'border-stone-200 dark:border-stone-800 hover:border-stone-400';
                if (quizRevealed) {
                  if (isRight) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30';
                  else if (picked) style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/30';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setQuiz({ chapterId: chapter.id, choice: idx });
                      playTickSound(muted, isRight ? 960 : 320, 0.06);
                    }}
                    className={`w-full text-start p-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${style}`}
                  >
                    <RichText inline text={opt[lang]} />
                  </button>
                );
              })}
            </div>
            {quizRevealed && (
              <div className="mt-3 p-3 rounded-lg bg-stone-100 dark:bg-stone-800/80 text-xs text-stone-800 dark:text-stone-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <RichText text={chapter.prediction.explanation[lang]} />
                </div>
              </div>
            )}
          </>
        );
    }
  };

  const stepTitle =
    current.kind === 'intro'
      ? tr(lang, 'L’idée du chapitre', 'فكرة الفصل', 'The big idea')
      : current.kind === 'quiz'
        ? tr(lang, 'Défi prédiction', 'تحدّي التوقّع', 'Prediction challenge')
        : current.kind === 'calc'
          ? tr(lang, 'Le calcul en direct', 'الحساب المباشر', 'Live calculation')
          : current.kind === 'example'
            ? activeExample?.title[lang] ?? current.label[lang]
            : current.label[lang];

  return (
    <div className="flex flex-col gap-4">
      {/* Small screens: compact chapter strip instead of the sidebar */}
      <nav aria-label={tr(lang, 'Navigation des chapitres', 'التنقل بين الفصول', 'Chapter navigation')} className="lg:hidden flex items-center gap-2 overflow-x-auto pb-1">
        {chapters.map((c, i) => {
          const active = c.id === chapter.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => goTo(c.id, 0)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                active
                  ? 'bg-cyan-700 text-white border-cyan-700 dark:bg-cyan-500 dark:text-stone-950 dark:border-cyan-500 font-semibold'
                  : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300'
              }`}
            >
              <span className="font-mono-num opacity-75">{String(i + 1).padStart(2, '0')}</span>
              <span>{c.title[lang].split(/[:：]/)[0]}</span>
            </button>
          );
        })}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-5 items-start">
        <aside className="hidden lg:flex flex-col gap-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]">
          <LessonSidebar
            chapters={chapters}
            activeChapterId={chapter.id}
            activeStep={step}
            visited={visited}
            onSelect={goTo}
            onResetProgress={resetProgress}
            lang={lang}
          />
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              {tr(lang, 'Ce que tu vas apprendre', 'ما ستتعلّمه', 'You’ll learn')}
            </h3>
            <ul className="mt-2.5 space-y-1.5">
              {chapter.theory.map((item, i) => {
                const stepIdx = steps.findIndex((s) => s.kind === 'theory' && s.theoryIndex === i);
                const done = seen.has(stepIdx);
                return (
                  <li key={i}>
                    <button type="button" onClick={() => goTo(chapter.id, stepIdx)} className="w-full flex items-start gap-2 text-start text-xs cursor-pointer group">
                      <span
                        className={`mt-px w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${
                          done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-stone-300 dark:border-stone-600'
                        }`}
                      >
                        {done && <CheckCircle2 className="w-3 h-3" />}
                      </span>
                      <span className={`group-hover:underline ${done ? 'text-stone-500 dark:text-stone-400' : 'text-stone-700 dark:text-stone-200'}`}>
                        {theoryHeading(item, i)[lang]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Centre: lesson header, step timeline, bench, then the step explanation */}
        <section className="flex flex-col gap-4 min-w-0">
          <header className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 px-5 py-4">
            <div className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Thyristors', 'الثايرستورات', 'Thyristors')} / {tr(lang, `Chapitre ${chapterIndex + 1} sur ${chapters.length}`, `الفصل ${chapterIndex + 1} من ${chapters.length}`, `Chapter ${chapterIndex + 1} of ${chapters.length}`)}
            </div>
            <div className="mt-1 flex flex-wrap items-start justify-between gap-3">
              <h1 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-50 leading-tight">{chapter.title[lang]}</h1>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-300">
                  <Clock className="w-3 h-3" />≈ {minutes} min
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-cyan-300 bg-cyan-50 text-cyan-800 dark:bg-cyan-950/30 dark:border-cyan-800 dark:text-cyan-300">
                  <ListOrdered className="w-3 h-3" />
                  {steps.length} {tr(lang, 'étapes', 'خطوات', 'steps')}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-violet-300 bg-violet-50 text-violet-800 dark:bg-violet-950/30 dark:border-violet-800 dark:text-violet-300">
                  <Cpu className="w-3 h-3" />
                  {chapter.examples.length} {tr(lang, chapter.examples.length > 1 ? 'montages' : 'montage', 'تراكيب', chapter.examples.length > 1 ? 'circuits' : 'circuit')}
                </span>
              </div>
            </div>
          </header>

          <LessonStepper steps={steps} active={step} visited={seen} onSelect={(i) => goTo(chapter.id, i)} lang={lang} />

          <ThyristorBench
            params={params}
            setParams={setParams}
            sim={sim}
            onReset={resetBench}
            lang={lang}
            muted={muted}
            onToggleMute={onToggleMute}
            analogyTitle={chapter.analogyTitle[lang]}
            analogyText={chapter.analogyText[lang]}
          />

          {teacherMode && (
            <div className="rounded-xl border border-cyan-400/70 bg-cyan-50 dark:bg-cyan-950/30 p-4 flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-cyan-700 dark:text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                  {tr(lang, 'Note Pédagogique Enseignant', 'ملاحظة توجيهية للمعلّم', 'Teacher Guide Note')}
                </div>
                <div className="text-sm text-stone-800 dark:text-stone-200 mt-1">
                  <RichText text={chapter.teacherNote[lang]} />
                </div>
              </div>
            </div>
          )}

          <article className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-5 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 font-mono-num">
                {tr(lang, `Étape ${step + 1} / ${steps.length}`, `الخطوة ${step + 1} / ${steps.length}`, `Step ${step + 1} / ${steps.length}`)}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-300">
                {current.label[lang].length > 22 ? tr(lang, 'Notion', 'فكرة', 'Idea') : current.label[lang]}
              </span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-stone-900 dark:text-stone-50 leading-snug flex items-center gap-2">
              {current.kind === 'quiz' && <HelpCircle className="w-4 h-4 text-cyan-600 shrink-0" />}
              <span>{stepTitle}</span>
            </h2>
            <div key={`${chapter.id}-${step}`} className="mt-3 animate-[fadeIn_.25s_ease-out]">
              {renderStep()}
            </div>

            <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center gap-2">
              <button
                type="button"
                disabled={!canBack}
                onClick={back}
                className="px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800"
              >
                <ArrowLeft className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                {tr(lang, 'Retour', 'رجوع', 'Back')}
              </button>
              <button
                type="button"
                disabled={!canNext}
                onClick={next}
                className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-cyan-700 hover:bg-cyan-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-stone-950 text-white text-xs font-semibold flex items-center justify-between gap-1.5 disabled:opacity-40 cursor-pointer shadow-[0_2px_0_0_rgba(0,0,0,0.25)] active:translate-y-px active:shadow-none"
              >
                <span className="truncate">{nextLabel}</span>
                <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </div>
            <div className="mt-2.5 hidden lg:flex items-center justify-center gap-1.5 text-[10.5px] text-stone-500" dir="ltr">
              <Kbd>←</Kbd>
              <Kbd>→</Kbd>
              <span>{tr(lang, 'étape', 'خطوة', 'step')}</span>
              <span className="mx-1">·</span>
              <Kbd>R</Kbd>
              <span>{tr(lang, 'réinitialiser le banc', 'إعادة ضبط المنصّة', 'reset bench')}</span>
            </div>
          </article>

          <div className="lg:hidden rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              {tr(lang, 'Ce que tu vas apprendre', 'ما ستتعلّمه', 'You’ll learn')}
            </h3>
            <ul className="mt-2.5 space-y-1.5">
              {chapter.theory.map((item, i) => {
                const stepIdx = steps.findIndex((s) => s.kind === 'theory' && s.theoryIndex === i);
                const done = seen.has(stepIdx);
                return (
                  <li key={i}>
                    <button type="button" onClick={() => goTo(chapter.id, stepIdx)} className="w-full flex items-start gap-2 text-start text-xs cursor-pointer group">
                      <span
                        className={`mt-px w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${
                          done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-stone-300 dark:border-stone-600'
                        }`}
                      >
                        {done && <CheckCircle2 className="w-3 h-3" />}
                      </span>
                      <span className={`group-hover:underline ${done ? 'text-stone-500 dark:text-stone-400' : 'text-stone-700 dark:text-stone-200'}`}>
                        {theoryHeading(item, i)[lang]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};
