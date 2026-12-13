import React, { useMemo } from 'react';
import { Droplets } from 'lucide-react';
import { ChapterDef, Lang } from '../types';
import { buildZenerReport, computeZenerSimulation } from '../utils/zenerPhysics';
import { buildZenerParams } from '../data/zenerCatalog';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { ZenerBench } from './ZenerBench';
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

const TRACK_NAME = { fr: 'Diodes Zener', ar: 'دايودات زينر', en: 'Zener Diodes' };

export const ZenerWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildZenerParams, chapter.id, exId);
  const sim = useMemo(() => computeZenerSimulation(params), [params]);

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
      trackKey="zener"
      trackName={TRACK_NAME}
      accent="teal"
      analogyIcon={Droplets}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildZenerReport(sim, lang)} lang={lang} accent="teal" />}
      bench={
        <ZenerBench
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
