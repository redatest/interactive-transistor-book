import React, { useMemo } from 'react';
import { Speaker } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildAbReport, computeAbSimulation } from '../../utils/classAbPhysics';
import { buildAbParams } from '../../data/classAbChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { ClassAbBench } from './ClassAbBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Amplificateur audio classe AB', ar: 'حالة تطبيقية · مضخّم صوت من الصنف AB', en: 'Practical case · Class AB audio amplifier' };

export const ClassAbWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildAbParams, chapter.id, exId);
  const sim = useMemo(() => computeAbSimulation(params), [params]);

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
      trackKey="case-audio"
      trackName={TRACK_NAME}
      accent="violet"
      analogyIcon={Speaker}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildAbReport(params, sim, lang)} lang={lang} accent="violet" />}
      bench={<ClassAbBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
