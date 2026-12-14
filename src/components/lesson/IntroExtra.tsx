import { createContext } from 'react';
import type React from 'react';
import { Lang } from '../../types';

/** Contenu facultatif affiché sous « L’idée du chapitre » (ex. présentation de l'appareil d'un cas pratique). */
export type IntroExtra = (lang: Lang, chapterIndex: number) => React.ReactNode;
export const IntroExtraContext = createContext<IntroExtra | null>(null);
