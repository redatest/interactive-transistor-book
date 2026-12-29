import React, { useMemo } from 'react';
import { Cpu } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildMfReport, computeMfSimulation } from '../../utils/miniFlybackPhysics';
import { buildMfParams } from '../../data/miniFlybackChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { MiniFlybackBench } from './MiniFlybackBench';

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

const TRACK_NAME = {
  fr: 'Cas pratique · Mini-module Flyback PSR 220 V / 5 V',
  ar: 'حالة تطبيقية · وحدة Flyback PSR المصغّرة 220 V / 5 V',
  en: 'Practical case · Mini PSR Flyback 220 V / 5 V module',
};

export const MiniFlybackWorkspace: React.FC<Props> = ({
  chapters,
  activeChapterId,
  activeExampleId,
  onSelectChapter,
  lang,
  teacherMode,
  muted,
  onToggleMute,
}) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildMfParams, chapter.id, exId);
  const sim = useMemo(() => computeMfSimulation(params), [params]);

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
      trackKey="case-minifly"
      trackName={TRACK_NAME}
      accent="emerald"
      analogyIcon={Cpu}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildMfReport(params, sim, lang)} lang={lang} accent="emerald" />}
      bench={<MiniFlybackBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
