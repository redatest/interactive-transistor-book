import React, { useMemo } from 'react';
import { Gauge } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildHbReport, computeHbSimulation } from '../../utils/hbridgePhysics';
import { buildHbParams } from '../../data/hbridgeChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { HBridgeBench } from './HBridgeBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Variateur de moteur DC', ar: 'حالة تطبيقية · مغيّر سرعة محرّك DC', en: 'Practical case · DC motor drive' };

export const MotorDriveWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildHbParams, chapter.id, exId);
  const sim = useMemo(() => computeHbSimulation(params), [params]);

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
      trackKey="case-motor"
      trackName={TRACK_NAME}
      accent="orange"
      analogyIcon={Gauge}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildHbReport(params, sim, lang)} lang={lang} accent="orange" />}
      bench={<HBridgeBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
