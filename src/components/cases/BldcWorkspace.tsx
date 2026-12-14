import React, { useMemo } from 'react';
import { Fan } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildBlReport, computeBlSimulation } from '../../utils/bldcPhysics';
import { buildBlParams } from '../../data/bldcChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { BldcBench } from './BldcBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Variateur BLDC 24 V', ar: 'حالة تطبيقية · متحكّم BLDC ‏24 V', en: 'Practical case · 24 V BLDC drive' };

export const BldcWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildBlParams, chapter.id, exId);
  const sim = useMemo(() => computeBlSimulation(params), [params]);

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
      trackKey="case-bldc"
      trackName={TRACK_NAME}
      accent="teal"
      analogyIcon={Fan}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildBlReport(params, sim, lang)} lang={lang} accent="teal" />}
      bench={<BldcBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
