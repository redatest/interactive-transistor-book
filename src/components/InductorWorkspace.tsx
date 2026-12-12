import React, { useMemo } from 'react';
import { Droplets } from 'lucide-react';
import { ChapterDef, Lang } from '../types';
import { buildInductorReport, computeInductorSimulation } from '../utils/inductorPhysics';
import { buildInductorParams } from '../data/inductorCatalog';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { InductorBench } from './InductorBench';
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

const TRACK_NAME = { fr: 'Bobines', ar: 'الوشائع', en: 'Inductors' };

export const InductorWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildInductorParams, chapter.id, exId);
  const sim = useMemo(() => computeInductorSimulation(params), [params]);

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
      trackKey="inductor"
      trackName={TRACK_NAME}
      accent="violet"
      analogyIcon={Droplets}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildInductorReport(sim, lang)} lang={lang} accent="violet" />}
      bench={
        <InductorBench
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
