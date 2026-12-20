import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, FlaskConical, Hammer } from 'lucide-react';
import { Lang, tr } from '../../types';
import { PRACTICAL_CASES, PracticalCaseId } from '../../data/practicalCases';
import { trackProgress } from '../lesson/lessonSteps';
import { SmpsWorkspace } from './SmpsWorkspace';
import { MotorDriveWorkspace } from './MotorDriveWorkspace';
import { LiionChargerWorkspace } from './LiionChargerWorkspace';
import { ClassAbWorkspace } from './ClassAbWorkspace';
import { DimmerWorkspace } from './DimmerWorkspace';
import { InverterWorkspace } from './InverterWorkspace';
import { BldcWorkspace } from './BldcWorkspace';
import { MpptWorkspace } from './MpptWorkspace';
import { LedWorkspace } from './LedWorkspace';
import { ThermostatWorkspace } from './ThermostatWorkspace';
import { LfInverterWorkspace } from './LfInverterWorkspace';
import { BmsWorkspace } from './BmsWorkspace';
import { InductionWorkspace } from './InductionWorkspace';
import { EquipmentCard } from './EquipmentCard';
import { CASE_EQUIPMENT } from '../../data/caseEquipment';
import { IntroExtraContext } from '../lesson/IntroExtra';
import { CASE_EMBLEMS } from './CaseEmblems';

const WORKSPACES: Record<PracticalCaseId, typeof SmpsWorkspace> = {
  smps: SmpsWorkspace,
  motor: MotorDriveWorkspace,
  liion: LiionChargerWorkspace,
  audio: ClassAbWorkspace,
  dimmer: DimmerWorkspace,
  inverter: InverterWorkspace,
  bldc: BldcWorkspace,
  mppt: MpptWorkspace,
  led: LedWorkspace,
  thermostat: ThermostatWorkspace,
  inverter600: LfInverterWorkspace,
  bms: BmsWorkspace,
  induction: InductionWorkspace,
};

interface Props {
  lang: Lang;
  teacherMode: boolean;
  muted: boolean;
  onToggleMute: () => void;
  openCase: PracticalCaseId | null;
  onOpenCase: (id: PracticalCaseId | null) => void;
}

export const PracticalCasesView: React.FC<Props> = ({ lang, teacherMode, muted, onToggleMute, openCase, onOpenCase }) => {
  const [chapterId, setChapterId] = useState(1);
  const [exampleId, setExampleId] = useState<string | undefined>(undefined);
  const arrow = `w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`;
  const c = PRACTICAL_CASES.find((x) => x.id === openCase);

  if (c) {
    const eq = CASE_EQUIPMENT[c.id];
    const introExtra = (l: Lang, chapterIndex: number) => <EquipmentCard eq={eq} title={c.title[l]} lang={l} open={chapterIndex === 0} />;
    const Workspace = WORKSPACES[c.id];
    return (
      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={() => onOpenCase(null)}
          className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 dark:text-orange-300 hover:underline cursor-pointer"
        >
          <ArrowLeft className={arrow} />
          {tr(lang, 'Tous les cas pratiques', 'كل الحالات التطبيقية', 'All practical cases')}
        </button>
        <IntroExtraContext.Provider value={introExtra}>
          <Workspace
            key={c.id}
            chapters={c.chapters}
            activeChapterId={chapterId}
            activeExampleId={exampleId}
            onSelectChapter={(ch, ex) => {
              setChapterId(ch);
              setExampleId(ex);
            }}
            lang={lang}
            teacherMode={teacherMode}
            muted={muted}
            onToggleMute={onToggleMute}
          />
        </IntroExtraContext.Provider>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      <section className="pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-800 dark:text-orange-300 text-xs font-bold uppercase tracking-wider">
          <FlaskConical className="w-3.5 h-3.5" />
          {tr(lang, 'Cas pratiques', 'حالات تطبيقية', 'Practical cases')}
        </div>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          {tr(lang, 'Des cartes réelles, étudiées de bout en bout', 'بطاقات حقيقية تُدرس من البداية إلى النهاية', 'Real boards, studied end to end')}
        </h1>
        <p className="mt-3 text-stone-600 dark:text-stone-300 max-w-3xl leading-relaxed">
          {tr(
            lang,
            'Ici, on ne part plus d’un composant mais d’un appareil complet. Chaque cas suit le même parcours que les filières : théorie, formule, exemples, calculs et quiz, avec une carte PCB, un schéma interactif, un oscilloscope et des pannes à diagnostiquer.',
            'هنا لا ننطلق من مكوّن بل من جهاز كامل. تتبع كل حالة مسار المسارات نفسه: النظرية والصيغة والأمثلة والحسابات والاختبار، مع بطاقة PCB ومخطط تفاعلي وراسم إشارة وأعطال للتشخيص.',
            'Here we no longer start from a component but from a complete device. Each case follows the same path as the tracks: theory, formula, examples, calculations and quiz, with a PCB board, an interactive schematic, an oscilloscope and faults to diagnose.',
          )}
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PRACTICAL_CASES.map((pc) => {
          const prog = trackProgress(`case-${pc.id}`, pc.chapters);
          const pct = prog.total ? Math.round((100 * prog.done) / prog.total) : 0;
          return (
            <button
              key={pc.id}
              type="button"
              onClick={() => {
                setChapterId(1);
                setExampleId(undefined);
                onOpenCase(pc.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group text-start rounded-2xl border border-orange-200 dark:border-orange-900/60 bg-white dark:bg-stone-900 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="w-16 h-16 shrink-0 rounded-md bg-white dark:bg-[#eef4f8] border border-orange-200/80 dark:border-orange-400/30 p-1.5 grid place-items-center overflow-hidden">
                  {CASE_EMBLEMS[pc.id]('w-full h-full')}
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-300">{pc.level[lang]}</span>
              </div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-stone-50">{pc.title[lang]}</h2>
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{pc.subtitle[lang]}</p>
              <div className="flex flex-wrap gap-1.5">
                {pc.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-[11px] font-mono-num text-stone-700 dark:text-stone-300">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-xs text-stone-500 dark:text-stone-400">{pc.prereq[lang]}</div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
                  {pc.chapters.length} {tr(lang, 'chapitres', 'فصول', 'chapters')} · {pct} %
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 dark:text-orange-300">
                {prog.done ? tr(lang, 'Reprendre', 'متابعة', 'Resume') : tr(lang, 'Commencer', 'ابدأ', 'Start')}
                <ArrowRight className={`${arrow} transition-transform group-hover:translate-x-0.5`} />
              </span>
            </button>
          );
        })}
        <div className="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-5 flex flex-col items-start justify-center gap-2 text-stone-500 dark:text-stone-400">
          <Hammer className="w-5 h-5" />
          <div className="font-semibold text-stone-700 dark:text-stone-200">{tr(lang, 'Prochains cas', 'الحالات القادمة', 'Coming next')}</div>
          <p className="text-sm">
            {tr(
              lang,
              'D’autres cartes réelles rejoindront cette rubrique, construites sur le même modèle.',
              'ستنضمّ بطاقات حقيقية أخرى إلى هذا القسم، مبنية على النموذج نفسه.',
              'More real boards will join this section, built on the same model.',
            )}
          </p>
        </div>
      </section>
    </div>
  );
};
