import React, { useMemo } from 'react';
import { Zap } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildLfReport, computeLfSimulation } from '../../utils/lfInverterPhysics';
import { buildLfParams } from '../../data/lfInverterChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { LfInverterBench } from './LfInverterBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Onduleur 600 W basse fréquence', ar: 'حالة تطبيقية · عاكس 600 W منخفض التردد', en: 'Practical case · 600 W low-frequency inverter' };

export const LfInverterWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildLfParams, chapter.id, exId);
  const sim = useMemo(() => computeLfSimulation(params), [params]);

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
      trackKey="case-inverter600"
      trackName={TRACK_NAME}
      accent="orange"
      analogyIcon={Zap}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildLfReport(params, sim, lang)} lang={lang} accent="orange" />}
      bench={<LfInverterBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
