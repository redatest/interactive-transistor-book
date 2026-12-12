import { RichText } from './RichText';
import React from 'react';
import { BookOpenCheck } from 'lucide-react';
import { BookExample, Lang, tr } from '../types';

interface Props {
  example: BookExample;
  lang: Lang;
  accent?: 'amber' | 'sky' | 'emerald' | 'violet' | 'teal' | 'orange' | 'fuchsia' | 'indigo' | 'rose' | 'cyan';
}

export const ExampleOperationBox: React.FC<Props> = ({
  example,
  lang,
  accent = 'amber',
}) => {
  const palette =
    accent === 'sky'
      ? {
          wrap: 'border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/20',
          heading: 'text-sky-800 dark:text-sky-300',
          badge: 'bg-sky-100 dark:bg-sky-900/50 text-sky-900 dark:text-sky-200 border-sky-200 dark:border-sky-800',
        }
      : accent === 'violet'
      ? {
          wrap: 'border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/20',
          heading: 'text-violet-800 dark:text-violet-300',
          badge: 'bg-violet-100 dark:bg-violet-900/50 text-violet-900 dark:text-violet-200 border-violet-200 dark:border-violet-800',
        }
      : accent === 'fuchsia'
      ? {
          wrap: 'border-fuchsia-200 dark:border-fuchsia-900/60 bg-fuchsia-50/60 dark:bg-fuchsia-950/20',
          heading: 'text-fuchsia-800 dark:text-fuchsia-300',
          badge: 'bg-fuchsia-100 dark:bg-fuchsia-900/50 text-fuchsia-900 dark:text-fuchsia-200 border-fuchsia-200 dark:border-fuchsia-800',
        }
      : accent === 'orange'
      ? {
          wrap: 'border-orange-200 dark:border-orange-900/60 bg-orange-50/60 dark:bg-orange-950/20',
          heading: 'text-orange-800 dark:text-orange-300',
          badge: 'bg-orange-100 dark:bg-orange-900/50 text-orange-900 dark:text-orange-200 border-orange-200 dark:border-orange-800',
        }
      : accent === 'cyan'
      ? {
          wrap: 'border-cyan-200 dark:border-cyan-900/60 bg-cyan-50/60 dark:bg-cyan-950/20',
          heading: 'text-cyan-800 dark:text-cyan-300',
          badge: 'bg-cyan-100 dark:bg-cyan-900/50 text-cyan-900 dark:text-cyan-200 border-cyan-200 dark:border-cyan-800',
        }
      : accent === 'rose'
      ? {
          wrap: 'border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20',
          heading: 'text-rose-800 dark:text-rose-300',
          badge: 'bg-rose-100 dark:bg-rose-900/50 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-800',
        }
      : accent === 'indigo'
      ? {
          wrap: 'border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/20',
          heading: 'text-indigo-800 dark:text-indigo-300',
          badge: 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-900 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800',
        }
      : accent === 'teal'
      ? {
          wrap: 'border-teal-200 dark:border-teal-900/60 bg-teal-50/60 dark:bg-teal-950/20',
          heading: 'text-teal-800 dark:text-teal-300',
          badge: 'bg-teal-100 dark:bg-teal-900/50 text-teal-900 dark:text-teal-200 border-teal-200 dark:border-teal-800',
        }
      : accent === 'emerald'
      ? {
          wrap: 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20',
          heading: 'text-emerald-800 dark:text-emerald-300',
          badge: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
        }
      : {
          wrap: 'border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20',
          heading: 'text-amber-800 dark:text-amber-300',
          badge: 'bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800',
        };

  return (
    <div className={`rounded-xl border p-4 flex flex-col gap-2.5 ${palette.wrap}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${palette.heading}`}>
          <BookOpenCheck className="w-4 h-4 shrink-0" />
          <span>
            {tr(
              lang,
              'Fonctionnement détaillé du circuit',
              'شرح مفصّل لآلية عمل الدارة',
              'Detailed Circuit Operation'
            )}
          </span>
        </div>
        <span className="text-[11px] font-mono-num text-stone-600 dark:text-stone-400">
          {example.title[lang]} · {example.pageRef}
        </span>
      </div>

      <div className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
        <RichText text={example.howItWorks[lang]} />
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {example.components.map((comp) => (
          <span
            key={comp}
            className={`px-2 py-0.5 rounded border text-[11px] font-mono-num ${palette.badge}`}
          >
            {comp}
          </span>
        ))}
      </div>
    </div>
  );
};
