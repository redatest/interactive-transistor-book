import React, { useMemo } from 'react';
import { BatteryCharging } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildLiReport, computeLiSimulation } from '../../utils/liionPhysics';
import { buildLiParams } from '../../data/liionChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { LiionBench } from './LiionBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Chargeur Li-ion USB', ar: 'حالة تطبيقية · شاحن Li-ion عبر USB', en: 'Practical case · USB Li-ion charger' };

export const LiionChargerWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildLiParams, chapter.id, exId);
  const sim = useMemo(() => computeLiSimulation(params), [params]);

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
      trackKey="case-liion"
      trackName={TRACK_NAME}
      accent="emerald"
      analogyIcon={BatteryCharging}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildLiReport(params, sim, lang)} lang={lang} accent="emerald" />}
      bench={<LiionBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
