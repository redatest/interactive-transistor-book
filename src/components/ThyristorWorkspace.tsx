import React, { useMemo } from 'react';
import { Droplets } from 'lucide-react';
import { ChapterDef, Lang } from '../types';
import { buildThyristorReport, computeThyristorSimulation } from '../utils/thyristorPhysics';
import { buildThyristorParams } from '../data/thyristorCatalog';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { ThyristorBench } from './ThyristorBench';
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

const TRACK_NAME = { fr: 'Thyristors', ar: 'الثايرستورات', en: 'Thyristors' };

export const ThyristorWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildThyristorParams, chapter.id, exId);
  const sim = useMemo(() => computeThyristorSimulation(params), [params]);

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
      trackKey="thyristor"
      trackName={TRACK_NAME}
      accent="cyan"
      analogyIcon={Droplets}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildThyristorReport(sim, lang)} lang={lang} accent="cyan" />}
      bench={
        <ThyristorBench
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
