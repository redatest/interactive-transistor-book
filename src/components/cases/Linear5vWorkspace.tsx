import React, { useMemo } from 'react';
import { Zap } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildLnReport, computeLnSimulation } from '../../utils/linear5vPhysics';
import { buildLnParams } from '../../data/linear5vChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { Linear5vBench } from './Linear5vBench';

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
  fr: 'Cas pratique · Alimentation linéaire 220 V / 5 V',
  ar: 'حالة تطبيقية · تغذية خطية 220 V / 5 V',
  en: 'Practical case · 220 V / 5 V linear power supply',
};

export const Linear5vWorkspace: React.FC<Props> = ({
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
  const [params, setParams, resetParams] = useChapterParams(buildLnParams, chapter.id, exId);
  const sim = useMemo(() => computeLnSimulation(params), [params]);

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
      trackKey="case-linear5v"
      trackName={TRACK_NAME}
      accent="sky"
      analogyIcon={Zap}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildLnReport(params, sim, lang)} lang={lang} accent="sky" />}
      bench={<Linear5vBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
