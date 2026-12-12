import React, { useMemo } from 'react';
import { Droplets } from 'lucide-react';
import { ChapterDef, Lang } from '../types';
import { buildDiodeReport, computeDiodeSimulation } from '../utils/diodePhysics';
import { buildDiodeParams } from '../data/diodeCatalog';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { DiodeBench } from './DiodeBench';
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

const TRACK_NAME = { fr: 'Diodes', ar: 'الدايودات', en: 'Diodes' };

export const DiodeWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildDiodeParams, chapter.id, exId);
  const sim = useMemo(() => computeDiodeSimulation(params), [params]);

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
      trackKey="diode"
      trackName={TRACK_NAME}
      accent="indigo"
      analogyIcon={Droplets}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildDiodeReport(sim, lang)} lang={lang} accent="indigo" />}
      bench={
        <DiodeBench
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
