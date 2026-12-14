import React from 'react';
import { ChevronDown, Cog, Lightbulb, Target } from 'lucide-react';
import { Lang, tr } from '../../types';
import { CaseEquipment } from '../../data/caseEquipment';

interface Props {
  eq: CaseEquipment;
  title: string;
  lang: Lang;
  /** Ouvert par défaut (premier chapitre) ; replié ensuite pour ne pas répéter. */
  open: boolean;
}

/** Bloc « L’appareil en bref » : usages, principe et rôle des composants, en langage simple. */
export const EquipmentCard: React.FC<Props> = ({ eq, title, lang, open }) => (
  <details open={open} className="group mt-4 max-w-3xl rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/50">
    <summary className="list-none cursor-pointer select-none px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-100">
      <Cog className="w-3.5 h-3.5 shrink-0 text-stone-500" />
      <span className="flex-1">
        {tr(lang, 'L’appareil en bref', 'الجهاز باختصار', 'The device at a glance')}
        <span className="font-normal text-stone-500 dark:text-stone-400"> · {title}</span>
      </span>
      <ChevronDown className="w-4 h-4 shrink-0 text-stone-500 transition-transform group-open:rotate-180" />
    </summary>
    <div className="px-3.5 pb-3.5 flex flex-col gap-3 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5 mb-1">
          <Target className="w-3.5 h-3.5" />
          {tr(lang, 'À quoi ça sert', 'فيمَ يُستعمل', 'What it is for')}
        </div>
        <p>{eq.uses[lang]}</p>
      </div>
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5 mb-1">
          <Lightbulb className="w-3.5 h-3.5" />
          {tr(lang, 'Comment ça marche', 'كيف يعمل', 'How it works')}
        </div>
        <p>{eq.principle[lang]}</p>
      </div>
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">{tr(lang, 'Qui fait quoi', 'مَن يفعل ماذا', 'Who does what')}</div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {eq.parts.map((p, i) => (
            <li key={i} className="rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 px-2.5 py-2">
              <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">{p.name[lang]}</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">{p.role[lang]}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </details>
);
