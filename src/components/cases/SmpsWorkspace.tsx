import React, { useMemo } from 'react';
import { Waves } from 'lucide-react';
import { ChapterDef, Lang } from '../../types';
import { buildSmpsReport, computeSmpsSimulation } from '../../utils/smpsPhysics';
import { buildSmpsParams } from '../../data/smpsChapters';
import { VoltageCalculationCard } from '../VoltageCalculationCard';
import { LessonLayout } from '../lesson/LessonLayout';
import { useChapterParams } from '../lesson/useChapterParams';
import { SmpsBench } from './SmpsBench';
import { TopologyBench } from './TopologyBench';
import { buildTopoParams } from '../../data/smpsTopoChapters';
import { buildTopoReport, computeTopoSimulation, isTopoChapter } from '../../utils/topologyPhysics';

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

const TRACK_NAME = { fr: 'Cas pratique · Alimentation à découpage', ar: 'حالة تطبيقية · تغذية بالتقطيع', en: 'Practical case · Switch-mode power supply' };

type InnerProps = Props & { chapter: ChapterDef; exId: string | undefined };

export const SmpsWorkspace: React.FC<Props> = (props) => {
  const { chapters, activeChapterId, activeExampleId } = props;
  const chapter = useMemo(() => chapters.find((c) => c.id === activeChapterId) ?? chapters[0], [chapters, activeChapterId]);
  const exId = activeExampleId ?? chapter.examples[0]?.id;
  return isTopoChapter(chapter.id) ? <TopoInner key="topo" {...props} chapter={chapter} exId={exId} /> : <RccInner key="rcc" {...props} chapter={chapter} exId={exId} />;
};

const RccInner: React.FC<InnerProps> = ({ chapters, chapter, exId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const [params, setParams, resetParams] = useChapterParams(buildSmpsParams, chapter.id, exId);
  const sim = useMemo(() => computeSmpsSimulation(params), [params]);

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
      trackKey="case-smps"
      trackName={TRACK_NAME}
      accent="orange"
      analogyIcon={Waves}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildSmpsReport(params, sim, lang)} lang={lang} accent="orange" />}
      bench={<SmpsBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};

const TopoInner: React.FC<InnerProps> = ({ chapters, chapter, exId, onSelectChapter, lang, teacherMode, muted, onToggleMute }) => {
  const [params, setParams, resetParams] = useChapterParams(buildTopoParams, chapter.id, exId);
  const sim = useMemo(() => computeTopoSimulation(params), [params]);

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
      trackKey="case-smps"
      trackName={TRACK_NAME}
      accent="orange"
      analogyIcon={Waves}
      onResetBench={resetParams}
      report={<VoltageCalculationCard report={buildTopoReport(params, sim, lang)} lang={lang} accent="orange" />}
      bench={<TopologyBench params={params} setParams={setParams} sim={sim} onReset={resetParams} lang={lang} muted={muted} onToggleMute={onToggleMute} />}
    />
  );
};
