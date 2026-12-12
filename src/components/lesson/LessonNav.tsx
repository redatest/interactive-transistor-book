import React from 'react';
import { Check, ChevronDown, ChevronRight, FolderOpen, Folder, RotateCcw } from 'lucide-react';
import { ChapterDef, Lang, tr } from '../../types';
import { buildLessonSteps, LessonStep } from './lessonSteps';

/* ------------------------------------------------------------------ sidebar */

interface SidebarProps {
  chapters: ChapterDef[];
  activeChapterId: number;
  activeStep: number;
  visited: (chapterId: number) => Set<number>;
  onSelect: (chapterId: number, step: number) => void;
  onResetProgress: () => void;
  lang: Lang;
}

export const LessonSidebar: React.FC<SidebarProps> = ({ chapters, activeChapterId, activeStep, visited, onSelect, onResetProgress, lang }) => {
  const totals = chapters.map((c) => ({ n: buildLessonSteps(c).length, done: visited(c.id).size }));
  const all = totals.reduce((a, t) => a + t.n, 0);
  const done = totals.reduce((a, t) => a + Math.min(t.done, t.n), 0);

  return (
    <nav
      aria-label={tr(lang, 'Sommaire de la filière', 'فهرس المسار', 'Track contents')}
      className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 flex flex-col lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]"
    >
      <div className="px-4 pt-4 pb-2 flex items-center justify-between text-xs">
        <span className="font-bold text-stone-900 dark:text-stone-100">{tr(lang, 'Cours', 'الدروس', 'Course')}</span>
        <span className="font-mono-num text-stone-500">
          {chapters.length} {tr(lang, 'chapitres', 'فصول', 'chapters')}
        </span>
      </div>

      <ol className="flex-1 overflow-y-auto px-2 pb-2 space-y-0.5">
        {chapters.map((c, i) => {
          const open = c.id === activeChapterId;
          const steps = buildLessonSteps(c);
          const seen = visited(c.id);
          const complete = seen.size >= steps.length;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect(c.id, 0)}
                aria-current={open ? 'true' : undefined}
                className={`w-full flex items-start gap-2 px-2 py-1.5 rounded-lg text-start text-[13px] cursor-pointer transition-colors ${
                  open ? 'text-stone-900 dark:text-stone-50 font-semibold' : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/60'
                }`}
              >
                {open ? (
                  <ChevronDown className="w-3.5 h-3.5 mt-0.5 shrink-0 text-stone-400" />
                ) : (
                  <ChevronRight className={`w-3.5 h-3.5 mt-0.5 shrink-0 text-stone-400 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                )}
                {open ? (
                  <FolderOpen className="w-4 h-4 mt-px shrink-0 text-cyan-600 dark:text-cyan-400" />
                ) : (
                  <Folder className={`w-4 h-4 mt-px shrink-0 ${complete ? 'text-emerald-600 dark:text-emerald-400' : 'text-cyan-600/70 dark:text-cyan-400/70'}`} />
                )}
                <span className="flex-1 min-w-0 leading-snug">
                  <span className="font-mono-num text-stone-400 me-1">{String(i + 1).padStart(2, '0')}.</span>
                  {c.title[lang].split(/[:：]/)[0]}
                </span>
                <span className={`font-mono-num text-[11px] mt-0.5 shrink-0 ${complete ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-400'}`}>
                  {Math.min(seen.size, steps.length)}/{steps.length}
                </span>
              </button>

              {open && (
                <ol className="ms-[22px] my-1 border-s border-stone-200 dark:border-stone-700">
                  {steps.map((s, k) => {
                    const current = k === activeStep;
                    const isSeen = seen.has(k);
                    return (
                      <li key={k}>
                        <button
                          type="button"
                          onClick={() => onSelect(c.id, k)}
                          aria-current={current ? 'step' : undefined}
                          className={`w-full flex items-center gap-2 ps-3 pe-2 py-1 my-px text-start text-xs rounded-e-lg cursor-pointer transition-colors ${
                            current
                              ? 'bg-cyan-100 dark:bg-cyan-900/40 text-cyan-900 dark:text-cyan-100 font-semibold border-s-2 border-cyan-600 -ms-px'
                              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                          }`}
                        >
                          <span
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                              isSeen ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-stone-300 dark:border-stone-600'
                            }`}
                          >
                            {isSeen && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                          </span>
                          <span className="truncate">{s.label[lang]}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </li>
          );
        })}
      </ol>

      <div className="border-t border-stone-200 dark:border-stone-800 px-4 py-3">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-500">
          <span>{tr(lang, 'Progression', 'التقدّم', 'Progress')}</span>
          <span className="font-mono-num text-stone-700 dark:text-stone-200">
            {done} / {all}
          </span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
          <div className="h-full bg-cyan-600 dark:bg-cyan-400 transition-all" style={{ width: `${all ? (done / all) * 100 : 0}%` }} />
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(tr(lang, 'Effacer la progression de cette filière ?', 'مسح التقدّم في هذا المسار؟', 'Clear progress for this track?'))) onResetProgress();
          }}
          className="mt-2 text-[11px] text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          {tr(lang, 'Remettre à zéro', 'إعادة الضبط', 'Reset')}
        </button>
      </div>
    </nav>
  );
};

/* ------------------------------------------------------------------ stepper */

interface StepperProps {
  steps: LessonStep[];
  active: number;
  visited: Set<number>;
  onSelect: (step: number) => void;
  lang: Lang;
}

export const LessonStepper: React.FC<StepperProps> = ({ steps, active, visited, onSelect, lang }) => (
  <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 px-4 pt-3 pb-2">
    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-500">
      <span>{tr(lang, 'Dans ce chapitre', 'في هذا الفصل', 'In this chapter')}</span>
      <span className="font-mono-num normal-case tracking-normal font-medium">
        {tr(lang, `Étape ${active + 1} sur ${steps.length}`, `الخطوة ${active + 1} من ${steps.length}`, `Step ${active + 1} of ${steps.length}`)}
      </span>
    </div>
    <ol className="mt-2 flex overflow-x-auto pb-1">
      {steps.map((s, i) => {
        const current = i === active;
        const seen = visited.has(i);
        return (
          <li key={i} className="flex-1 min-w-[76px] relative">
            {i > 0 && (
              <span
                aria-hidden
                className={`absolute top-[13px] h-px end-1/2 w-full ${seen || current ? 'bg-cyan-500/70' : 'bg-stone-200 dark:bg-stone-700'}`}
              />
            )}
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={current ? 'step' : undefined}
              className="relative z-10 w-full flex flex-col items-center gap-1 cursor-pointer group"
            >
              <span
                className={`w-[26px] h-[26px] rounded-full border-2 flex items-center justify-center font-mono-num text-[11px] font-bold transition-colors ${
                  current
                    ? 'bg-cyan-600 border-cyan-600 text-white dark:bg-cyan-400 dark:border-cyan-400 dark:text-stone-950'
                    : seen
                      ? 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-500 text-cyan-700 dark:text-cyan-300'
                      : 'bg-white dark:bg-stone-900 border-stone-300 dark:border-stone-600 text-stone-500 group-hover:border-stone-500'
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`text-[10.5px] leading-tight text-center line-clamp-2 px-0.5 ${
                  current ? 'text-stone-900 dark:text-stone-100 font-semibold' : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {s.label[lang]}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  </div>
);

/* ------------------------------------------------------------------ key hints */

export const Kbd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded border border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-800 font-mono-num text-[10px] text-stone-600 dark:text-stone-300">
    {children}
  </kbd>
);
