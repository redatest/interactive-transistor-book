import React, { useMemo } from 'react';
import { Sun } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildMpReport, computeMpSimulation } from '../../utils/mpptPhysics';
import { buildMpParams } from '../../data/mpptChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { MpptBench } from './MpptBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Chargeur solaire MPPT', ar: 'حالة تطبيقية · شاحن شمسي MPPT', en: 'Practical case · MPPT solar charger' };

export const MpptWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildMpParams, chapter.id, exId);
  const sim = useMemo(() => computeMpSimulation(params), [params]);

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
      trackKey="case-mppt"
      trackName={TRACK_NAME}
      accent="amber"
      analogyIcon={Sun}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildMpReport(params, sim, lang)} lang={lang} accent="amber" />}
      bench={<MpptBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
