import React, { useMemo } from 'react';
import { Droplets } from 'lucide-react';
import { ChapterDef, Lang } from '../types';
import { buildResistorReport, computeResistorSimulation } from '../utils/resistorPhysics';
import { buildResistorParams } from '../data/resistorCatalog';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { ResistorBench } from './ResistorBench';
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

const TRACK_NAME = { fr: 'Résistances', ar: 'المقاومات', en: 'Resistors' };

export const ResistorWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildResistorParams, chapter.id, exId);
  const sim = useMemo(() => computeResistorSimulation(params), [params]);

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
      trackKey="resistor"
      trackName={TRACK_NAME}
      accent="rose"
      analogyIcon={Droplets}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildResistorReport(sim, lang)} lang={lang} accent="rose" />}
      bench={
        <ResistorBench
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
