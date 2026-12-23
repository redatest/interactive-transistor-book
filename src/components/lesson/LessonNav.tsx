import React from 'react';
import { Check, ChevronDown, ChevronRight, FolderOpen, Folder, RotateCcw } from 'lucide-react';
import { ChapterDef, Lang, tr } from '../../types';
import { buildLessonSteps, LessonStep, shortTitle } from './lessonSteps';
import { RichText } from '../RichText';
import { AccentTheme } from './accents';

/* ------------------------------------------------------------------ sidebar */

interface SidebarProps {
  chapters: ChapterDef[];
  activeChapterId: number;
  activeStep: number;
  visited: (chapterId: number) => Set<number>;
  onSelect: (chapterId: number, step: number) => void;
  onResetProgress: () => void;
  lang: Lang;
  accent: AccentTheme;
}

export const LessonSidebar: React.FC<SidebarProps> = ({ chapters, activeChapterId, activeStep, visited, onSelect, onResetProgress, lang, accent: A }) => {
  const totals = chapters.map((c) => ({ n: buildLessonSteps(c).length, done: visited(c.id).size }));
  const all = totals.reduce((a, t) => a + t.n, 0);
  const done = totals.reduce((a, t) => a + Math.min(t.done, t.n), 0);

  return (
    <nav
      aria-label={tr(lang, 'Sommaire de la filière', 'فهرس المسار', 'Track contents')}
      className="riso-card flex flex-col min-h-0 flex-1"
    >
      <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between text-xs border-b border-[#0078BF]/25 dark:border-sky-400/25">
        <span className="font-extrabold text-[#0078BF] dark:text-sky-100">{tr(lang, 'Sommaire', 'الفهرس', 'Contents')}</span>
        <span className="font-mono-num text-[#00875A] dark:text-emerald-400 font-bold tabular-nums">
          {chapters.length} {tr(lang, 'ch.', 'ف.', 'ch.')}
        </span>
      </div>

      <ol className="flex-1 min-h-0 overflow-y-auto px-2 pb-2 space-y-0.5">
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
                  <FolderOpen className={`w-4 h-4 mt-px shrink-0 ${A.icon}`} />
                ) : (
                  <Folder className={`w-4 h-4 mt-px shrink-0 ${complete ? 'text-emerald-600 dark:text-emerald-400' : A.folderDim}`} />
                )}
                <span className="flex-1 min-w-0 leading-snug">
                  <span className="font-mono-num text-stone-400 me-1">{String(i + 1).padStart(2, '0')}.</span>
                  <RichText inline text={shortTitle(c.title[lang])} />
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
                              ? `${A.navCurrent} font-semibold border-s-2 -ms-px`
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
                          <span className="truncate"><RichText inline text={s.label[lang]} /></span>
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

      <div className="border-t border-[#0078BF]/30 dark:border-sky-400/30 px-4 py-3 bg-[#0078BF]/[0.03] dark:bg-sky-950/30">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#005892] dark:text-sky-200">
          <span>{tr(lang, 'Progression', 'التقدّم', 'Progress')}</span>
          <span className="font-mono-num tabular-nums text-[#0078BF] dark:text-sky-100">
            {done} / {all}
          </span>
        </div>
        <div className="mt-2 h-1.5 bg-[#0078BF]/15 dark:bg-sky-400/20 overflow-hidden">
          <div className={`h-full transition-all ${A.bar}`} style={{ width: `${all ? (done / all) * 100 : 0}%` }} />
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(tr(lang, 'Effacer la progression de cette filière ?', 'مسح التقدّم في هذا المسار؟', 'Clear progress for this track?'))) onResetProgress();
          }}
          className="mt-2 text-[11px] text-[#005892] dark:text-sky-300/80 hover:text-[#0078BF] dark:hover:text-sky-100 flex items-center gap-1 cursor-pointer"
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
  accent: AccentTheme;
}

export const LessonStepper: React.FC<StepperProps> = ({ steps, active, visited, onSelect, lang, accent: A }) => (
  <div className="riso-card px-4 pt-3 pb-2.5">
    <div className="flex items-center justify-between text-[11px] font-mono-num font-bold text-[#005892] dark:text-sky-200">
      <span>{tr(lang, 'Dans ce chapitre', 'في هذا الفصل', 'In this chapter')}</span>
      <span className="tabular-nums text-[#00875A] dark:text-emerald-400">
        {tr(lang, `Étape ${active + 1} sur ${steps.length}`, `الخطوة ${active + 1} من ${steps.length}`, `Step ${active + 1} of ${steps.length}`)}
      </span>
    </div>
    <ol className="mt-2.5 flex overflow-x-auto pb-1">
      {steps.map((s, i) => {
        const current = i === active;
        const seen = visited.has(i);
        return (
          <li key={i} className="flex-1 min-w-[76px] relative">
            {i > 0 && (
              <span
                aria-hidden
                className={`absolute top-[13px] h-px end-1/2 w-full ${seen || current ? A.line : 'bg-[#0078BF]/20 dark:bg-sky-400/20'}`}
              />
            )}
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={current ? 'step' : undefined}
              className="relative z-10 w-full flex flex-col items-center gap-1 cursor-pointer group"
            >
              <span
                className={`w-[26px] h-[26px] border-[1.5px] flex items-center justify-center font-mono-num text-[11px] font-bold transition-colors ${
                  current
                    ? A.stepCurrent
                    : seen
                      ? A.stepSeen
                      : 'bg-white dark:bg-[#0d1b2c] border-[#0078BF]/35 dark:border-sky-400/35 text-[#005892] dark:text-sky-200 group-hover:border-[#0078BF]'
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`text-[10.5px] leading-tight text-center line-clamp-2 px-0.5 ${
                  current ? 'text-[#0078BF] dark:text-sky-100 font-bold' : 'text-[#005892]/75 dark:text-sky-200/70'
                }`}
              >
                <RichText inline text={s.label[lang]} />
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
  <kbd className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 border border-[#0078BF]/40 dark:border-sky-400/40 bg-white dark:bg-[#0d1b2c] font-mono-num text-[10px] text-[#004e82] dark:text-sky-200">
    {children}
  </kbd>
);
