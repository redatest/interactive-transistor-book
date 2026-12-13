import React, { useMemo } from 'react';
import { Zap } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildInvReport, computeInvSimulation } from '../../utils/inverterPhysics';
import { buildInvParams } from '../../data/inverterChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { InverterBench } from './InverterBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Onduleur 12 V → 230 V', ar: 'حالة تطبيقية · عاكس 12 V ← 230 V', en: 'Practical case · 12 V → 230 V inverter' };

export const InverterWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildInvParams, chapter.id, exId);
  const sim = useMemo(() => computeInvSimulation(params), [params]);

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
      trackKey="case-inverter"
      trackName={TRACK_NAME}
      accent="cyan"
      analogyIcon={Zap}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildInvReport(params, sim, lang)} lang={lang} accent="cyan" />}
      bench={<InverterBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
