import React, { createContext, useContext } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { Lang, tr } from '../../types';

/** État de la « Vue étendue » du banc, fourni par LessonLayout aux bancs des cas pratiques. */
export interface BenchWideState {
  allowWide: boolean;
  wide: boolean;
  toggle: () => void;
}

export const BenchWideContext = createContext<BenchWideState>({ allowWide: false, wide: false, toggle: () => {} });

/** Bouton carré à placer à côté de « Réinitialiser » et du son ; rien si la piste n'offre pas la vue étendue. */
export const WideToggle: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { allowWide, wide, toggle } = useContext(BenchWideContext);
  if (!allowWide) return null;
  const label = wide ? tr(lang, 'Vue normale (touche E)', 'عرض عادي (المفتاح E)', 'Normal view (E key)') : tr(lang, 'Vue étendue (touche E)', 'عرض موسّع (المفتاح E)', 'Extended view (E key)');
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={wide}
      aria-label={label}
      title={label}
      className={`hidden lg:inline-flex p-2 rounded-lg border cursor-pointer ${
        wide ? 'border-stone-800 bg-stone-800 text-white dark:border-stone-200 dark:bg-stone-200 dark:text-stone-900' : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-50'
      }`}
    >
      {wide ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
    </button>
  );
};
