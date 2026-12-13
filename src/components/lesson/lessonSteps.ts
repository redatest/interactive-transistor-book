import { useCallback, useEffect, useState } from 'react';
import { BiText, ChapterDef, Lang } from '../../types';

/**
 * A chapter is split into short steps: principle → each theory item → formula →
 * worked example → live calculation → prediction challenge.
 */
export type LessonStepKind = 'intro' | 'theory' | 'formula' | 'example' | 'calc' | 'quiz';

export interface LessonStep {
  kind: LessonStepKind;
  /** Index into chapter.theory for 'theory' steps. */
  theoryIndex?: number;
  label: BiText;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Splits "### Heading\nbody" into its heading and body. */
export function splitHeading(text: string): { heading: string | null; body: string } {
  const m = text.match(/^\s*#{2,3}\s+(.+?)\s*(?:\n|$)([\s\S]*)$/);
  if (!m) return { heading: null, body: text };
  return { heading: m[1], body: m[2].replace(/^\n+/, '') };
}

/** Heading of a theory item, or a numbered fallback. */
export function theoryHeading(item: BiText, idx: number): BiText {
  const pick = (l: Lang, fallback: string) => splitHeading(item[l]).heading ?? fallback;
  return {
    fr: pick('fr', `Notion ${idx + 1}`),
    ar: pick('ar', `فكرة ${idx + 1}`),
    en: pick('en', `Idea ${idx + 1}`),
  };
}

export function buildLessonSteps(chapter: ChapterDef): LessonStep[] {
  const steps: LessonStep[] = [{ kind: 'intro', label: bi('Principe', 'المبدأ', 'Principle') }];
  chapter.theory.forEach((item, i) => steps.push({ kind: 'theory', theoryIndex: i, label: theoryHeading(item, i) }));
  steps.push({ kind: 'formula', label: bi('Formule', 'الصيغة', 'Formula') });
  if (chapter.examples.length) steps.push({ kind: 'example', label: bi('Montage', 'التركيب', 'Circuit') });
  steps.push({ kind: 'calc', label: bi('Calcul', 'الحساب', 'Calculation') });
  steps.push({ kind: 'quiz', label: bi('Défi', 'التحدّي', 'Challenge') });
  return steps;
}

/** Rough reading-and-trying time, in minutes. */
export function estimateMinutes(chapter: ChapterDef, lang: Lang): number {
  const words = [chapter.subtitle, chapter.analogyText, ...chapter.theory, ...chapter.examples.map((e) => e.howItWorks)]
    .map((t) => t[lang].split(/\s+/).length)
    .reduce((a, b) => a + b, 0);
  return Math.max(5, Math.round(words / 180 + chapter.examples.length * 2 + 2));
}

/** Visited steps per chapter, kept in localStorage. */
type ProgressMap = Record<number, number[]>;

function readProgress(key: string): ProgressMap {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

/** Share of lesson steps already visited in a track, for the home page. */
export function trackProgress(trackKey: string, chapters: ChapterDef[]): { done: number; total: number; chaptersDone: number } {
  const map = readProgress(`itb:progress:${trackKey}`);
  let done = 0;
  let total = 0;
  let chaptersDone = 0;
  for (const ch of chapters) {
    const n = buildLessonSteps(ch).length;
    const seen = (map[ch.id] ?? []).filter((i) => i >= 0 && i < n).length;
    total += n;
    done += seen;
    if (seen === n) chaptersDone += 1;
  }
  return { done, total, chaptersDone };
}

/** Last chapter opened, whatever the track. */
export interface LastLesson {
  track: string;
  chapterId: number;
}
const LAST_KEY = 'itb:last';

export function readLastLesson(): LastLesson | null {
  try {
    const raw = localStorage.getItem(LAST_KEY);
    const v = raw ? (JSON.parse(raw) as LastLesson) : null;
    return v && typeof v.track === 'string' && typeof v.chapterId === 'number' ? v : null;
  } catch {
    return null;
  }
}

export function writeLastLesson(v: LastLesson) {
  try {
    localStorage.setItem(LAST_KEY, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
}

export function useLessonProgress(trackKey: string) {
  const storageKey = `itb:progress:${trackKey}`;
  const [progress, setProgress] = useState<ProgressMap>(() => readProgress(storageKey));

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      /* storage unavailable: progress lives for this visit only */
    }
  }, [storageKey, progress]);

  const markVisited = useCallback((chapterId: number, step: number) => {
    setProgress((p) => {
      const cur = p[chapterId] ?? [];
      if (cur.includes(step)) return p;
      return { ...p, [chapterId]: [...cur, step].sort((a, b) => a - b) };
    });
  }, []);

  const reset = useCallback(() => setProgress({}), []);

  const visited = useCallback((chapterId: number) => new Set(progress[chapterId] ?? []), [progress]);

  return { visited, markVisited, reset };
}

const GREEK: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', eta: 'η', theta: 'θ', lambda: 'λ',
  mu: 'µ', pi: 'π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', omega: 'ω', Omega: 'Ω',
  cdot: '·', times: '×', approx: '≈', leq: '≤', geq: '≥', le: '≤', ge: '≥', to: '→', rightarrow: '→', infty: '∞', pm: '±',
};

/** Turns "La constante $\tau = R\cdot C$" into "La constante τ = R·C" for places that only take plain text. */
export function plainText(s: string): string {
  return s
    .replace(/\$([^$]*)\$/g, (_, m: string) =>
      m
        .replace(/\\(?:text|mathrm|mathbf|operatorname)\{([^}]*)\}/g, '$1')
        .replace(/\\([A-Za-z]+)/g, (__, c: string) => GREEK[c] ?? '')
        .replace(/[{}]/g, '')
        .replace(/\\[,;! ]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .replace(/\*\*/g, '');
}

/** Chapter title for compact lists: text before the colon, without a leading "4." number. */
export function shortTitle(title: string): string {
  return title.split(/[:：]/)[0].replace(/^\s*\d+\s*[.)]\s*/, '').trim();
}
