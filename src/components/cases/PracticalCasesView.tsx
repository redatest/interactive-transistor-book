import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Cog,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
  Zap,
} from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { PRACTICAL_CASES, PracticalCase, PracticalCaseId } from '../../data/practicalCases';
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
import { Linear5vWorkspace } from './Linear5vWorkspace';
import { MiniFlybackWorkspace } from './MiniFlybackWorkspace';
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
  linear5v: Linear5vWorkspace,
  minifly: MiniFlybackWorkspace,
};

type CaseCategory = 'power' | 'battery' | 'motion' | 'analog';
type CaseTier = 'foundations' | 'intermediate' | 'advanced';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

const CATEGORY_ORDER: CaseCategory[] = ['power', 'battery', 'motion', 'analog'];

const CATEGORY_INFO: Record<
  CaseCategory,
  { title: BiText; short: BiText; lead: BiText; icon: React.ComponentType<{ className?: string }> }
> = {
  power: {
    title: t('Alimentations & conversion', 'التغذيات والتحويل', 'Power supplies & conversion'),
    short: t('Alimentations', 'التغذيات', 'Power'),
    lead: t(
      'Réseaux secteur, découpage isolé, solaire MPPT et onduleurs pur sinus.',
      'تغذيات الشبكة والتقطيع المعزول والطاقة الشمسية والعواكس الجيبية.',
      'Mains supplies, isolated switching, solar MPPT and pure-sine inverters.'
    ),
    icon: Zap,
  },
  battery: {
    title: t('Batteries & gestion d’énergie', 'البطاريات وإدارة الطاقة', 'Batteries & energy management'),
    short: t('Batteries', 'البطاريات', 'Batteries'),
    lead: t(
      'Charge CC/CV, protections OV/UV et équilibrage passif des cellules Li-ion.',
      'شحن CC/CV وحماية OV/UV وموازنة سلبية لخلايا Li-ion.',
      'CC/CV charging, OV/UV protections and passive balancing for Li-ion cells.'
    ),
    icon: BatteryCharging,
  },
  motion: {
    title: t('Moteurs, secteur & chauffage', 'المحرّكات والشبكة والتسخين', 'Motors, mains & heating'),
    short: t('Moteurs & secteur', 'المحرّكات والشبكة', 'Motors & mains'),
    lead: t(
      'Pont en H, commande BLDC triphasée, gradateur à triac et plaque à induction.',
      'جسر H وتحكّم BLDC ثلاثي الأطوار ومغيّر ترياك وموقد حثّ.',
      'H-bridge drives, three-phase BLDC, triac dimmer and induction heating.'
    ),
    icon: Cog,
  },
  analog: {
    title: t('Audio, éclairage & régulation', 'الصوت والإضاءة والتنظيم', 'Audio, lighting & control'),
    short: t('Audio & commande', 'الصوت والتحكّم', 'Audio & control'),
    lead: t(
      'Amplification linéaire classe AB, driver LED à courant constant et thermostat.',
      'تضخيم خطي من الصنف AB ومشغّل LED بتيار ثابت ومنظّم حرارة.',
      'Linear Class AB amplification, constant-current LED driver and thermostat.'
    ),
    icon: SlidersHorizontal,
  },
};

const TIER_LABELS: Record<CaseTier, BiText> = {
  foundations: t('Débutant – Intermédiaire', 'مبتدئ – متوسّط', 'Beginner – Intermediate'),
  intermediate: t('Intermédiaire', 'متوسّط', 'Intermediate'),
  advanced: t('Avancé', 'متقدّم', 'Advanced'),
};

const CASE_META: Record<PracticalCaseId, { category: CaseCategory; tier: CaseTier }> = {
  smps: { category: 'power', tier: 'advanced' },
  inverter: { category: 'power', tier: 'advanced' },
  inverter600: { category: 'power', tier: 'advanced' },
  mppt: { category: 'power', tier: 'intermediate' },
  liion: { category: 'battery', tier: 'foundations' },
  bms: { category: 'battery', tier: 'intermediate' },
  motor: { category: 'motion', tier: 'intermediate' },
  bldc: { category: 'motion', tier: 'advanced' },
  dimmer: { category: 'motion', tier: 'intermediate' },
  induction: { category: 'motion', tier: 'advanced' },
  audio: { category: 'analog', tier: 'advanced' },
  led: { category: 'analog', tier: 'intermediate' },
  thermostat: { category: 'analog', tier: 'foundations' },
  linear5v: { category: 'power', tier: 'foundations' },
  minifly: { category: 'power', tier: 'intermediate' },
};

const TIER_ORDER: Record<CaseTier, number> = {
  foundations: 0,
  intermediate: 1,
  advanced: 2,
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
  const [category, setCategory] = useState<'all' | CaseCategory>('all');
  const [tier, setTier] = useState<'all' | CaseTier>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grouped' | 'grid'>('grouped');

  const arrow = `w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`;
  const openItem = PRACTICAL_CASES.find((x) => x.id === openCase);

  const launchCase = (id: PracticalCaseId) => {
    setChapterId(1);
    setExampleId(undefined);
    onOpenCase(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Precompute progress for all cases once per render of the catalog view
  const progressMap = useMemo(() => {
    const map = {} as Record<PracticalCaseId, { done: number; total: number; pct: number }>;
    for (const pc of PRACTICAL_CASES) {
      const p = trackProgress(`case-${pc.id}`, pc.chapters);
      map[pc.id] = {
        done: p.done,
        total: p.total,
        pct: p.total ? Math.round((100 * p.done) / p.total) : 0,
      };
    }
    return map;
  }, [openCase]);

  const stats = useMemo(() => {
    const totalChapters = PRACTICAL_CASES.reduce((acc, pc) => acc + pc.chapters.length, 0);
    const totalSteps = PRACTICAL_CASES.reduce((acc, pc) => acc + progressMap[pc.id].total, 0);
    const doneSteps = PRACTICAL_CASES.reduce((acc, pc) => acc + progressMap[pc.id].done, 0);
    const startedCases = PRACTICAL_CASES.filter((pc) => progressMap[pc.id].done > 0 && progressMap[pc.id].pct < 100);
    const completedCases = PRACTICAL_CASES.filter((pc) => progressMap[pc.id].pct === 100).length;
    const globalPct = totalSteps ? Math.round((100 * doneSteps) / totalSteps) : 0;
    return {
      totalChapters,
      completedCases,
      startedCases,
      globalPct,
    };
  }, [progressMap]);

  const filteredCases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRACTICAL_CASES.filter((pc) => {
      const meta = CASE_META[pc.id];
      if (category !== 'all' && meta.category !== category) return false;
      if (tier !== 'all' && meta.tier !== tier) return false;
      if (!q) return true;
      const hay = [
        pc.title.fr,
        pc.title.en,
        pc.title.ar,
        pc.subtitle.fr,
        pc.subtitle.en,
        pc.subtitle.ar,
        pc.prereq.fr,
        pc.prereq.en,
        pc.prereq.ar,
        ...pc.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [category, tier, query]);

  const sortedCompactCases = useMemo(
    () =>
      [...filteredCases].sort((a, b) => {
        const dt = TIER_ORDER[CASE_META[a.id].tier] - TIER_ORDER[CASE_META[b.id].tier];
        if (dt !== 0) return dt;
        return a.title[lang].localeCompare(b.title[lang]);
      }),
    [filteredCases, lang]
  );

  const hasActiveFilter = category !== 'all' || tier !== 'all' || query.trim().length > 0;
  const resetFilters = () => {
    setCategory('all');
    setTier('all');
    setQuery('');
  };

  if (openItem) {
    const eq = CASE_EQUIPMENT[openItem.id];
    const meta = CASE_META[openItem.id];
    const catInfo = CATEGORY_INFO[meta.category];
    const introExtra = (l: Lang, chapterIndex: number) => (
      <EquipmentCard eq={eq} title={openItem.title[l]} lang={l} open={chapterIndex === 0} />
    );
    const Workspace = WORKSPACES[openItem.id];
    return (
      <div className="flex flex-col gap-4">
        <nav aria-label={tr(lang, 'Fil d’Ariane', 'مسار التنقل', 'Breadcrumb')} className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => onOpenCase(null)}
            className="inline-flex items-center gap-1.5 font-semibold text-[#0078BF] dark:text-sky-300 hover:underline cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className={arrow} />
            {tr(lang, 'Tous les cas pratiques', 'كل الحالات التطبيقية', 'All practical cases')}
          </button>
          <span className="text-[#0078BF]/40 dark:text-sky-400/40" aria-hidden="true">/</span>
          <span className="text-[#005892] dark:text-sky-200/80 whitespace-nowrap">{catInfo.short[lang]}</span>
          <span className="text-[#0078BF]/40 dark:text-sky-400/40" aria-hidden="true">/</span>
          <span className="font-semibold text-[#004e82] dark:text-sky-100 truncate max-w-[320px]">{openItem.title[lang]}</span>
        </nav>

        <IntroExtraContext.Provider value={introExtra}>
          <Workspace
            key={openItem.id}
            chapters={openItem.chapters}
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

  const renderCard = (pc: PracticalCase, index: number) => {
    const prog = progressMap[pc.id];
    const meta = CASE_META[pc.id];
    const accentGreen = index % 2 === 0;
    const shortTier =
      meta.tier === 'foundations'
        ? tr(lang, 'Débutant–Int.', 'مبتدئ–متوسّط', 'Beginner–Int.')
        : TIER_LABELS[meta.tier][lang];

    return (
      <button
        key={pc.id}
        type="button"
        onClick={() => launchCase(pc.id)}
        className={`riso-card group text-start flex flex-col cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0078BF] ${
          accentGreen ? 'riso-shadow-green' : 'riso-shadow-blue'
        }`}
      >
        <div className="p-5 flex flex-col gap-3 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#005892] dark:text-sky-300">{shortTier}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#005892]/80 dark:text-sky-200/80 tabular-nums">
                  {pc.chapters.length} {tr(lang, 'ch.', 'ف.', 'ch.')}
                </span>
              </div>
              <h3 className="mt-1.5 text-base sm:text-[17px] font-extrabold leading-snug text-[#0078BF] dark:text-sky-100">
                {pc.title[lang]}
              </h3>
            </div>
            <div
              className={`w-16 h-16 shrink-0 rounded-[3px] bg-white dark:bg-[#eef4f8] border p-1.5 grid place-items-center overflow-hidden transition-transform duration-150 group-hover:scale-105 ${
                accentGreen
                  ? 'border-[#00875A]/30 dark:border-emerald-400/50'
                  : 'border-[#0078BF]/30 dark:border-sky-400/50'
              }`}
            >
              {CASE_EMBLEMS[pc.id]('w-full h-full')}
            </div>
          </div>

          <p className="text-[13.5px] leading-relaxed text-[#005288] dark:text-sky-100/90 line-clamp-2">
            {pc.subtitle[lang]}
          </p>

          <div className="mt-auto pt-1 flex flex-col gap-1">
            <div className="text-[11px] font-mono-num text-[#005892] dark:text-sky-200/90 truncate">
              {pc.tags.slice(0, 4).join(' · ')}
            </div>
            <div className="text-[11px] text-[#005892]/75 dark:text-sky-200/70 truncate">
              {pc.prereq[lang]}
            </div>
          </div>
        </div>

        <div className="border-t border-[#0078BF]/35 dark:border-sky-400/35 px-5 py-3 bg-[#0078BF]/[0.03] dark:bg-sky-950/35 flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-[#0078BF]/15 dark:bg-sky-400/20 overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-[#00875A] dark:bg-emerald-400 transition-all"
              style={{ width: `${prog.pct}%` }}
            />
          </div>
          <span className="text-[11px] font-mono-num font-bold tabular-nums text-[#004e82] dark:text-sky-200 whitespace-nowrap">
            {prog.pct} %
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#00875A] dark:text-emerald-400 whitespace-nowrap">
            {prog.pct === 100
              ? tr(lang, 'Revoir', 'راجع', 'Review')
              : prog.done > 0
              ? tr(lang, 'Reprendre', 'متابعة', 'Resume')
              : tr(lang, 'Ouvrir', 'افتح', 'Open')}
            <ArrowRight className={`${arrow} transition-transform group-hover:translate-x-0.5`} />
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-7 max-w-6xl mx-auto">
      {/* Page Header */}
      <section className="flex flex-col gap-5 border-b-[1.5px] border-[#0078BF] dark:border-sky-400/60 pb-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-3xl">
            <div className="text-xs font-mono-num font-bold text-[#00875A] dark:text-emerald-400">
              {tr(lang, 'Cas pratiques · Cartes réelles', 'حالات تطبيقية · بطاقات حقيقية', 'Practical cases · Real boards')}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0078BF] dark:text-sky-100 [text-wrap:balance]">
              {tr(
                lang,
                'Des appareils complets, étudiés de bout en bout',
                'أجهزة كاملة تُدرس من البداية إلى النهاية',
                'Complete devices, studied end to end'
              )}
            </h1>
            <p className="text-sm sm:text-[15px] text-[#005892] dark:text-sky-100/85 leading-relaxed">
              {tr(
                lang,
                'Treize cartes électroniques classées par domaine : théorie, formule, PCB interactif, schéma animé, oscilloscope et pannes à diagnostiquer.',
                'ثلاث عشرة بطاقة إلكترونية مصنّفة حسب المجال: النظرية والصيغة ولوحة PCB تفاعلية ومخطط متحرّك وراسم إشارة وأعطال للتشخيص.',
                'Thirteen real electronic boards grouped by domain: theory, formulas, interactive PCB, live schematic, oscilloscope and faults to diagnose.'
              )}
            </p>
          </div>
        </div>

        {/* Hairline summary strip */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 border-t border-[#0078BF]/30 dark:border-sky-400/30 pt-4 gap-y-3">
          {[
            { label: tr(lang, 'Cartes', 'بطاقات', 'Boards'), value: PRACTICAL_CASES.length, green: false },
            { label: tr(lang, 'Chapitres', 'فصول', 'Chapters'), value: stats.totalChapters, green: true },
            {
              label: tr(lang, 'En cours', 'قيد الدراسة', 'In progress'),
              value: stats.startedCases.length,
              green: false,
            },
            { label: tr(lang, 'Progression', 'التقدّم', 'Progress'), value: `${stats.globalPct} %`, green: true },
          ].map((s, idx) => (
            <div
              key={s.label}
              className={`flex flex-col gap-0.5 ${idx > 0 ? 'sm:border-s border-[#0078BF]/25 dark:border-sky-400/25 sm:ps-5' : ''}`}
            >
              <dt className="text-[11px] font-mono-num text-[#005892] dark:text-sky-200/80">{s.label}</dt>
              <dd
                className={`text-2xl font-extrabold tabular-nums leading-tight ${
                  s.green ? 'text-[#00875A] dark:text-emerald-400' : 'text-[#0078BF] dark:text-sky-100'
                }`}
              >
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Active resume strip when learner has in-progress cases */}
      {stats.startedCases.length > 0 && !hasActiveFilter && (
        <section className="riso-card px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[11px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400">
              {tr(lang, 'Reprendre votre étude', 'تابع دراستك', 'Pick up where you left off')}
            </div>
            <div className="mt-0.5 text-sm font-bold text-[#004e82] dark:text-sky-100 truncate">
              {stats.startedCases[0].title[lang]}{' '}
              <span className="font-mono-num font-normal text-[#005892] dark:text-sky-200/80">
                · {progressMap[stats.startedCases[0].id].pct} %
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => launchCase(stats.startedCases[0].id)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#0066a4] dark:hover:bg-sky-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            {tr(lang, 'Continuer la carte', 'متابعة البطاقة', 'Continue board')}
            <ArrowRight className={arrow} />
          </button>
        </section>
      )}

      {/* Filter & view toolbar */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Category segmented filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={tr(lang, 'Familles', 'المجالات', 'Categories')}>
            {(
              [
                { id: 'all' as const, label: tr(lang, 'Toutes', 'الكل', 'All'), count: PRACTICAL_CASES.length },
                ...CATEGORY_ORDER.map((id) => ({
                  id,
                  label: CATEGORY_INFO[id].short[lang],
                  count: PRACTICAL_CASES.filter((pc) => CASE_META[pc.id].category === id).length,
                })),
              ]
            ).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3 py-1.5 border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:border-sky-400 dark:text-slate-950'
                      : 'border-[#0078BF]/35 dark:border-sky-400/30 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200 hover:border-[#0078BF]'
                  }`}
                >
                  {tab.label} <span className="font-mono-num opacity-80">({tab.count})</span>
                </button>
              );
            })}
          </div>

          {/* View mode switch */}
          <div className="inline-flex border border-[#0078BF]/35 dark:border-sky-400/30 bg-white dark:bg-[#0d1b2c]">
            <button
              type="button"
              onClick={() => setViewMode('grouped')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                viewMode === 'grouped'
                  ? 'bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-[#004e82] dark:text-sky-200 hover:bg-[#0078BF]/10'
              }`}
              title={tr(lang, 'Vue par famille', 'عرض حسب المجال', 'Group by domain')}
            >
              <List className="w-3.5 h-3.5" />
              {tr(lang, 'Par famille', 'حسب المجال', 'By domain')}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold border-s border-[#0078BF]/35 dark:border-sky-400/30 cursor-pointer whitespace-nowrap ${
                viewMode === 'grid'
                  ? 'bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-[#004e82] dark:text-sky-200 hover:bg-[#0078BF]/10'
              }`}
              title={tr(lang, 'Grille par niveau', 'شبكة حسب المستوى', 'Grid by level')}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              {tr(lang, 'Par niveau', 'حسب المستوى', 'By level')}
            </button>
          </div>
        </div>

        {/* Search + Level filter row */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#0078BF]/60 dark:text-sky-300/60 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr(
                lang,
                'Rechercher une carte, une topologie ou un composant (SMPS, MPPT, triac, BMS…)',
                'ابحث عن بطاقة أو طوبولوجيا أو مكوّن (SMPS، MPPT، ترياك، BMS…)',
                'Search a board, topology or component (SMPS, MPPT, triac, BMS…)'
              )}
              className="w-full ps-9 pe-8 py-2 border border-[#0078BF]/35 dark:border-sky-400/30 bg-white dark:bg-[#0d1b2c] text-xs sm:text-sm text-[#004e82] dark:text-sky-100 placeholder:text-[#005892]/55 dark:placeholder:text-sky-200/45 focus:outline-none focus:border-[#0078BF] dark:focus:border-sky-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={tr(lang, 'Effacer la recherche', 'مسح البحث', 'Clear search')}
                className="absolute end-2 top-1/2 -translate-y-1/2 p-1 text-[#005892] dark:text-sky-200 hover:text-[#0078BF] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as 'all' | CaseTier)}
            aria-label={tr(lang, 'Filtrer par niveau', 'تصفية حسب المستوى', 'Filter by level')}
            className="px-3 py-2 border border-[#0078BF]/35 dark:border-sky-400/30 bg-white dark:bg-[#0d1b2c] text-xs font-semibold text-[#004e82] dark:text-sky-100 focus:outline-none focus:border-[#0078BF] cursor-pointer"
          >
            <option value="all">{tr(lang, 'Tous niveaux', 'كل المستويات', 'All levels')}</option>
            <option value="foundations">{TIER_LABELS.foundations[lang]}</option>
            <option value="intermediate">{TIER_LABELS.intermediate[lang]}</option>
            <option value="advanced">{TIER_LABELS.advanced[lang]}</option>
          </select>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-3 py-2 border border-[#0078BF]/35 dark:border-sky-400/30 text-xs font-semibold text-[#0078BF] dark:text-sky-300 hover:bg-[#0078BF]/10 cursor-pointer whitespace-nowrap"
            >
              {tr(lang, 'Réinitialiser', 'إعادة ضبط', 'Reset')}
            </button>
          )}
        </div>
      </section>

      {/* Results */}
      {filteredCases.length === 0 ? (
        <section className="riso-card p-8 text-center flex flex-col items-center gap-3">
          <p className="text-sm font-semibold text-[#004e82] dark:text-sky-100">
            {tr(lang, 'Aucun cas pratique ne correspond à votre recherche.', 'لا توجد حالة تطبيقية تطابق بحثك.', 'No practical cases match your filters.')}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
          >
            {tr(lang, 'Afficher les 15 cartes', 'عرض كل البطاقات الـ 15', 'Show all 15 boards')}
          </button>
        </section>
      ) : viewMode === 'grouped' ? (
        <div className="flex flex-col gap-10">
          {CATEGORY_ORDER.map((catId, catIdx) => {
            const items = filteredCases.filter((pc) => CASE_META[pc.id].category === catId);
            if (items.length === 0) return null;
            const info = CATEGORY_INFO[catId];
            const Icon = info.icon;
            return (
              <section key={catId} className="flex flex-col gap-4">
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#0078BF]/40 dark:border-sky-400/35 pb-2.5">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-white ${
                        catIdx % 2 === 0 ? 'bg-[#0078BF] dark:bg-sky-500 dark:text-slate-950' : 'bg-[#00875A] dark:bg-emerald-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#0078BF] dark:text-sky-100 leading-tight">
                        {info.title[lang]}
                      </h2>
                      <p className="mt-0.5 text-xs sm:text-[13px] text-[#005892] dark:text-sky-200/80">{info.lead[lang]}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400 tabular-nums whitespace-nowrap">
                    {items.length} {items.length > 1 ? tr(lang, 'cartes', 'بطاقات', 'boards') : tr(lang, 'carte', 'بطاقة', 'board')}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {items.map((pc) => renderCard(pc, PRACTICAL_CASES.findIndex((x) => x.id === pc.id)))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs font-mono-num text-[#005892] dark:text-sky-200/80">
            <span>
              {tr(lang, 'Trié du niveau débutant au niveau avancé', 'مرتّب من المستوى المبتدئ إلى المتقدّم', 'Sorted from beginner to advanced')}
            </span>
            <span className="tabular-nums font-bold text-[#00875A] dark:text-emerald-400">
              {sortedCompactCases.length} {tr(lang, 'affichées', 'معروضة', 'shown')}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {sortedCompactCases.map((pc) => renderCard(pc, PRACTICAL_CASES.findIndex((x) => x.id === pc.id)))}
          </div>
        </section>
      )}
    </div>
  );
};

