import React, { useMemo } from 'react';
import { Lightbulb } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildLdReport, computeLdSimulation } from '../../utils/ledPhysics';
import { buildLdParams } from '../../data/ledChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { LedBench } from './LedBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Driver LED 10 W', ar: 'حالة تطبيقية · مشغّل LED ‏10 W', en: 'Practical case · 10 W LED driver' };

export const LedWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildLdParams, chapter.id, exId);
  const sim = useMemo(() => computeLdSimulation(params), [params]);

  return (
    <LessonLayout
      chapters={chapters}
      activeChapterId={chapter.id}
      exampleId={exId}
      onSelectChapter={onSelectChapter}
      onSelectExample={(id) => onSelectChapter(chapter.id, id)}
      lang={lang}
      teacherMode={teacherMode}
      muted={muted}
      trackKey="case-led"
      trackName={TRACK_NAME}
      accent="fuchsia"
      analogyIcon={Lightbulb}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildLdReport(params, sim, lang)} lang={lang} accent="fuchsia" />}
      bench={<LedBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
