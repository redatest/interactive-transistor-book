import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Columns2, BatteryCharging, GraduationCap, HelpCircle, Maximize2 } from 'lucide-react';
import { RichText } from './RichText';
import { ChapterDef, Lang, tr } from '../types';
import { buildCapReport, computeCapSimulation, CapSimParams } from '../utils/capacitorPhysics';
import { buildCapParams } from '../data/capacitorCatalog';
import { playPageFlip, playTickSound } from '../utils/sound';
import { ExampleOperationBox } from './ExampleOperationBox';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { CapacitorBench } from './CapacitorBench';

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

export const CapacitorWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [wideReading, setWideReading] = useState(false);
  const [params, setParams] = useState<CapSimParams>(() => buildCapParams(chapter.id, exId));
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [quizRevealed, setQuizRevealed] = useState(false);

  useEffect(() => {
    setParams(buildCapParams(chapter.id, exId));
    setSelectedChoice(null);
    setQuizRevealed(false);
  }, [chapter.id, exId]);

  const sim = useMemo(() => computeCapSimulation(params), [params]);
  const activeExample = chapter.examples.find((e) => e.id === exId) ?? chapter.examples[0];

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label={tr(lang, 'Navigation des chapitres', 'التنقل بين الفصول', 'Chapter navigation')} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          {chapters.map((c) => {
            const active = c.id === chapter.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  playPageFlip(muted);
                  onSelectChapter(c.id, c.examples[0]?.id);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-fuchsia-700 text-white border-fuchsia-700 dark:bg-fuchsia-500 dark:text-stone-950 dark:border-fuchsia-500 font-semibold'
                    : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-400'
                }`}
              >
                <span className="font-mono-num opacity-75">{String(c.id).padStart(2, '0')}</span>
                <span>{c.title[lang].split(':')[0]}</span>
              </button>
            );
          })}
        </div>
        {!teacherMode && (
          <button
            type="button"
            onClick={() => setWideReading((w) => !w)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 w-fit transition-colors ${
              wideReading
                ? 'bg-fuchsia-700 text-white border-fuchsia-700'
                : 'bg-white dark:bg-stone-900 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800'
            }`}
          >
            {wideReading ? <Columns2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{wideReading ? tr(lang, 'Côte à côte', 'عرض مزدوج', 'Side-by-side') : tr(lang, 'Lecture large', 'قراءة موسّعة', 'Wide Reading')}</span>
          </button>
        )}
      </nav>

      {teacherMode && (
        <div className="rounded-xl border border-fuchsia-400/70 bg-fuchsia-50 dark:bg-fuchsia-950/30 p-4 flex items-start gap-3">
          <GraduationCap className="w-5 h-5 text-fuchsia-700 dark:text-fuchsia-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-fuchsia-800 dark:text-fuchsia-300">
              {tr(lang, 'Note Pédagogique Enseignant', 'ملاحظة توجيهية للمعلّم', 'Teacher Guide Note')}
            </div>
            <div className="text-sm text-stone-800 dark:text-stone-200 mt-1">
              <RichText text={chapter.teacherNote[lang]} />
            </div>
          </div>
        </div>
      )}

      <div className={`grid grid-cols-1 ${teacherMode || wideReading ? '' : 'lg:grid-cols-12'} gap-8 items-start`}>
        <section className={`${wideReading ? 'w-full max-w-5xl mx-auto' : 'lg:col-span-6'} flex flex-col gap-6`}>
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-6">
            <div className="text-xs font-mono-num text-fuchsia-700 dark:text-fuchsia-400">
              {chapter.pageRef} · {tr(lang, `Chapitre ${chapter.id} / ${chapters.length}`, `الفصل ${chapter.id} / ${chapters.length}`, `Chapter ${chapter.id} / ${chapters.length}`)}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">{chapter.title[lang]}</h1>
            <p className="text-[15px] text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
              <RichText inline text={chapter.subtitle[lang]} />
            </p>

            <div className="mt-4 rounded-lg bg-fuchsia-50/70 dark:bg-fuchsia-950/25 border border-fuchsia-200 dark:border-fuchsia-900/50 p-4">
              <div className="text-xs font-bold text-fuchsia-800 dark:text-fuchsia-300 flex items-center gap-1.5">
                <BatteryCharging className="w-3.5 h-3.5 shrink-0" />
                <span>{chapter.analogyTitle[lang]}</span>
              </div>
              <div className="text-sm text-stone-700 dark:text-stone-300 mt-1.5 leading-relaxed">
                <RichText text={chapter.analogyText[lang]} />
              </div>
            </div>

            <ul className="mt-5 space-y-3 text-[15px] text-stone-700 dark:text-stone-200">
              {chapter.theory.map((item, idx) => (
                <li key={idx} className="flex gap-3 leading-7">
                  <span className="font-mono-num text-xs font-bold text-fuchsia-700 dark:text-fuchsia-400 mt-1.5">{idx + 1}.</span>
                  <RichText text={item[lang]} className="flex-1 min-w-0" />
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 p-3.5">
              <div className="font-mono-num text-sm font-bold text-stone-900 dark:text-stone-100 overflow-x-auto" dir="ltr">
                <RichText inline text={chapter.formula} />
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs">
                {chapter.formulaVars.map((v) => (
                  <div key={v.symbol} className="flex items-center justify-between gap-2 text-stone-600 dark:text-stone-400">
                    <span className="font-mono-num font-bold text-fuchsia-700 dark:text-fuchsia-400">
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
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
              {tr(lang, 'Montages du chapitre', 'تطبيقات هذا الفصل', 'Chapter Examples')}
            </h2>
            <div className="flex flex-col gap-2">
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
                    className={`w-full text-start p-3 rounded-lg border transition-colors cursor-pointer ${
                      isSelected ? 'border-fuchsia-500 bg-fuchsia-50/70 dark:bg-fuchsia-950/25' : 'border-stone-200 dark:border-stone-800 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">{ex.title[lang]}</span>
                      <span className="text-xs font-mono-num text-fuchsia-700 dark:text-fuchsia-400">{ex.pageRef}</span>
                    </div>
                    <div className="text-xs text-stone-600 dark:text-stone-300 mt-1">
                      <RichText text={ex.summary[lang]} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {activeExample && <ExampleOperationBox example={activeExample} lang={lang} accent="fuchsia" />}

          <VoltageCalculationCard report={buildCapReport(sim, lang)} lang={lang} accent="fuchsia" />

          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-fuchsia-700 dark:text-fuchsia-400">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Défi Prédiction', 'تحدّي التوقّع', 'Prediction Challenge')}</span>
            </div>
            <p className="text-sm font-medium text-stone-900 dark:text-stone-100 mt-2">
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
                      setSelectedChoice(idx);
                      setQuizRevealed(true);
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
          </div>
        </section>

        <section className={`${wideReading ? 'w-full max-w-5xl mx-auto' : 'lg:col-span-6 lg:sticky lg:top-20'} flex flex-col gap-4`}>
          <CapacitorBench
            params={params}
            setParams={setParams}
            sim={sim}
            onReset={() => setParams(buildCapParams(chapter.id, exId))}
            lang={lang}
            muted={muted}
            onToggleMute={onToggleMute}
            analogyTitle={chapter.analogyTitle[lang]}
            analogyText={chapter.analogyText[lang]}
          />

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              disabled={chapter.id <= 1}
              onClick={() => onSelectChapter(chapter.id - 1)}
              className="px-3.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              <span>{tr(lang, 'Précédent', 'السابق', 'Previous')}</span>
            </button>
            <button
              type="button"
              disabled={chapter.id >= chapters.length}
              onClick={() => onSelectChapter(chapter.id + 1)}
              className="px-3.5 py-2 rounded-lg bg-fuchsia-700 hover:bg-fuchsia-800 text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <span>{tr(lang, 'Chapitre suivant', 'الفصل التالي', 'Next Chapter')}</span>
              <ChevronRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
