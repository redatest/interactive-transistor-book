import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Moon, Sun, Languages } from 'lucide-react';
import { AppView, CourseTrack, Lang, tr } from './types';
import { CHAPTERS } from './data/chapters';
import { CATALOG_CIRCUITS } from './data/catalog';
import { MOSFET_CHAPTERS } from './data/mosfetChapters';
import { MOSFET_CATALOG } from './data/mosfetCatalog';
import { KIRCHHOFF_CHAPTERS } from './data/kirchhoffChapters';
import { KIRCHHOFF_CATALOG } from './data/kirchhoffCatalog';
import { TrackSelectorView } from './components/TrackSelectorView';
import { ChapterWorkspace } from './components/ChapterWorkspace';
import { CatalogView } from './components/CatalogView';
import { CatalogLabView } from './components/CatalogLabView';
import { ToolsView } from './components/ToolsView';
import { MosfetWorkspace } from './components/MosfetWorkspace';
import { MosfetCatalogLabView } from './components/MosfetCatalogLabView';
import { MosfetToolsView } from './components/MosfetToolsView';
import { KirchhoffWorkspace } from './components/KirchhoffWorkspace';
import { KirchhoffCatalogLabView } from './components/KirchhoffCatalogLabView';
import { KirchhoffToolsView } from './components/KirchhoffToolsView';
import { INDUCTOR_CHAPTERS } from './data/inductorChapters';
import { INDUCTOR_CATALOG } from './data/inductorCatalog';
import { InductorWorkspace } from './components/InductorWorkspace';
import { InductorCatalogLabView } from './components/InductorCatalogLabView';
import { InductorToolsView } from './components/InductorToolsView';
import { ZENER_CHAPTERS } from './data/zenerChapters';
import { ZENER_CATALOG } from './data/zenerCatalog';
import { ZenerWorkspace } from './components/ZenerWorkspace';
import { ZenerCatalogLabView } from './components/ZenerCatalogLabView';
import { ZenerToolsView } from './components/ZenerToolsView';
import { MOTOR_CHAPTERS } from './data/motorChapters';
import { MOTOR_CATALOG } from './data/motorCatalog';
import { MotorWorkspace } from './components/MotorWorkspace';
import { MotorCatalogLabView } from './components/MotorCatalogLabView';
import { MotorToolsView } from './components/MotorToolsView';
import { CAP_CHAPTERS } from './data/capacitorChapters';
import { CAP_CATALOG } from './data/capacitorCatalog';
import { CapacitorWorkspace } from './components/CapacitorWorkspace';
import { CapacitorCatalogLabView } from './components/CapacitorCatalogLabView';
import { CapacitorToolsView } from './components/CapacitorToolsView';
import { DIODE_CHAPTERS } from './data/diodeChapters';
import { DIODE_CATALOG } from './data/diodeCatalog';
import { DiodeWorkspace } from './components/DiodeWorkspace';
import { DiodeCatalogLabView } from './components/DiodeCatalogLabView';
import { DiodeToolsView } from './components/DiodeToolsView';
import { RESISTOR_CHAPTERS } from './data/resistorChapters';
import { RESISTOR_CATALOG } from './data/resistorCatalog';
import { ResistorWorkspace } from './components/ResistorWorkspace';
import { ResistorCatalogLabView } from './components/ResistorCatalogLabView';
import { ResistorToolsView } from './components/ResistorToolsView';
import { THYRISTOR_CHAPTERS } from './data/thyristorChapters';
import { THYRISTOR_CATALOG } from './data/thyristorCatalog';
import { ThyristorWorkspace } from './components/ThyristorWorkspace';
import { ThyristorCatalogLabView } from './components/ThyristorCatalogLabView';
import { ThyristorToolsView } from './components/ThyristorToolsView';
import { PracticalCasesView } from './components/cases/PracticalCasesView';
import { PracticalCaseId } from './data/practicalCases';

export default function App() {
  const [track, setTrack] = useState<CourseTrack>('home');
  const [section, setSection] = useState<'courses' | 'cases'>('courses');
  const [openCase, setOpenCase] = useState<PracticalCaseId | null>(null);
  const inCases = section === 'cases';
  const goTracks = () => {
    setSection('courses');
    setTrack('home');
  };
  const goCases = () => {
    setSection('cases');
    setOpenCase(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [bjtView, setBjtView] = useState<AppView>('chapters');
  const [mosfetView, setMosfetView] = useState<AppView>('chapters');
  const [kirchhoffView, setKirchhoffView] = useState<AppView>('chapters');
  const [inductorView, setInductorView] = useState<AppView>('chapters');
  const [zenerView, setZenerView] = useState<AppView>('chapters');
  const [motorView, setMotorView] = useState<AppView>('chapters');
  const [capacitorView, setCapacitorView] = useState<AppView>('chapters');
  const [diodeView, setDiodeView] = useState<AppView>('chapters');
  const [resistorView, setResistorView] = useState<AppView>('chapters');
  const [thyristorView, setThyristorView] = useState<AppView>('chapters');
  const [lang, setLang] = useState<Lang>('fr');
  const [dark, setDark] = useState<boolean>(false);
  const [teacherMode, setTeacherMode] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);

  // BJT selection states
  const [activeChapterId, setActiveChapterId] = useState<number>(1);
  const [activeExampleId, setActiveExampleId] = useState<string | undefined>(undefined);
  const [activeCatalogId, setActiveCatalogId] = useState<string>(CATALOG_CIRCUITS[0].id);

  // MOSFET selection states
  const [activeMosfetChapterId, setActiveMosfetChapterId] = useState<number>(1);
  const [activeMosfetExampleId, setActiveMosfetExampleId] = useState<string | undefined>(undefined);
  const [activeMosfetCatalogId, setActiveMosfetCatalogId] = useState<string>(MOSFET_CATALOG[0].id);

  // Kirchhoff selection states
  const [activeKirchhoffChapterId, setActiveKirchhoffChapterId] = useState<number>(1);
  const [activeKirchhoffExampleId, setActiveKirchhoffExampleId] = useState<string | undefined>(undefined);
  const [activeKirchhoffCatalogId, setActiveKirchhoffCatalogId] = useState<string>(KIRCHHOFF_CATALOG[0].id);

  // Inductor selection states
  const [activeInductorChapterId, setActiveInductorChapterId] = useState<number>(1);
  const [activeInductorExampleId, setActiveInductorExampleId] = useState<string | undefined>(undefined);
  const [activeInductorCatalogId, setActiveInductorCatalogId] = useState<string>(INDUCTOR_CATALOG[0].id);

  // Zener selection states
  const [activeZenerChapterId, setActiveZenerChapterId] = useState<number>(1);
  const [activeZenerExampleId, setActiveZenerExampleId] = useState<string | undefined>(undefined);
  const [activeZenerCatalogId, setActiveZenerCatalogId] = useState<string>(ZENER_CATALOG[0].id);

  // Motor selection states
  const [activeMotorChapterId, setActiveMotorChapterId] = useState<number>(1);
  const [activeMotorExampleId, setActiveMotorExampleId] = useState<string | undefined>(undefined);
  const [activeMotorCatalogId, setActiveMotorCatalogId] = useState<string>(MOTOR_CATALOG[0].id);

  // Capacitor selection states
  const [activeCapChapterId, setActiveCapChapterId] = useState<number>(1);
  const [activeCapExampleId, setActiveCapExampleId] = useState<string | undefined>(undefined);
  const [activeCapCatalogId, setActiveCapCatalogId] = useState<string>(CAP_CATALOG[0].id);

  // Diode selection states
  const [activeDiodeChapterId, setActiveDiodeChapterId] = useState<number>(1);
  const [activeDiodeExampleId, setActiveDiodeExampleId] = useState<string | undefined>(undefined);
  const [activeDiodeCatalogId, setActiveDiodeCatalogId] = useState<string>(DIODE_CATALOG[0].id);

  // Resistor selection states
  const [activeResistorChapterId, setActiveResistorChapterId] = useState<number>(1);
  const [activeResistorExampleId, setActiveResistorExampleId] = useState<string | undefined>(undefined);
  const [activeResistorCatalogId, setActiveResistorCatalogId] = useState<string>(RESISTOR_CATALOG[0].id);
  // Thyristor selection states
  const [activeThyristorChapterId, setActiveThyristorChapterId] = useState<number>(1);
  const [activeThyristorExampleId, setActiveThyristorExampleId] = useState<string | undefined>(undefined);
  const [activeThyristorCatalogId, setActiveThyristorCatalogId] = useState<string>(THYRISTOR_CATALOG[0].id);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.classList.toggle('dark', dark);
  }, [lang, dark]);

  const activeView =
    track === 'mosfet' ? mosfetView : track === 'kirchhoff' ? kirchhoffView : track === 'inductor' ? inductorView : track === 'zener' ? zenerView : track === 'motor' ? motorView : track === 'capacitor' ? capacitorView : track === 'diode' ? diodeView : track === 'resistor' ? resistorView : track === 'thyristor' ? thyristorView : bjtView;
  const setActiveView = (nextView: AppView) => {
    if (track === 'mosfet') {
      setMosfetView(nextView);
    } else if (track === 'kirchhoff') {
      setKirchhoffView(nextView);
    } else if (track === 'inductor') {
      setInductorView(nextView);
    } else if (track === 'zener') {
      setZenerView(nextView);
    } else if (track === 'motor') {
      setMotorView(nextView);
    } else if (track === 'capacitor') {
      setCapacitorView(nextView);
    } else if (track === 'diode') {
      setDiodeView(nextView);
    } else if (track === 'resistor') {
      setResistorView(nextView);
    } else if (track === 'thyristor') {
      setThyristorView(nextView);
    } else {
      setBjtView(nextView);
    }
  };

  const handleEnterTrack = (target: 'bjt' | 'mosfet' | 'kirchhoff' | 'inductor' | 'zener' | 'motor' | 'capacitor' | 'diode' | 'resistor' | 'thyristor') => {
    setSection('courses');
    setTrack(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeLesson = (target: Parameters<typeof handleEnterTrack>[0], chapterId: number) => {
    const set: Record<typeof target, [(id: number) => void, (id: string | undefined) => void, (v: AppView) => void]> = {
      bjt: [setActiveChapterId, setActiveExampleId, setBjtView],
      mosfet: [setActiveMosfetChapterId, setActiveMosfetExampleId, setMosfetView],
      kirchhoff: [setActiveKirchhoffChapterId, setActiveKirchhoffExampleId, setKirchhoffView],
      inductor: [setActiveInductorChapterId, setActiveInductorExampleId, setInductorView],
      zener: [setActiveZenerChapterId, setActiveZenerExampleId, setZenerView],
      motor: [setActiveMotorChapterId, setActiveMotorExampleId, setMotorView],
      capacitor: [setActiveCapChapterId, setActiveCapExampleId, setCapacitorView],
      diode: [setActiveDiodeChapterId, setActiveDiodeExampleId, setDiodeView],
      resistor: [setActiveResistorChapterId, setActiveResistorExampleId, setResistorView],
      thyristor: [setActiveThyristorChapterId, setActiveThyristorExampleId, setThyristorView],
    };
    const [setChapter, setExample, setView] = set[target];
    setChapter(chapterId);
    setExample(undefined);
    setView('chapters');
    handleEnterTrack(target);
  };

  const handleSelectBjtChapter = (chapterId: number, exampleId?: string) => {
    setActiveChapterId(chapterId);
    setActiveExampleId(exampleId);
  };

  const handleSelectMosfetChapter = (chapterId: number, exampleId?: string) => {
    setActiveMosfetChapterId(chapterId);
    setActiveMosfetExampleId(exampleId);
  };

  const handleSelectKirchhoffChapter = (chapterId: number, exampleId?: string) => {
    setActiveKirchhoffChapterId(chapterId);
    setActiveKirchhoffExampleId(exampleId);
  };

  const handleSelectInductorChapter = (chapterId: number, exampleId?: string) => {
    setActiveInductorChapterId(chapterId);
    setActiveInductorExampleId(exampleId);
  };

  const handleLaunchInductorCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveInductorCatalogId(circuitId);
    setInductorView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectZenerChapter = (chapterId: number, exampleId?: string) => {
    setActiveZenerChapterId(chapterId);
    setActiveZenerExampleId(exampleId);
  };

  const handleLaunchZenerCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveZenerCatalogId(circuitId);
    setZenerView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMotorChapter = (chapterId: number, exampleId?: string) => {
    setActiveMotorChapterId(chapterId);
    setActiveMotorExampleId(exampleId);
  };

  const handleLaunchMotorCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveMotorCatalogId(circuitId);
    setMotorView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCapChapter = (chapterId: number, exampleId?: string) => {
    setActiveCapChapterId(chapterId);
    setActiveCapExampleId(exampleId);
  };

  const handleLaunchCapCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveCapCatalogId(circuitId);
    setCapacitorView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDiodeChapter = (chapterId: number, exampleId?: string) => {
    setActiveDiodeChapterId(chapterId);
    setActiveDiodeExampleId(exampleId);
  };

  const handleLaunchDiodeCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveDiodeCatalogId(circuitId);
    setDiodeView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectResistorChapter = (chapterId: number, exampleId?: string) => {
    setActiveResistorChapterId(chapterId);
    setActiveResistorExampleId(exampleId);
  };

  const handleSelectThyristorChapter = (chapterId: number, exampleId?: string) => {
    setActiveThyristorChapterId(chapterId);
    setActiveThyristorExampleId(exampleId);
  };

  const handleLaunchThyristorCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveThyristorCatalogId(circuitId);
    setThyristorView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchResistorCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveResistorCatalogId(circuitId);
    setResistorView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchBjtCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveCatalogId(circuitId);
    setBjtView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchMosfetCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveMosfetCatalogId(circuitId);
    setMosfetView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchKirchhoffCatalogSim = (circuitId: string) => {
    setTeacherMode(false);
    setActiveKirchhoffCatalogId(circuitId);
    setKirchhoffView('catalog-sim');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTeacherMode = () => {
    setTeacherMode((prev) => {
      const next = !prev;
      if (next) {
        if (track === 'home' && !inCases) {
          setTrack('bjt');
          setBjtView('chapters');
        } else if (activeView !== 'chapters') {
          setActiveView('chapters');
        }
      }
      return next;
    });
  };

  const currentCatalogCount =
    track === 'mosfet'
      ? MOSFET_CATALOG.length
      : track === 'kirchhoff'
      ? KIRCHHOFF_CATALOG.length
      : track === 'inductor'
      ? INDUCTOR_CATALOG.length
      : track === 'zener'
      ? ZENER_CATALOG.length
      : track === 'motor'
      ? MOTOR_CATALOG.length
      : track === 'capacitor'
      ? CAP_CATALOG.length
      : track === 'diode'
      ? DIODE_CATALOG.length
      : track === 'resistor'
      ? RESISTOR_CATALOG.length
      : track === 'thyristor'
      ? THYRISTOR_CATALOG.length
      : CATALOG_CIRCUITS.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf8f2] dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors">
      {/* Strictly 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200 dark:border-stone-800 bg-[#fbf8f2]/90 dark:bg-stone-950/90 backdrop-blur-md">
        <div className="max-w-[1620px] mx-auto px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={goTracks}
            className="flex items-center gap-2.5 text-start cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen
              className={`w-5 h-5 shrink-0 ${
                track === 'mosfet'
                  ? 'text-sky-600 dark:text-sky-400'
                  : track === 'kirchhoff'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : track === 'inductor'
                  ? 'text-violet-600 dark:text-violet-400'
                  : track === 'zener'
                  ? 'text-teal-600 dark:text-teal-400'
                  : track === 'motor'
                  ? 'text-orange-600 dark:text-orange-400'
                  : track === 'capacitor'
                  ? 'text-fuchsia-600 dark:text-fuchsia-400'
                  : track === 'diode'
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : track === 'thyristor'
                  ? 'text-cyan-600 dark:text-cyan-400'
                  : track === 'resistor'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            />
            <span className="font-bold text-base tracking-tight text-stone-900 dark:text-stone-50">
              {tr(lang, 'Le Livre Vivant', 'الكتاب الحيّ', 'The Living Book')}
            </span>
          </button>

          {/* Zone 2: Primary Navigation Links */}
          <nav className="flex items-center gap-6 overflow-x-auto min-w-0" aria-label={tr(lang, 'Navigation principale', 'التنقل الرئيسي', 'Primary navigation')}>
            <button
              type="button"
              onClick={goTracks}
              className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                track === 'home' && !inCases
                  ? 'border-amber-600 text-stone-950 dark:border-amber-400 dark:text-stone-50'
                  : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {tr(lang, 'Filières', 'المسارات', 'Tracks')}
            </button>
            <button
              type="button"
              onClick={goCases}
              className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inCases
                  ? 'border-orange-600 text-stone-950 dark:border-orange-400 dark:text-stone-50'
                  : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {tr(lang, 'Cas pratiques', 'حالات تطبيقية', 'Practical cases')}
            </button>

            {inCases ? null : track === 'home' ? (
              <>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('resistor')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Résistances', 'المقاومات', 'Resistors')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('kirchhoff')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Mailles & Nœuds', 'الحلقات والعقد', 'Kirchhoff KVL/KCL')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('capacitor')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Condensateurs', 'المكثّفات', 'Capacitors')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('inductor')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Bobines', 'الوشائع', 'Inductors')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('diode')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Diodes', 'الدايودات', 'Diodes')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('zener')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Zener', 'زينر', 'Zener')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('motor')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Moteurs', 'المحركات', 'Motors')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('bjt')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Cours BJT', 'مسار BJT', 'BJT Course')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('mosfet')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Cours MOSFET', 'مسار MOSFET', 'MOSFET Course')}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnterTrack('thyristor')}
                  className="py-2 text-sm font-medium border-b-2 border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {tr(lang, 'Thyristors', 'الثايرستورات', 'Thyristors')}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setActiveView('chapters')}
                  className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'chapters'
                      ? track === 'mosfet'
                        ? 'border-sky-600 text-stone-950 dark:border-sky-400 dark:text-stone-50'
                        : track === 'kirchhoff'
                        ? 'border-emerald-600 text-stone-950 dark:border-emerald-400 dark:text-stone-50'
                        : track === 'inductor'
                        ? 'border-violet-600 text-stone-950 dark:border-violet-400 dark:text-stone-50'
                        : track === 'zener'
                        ? 'border-teal-600 text-stone-950 dark:border-teal-400 dark:text-stone-50'
                        : track === 'motor'
                        ? 'border-orange-600 text-stone-950 dark:border-orange-400 dark:text-stone-50'
                        : track === 'capacitor'
                        ? 'border-fuchsia-600 text-stone-950 dark:border-fuchsia-400 dark:text-stone-50'
                        : track === 'diode'
                        ? 'border-indigo-600 text-stone-950 dark:border-indigo-400 dark:text-stone-50'
                        : track === 'thyristor'
                        ? 'border-cyan-600 text-stone-950 dark:border-cyan-400 dark:text-stone-50'
                        : track === 'resistor'
                        ? 'border-rose-600 text-stone-950 dark:border-rose-400 dark:text-stone-50'
                        : 'border-amber-600 text-stone-950 dark:border-amber-400 dark:text-stone-50'
                      : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  {tr(lang, 'Chapitres', 'الفصول', 'Chapters')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTeacherMode(false);
                    setActiveView('catalog');
                  }}
                  className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'catalog' || activeView === 'catalog-sim'
                      ? track === 'mosfet'
                        ? 'border-sky-600 text-stone-950 dark:border-sky-400 dark:text-stone-50'
                        : track === 'kirchhoff'
                        ? 'border-emerald-600 text-stone-950 dark:border-emerald-400 dark:text-stone-50'
                        : track === 'inductor'
                        ? 'border-violet-600 text-stone-950 dark:border-violet-400 dark:text-stone-50'
                        : track === 'zener'
                        ? 'border-teal-600 text-stone-950 dark:border-teal-400 dark:text-stone-50'
                        : track === 'motor'
                        ? 'border-orange-600 text-stone-950 dark:border-orange-400 dark:text-stone-50'
                        : track === 'capacitor'
                        ? 'border-fuchsia-600 text-stone-950 dark:border-fuchsia-400 dark:text-stone-50'
                        : track === 'diode'
                        ? 'border-indigo-600 text-stone-950 dark:border-indigo-400 dark:text-stone-50'
                        : track === 'thyristor'
                        ? 'border-cyan-600 text-stone-950 dark:border-cyan-400 dark:text-stone-50'
                        : track === 'resistor'
                        ? 'border-rose-600 text-stone-950 dark:border-rose-400 dark:text-stone-50'
                        : 'border-amber-600 text-stone-950 dark:border-amber-400 dark:text-stone-50'
                      : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  {tr(
                    lang,
                    `Catalogue (${currentCatalogCount})`,
                    `دليل الدارات (${currentCatalogCount})`,
                    `Catalog (${currentCatalogCount})`
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTeacherMode(false);
                    setActiveView('tools');
                  }}
                  className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'tools'
                      ? track === 'mosfet'
                        ? 'border-sky-600 text-stone-950 dark:border-sky-400 dark:text-stone-50'
                        : track === 'kirchhoff'
                        ? 'border-emerald-600 text-stone-950 dark:border-emerald-400 dark:text-stone-50'
                        : track === 'inductor'
                        ? 'border-violet-600 text-stone-950 dark:border-violet-400 dark:text-stone-50'
                        : track === 'zener'
                        ? 'border-teal-600 text-stone-950 dark:border-teal-400 dark:text-stone-50'
                        : track === 'motor'
                        ? 'border-orange-600 text-stone-950 dark:border-orange-400 dark:text-stone-50'
                        : track === 'capacitor'
                        ? 'border-fuchsia-600 text-stone-950 dark:border-fuchsia-400 dark:text-stone-50'
                        : track === 'diode'
                        ? 'border-indigo-600 text-stone-950 dark:border-indigo-400 dark:text-stone-50'
                        : track === 'thyristor'
                        ? 'border-cyan-600 text-stone-950 dark:border-cyan-400 dark:text-stone-50'
                        : track === 'resistor'
                        ? 'border-rose-600 text-stone-950 dark:border-rose-400 dark:text-stone-50'
                        : 'border-amber-600 text-stone-950 dark:border-amber-400 dark:text-stone-50'
                      : 'border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  {tr(lang, 'Testeur & Outils', 'أدوات المختبر', 'Tester & Tools')}
                </button>
              </>
            )}
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <button
            type="button"
            onClick={handleToggleTeacherMode}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              teacherMode
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'bg-stone-900 text-stone-50 hover:bg-stone-800 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>
              {teacherMode
                ? tr(lang, 'Quitter Enseignant', 'إنهاء وضع العرض', 'Exit Teacher Mode')
                : tr(lang, 'Mode Enseignant', 'وضع المعلّم', 'Teacher Mode')}
            </span>
          </button>
        </div>
      </header>

      {/* Compact Workspace Toolbar (below header) */}
      <div className="border-b border-stone-200/80 dark:border-stone-800/80 bg-stone-100/60 dark:bg-stone-900/40">
        <div className="max-w-[1620px] mx-auto px-4 sm:px-8 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3 font-mono-num text-stone-600 dark:text-stone-400">
            <span>
              {inCases
                ? tr(lang, 'Cas pratiques · Cartes réelles : alimentations à découpage', 'حالات تطبيقية · بطاقات حقيقية: التغذيات بالتقطيع', 'Practical cases · Real boards: switch-mode power supplies')
                : track === 'mosfet'
                ? tr(lang, 'Filière MOSFET · Effet de Champ & Puissance', 'مسار MOSFET · تأثير المجال والقدرة', 'MOSFET Track · Field-Effect & Power')
                : track === 'inductor'
                ? tr(lang, 'Filière Bobines · Inductance, u = L·di/dt, Réactance, Transformateurs, RL & Applications', 'مسار الوشائع · المحاثة، u = L·di/dt، المفاعلة، المحوّلات، RL والتطبيقات', 'Inductor Track · Inductance, u = L·di/dt, Reactance, Transformers, RL & Applications')
                : track === 'zener'
                ? tr(lang, 'Filière Zener · Claquage, courbe I-V, régulation, résistance de limitation, puissance & applications', 'مسار زينر · الانهيار، منحنى I-V، التنظيم، مقاومة التحديد، القدرة والتطبيقات', 'Zener Track · Breakdown, I-V Curve, Regulation, Limiting Resistor, Power & Applications')
                : track === 'diode'
                ? tr(lang, 'Filière Diodes · Jonction PN, courbe I-V, LED, redressement, filtrage, écrêtage & roue libre', 'مسار الدايودات · الوصلة PN، منحنى I-V، LED، التقويم، الترشيح، القصّ والعجلة الحرّة', 'Diode Track · PN Junction, I-V Curve, LEDs, Rectification, Filtering, Clipping & Freewheeling')
                : track === 'resistor'
                ? tr(lang, 'Filière Résistances · Loi d\'Ohm, série/parallèle, puissance, code couleur, technologies, potentiomètres & capteurs', 'مسار المقاومات · قانون أوم، التوالي والتوازي، القدرة، رمز الألوان، التقنيات، المقاومات المتغيرة والحساسات', 'Resistor Track · Ohm\'s Law, Series/Parallel, Power, Color Code, Technologies, Potentiometers & Sensors')
                : track === 'thyristor'
                ? tr(lang, 'Filière Thyristors · SCR, caractéristique, DIAC/SIDAC, TRIAC & quadrants, variateur, angle de phase, snubber, optotriac, dissipation & redresseurs commandés', 'مسار الثايرستورات · SCR، المميّزة، DIAC/SIDAC، TRIAC والأرباع، المُخفِّت، زاوية الطور، snubber، المقرنة الضوئية والتبديد والمقوّمات المتحكَّم فيها', 'Thyristor Track · SCR, Characteristic, DIAC/SIDAC, TRIAC & Quadrants, Dimmer, Phase Angle, Snubber, Optotriac, Heatsinking & Controlled Rectifiers')
                : track === 'capacitor'
                ? tr(lang, 'Filière Condensateurs · Capacité, énergie, réactance, circuits RC, ESR & applications', 'مسار المكثّفات · السعة، الطاقة، الممانعة، دارات RC، ESR والتطبيقات', 'Capacitor Track · Capacitance, Energy, Reactance, RC Circuits, ESR & Applications')
                : track === 'motor'
                ? tr(lang, 'Filière Moteurs · MCC, asynchrone, synchrone, pas à pas, brushless, rendement & variation de vitesse', 'مسار المحركات · التيار المستمر، اللاتزامني، التزامني، الخطوي، بدون فرش، المردود وتغيير السرعة', 'Motor Track · DC, Induction, Synchronous, Stepper, Brushless, Efficiency & Speed Control')
                : track === 'kirchhoff'
                ? tr(lang, 'Filière Kirchhoff & Réseaux · Mailles, Diviseurs, Nœuds, Thévenin/Norton, Superposition & RC', 'مسار كيرشوف والشبكات · الحلقات، العقد، ثيفنان ونورتن، التراكب و RC', 'Kirchhoff & Networks Track · KVL/KCL, Thévenin/Norton, Superposition & RC')
                : track === 'bjt'
                ? `1-100 Transistor Circuits · Colin Mitchell · ${tr(lang, 'BJT Bipolaire', 'BJT ثنائي القطب', 'BJT Bipolar')}`
                : tr(lang, 'Électronique Interactive · Résistances, Kirchhoff, Condensateurs, Bobines, Diodes, Zener, Moteurs, BJT, MOSFET & Thyristors', 'الإلكترونيات التفاعلية · المقاومات وكيرشوف والمكثّفات والوشائع والدايودات وزينر والمحركات و BJT و MOSFET والثايرستورات', 'Interactive Electronics · Resistors, Kirchhoff, Capacitors, Inductors, Diodes, Zener, Motors, BJT, MOSFET & Thyristors')}
            </span>

            {track !== 'home' && !inCases && (
              <div className="flex flex-wrap items-center rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-0.5">
                {(
                  [
                    { id: 'resistor', label: tr(lang, 'Résistances', 'المقاومات', 'Resistors') },
                    { id: 'kirchhoff', label: tr(lang, 'Mailles & Nœuds', 'كيرشوف', 'Kirchhoff') },
                    { id: 'capacitor', label: tr(lang, 'Condensateurs', 'المكثّفات', 'Capacitors') },
                    { id: 'inductor', label: tr(lang, 'Bobines', 'الوشائع', 'Inductors') },
                    { id: 'diode', label: tr(lang, 'Diodes', 'الدايودات', 'Diodes') },
                    { id: 'zener', label: 'Zener' },
                    { id: 'motor', label: tr(lang, 'Moteurs', 'المحركات', 'Motors') },
                    { id: 'bjt', label: 'BJT' },
                    { id: 'mosfet', label: 'MOSFET' },
                    { id: 'thyristor', label: tr(lang, 'Thyristors', 'الثايرستورات', 'Thyristors') },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTrack(t.id)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase cursor-pointer transition-colors ${
                      track === t.id
                        ? t.id === 'mosfet'
                          ? 'bg-sky-600 text-white'
                          : t.id === 'kirchhoff'
                          ? 'bg-emerald-700 text-white'
                          : t.id === 'inductor'
                          ? 'bg-violet-700 text-white'
                          : t.id === 'zener'
                          ? 'bg-teal-700 text-white'
                          : t.id === 'motor'
                          ? 'bg-orange-700 text-white'
                          : t.id === 'capacitor'
                          ? 'bg-fuchsia-700 text-white'
                          : t.id === 'diode'
                          ? 'bg-indigo-700 text-white'
                          : t.id === 'thyristor'
                          ? 'bg-cyan-700 text-white'
                          : t.id === 'resistor'
                          ? 'bg-rose-700 text-white'
                          : 'bg-amber-600 text-white'
                        : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-0.5"
              role="group"
              aria-label={tr(lang, 'Langue', 'اللغة', 'Language')}
            >
              <Languages className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 mx-1.5 shrink-0" />
              {(
                [
                  { id: 'fr', label: 'FR' },
                  { id: 'en', label: 'EN' },
                  { id: 'ar', label: 'العربية' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLang(item.id)}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    lang === item.id
                      ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-stone-950'
                      : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="px-2.5 py-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-800 font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              aria-label={tr(lang, 'Changer le thème', 'تبديل المظهر', 'Toggle theme')}
            >
              {dark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>{tr(lang, 'Clair', 'فاتح', 'Light')}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-stone-600" />
                  <span>{tr(lang, 'Sombre', 'داكن', 'Dark')}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-[1620px] w-full mx-auto px-4 sm:px-8 lg:px-10 py-6">
        {inCases ? (
          <PracticalCasesView
            lang={lang}
            teacherMode={teacherMode}
            muted={muted}
            onToggleMute={() => setMuted((m) => !m)}
            openCase={openCase}
            onOpenCase={setOpenCase}
          />
        ) : (
        <>
        {track === 'home' && (
          <TrackSelectorView
            lang={lang}
            bjtChapterCount={CHAPTERS.length}
            bjtCatalogCount={CATALOG_CIRCUITS.length}
            mosfetChapterCount={MOSFET_CHAPTERS.length}
            mosfetCatalogCount={MOSFET_CATALOG.length}
            kirchhoffChapterCount={KIRCHHOFF_CHAPTERS.length}
            kirchhoffCatalogCount={KIRCHHOFF_CATALOG.length}
            inductorChapterCount={INDUCTOR_CHAPTERS.length}
            inductorCatalogCount={INDUCTOR_CATALOG.length}
            zenerChapterCount={ZENER_CHAPTERS.length}
            zenerCatalogCount={ZENER_CATALOG.length}
            motorChapterCount={MOTOR_CHAPTERS.length}
            motorCatalogCount={MOTOR_CATALOG.length}
            capacitorChapterCount={CAP_CHAPTERS.length}
            capacitorCatalogCount={CAP_CATALOG.length}
            diodeChapterCount={DIODE_CHAPTERS.length}
            diodeCatalogCount={DIODE_CATALOG.length}
            resistorChapterCount={RESISTOR_CHAPTERS.length}
            resistorCatalogCount={RESISTOR_CATALOG.length}
            thyristorChapterCount={THYRISTOR_CHAPTERS.length}
            thyristorCatalogCount={THYRISTOR_CATALOG.length}
            onSelectTrack={handleEnterTrack}
            onResume={handleResumeLesson}
            onOpenCase={(id) => {
              setOpenCase(id);
              setSection('cases');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            trackChapters={{
              resistor: RESISTOR_CHAPTERS,
              kirchhoff: KIRCHHOFF_CHAPTERS,
              capacitor: CAP_CHAPTERS,
              inductor: INDUCTOR_CHAPTERS,
              diode: DIODE_CHAPTERS,
              zener: ZENER_CHAPTERS,
              motor: MOTOR_CHAPTERS,
              bjt: CHAPTERS,
              mosfet: MOSFET_CHAPTERS,
              thyristor: THYRISTOR_CHAPTERS,
            }}
          />
        )}

        {track === 'bjt' && (
          <>
            {bjtView === 'chapters' && (
              <ChapterWorkspace
                chapters={CHAPTERS}
                activeChapterId={activeChapterId}
                activeExampleId={activeExampleId}
                onSelectChapter={handleSelectBjtChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {bjtView === 'catalog' && (
              <CatalogView
                circuits={CATALOG_CIRCUITS}
                lang={lang}
                onLaunchCatalogSim={handleLaunchBjtCatalogSim}
                track="bjt"
              />
            )}

            {bjtView === 'catalog-sim' && (
              <CatalogLabView
                circuits={CATALOG_CIRCUITS}
                activeCircuitId={activeCatalogId}
                onSelectCircuit={setActiveCatalogId}
                onBackToCatalog={() => setBjtView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {bjtView === 'tools' && <ToolsView lang={lang} />}
          </>
        )}

        {track === 'mosfet' && (
          <>
            {mosfetView === 'chapters' && (
              <MosfetWorkspace
                chapters={MOSFET_CHAPTERS}
                activeChapterId={activeMosfetChapterId}
                activeExampleId={activeMosfetExampleId}
                onSelectChapter={handleSelectMosfetChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {mosfetView === 'catalog' && (
              <CatalogView
                circuits={MOSFET_CATALOG}
                lang={lang}
                onLaunchCatalogSim={handleLaunchMosfetCatalogSim}
                track="mosfet"
              />
            )}

            {mosfetView === 'catalog-sim' && (
              <MosfetCatalogLabView
                circuits={MOSFET_CATALOG}
                activeCircuitId={activeMosfetCatalogId}
                onSelectCircuit={setActiveMosfetCatalogId}
                onBackToCatalog={() => setMosfetView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {mosfetView === 'tools' && <MosfetToolsView lang={lang} />}
          </>
        )}

        {track === 'kirchhoff' && (
          <>
            {kirchhoffView === 'chapters' && (
              <KirchhoffWorkspace
                chapters={KIRCHHOFF_CHAPTERS}
                activeChapterId={activeKirchhoffChapterId}
                activeExampleId={activeKirchhoffExampleId}
                onSelectChapter={handleSelectKirchhoffChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {kirchhoffView === 'catalog' && (
              <CatalogView
                circuits={KIRCHHOFF_CATALOG}
                lang={lang}
                onLaunchCatalogSim={handleLaunchKirchhoffCatalogSim}
                track="kirchhoff"
              />
            )}

            {kirchhoffView === 'catalog-sim' && (
              <KirchhoffCatalogLabView
                circuits={KIRCHHOFF_CATALOG}
                activeCircuitId={activeKirchhoffCatalogId}
                onSelectCircuit={setActiveKirchhoffCatalogId}
                onBackToCatalog={() => setKirchhoffView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {kirchhoffView === 'tools' && <KirchhoffToolsView lang={lang} />}
          </>
        )}

        {track === 'inductor' && (
          <>
            {inductorView === 'chapters' && (
              <InductorWorkspace
                chapters={INDUCTOR_CHAPTERS}
                activeChapterId={activeInductorChapterId}
                activeExampleId={activeInductorExampleId}
                onSelectChapter={handleSelectInductorChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {inductorView === 'catalog' && (
              <CatalogView
                circuits={INDUCTOR_CATALOG}
                lang={lang}
                onLaunchCatalogSim={handleLaunchInductorCatalogSim}
                track="inductor"
              />
            )}

            {inductorView === 'catalog-sim' && (
              <InductorCatalogLabView
                circuits={INDUCTOR_CATALOG}
                activeCircuitId={activeInductorCatalogId}
                onSelectCircuit={setActiveInductorCatalogId}
                onBackToCatalog={() => setInductorView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {inductorView === 'tools' && <InductorToolsView lang={lang} />}
          </>
        )}

        {track === 'zener' && (
          <>
            {zenerView === 'chapters' && (
              <ZenerWorkspace
                chapters={ZENER_CHAPTERS}
                activeChapterId={activeZenerChapterId}
                activeExampleId={activeZenerExampleId}
                onSelectChapter={handleSelectZenerChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {zenerView === 'catalog' && (
              <CatalogView circuits={ZENER_CATALOG} lang={lang} onLaunchCatalogSim={handleLaunchZenerCatalogSim} track="zener" />
            )}

            {zenerView === 'catalog-sim' && (
              <ZenerCatalogLabView
                circuits={ZENER_CATALOG}
                activeCircuitId={activeZenerCatalogId}
                onSelectCircuit={setActiveZenerCatalogId}
                onBackToCatalog={() => setZenerView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {zenerView === 'tools' && <ZenerToolsView lang={lang} />}
          </>
        )}

        {track === 'motor' && (
          <>
            {motorView === 'chapters' && (
              <MotorWorkspace
                chapters={MOTOR_CHAPTERS}
                activeChapterId={activeMotorChapterId}
                activeExampleId={activeMotorExampleId}
                onSelectChapter={handleSelectMotorChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {motorView === 'catalog' && (
              <CatalogView circuits={MOTOR_CATALOG} lang={lang} onLaunchCatalogSim={handleLaunchMotorCatalogSim} track="motor" />
            )}

            {motorView === 'catalog-sim' && (
              <MotorCatalogLabView
                circuits={MOTOR_CATALOG}
                activeCircuitId={activeMotorCatalogId}
                onSelectCircuit={setActiveMotorCatalogId}
                onBackToCatalog={() => setMotorView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {motorView === 'tools' && <MotorToolsView lang={lang} />}
          </>
        )}

        {track === 'capacitor' && (
          <>
            {capacitorView === 'chapters' && (
              <CapacitorWorkspace
                chapters={CAP_CHAPTERS}
                activeChapterId={activeCapChapterId}
                activeExampleId={activeCapExampleId}
                onSelectChapter={handleSelectCapChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {capacitorView === 'catalog' && (
              <CatalogView circuits={CAP_CATALOG} lang={lang} onLaunchCatalogSim={handleLaunchCapCatalogSim} track="capacitor" />
            )}

            {capacitorView === 'catalog-sim' && (
              <CapacitorCatalogLabView
                circuits={CAP_CATALOG}
                activeCircuitId={activeCapCatalogId}
                onSelectCircuit={setActiveCapCatalogId}
                onBackToCatalog={() => setCapacitorView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {capacitorView === 'tools' && <CapacitorToolsView lang={lang} />}
          </>
        )}

        {track === 'diode' && (
          <>
            {diodeView === 'chapters' && (
              <DiodeWorkspace
                chapters={DIODE_CHAPTERS}
                activeChapterId={activeDiodeChapterId}
                activeExampleId={activeDiodeExampleId}
                onSelectChapter={handleSelectDiodeChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {diodeView === 'catalog' && (
              <CatalogView circuits={DIODE_CATALOG} lang={lang} onLaunchCatalogSim={handleLaunchDiodeCatalogSim} track="diode" />
            )}

            {diodeView === 'catalog-sim' && (
              <DiodeCatalogLabView
                circuits={DIODE_CATALOG}
                activeCircuitId={activeDiodeCatalogId}
                onSelectCircuit={setActiveDiodeCatalogId}
                onBackToCatalog={() => setDiodeView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {diodeView === 'tools' && <DiodeToolsView lang={lang} />}
          </>
        )}

        {track === 'resistor' && (
          <>
            {resistorView === 'chapters' && (
              <ResistorWorkspace
                chapters={RESISTOR_CHAPTERS}
                activeChapterId={activeResistorChapterId}
                activeExampleId={activeResistorExampleId}
                onSelectChapter={handleSelectResistorChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {resistorView === 'catalog' && (
              <CatalogView circuits={RESISTOR_CATALOG} lang={lang} onLaunchCatalogSim={handleLaunchResistorCatalogSim} track="resistor" />
            )}

            {resistorView === 'catalog-sim' && (
              <ResistorCatalogLabView
                circuits={RESISTOR_CATALOG}
                activeCircuitId={activeResistorCatalogId}
                onSelectCircuit={setActiveResistorCatalogId}
                onBackToCatalog={() => setResistorView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {resistorView === 'tools' && <ResistorToolsView lang={lang} />}
          </>
        )}

        {track === 'thyristor' && (
          <>
            {thyristorView === 'chapters' && (
              <ThyristorWorkspace
                chapters={THYRISTOR_CHAPTERS}
                activeChapterId={activeThyristorChapterId}
                activeExampleId={activeThyristorExampleId}
                onSelectChapter={handleSelectThyristorChapter}
                lang={lang}
                teacherMode={teacherMode}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {thyristorView === 'catalog' && (
              <CatalogView circuits={THYRISTOR_CATALOG} lang={lang} onLaunchCatalogSim={handleLaunchThyristorCatalogSim} track="thyristor" />
            )}

            {thyristorView === 'catalog-sim' && (
              <ThyristorCatalogLabView
                circuits={THYRISTOR_CATALOG}
                activeCircuitId={activeThyristorCatalogId}
                onSelectCircuit={setActiveThyristorCatalogId}
                onBackToCatalog={() => setThyristorView('catalog')}
                lang={lang}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            )}

            {thyristorView === 'tools' && <ThyristorToolsView lang={lang} />}
          </>
        )}
        </>
        )}
      </main>

      {/* Minimal Academic Footer */}
      <footer className="border-t border-stone-200 dark:border-stone-800 py-4 text-xs text-stone-500 dark:text-stone-400">
        <div className="max-w-[1620px] mx-auto px-4 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            {track === 'mosfet'
              ? tr(
                  lang,
                  'Cours interactif MOSFET : grille isolée, R_DS(on), CMOS, Boost & Pont en H',
                  'دورة MOSFET التفاعلية: البوابة المعزولة، R_DS(on)، CMOS، Boost وجسر H',
                  'Interactive MOSFET Course: Insulated Gate, R_DS(on), CMOS, Boost & H-Bridge'
                )
              : track === 'inductor'
              ? tr(
                  lang,
                  'Cours interactif Bobines : inductance, u = L·di/dt, énergie, réactance, mutuelle, RL, bobines réelles & applications',
                  'دورة الوشائع التفاعلية: المحاثة، u = L·di/dt، الطاقة، المفاعلة، المحاثة المتبادلة، RL، الوشائع الحقيقية والتطبيقات',
                  'Interactive Inductor Course: inductance, u = L·di/dt, energy, reactance, mutual inductance, RL, real coils & applications'
                )
              : track === 'zener'
              ? tr(
                  lang,
                  'Cours interactif Zener : claquage, courbe I-V, régulation shunt, calcul de R, puissance, paramètres, associations & applications',
                  'دورة زينر التفاعلية: الانهيار، منحنى I-V، التنظيم التفرعي، حساب R، القدرة، المعاملات، التركيبات والتطبيقات',
                  'Interactive Zener Course: breakdown, I-V curve, shunt regulation, R design, power, parameters, combinations & applications'
                )
              : track === 'diode'
              ? tr(
                  lang,
                  'Cours interactif Diodes : jonction PN, loi de Shockley, Schottky & LED, redressement simple et double alternance, filtrage, écrêtage & diode de roue libre',
                  'دورة الدايودات التفاعلية: الوصلة PN، قانون شوكلي، شوتكي و LED، التقويم أحادي وثنائي النصف، الترشيح، القصّ ودايود العجلة الحرّة',
                  'Interactive Diode Course: PN junction, Shockley law, Schottky & LEDs, half- and full-wave rectification, filtering, clipping & freewheel diodes'
                )
              : track === 'resistor'
              ? tr(
                  lang,
                  'Cours interactif Résistances : loi d\'Ohm, série, parallèle, puissance & échauffement, code couleur & séries E, technologies & coefficient de température, potentiomètres, CTN/Pt1000/LDR',
                  'دورة المقاومات التفاعلية: قانون أوم، التوالي، التوازي، القدرة والتسخين، رمز الألوان وسلاسل E، التقنيات ومعامل الحرارة، المقاومات المتغيرة، NTC/Pt1000/LDR',
                  'Interactive Resistor Course: Ohm\'s law, series, parallel, power & heating, color code & E-series, technologies & temperature coefficient, potentiometers, NTC/Pt1000/LDR'
                )
              : track === 'thyristor'
              ? tr(
                  lang,
                  'Cours interactif Thyristors : SCR, accrochage et maintien, DIAC & SIDAC, TRIAC et quadrants, variateur RC-DIAC, gradateur à angle de phase, charges inductives & snubber, optotriac & train d’ondes, dissipation thermique, redresseurs commandés & onduleur assisté',
                  'دورة الثايرستورات التفاعلية: SCR، التعلّق والإمساك، DIAC و SIDAC، TRIAC والأرباع، مُخفِّت RC-DIAC، التحكّم بزاوية الطور، الأحمال الحثّية و snubber، المقرنة الضوئية وقطار الموجات، التبديد الحراري، المقوّمات المتحكَّم فيها والمموّج المُساعَد',
                  'Interactive Thyristor Course: SCR, latching & holding, DIAC & SIDAC, TRIAC & quadrants, RC-DIAC dimmer, phase-angle control, inductive loads & snubbers, optotriacs & burst firing, thermal design, controlled rectifiers & line-commutated inverters'
                )
              : track === 'capacitor'
              ? tr(
                  lang,
                  'Cours interactif Condensateurs : principe, capacité, i = C du/dt, énergie, associations, continu/alternatif, réactance, circuits RC, condensateurs réels & applications',
                  'دورة المكثّفات التفاعلية: المبدأ، السعة، i = C du/dt، الطاقة، التركيب، المستمر/المتناوب، الممانعة، دارات RC، المكثّفات الحقيقية والتطبيقات',
                  'Interactive Capacitor Course: principle, capacitance, i = C du/dt, energy, combinations, DC/AC, reactance, RC circuits, real capacitors & applications'
                )
              : track === 'motor'
              ? tr(
                  lang,
                  'Cours interactif Moteurs : principe, classification, MCC, asynchrone, synchrone, pas à pas, brushless, rendement, variation de vitesse & applications',
                  'دورة المحركات التفاعلية: المبدأ، التصنيف، التيار المستمر، اللاتزامني، التزامني، الخطوي، بدون فرش، المردود، تغيير السرعة والتطبيقات',
                  'Interactive Motor Course: principle, classification, DC, induction, synchronous, stepper, brushless, efficiency, speed control & applications'
                )
              : track === 'kirchhoff'
              ? tr(
                  lang,
                  'Cours interactif Circuits & Kirchhoff : KVL, Diviseurs, KCL, Thévenin/Norton, Superposition, Mixte & RC',
                  'دورة الدارات وكيرشوف التفاعلية: الحلقات، المقسّمات، العقد، ثيفنان ونورتن، التراكب، المختلطة و RC',
                  'Interactive Circuits & Kirchhoff Course: KVL, Dividers, KCL, Thévenin/Norton, Superposition, Mixed & RC'
                )
              : track === 'home'
              ? tr(
                  lang,
                  'Le Livre Vivant · laboratoire d’électronique interactif, de la loi d’Ohm aux transistors de puissance',
                  'الكتاب الحيّ · مختبر إلكترونيات تفاعلي، من قانون أوم إلى ترانزستورات القدرة',
                  'The Living Book · an interactive electronics lab, from Ohm’s law to power transistors'
                )
              : tr(
                  lang,
                  'Basé sur « 1-100 Transistor Circuits » de Colin Mitchell (Talking Electronics)',
                  'مبني على كتاب «1-100 Transistor Circuits» للمؤلف كولن ميتشل',
                  'Based on “1-100 Transistor Circuits” by Colin Mitchell (Talking Electronics)'
                )}
          </span>
          <span className="font-mono-num">
            {track === 'mosfet'
              ? tr(
                  lang,
                  `${MOSFET_CHAPTERS.length} chapitres · ${MOSFET_CATALOG.length} montages MOSFET · Testeur & Calcul thermique`,
                  `${MOSFET_CHAPTERS.length} فصول · ${MOSFET_CATALOG.length} دارة تطبيقية · فاحص وحاسبة الحرارة`,
                  `${MOSFET_CHAPTERS.length} chapters · ${MOSFET_CATALOG.length} MOSFET circuits · Gate Tester & Thermal Calc`
                )
              : track === 'inductor'
              ? tr(
                  lang,
                  `${INDUCTOR_CHAPTERS.length} chapitres · ${INDUCTOR_CATALOG.length} montages à bobines · Calculateurs`,
                  `${INDUCTOR_CHAPTERS.length} فصول · ${INDUCTOR_CATALOG.length} دارة بالوشائع · حاسبات`,
                  `${INDUCTOR_CHAPTERS.length} chapters · ${INDUCTOR_CATALOG.length} inductor circuits · Calculators`
                )
              : track === 'zener'
              ? tr(
                  lang,
                  `${ZENER_CHAPTERS.length} chapitres · ${ZENER_CATALOG.length} montages Zener · Calculateurs`,
                  `${ZENER_CHAPTERS.length} فصول · ${ZENER_CATALOG.length} دارة زينر · حاسبات`,
                  `${ZENER_CHAPTERS.length} chapters · ${ZENER_CATALOG.length} Zener circuits · Calculators`
                )
              : track === 'diode'
              ? tr(
                  lang,
                  `${DIODE_CHAPTERS.length} chapitres · ${DIODE_CATALOG.length} montages à diodes · Calculateurs`,
                  `${DIODE_CHAPTERS.length} فصول · ${DIODE_CATALOG.length} دارة بالدايودات · حاسبات`,
                  `${DIODE_CHAPTERS.length} chapters · ${DIODE_CATALOG.length} diode circuits · Calculators`
                )
              : track === 'resistor'
              ? tr(
                  lang,
                  `${RESISTOR_CHAPTERS.length} chapitres · ${RESISTOR_CATALOG.length} montages à résistances · Code couleur & Calculateurs`,
                  `${RESISTOR_CHAPTERS.length} فصول · ${RESISTOR_CATALOG.length} دارة بالمقاومات · رمز الألوان وحاسبات`,
                  `${RESISTOR_CHAPTERS.length} chapters · ${RESISTOR_CATALOG.length} resistor circuits · Color Code & Calculators`
                )
              : track === 'thyristor'
              ? tr(
                  lang,
                  `${THYRISTOR_CHAPTERS.length} chapitres · ${THYRISTOR_CATALOG.length} montages à thyristors · Calculateurs`,
                  `${THYRISTOR_CHAPTERS.length} فصول · ${THYRISTOR_CATALOG.length} دارة بالثايرستورات · حاسبات`,
                  `${THYRISTOR_CHAPTERS.length} chapters · ${THYRISTOR_CATALOG.length} thyristor circuits · Calculators`
                )
              : track === 'capacitor'
              ? tr(
                  lang,
                  `${CAP_CHAPTERS.length} chapitres · ${CAP_CATALOG.length} montages à condensateurs · Calculateurs`,
                  `${CAP_CHAPTERS.length} فصول · ${CAP_CATALOG.length} دارة بالمكثّفات · حاسبات`,
                  `${CAP_CHAPTERS.length} chapters · ${CAP_CATALOG.length} capacitor circuits · Calculators`
                )
              : track === 'motor'
              ? tr(
                  lang,
                  `${MOTOR_CHAPTERS.length} chapitres · ${MOTOR_CATALOG.length} montages à moteurs · Calculateurs`,
                  `${MOTOR_CHAPTERS.length} فصول · ${MOTOR_CATALOG.length} دارة بالمحركات · حاسبات`,
                  `${MOTOR_CHAPTERS.length} chapters · ${MOTOR_CATALOG.length} motor circuits · Calculators`
                )
              : track === 'kirchhoff'
              ? tr(
                  lang,
                  `${KIRCHHOFF_CHAPTERS.length} chapitres · ${KIRCHHOFF_CATALOG.length} montages Kirchhoff · Résolveur & Défi`,
                  `${KIRCHHOFF_CHAPTERS.length} فصول · ${KIRCHHOFF_CATALOG.length} دارة كيرشوف · حلّال وتمارين`,
                  `${KIRCHHOFF_CHAPTERS.length} chapters · ${KIRCHHOFF_CATALOG.length} Kirchhoff circuits · Solver & Quiz`
                )
              : tr(
                  lang,
                  `Chapitres : ${RESISTOR_CHAPTERS.length} Résistances · ${KIRCHHOFF_CHAPTERS.length} Kirchhoff · ${CAP_CHAPTERS.length} Condensateurs · ${INDUCTOR_CHAPTERS.length} Bobines · ${DIODE_CHAPTERS.length} Diodes · ${ZENER_CHAPTERS.length} Zener · ${MOTOR_CHAPTERS.length} Moteurs · ${CHAPTERS.length} BJT · ${MOSFET_CHAPTERS.length} MOSFET · ${THYRISTOR_CHAPTERS.length} Thyristors`,
                  `الفصول: ${RESISTOR_CHAPTERS.length} المقاومات · ${KIRCHHOFF_CHAPTERS.length} كيرشوف · ${CAP_CHAPTERS.length} المكثّفات · ${INDUCTOR_CHAPTERS.length} الوشائع · ${DIODE_CHAPTERS.length} الدايودات · ${ZENER_CHAPTERS.length} زينر · ${MOTOR_CHAPTERS.length} المحركات · ${CHAPTERS.length} BJT · ${MOSFET_CHAPTERS.length} MOSFET · ${THYRISTOR_CHAPTERS.length} الثايرستورات`,
                  `Chapters: ${RESISTOR_CHAPTERS.length} Resistor · ${KIRCHHOFF_CHAPTERS.length} Kirchhoff · ${CAP_CHAPTERS.length} Capacitor · ${INDUCTOR_CHAPTERS.length} Inductor · ${DIODE_CHAPTERS.length} Diode · ${ZENER_CHAPTERS.length} Zener · ${MOTOR_CHAPTERS.length} Motor · ${CHAPTERS.length} BJT · ${MOSFET_CHAPTERS.length} MOSFET · ${THYRISTOR_CHAPTERS.length} Thyristor`
                )}
          </span>
        </div>
      </footer>
    </div>
  );
}
