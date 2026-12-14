import React, { useMemo } from 'react';
import { Thermometer } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildThReport, computeThSimulation } from '../../utils/thermostatPhysics';
import { buildThParams } from '../../data/thermostatChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { ThermostatBench } from './ThermostatBench';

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

const TRACK_NAME = { fr: 'Cas pratique · Thermostat à CTN et relais', ar: 'حالة تطبيقية · منظّم حرارة بـ CTN ومرحّل', en: 'Practical case · NTC thermostat with relay' };

export const ThermostatWorkspace: React.FC<Props> = ({ chapters, activeChapterId, activeExampleId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  const [params, setParams, resetParams] = useChapterParams(buildThParams, chapter.id, exId);
  const sim = useMemo(() => computeThSimulation(params), [params]);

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
      trackKey="case-thermostat"
      trackName={TRACK_NAME}
      accent="rose"
      analogyIcon={Thermometer}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildThReport(params, sim, lang)} lang={lang} accent="rose" />}
      bench={<ThermostatBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
