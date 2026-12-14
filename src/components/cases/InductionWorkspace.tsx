import React, { useMemo } from 'react';
import { Flame } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildInReport, computeInSimulation } from '../../utils/inductionPhysics';
import { buildInParams } from '../../data/inductionChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { InductionBench } from './InductionBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Plaque à induction 2 kW', ar: 'حالة تطبيقية · موقد حثّ 2 kW', en: 'Practical case · 2 kW induction hob' };

export const InductionWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildInParams, chapter.id, exId);
  const sim = useMemo(() => computeInSimulation(params), [params]);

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
      trackKey="case-induction"
      trackName={TRACK_NAME}
      accent="orange"
      analogyIcon={Flame}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildInReport(params, sim, lang)} lang={lang} accent="orange" />}
      bench={<InductionBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
