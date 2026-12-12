import React, { useMemo } from 'react';
import { Cog } from 'lucide-react';
import { ChapterDef, Lang } from '../types';
import { buildMotorReport, computeMotorSimulation } from '../utils/motorPhysics';
import { buildMotorParams } from '../data/motorCatalog';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { MotorBench } from './MotorBench';
import { LessonLayout } from './lesson/LessonLayout';
import { useChapterParams } from './lesson/useChapterParams';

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

const TRACK_NAME = { fr: 'Moteurs', ar: 'المحركات', en: 'Motors' };

export const MotorWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildMotorParams, chapter.id, exId);
  const sim = useMemo(() => computeMotorSimulation(params), [params]);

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
      trackKey="motor"
      trackName={TRACK_NAME}
      accent="orange"
      analogyIcon={Cog}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildMotorReport(sim, lang)} lang={lang} accent="orange" />}
      bench={
        <MotorBench
          params={params}
          setParams={setParams}
          sim={sim}
          onReset={resetParams}
          lang={lang}
          muted={muted}
          onToggleMute={onToggleMute}
          analogyTitle={chapter.analogyTitle[lang]}
          analogyText={chapter.analogyText[lang]}
        />
      }
    />
  );
};
