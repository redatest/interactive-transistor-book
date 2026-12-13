import React, { useMemo } from 'react';
import { BatteryCharging } from 'lucide-react';
import { ChapterDef, Lang } from '../types';
import { buildCapReport, computeCapSimulation } from '../utils/capacitorPhysics';
import { buildCapParams } from '../data/capacitorCatalog';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { CapacitorBench } from './CapacitorBench';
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

const TRACK_NAME = { fr: 'Condensateurs', ar: 'المكثّفات', en: 'Capacitors' };

export const CapacitorWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildCapParams, chapter.id, exId);
  const sim = useMemo(() => computeCapSimulation(params), [params]);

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
      trackKey="capacitor"
      trackName={TRACK_NAME}
      accent="fuchsia"
      analogyIcon={BatteryCharging}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildCapReport(sim, lang)} lang={lang} accent="fuchsia" />}
      bench={
        <CapacitorBench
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
