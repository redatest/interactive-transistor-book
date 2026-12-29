import { Fragment, useEffect, useRef, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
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
import { SMPS_GUIDE_CHAPTERS } from './data/smpsGuideData';
import { SmpsGuideWorkspace, SmpsTabId } from './components/SmpsGuideWorkspace';
import { PracticalCasesView } from './components/cases/PracticalCasesView';
import { PRACTICAL_CASES, PracticalCaseId } from './data/practicalCases';
import { FAULT_CASES } from './data/troubleshootingCases';
import { REAL_MACHINES, RealMachineId } from './data/realMachines';
import { TroubleshootingView } from './components/TroubleshootingView';
import { RealMachinesView } from './components/RealMachinesView';
import { QuickSearchModal } from './components/QuickSearchModal';

type ActiveTrackId = Exclude<CourseTrack, 'home'>;

const STORAGE_LANG = 'llv:lang';
const STORAGE_DARK = 'llv:dark';
const STORAGE_MUTED = 'llv:muted';

const TRACK_IDS: ActiveTrackId[] = [
  'resistor',
  'kirchhoff',
  'capacitor',
  'inductor',
  'diode',
  'zener',
  'motor',
  'bjt',
  'mosfet',
  'thyristor',
  'smps',
];

const TRACK_META_LABELS: Record<ActiveTrackId, { fr: string; ar: string; en: string }> = {
  resistor: { fr: 'Résistances', ar: 'المقاومات', en: 'Resistors' },
  kirchhoff: { fr: 'Kirchhoff', ar: 'كيرشوف', en: 'Kirchhoff' },
  capacitor: { fr: 'Condensateurs', ar: 'المكثّفات', en: 'Capacitors' },
  inductor: { fr: 'Bobines', ar: 'الوشائع', en: 'Inductors' },
  diode: { fr: 'Diodes', ar: 'الدايودات', en: 'Diodes' },
  zener: { fr: 'Zener', ar: 'زينر', en: 'Zener' },
  motor: { fr: 'Moteurs', ar: 'المحركات', en: 'Motors' },
  bjt: { fr: 'BJT', ar: 'BJT', en: 'BJT' },
  mosfet: { fr: 'MOSFET', ar: 'MOSFET', en: 'MOSFET' },
  thyristor: { fr: 'Thyristors', ar: 'الثايرستورات', en: 'Thyristors' },
  smps: { fr: 'Notions avancées', ar: 'مفاهيم متقدّمة', en: 'Advanced concepts' },
};

const TRACK_CHAPTER_COUNTS: Record<ActiveTrackId, number> = {
  resistor: RESISTOR_CHAPTERS.length,
  kirchhoff: KIRCHHOFF_CHAPTERS.length,
  capacitor: CAP_CHAPTERS.length,
  inductor: INDUCTOR_CHAPTERS.length,
  diode: DIODE_CHAPTERS.length,
  zener: ZENER_CHAPTERS.length,
  motor: MOTOR_CHAPTERS.length,
  bjt: CHAPTERS.length,
  mosfet: MOSFET_CHAPTERS.length,
  thyristor: THYRISTOR_CHAPTERS.length,
  smps: SMPS_GUIDE_CHAPTERS.length,
};

const TRACK_CATALOG_IDS: Record<ActiveTrackId, string[]> = {
  resistor: RESISTOR_CATALOG.map((c) => c.id),
  kirchhoff: KIRCHHOFF_CATALOG.map((c) => c.id),
  capacitor: CAP_CATALOG.map((c) => c.id),
  inductor: INDUCTOR_CATALOG.map((c) => c.id),
  diode: DIODE_CATALOG.map((c) => c.id),
  zener: ZENER_CATALOG.map((c) => c.id),
  motor: MOTOR_CATALOG.map((c) => c.id),
  bjt: CATALOG_CIRCUITS.map((c) => c.id),
  mosfet: MOSFET_CATALOG.map((c) => c.id),
  thyristor: THYRISTOR_CATALOG.map((c) => c.id),
  smps: [],
};

function readStoredLang(): Lang {
  try {
    const val = window.localStorage.getItem(STORAGE_LANG);
    if (val === 'fr' || val === 'ar' || val === 'en') return val;
  } catch {
    // ignore storage errors
  }
  return 'fr';
}

function readStoredBool(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

interface ParsedRoute {
  section: 'courses' | 'cases' | 'troubleshooting' | 'machines';
  track: CourseTrack;
  view?: AppView;
  chapterId?: number;
  circuitId?: string;
  openCase: PracticalCaseId | null;
  faultCaseId?: string;
  machineId?: RealMachineId;
}

function parseHashRoute(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').split('?')[0].trim();
  if (!cleaned) return { section: 'courses', track: 'home', openCase: null };
  const parts = cleaned.split('/').map((p) => decodeURIComponent(p));
  const [first, second, third] = parts;

  if (first === 'cases') {
    const match = PRACTICAL_CASES.find((c) => c.id === second);
    return { section: 'cases', track: 'home', openCase: match ? match.id : null };
  }
  if (first === 'troubleshooting') {
    const match = FAULT_CASES.find((f) => f.id === second);
    return { section: 'troubleshooting', track: 'home', openCase: null, faultCaseId: match?.id };
  }
  if (first === 'machines') {
    const match = REAL_MACHINES.find((m) => m.id === second);
    return { section: 'machines', track: 'home', openCase: null, machineId: match?.id };
  }
  if (TRACK_IDS.includes(first as ActiveTrackId)) {
    const t = first as ActiveTrackId;
    if (second === 'tools') {
      return { section: 'courses', track: t, view: 'tools', openCase: null };
    }
    if (second === 'catalog') {
      if (third && TRACK_CATALOG_IDS[t].includes(third)) {
        return { section: 'courses', track: t, view: 'catalog-sim', circuitId: third, openCase: null };
      }
      return { section: 'courses', track: t, view: 'catalog', openCase: null };
    }
    const chNum = second === 'chapters' ? Number(third) : Number(second);
    const validCh = Number.isInteger(chNum) && chNum >= 1 && chNum <= TRACK_CHAPTER_COUNTS[t] ? chNum : undefined;
    return { section: 'courses', track: t, view: 'chapters', chapterId: validCh, openCase: null };
  }
  return { section: 'courses', track: 'home', openCase: null };
}

function buildHashRoute(
  section: 'courses' | 'cases' | 'troubleshooting' | 'machines',
  track: CourseTrack,
  openCase: PracticalCaseId | null,
  faultCaseId: string | undefined,
  activeView: AppView,
  chapterId: number,
  circuitId: string,
  machineId: RealMachineId
): string {
  if (section === 'cases') {
    return openCase ? `#/cases/${encodeURIComponent(openCase)}` : '#/cases';
  }
  if (section === 'troubleshooting') {
    return faultCaseId ? `#/troubleshooting/${encodeURIComponent(faultCaseId)}` : '#/troubleshooting';
  }
  if (section === 'machines') {
    return `#/machines/${encodeURIComponent(machineId)}`;
  }
  if (track === 'home') return '#/';
  if (activeView === 'tools') return `#/${track}/tools`;
  if (activeView === 'catalog') return `#/${track}/catalog`;
  if (activeView === 'catalog-sim') return `#/${track}/catalog/${encodeURIComponent(circuitId)}`;
  return `#/${track}/chapters/${chapterId}`;
}

export default function App() {
  const initialRoute = useRef<ParsedRoute | null>(null);
  if (initialRoute.current === null) {
    initialRoute.current = typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { section: 'courses', track: 'home', openCase: null };
  }
  const init = initialRoute.current;
  const skipHashSyncRef = useRef(false);

  const [track, setTrack] = useState<CourseTrack>(init.track);
  const [section, setSection] = useState<'courses' | 'cases' | 'troubleshooting' | 'machines'>(init.section);
  const [openCase, setOpenCase] = useState<PracticalCaseId | null>(init.openCase);
  const [faultCaseId, setFaultCaseId] = useState<string | undefined>(init.faultCaseId);
  const [machineId, setMachineId] = useState<RealMachineId>(init.machineId ?? 'washing-machine');
  const [searchOpen, setSearchOpen] = useState(false);
  const inCases = section === 'cases';
  const inTroubleshooting = section === 'troubleshooting';
  const inMachines = section === 'machines';
  const goTracks = () => {
    setSection('courses');
    setTrack('home');
  };
  const goCases = () => {
    setSection('cases');
    setOpenCase(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goTroubleshooting = (caseId?: string) => {
    setFaultCaseId(caseId);
    setSection('troubleshooting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goMachines = (id?: RealMachineId) => {
    if (id) setMachineId(id);
    setSection('machines');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const initialViewFor = (t: ActiveTrackId): AppView => (init.track === t && init.view ? init.view : 'chapters');
  const [bjtView, setBjtView] = useState<AppView>(initialViewFor('bjt'));
  const [mosfetView, setMosfetView] = useState<AppView>(initialViewFor('mosfet'));
  const [kirchhoffView, setKirchhoffView] = useState<AppView>(initialViewFor('kirchhoff'));
  const [inductorView, setInductorView] = useState<AppView>(initialViewFor('inductor'));
  const [zenerView, setZenerView] = useState<AppView>(initialViewFor('zener'));
  const [motorView, setMotorView] = useState<AppView>(initialViewFor('motor'));
  const [capacitorView, setCapacitorView] = useState<AppView>(initialViewFor('capacitor'));
  const [diodeView, setDiodeView] = useState<AppView>(initialViewFor('diode'));
  const [resistorView, setResistorView] = useState<AppView>(initialViewFor('resistor'));
  const [thyristorView, setThyristorView] = useState<AppView>(initialViewFor('thyristor'));
  const [smpsView, setSmpsView] = useState<AppView>(initialViewFor('smps'));
  const [lang, setLang] = useState<Lang>(readStoredLang);
  const [dark, setDark] = useState<boolean>(() => readStoredBool(STORAGE_DARK));
  const [teacherMode, setTeacherMode] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(() => readStoredBool(STORAGE_MUTED));

  // BJT selection states
  const [activeChapterId, setActiveChapterId] = useState<number>(init.track === 'bjt' && init.chapterId ? init.chapterId : 1);
  const [activeExampleId, setActiveExampleId] = useState<string | undefined>(undefined);
  const [activeCatalogId, setActiveCatalogId] = useState<string>(init.track === 'bjt' && init.circuitId ? init.circuitId : CATALOG_CIRCUITS[0].id);

  // MOSFET selection states
  const [activeMosfetChapterId, setActiveMosfetChapterId] = useState<number>(init.track === 'mosfet' && init.chapterId ? init.chapterId : 1);
  const [activeMosfetExampleId, setActiveMosfetExampleId] = useState<string | undefined>(undefined);
  const [activeMosfetCatalogId, setActiveMosfetCatalogId] = useState<string>(init.track === 'mosfet' && init.circuitId ? init.circuitId : MOSFET_CATALOG[0].id);

  // Kirchhoff selection states
  const [activeKirchhoffChapterId, setActiveKirchhoffChapterId] = useState<number>(init.track === 'kirchhoff' && init.chapterId ? init.chapterId : 1);
  const [activeKirchhoffExampleId, setActiveKirchhoffExampleId] = useState<string | undefined>(undefined);
  const [activeKirchhoffCatalogId, setActiveKirchhoffCatalogId] = useState<string>(init.track === 'kirchhoff' && init.circuitId ? init.circuitId : KIRCHHOFF_CATALOG[0].id);

  // Inductor selection states
  const [activeInductorChapterId, setActiveInductorChapterId] = useState<number>(init.track === 'inductor' && init.chapterId ? init.chapterId : 1);
  const [activeInductorExampleId, setActiveInductorExampleId] = useState<string | undefined>(undefined);
  const [activeInductorCatalogId, setActiveInductorCatalogId] = useState<string>(init.track === 'inductor' && init.circuitId ? init.circuitId : INDUCTOR_CATALOG[0].id);

  // Zener selection states
  const [activeZenerChapterId, setActiveZenerChapterId] = useState<number>(init.track === 'zener' && init.chapterId ? init.chapterId : 1);
  const [activeZenerExampleId, setActiveZenerExampleId] = useState<string | undefined>(undefined);
  const [activeZenerCatalogId, setActiveZenerCatalogId] = useState<string>(init.track === 'zener' && init.circuitId ? init.circuitId : ZENER_CATALOG[0].id);

  // Motor selection states
  const [activeMotorChapterId, setActiveMotorChapterId] = useState<number>(init.track === 'motor' && init.chapterId ? init.chapterId : 1);
  const [activeMotorExampleId, setActiveMotorExampleId] = useState<string | undefined>(undefined);
  const [activeMotorCatalogId, setActiveMotorCatalogId] = useState<string>(init.track === 'motor' && init.circuitId ? init.circuitId : MOTOR_CATALOG[0].id);

  // Capacitor selection states
  const [activeCapChapterId, setActiveCapChapterId] = useState<number>(init.track === 'capacitor' && init.chapterId ? init.chapterId : 1);
  const [activeCapExampleId, setActiveCapExampleId] = useState<string | undefined>(undefined);
  const [activeCapCatalogId, setActiveCapCatalogId] = useState<string>(init.track === 'capacitor' && init.circuitId ? init.circuitId : CAP_CATALOG[0].id);

  // Diode selection states
  const [activeDiodeChapterId, setActiveDiodeChapterId] = useState<number>(init.track === 'diode' && init.chapterId ? init.chapterId : 1);
  const [activeDiodeExampleId, setActiveDiodeExampleId] = useState<string | undefined>(undefined);
  const [activeDiodeCatalogId, setActiveDiodeCatalogId] = useState<string>(init.track === 'diode' && init.circuitId ? init.circuitId : DIODE_CATALOG[0].id);

  // Resistor selection states
  const [activeResistorChapterId, setActiveResistorChapterId] = useState<number>(init.track === 'resistor' && init.chapterId ? init.chapterId : 1);
  const [activeResistorExampleId, setActiveResistorExampleId] = useState<string | undefined>(undefined);
  const [activeResistorCatalogId, setActiveResistorCatalogId] = useState<string>(init.track === 'resistor' && init.circuitId ? init.circuitId : RESISTOR_CATALOG[0].id);
  // Thyristor selection states
  const [activeThyristorChapterId, setActiveThyristorChapterId] = useState<number>(init.track === 'thyristor' && init.chapterId ? init.chapterId : 1);
  const [activeThyristorExampleId, setActiveThyristorExampleId] = useState<string | undefined>(undefined);
  const [activeThyristorCatalogId, setActiveThyristorCatalogId] = useState<string>(init.track === 'thyristor' && init.circuitId ? init.circuitId : THYRISTOR_CATALOG[0].id);
  // SMPS & Roles selection states
  const [activeSmpsChapterId, setActiveSmpsChapterId] = useState<number>(init.track === 'smps' && init.chapterId ? init.chapterId : 1);
  const [, setActiveSmpsExampleId] = useState<string | undefined>(undefined);
  const [activeSmpsCatalogId, setActiveSmpsCatalogId] = useState<string>('');
  const [smpsTabKey, setSmpsTabKey] = useState<SmpsTabId>('roles');

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.classList.add('riso-theme');
    root.classList.toggle('dark', dark);
    try {
      window.localStorage.setItem(STORAGE_LANG, lang);
      window.localStorage.setItem(STORAGE_DARK, dark ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [lang, dark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MUTED, muted ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [muted]);

  useEffect(() => {
    const onHashChange = () => {
      const r = parseHashRoute(window.location.hash);
      skipHashSyncRef.current = true;
      setSection(r.section);
      setTrack(r.track);
      setOpenCase(r.openCase);
      setFaultCaseId(r.faultCaseId);
      if (r.machineId) setMachineId(r.machineId);
      if (r.track !== 'home' && r.view) {
        const viewMap: Record<ActiveTrackId, (v: AppView) => void> = {
          bjt: setBjtView,
          mosfet: setMosfetView,
          kirchhoff: setKirchhoffView,
          inductor: setInductorView,
          zener: setZenerView,
          motor: setMotorView,
          capacitor: setCapacitorView,
          diode: setDiodeView,
          resistor: setResistorView,
          thyristor: setThyristorView,
          smps: setSmpsView,
        };
        const chMap: Record<ActiveTrackId, (id: number) => void> = {
          bjt: setActiveChapterId,
          mosfet: setActiveMosfetChapterId,
          kirchhoff: setActiveKirchhoffChapterId,
          inductor: setActiveInductorChapterId,
          zener: setActiveZenerChapterId,
          motor: setActiveMotorChapterId,
          capacitor: setActiveCapChapterId,
          diode: setActiveDiodeChapterId,
          resistor: setActiveResistorChapterId,
          thyristor: setActiveThyristorChapterId,
          smps: setActiveSmpsChapterId,
        };
        const catMap: Record<ActiveTrackId, (id: string) => void> = {
          bjt: setActiveCatalogId,
          mosfet: setActiveMosfetCatalogId,
          kirchhoff: setActiveKirchhoffCatalogId,
          inductor: setActiveInductorCatalogId,
          zener: setActiveZenerCatalogId,
          motor: setActiveMotorCatalogId,
          capacitor: setActiveCapCatalogId,
          diode: setActiveDiodeCatalogId,
          resistor: setActiveResistorCatalogId,
          thyristor: setActiveThyristorCatalogId,
          smps: setActiveSmpsCatalogId,
        };
        viewMap[r.track](r.view);
        if (r.chapterId) chMap[r.track](r.chapterId);
        if (r.circuitId) catMap[r.track](r.circuitId);
      }
      setTeacherMode(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeView =
    track === 'mosfet' ? mosfetView : track === 'kirchhoff' ? kirchhoffView : track === 'inductor' ? inductorView : track === 'zener' ? zenerView : track === 'motor' ? motorView : track === 'capacitor' ? capacitorView : track === 'diode' ? diodeView : track === 'resistor' ? resistorView : track === 'thyristor' ? thyristorView : track === 'smps' ? smpsView : bjtView;
  const activeTrackChapterId =
    track === 'mosfet' ? activeMosfetChapterId : track === 'kirchhoff' ? activeKirchhoffChapterId : track === 'inductor' ? activeInductorChapterId : track === 'zener' ? activeZenerChapterId : track === 'motor' ? activeMotorChapterId : track === 'capacitor' ? activeCapChapterId : track === 'diode' ? activeDiodeChapterId : track === 'resistor' ? activeResistorChapterId : track === 'thyristor' ? activeThyristorChapterId : track === 'smps' ? activeSmpsChapterId : activeChapterId;
  const activeTrackCatalogId =
    track === 'mosfet' ? activeMosfetCatalogId : track === 'kirchhoff' ? activeKirchhoffCatalogId : track === 'inductor' ? activeInductorCatalogId : track === 'zener' ? activeZenerCatalogId : track === 'motor' ? activeMotorCatalogId : track === 'capacitor' ? activeCapCatalogId : track === 'diode' ? activeDiodeCatalogId : track === 'resistor' ? activeResistorCatalogId : track === 'thyristor' ? activeThyristorCatalogId : track === 'smps' ? activeSmpsCatalogId : activeCatalogId;

  useEffect(() => {
    if (skipHashSyncRef.current) {
      skipHashSyncRef.current = false;
      return;
    }
    const nextHash = buildHashRoute(section, track, openCase, faultCaseId, activeView, activeTrackChapterId, activeTrackCatalogId, machineId);
    const currentHash = window.location.hash || '#/';
    if (currentHash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, [section, track, openCase, faultCaseId, activeView, activeTrackChapterId, activeTrackCatalogId, machineId]);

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
    } else if (track === 'smps') {
      setSmpsView(nextView);
    } else {
      setBjtView(nextView);
    }
  };

  const handleEnterTrack = (target: ActiveTrackId) => {
    setSection('courses');
    setTrack(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeLesson = (target: ActiveTrackId, chapterId: number) => {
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
      smps: [setActiveSmpsChapterId, setActiveSmpsExampleId, setSmpsView],
    };
    const [setChapter, setExample, setView] = set[target];
    setChapter(chapterId);
    setExample(undefined);
    setView('chapters');
    if (target === 'smps') {
      setSmpsTabKey(chapterId === 3 ? 'topologies' : chapterId === 4 ? 'memo' : 'roles');
    }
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

  const canUseTeacherMode = inCases ? !!openCase : !inTroubleshooting && track !== 'home';

  const handleToggleTeacherMode = () => {
    if (!canUseTeacherMode) return;
    setTeacherMode((prev) => {
      const next = !prev;
      if (next && !inCases && activeView !== 'chapters') {
        setActiveView('chapters');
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
      : track === 'smps'
      ? 0
      : CATALOG_CIRCUITS.length;

  return (
    <div className="riso-page-shell min-h-screen flex flex-col transition-colors">
      <header className="riso-header-shell sticky top-0 z-30">
          {/* Row 1: Wordmark + Segmented 3-Tab Nav + Language / Search / Theme (responsive two-row stack on mobile) */}
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 flex flex-wrap md:flex-nowrap items-stretch justify-between gap-x-4">
            <button
              type="button"
              onClick={goTracks}
              className="py-2.5 flex flex-col justify-center text-start cursor-pointer shrink-0 whitespace-nowrap order-1"
            >
              <span className="font-extrabold text-[13px] sm:text-sm leading-[0.95] tracking-tight text-[#0078BF] dark:text-sky-300 uppercase">
                {tr(lang, 'LE LIVRE', 'الكتاب', 'THE LIVING')}
                <br />
                {tr(lang, 'VIVANT', 'الحيّ', 'BOOK')}
                <span className="text-[#00875A] dark:text-emerald-400">.</span>
              </span>
            </button>

            <nav
              className="order-3 md:order-2 w-full md:w-auto grid grid-cols-2 sm:grid-cols-5 md:flex md:items-stretch border-t md:border-t-0 border-[#0078BF]/35 dark:border-sky-400/30 min-w-0"
              aria-label={tr(lang, 'Navigation principale', 'التنقل الرئيسي', 'Primary navigation')}
            >
              {[
                {
                  num: '01',
                  label: tr(lang, 'Les filières', 'المسارات', 'Tracks'),
                  active: !inCases && !inTroubleshooting && !inMachines && track !== 'smps',
                  onClick: goTracks,
                },
                {
                  num: '02',
                  label: tr(lang, 'Les cas pratiques', 'الحالات التطبيقية', 'Practical cases'),
                  active: inCases,
                  onClick: goCases,
                },
                {
                  num: '03',
                  label: tr(lang, 'Dépannage', 'تشخيص الأعطال', 'Troubleshooting'),
                  active: inTroubleshooting,
                  onClick: () => goTroubleshooting(),
                },
                {
                  num: '04',
                  label: tr(lang, 'Machines réelles', 'الآلات الحقيقية', 'Real machines'),
                  active: inMachines,
                  onClick: () => goMachines(),
                },
                {
                  num: '05',
                  label: tr(lang, 'Notions avancées', 'مفاهيم متقدّمة', 'Advanced concepts'),
                  active: !inCases && !inTroubleshooting && !inMachines && track === 'smps',
                  onClick: () => handleEnterTrack('smps'),
                },
              ].map((tab, idx) => (
                <button
                  key={tab.num}
                  type="button"
                  onClick={tab.onClick}
                  className={`${idx === 4 ? 'col-span-2 sm:col-span-1' : ''} ${idx > 0 ? 'sm:border-s' : 'md:border-s'} ${idx % 2 === 1 ? 'border-s' : ''} ${idx >= 2 ? 'border-t sm:border-t-0' : ''} border-[#0078BF]/45 dark:border-sky-400/35 px-2.5 sm:px-3.5 py-2 min-h-[44px] text-start flex flex-col justify-center cursor-pointer transition-colors ${
                    tab.active
                      ? 'bg-[#0078BF] dark:bg-sky-500 text-[#FAF8F2] dark:text-slate-950'
                      : 'text-[#0078BF] dark:text-sky-200 hover:bg-[#0078BF]/8 dark:hover:bg-sky-400/10'
                  }`}
                >
                  <span
                    className={`font-mono-num text-[9px] font-bold leading-none ${
                      tab.active ? 'text-[#FAF8F2]/85 dark:text-slate-950/80' : 'text-[#00875A] dark:text-emerald-400'
                    }`}
                  >
                    {tab.num}
                  </span>
                  <span className="mt-1 text-[11px] sm:text-xs font-bold leading-tight truncate">{tab.label}</span>
                </button>
              ))}
            </nav>

            <div className="order-2 md:order-3 flex items-center gap-2 shrink-0 py-2 md:py-0">
              <div
                className="flex items-center gap-2 font-mono-num text-xs font-bold"
                role="group"
                aria-label={tr(lang, 'Langue', 'اللغة', 'Language')}
              >
                {(
                  [
                    { id: 'fr', label: 'FR' },
                    { id: 'en', label: 'EN' },
                    { id: 'ar', label: 'AR' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLang(item.id)}
                    className={`py-1 cursor-pointer transition-colors whitespace-nowrap border-b-2 ${
                      lang === item.id
                        ? 'border-[#00875A] dark:border-emerald-400 text-[#00875A] dark:text-emerald-400'
                        : 'border-transparent text-[#0078BF] dark:text-sky-200 hover:text-[#00875A] dark:hover:text-emerald-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 px-2 py-1.5 border border-[#0078BF]/50 dark:border-sky-400/50 text-[#0078BF] dark:text-sky-200 hover:bg-[#0078BF]/10 dark:hover:bg-sky-400/15 cursor-pointer transition-colors text-[11px] font-mono-num font-bold"
                aria-label={tr(lang, 'Recherche rapide (Ctrl+K)', 'بحث سريع (Ctrl+K)', 'Quick search (Ctrl+K)')}
                title={tr(lang, 'Recherche rapide (Ctrl+K)', 'بحث سريع (Ctrl+K)', 'Quick search (Ctrl+K)')}
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline" dir="ltr">Ctrl+K</span>
              </button>

              <button
                type="button"
                onClick={() => setDark((d) => !d)}
                className="p-1.5 border border-[#0078BF]/50 dark:border-sky-400/50 text-[#0078BF] dark:text-sky-200 hover:bg-[#0078BF]/10 dark:hover:bg-sky-400/15 cursor-pointer transition-colors"
                aria-label={tr(lang, 'Changer le thème', 'تبديل المظهر', 'Toggle theme')}
                title={dark ? tr(lang, 'Mode clair', 'الوضع الفاتح', 'Light mode') : tr(lang, 'Mode sombre', 'الوضع الداكن', 'Dark mode')}
              >
                {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Row 2: Track Strip + Teacher Mode (only when inside a lesson/open case) */}
          <div className="border-t border-b-[1.5px] border-[#0078BF] dark:border-sky-400/50">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 py-1.5 flex items-center justify-between gap-4 text-[10px] sm:text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#0078BF] dark:text-sky-300">
              <span className="whitespace-nowrap shrink-0 truncate max-w-[320px]">
                {inTroubleshooting
                  ? tr(lang, 'DÉPANNAGE · SONDE DMM INTERACTIVE', 'تشخيص الأعطال · مسبار DMM', 'TROUBLESHOOTING · LIVE DMM PROBE')
                  : inCases
                  ? tr(lang, 'CAS PRATIQUES · CARTES RÉELLES', 'حالات تطبيقية · بطاقات حقيقية', 'PRACTICAL CASES · REAL BOARDS')
                  : track === 'home'
                  ? tr(lang, 'ÉLECTRONIQUE INTERACTIVE', 'الإلكترونيات التفاعلية', 'INTERACTIVE ELECTRONICS')
                  : `${tr(lang, 'FILIÈRE', 'مسار', 'TRACK')} · ${TRACK_META_LABELS[track][lang]}`}
              </span>

              <div className="hidden lg:flex items-center gap-1.5 overflow-x-auto">
                {(
                  [
                    { id: 'resistor', label: tr(lang, 'RÉSISTANCES', 'المقاومات', 'RESISTORS') },
                    { id: 'kirchhoff', label: 'KIRCHHOFF' },
                    { id: 'capacitor', label: tr(lang, 'CONDENSATEURS', 'المكثّفات', 'CAPACITORS') },
                    { id: 'inductor', label: tr(lang, 'BOBINES', 'الوشائع', 'INDUCTORS') },
                    { id: 'diode', label: tr(lang, 'DIODES', 'الدايودات', 'DIODES') },
                    { id: 'zener', label: 'ZENER' },
                    { id: 'motor', label: tr(lang, 'MOTEURS', 'المحركات', 'MOTORS') },
                    { id: 'bjt', label: 'BJT' },
                    { id: 'mosfet', label: 'MOSFET' },
                    { id: 'thyristor', label: tr(lang, 'THYRISTORS', 'الثايرستورات', 'THYRISTORS') },
                    { id: 'smps', label: tr(lang, 'NOTIONS AVANCÉES', 'مفاهيم متقدّمة', 'ADVANCED') },
                  ] as const
                ).map((item, idx) => (
                  <Fragment key={item.id}>
                    {idx > 0 && <span className="opacity-45">—</span>}
                    <button
                      type="button"
                      onClick={() => handleEnterTrack(item.id)}
                      className={`cursor-pointer whitespace-nowrap transition-colors ${
                        track === item.id && !inCases && !inTroubleshooting && !inMachines
                          ? 'text-[#00875A] dark:text-emerald-400 underline underline-offset-4'
                          : 'hover:text-[#00875A] dark:hover:text-emerald-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  </Fragment>
                ))}
              </div>

              {canUseTeacherMode ? (
                <button
                  type="button"
                  onClick={handleToggleTeacherMode}
                  className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    teacherMode
                      ? 'text-[#00875A] dark:text-emerald-400'
                      : 'hover:text-[#00875A] dark:hover:text-emerald-400'
                  }`}
                >
                  {teacherMode
                    ? tr(lang, 'QUITTER ENSEIGNANT', 'إنهاء وضع المعلّم', 'EXIT TEACHER')
                    : tr(lang, 'MODE ENSEIGNANT', 'وضع المعلّم', 'TEACHER MODE')}
                </button>
              ) : (
                <span className="hidden sm:inline whitespace-nowrap shrink-0 opacity-60">FR / EN / AR</span>
              )}
            </div>
          </div>
        </header>

      {/* Main Content */}
      <main className="flex-1 w-full mx-auto px-4 sm:px-8 lg:px-10 max-w-[1440px] py-5">
        {inMachines ? (
          <RealMachinesView lang={lang} muted={muted} initialMachineId={machineId} onSelectMachine={setMachineId} />
        ) : inTroubleshooting ? (
          <TroubleshootingView key={faultCaseId ?? 'default'} lang={lang} initialCaseId={faultCaseId} />
        ) : inCases ? (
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
        {track !== 'home' && track !== 'smps' && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#0078BF]/35 dark:border-sky-400/30 pb-3">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={tr(lang, 'Vues de la filière', 'أقسام المسار', 'Track views')}>
              {[
                {
                  id: 'chapters',
                  label: tr(lang, 'Chapitres', 'الفصول', 'Chapters'),
                  active: activeView === 'chapters',
                  onClick: () => setActiveView('chapters'),
                },
                {
                  id: 'catalog',
                  label: tr(lang, `Catalogue (${currentCatalogCount})`, `دليل الدارات (${currentCatalogCount})`, `Catalog (${currentCatalogCount})`),
                  active: activeView === 'catalog' || activeView === 'catalog-sim',
                  onClick: () => {
                    setTeacherMode(false);
                    setActiveView('catalog');
                  },
                },
                {
                  id: 'tools',
                  label: tr(lang, 'Testeur & Outils', 'أدوات المختبر', 'Tester & Tools'),
                  active: activeView === 'tools',
                  onClick: () => {
                    setTeacherMode(false);
                    setActiveView('tools');
                  },
                },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.active}
                  onClick={item.onClick}
                  className={`px-3 py-1.5 border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    item.active
                      ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:border-sky-400 dark:text-slate-950'
                      : 'border-[#0078BF]/35 dark:border-sky-400/30 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200 hover:border-[#0078BF]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={goTracks}
              className="text-xs font-semibold text-[#0078BF] dark:text-sky-300 hover:underline cursor-pointer whitespace-nowrap"
            >
              {tr(lang, '← Toutes les filières', '← كل المسارات', '← All tracks')}
            </button>
          </div>
        )}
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
            smpsChapterCount={SMPS_GUIDE_CHAPTERS.length}
            smpsCatalogCount={0}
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
              smps: SMPS_GUIDE_CHAPTERS,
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

        {track === 'smps' && (
          <SmpsGuideWorkspace key={smpsTabKey} lang={lang} initialTab={smpsTabKey} />
        )}
        </>
        )}
      </main>

      {/* Riso Footer (hidden on Swiss Riso Home which includes its own colophon) */}
      {!(track === 'home' && !inCases && !inTroubleshooting && !inMachines) && (
      <footer className="border-t-[1.5px] border-[#0078BF]/50 dark:border-sky-400/40 bg-white/60 dark:bg-[#0b1827]/70 py-4 text-xs text-[#005892] dark:text-sky-200/85">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            {inMachines
              ? tr(
                  lang,
                  'Le Livre Vivant · Machines réelles — 5 appareils interactifs avec coupes animées, cartes PCB 3D et principes de fonctionnement',
                  'الكتاب الحيّ · الآلات الحقيقية — 5 أجهزة تفاعلية مع مقاطع متحركة ولوحات PCB ثلاثية الأبعاد ومبادئ التشغيل',
                  'The Living Book · Real machines — 5 interactive appliances with live cutaways, 3D PCBs and operating principles'
                )
              : inTroubleshooting
              ? tr(
                  lang,
                  'Le Livre Vivant · Laboratoire de dépannage avec sonde multimètre DMM interactive',
                  'الكتاب الحيّ · مختبر تشخيص الأعطال مع مسبار DMM التفاعلي',
                  'The Living Book · Troubleshooting lab with live DMM probe'
                )
              : inCases
              ? tr(
                  lang,
                  'Le Livre Vivant · 15 cas pratiques sur cartes réelles étudiées de bout en bout',
                  'الكتاب الحيّ · 15 حالة تطبيقية على بطاقات حقيقية',
                  'The Living Book · 15 real-board practical cases studied end to end'
                )
              : track === 'mosfet'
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
              : track === 'smps'
              ? tr(
                  lang,
                  'Aide-mémoire SMPS : 12 rôles vivants (NTC, X2, Bleeder, Bulk, Gate, Pull-Down, Shunt, Snubbers, Low-ESR, VCC, TL431/PC817), topologies Buck/Boost/Buck-Boost/Flyback & dépannage réel',
                  'مذكرة SMPS العملية: 12 دوراً حياً، طوبولوجيات Buck و Boost و Buck-Boost و Flyback، وتشخيص الأعطال الواقعية',
                  'SMPS Bench Reference: 12 live roles (NTC, X2, Bleeder, Bulk, Gate, Pull-Down, Shunt, Snubbers, Low-ESR, VCC, TL431/PC817), Buck/Boost/Buck-Boost/Flyback topologies & real fault tree'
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
              : track === 'smps'
              ? tr(
                  lang,
                  '12 rôles interactifs · 4 topologies animées · 6 arbres de pannes',
                  '12 دوراً تفاعلياً · 4 طوبولوجيات متحركة · 6 أشجار أعطال',
                  '12 live roles · 4 animated topologies · 6 fault guides'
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
      )}

      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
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
          smps: SMPS_GUIDE_CHAPTERS,
        }}
        trackCatalogs={{
          resistor: RESISTOR_CATALOG,
          kirchhoff: KIRCHHOFF_CATALOG,
          capacitor: CAP_CATALOG,
          inductor: INDUCTOR_CATALOG,
          diode: DIODE_CATALOG,
          zener: ZENER_CATALOG,
          motor: MOTOR_CATALOG,
          bjt: CATALOG_CIRCUITS,
          mosfet: MOSFET_CATALOG,
          thyristor: THYRISTOR_CATALOG,
          smps: [],
        }}
        onSelectTrack={(id) => handleEnterTrack(id)}
        onSelectChapter={(id, chId) => handleResumeLesson(id, chId)}
        onSelectCircuit={(id, circuitId) => {
          setSection('courses');
          setTrack(id);
          if (id === 'bjt') handleLaunchBjtCatalogSim(circuitId);
          else if (id === 'mosfet') handleLaunchMosfetCatalogSim(circuitId);
          else if (id === 'kirchhoff') handleLaunchKirchhoffCatalogSim(circuitId);
          else if (id === 'inductor') handleLaunchInductorCatalogSim(circuitId);
          else if (id === 'zener') handleLaunchZenerCatalogSim(circuitId);
          else if (id === 'motor') handleLaunchMotorCatalogSim(circuitId);
          else if (id === 'capacitor') handleLaunchCapCatalogSim(circuitId);
          else if (id === 'diode') handleLaunchDiodeCatalogSim(circuitId);
          else if (id === 'resistor') handleLaunchResistorCatalogSim(circuitId);
          else if (id === 'thyristor') handleLaunchThyristorCatalogSim(circuitId);
        }}
        onOpenTools={(id) => {
          setTeacherMode(false);
          setSection('courses');
          setTrack(id);
          if (id === 'bjt') setBjtView('tools');
          else if (id === 'mosfet') setMosfetView('tools');
          else if (id === 'kirchhoff') setKirchhoffView('tools');
          else if (id === 'inductor') setInductorView('tools');
          else if (id === 'zener') setZenerView('tools');
          else if (id === 'motor') setMotorView('tools');
          else if (id === 'capacitor') setCapacitorView('tools');
          else if (id === 'diode') setDiodeView('tools');
          else if (id === 'resistor') setResistorView('tools');
          else if (id === 'thyristor') setThyristorView('tools');
          else if (id === 'smps') setSmpsTabKey('memo');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCase={(id) => {
          setOpenCase(id);
          setSection('cases');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenTroubleshooting={(caseId) => goTroubleshooting(caseId)}
        onOpenMachines={(id) => goMachines(id)}
      />
    </div>
  );
}
