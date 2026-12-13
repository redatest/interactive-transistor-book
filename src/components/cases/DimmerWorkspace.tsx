import React, { useMemo } from 'react';
import { Lightbulb } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildDmReport, computeDmSimulation } from '../../utils/dimmerPhysics';
import { buildDmParams } from '../../data/dimmerChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { DimmerBench } from './DimmerBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Gradateur à triac 230 V', ar: 'حالة تطبيقية · مغيّر إضاءة بالترياك 230 V', en: 'Practical case · 230 V triac dimmer' };

export const DimmerWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildDmParams, chapter.id, exId);
  const sim = useMemo(() => computeDmSimulation(params), [params]);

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
      trackKey="case-dimmer"
      trackName={TRACK_NAME}
      accent="amber"
      analogyIcon={Lightbulb}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildDmReport(params, sim, lang)} lang={lang} accent="amber" />}
      bench={<DimmerBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
