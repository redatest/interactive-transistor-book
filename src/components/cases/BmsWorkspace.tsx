import React, { useMemo } from 'react';
import { BatteryCharging } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildBmReport, computeBmSimulation } from '../../utils/bmsPhysics';
import { buildBmParams } from '../../data/bmsChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { BmsBench } from './BmsBench';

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

const TRACK_NAME = { fr: 'Cas pratique · BMS Li-ion 3S / 4S', ar: 'حالة تطبيقية · BMS ليثيوم أيون 3S / 4S', en: 'Practical case · 3S / 4S Li-ion BMS' };

export const BmsWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildBmParams, chapter.id, exId);
  const sim = useMemo(() => computeBmSimulation(params), [params]);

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
      trackKey="case-bms"
      trackName={TRACK_NAME}
      accent="teal"
      analogyIcon={BatteryCharging}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildBmReport(params, sim, lang)} lang={lang} accent="teal" />}
      bench={<BmsBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
