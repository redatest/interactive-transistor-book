import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, CircuitBoard, Cog, CornerDownLeft, FlaskConical, Search, Wrench, X } from 'lucide-react';
import { ChapterDef, CatalogCircuit, Lang, tr } from '../types';
import { PRACTICAL_CASES, PracticalCaseId } from '../data/practicalCases';
import { FAULT_CASES } from '../data/troubleshootingCases';
import { REAL_MACHINES, RealMachineId } from '../data/realMachines';
import { HomeTrackId } from './home/homeData';

export interface QuickSearchProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  trackChapters: Record<HomeTrackId, ChapterDef[]>;
  trackCatalogs: Record<HomeTrackId, CatalogCircuit[]>;
  onSelectTrack: (track: HomeTrackId) => void;
  onSelectChapter: (track: HomeTrackId, chapterId: number) => void;
  onSelectCircuit: (track: HomeTrackId, circuitId: string) => void;
  onOpenTools: (track: HomeTrackId) => void;
  onOpenCase: (id: PracticalCaseId) => void;
  onOpenTroubleshooting: (caseId?: string) => void;
  onOpenMachines: (id?: RealMachineId) => void;
}

type SearchItem = {
  key: string;
  kind: 'track' | 'chapter' | 'catalog' | 'case' | 'fault' | 'machine' | 'tool';
  title: string;
  subtitle: string;
  haystack: string;
  action: () => void;
};

const TRACK_LABELS: Record<HomeTrackId, { fr: string; ar: string; en: string }> = {
  resistor: { fr: 'Résistances', ar: 'المقاومات', en: 'Resistors' },
  kirchhoff: { fr: 'Mailles, Nœuds & Thévenin', ar: 'كيرشوف وثيفينين', en: 'Kirchhoff & Thévenin' },
  capacitor: { fr: 'Condensateurs', ar: 'المكثّفات', en: 'Capacitors' },
  inductor: { fr: 'Bobines', ar: 'الوشائع', en: 'Inductors' },
  diode: { fr: 'Diodes', ar: 'الدايودات', en: 'Diodes' },
  zener: { fr: 'Diodes Zener', ar: 'دايود زينر', en: 'Zener Diodes' },
  motor: { fr: 'Moteurs', ar: 'المحرّكات', en: 'Motors' },
  bjt: { fr: 'Transistors BJT', ar: 'ترانزستورات BJT', en: 'BJT Transistors' },
  mosfet: { fr: 'Transistors MOSFET', ar: 'ترانزستورات MOSFET', en: 'MOSFET Transistors' },
  thyristor: { fr: 'Thyristors & Triacs', ar: 'الثايرستور والترياك', en: 'Thyristors & Triacs' },
  smps: { fr: 'Notions avancées · SMPS & Topologies', ar: 'مفاهيم متقدّمة · SMPS والطوبولوجيات', en: 'Advanced concepts · SMPS & Topologies' },
};

export const QuickSearchModal: React.FC<QuickSearchProps> = ({
  open,
  onClose,
  lang,
  trackChapters,
  trackCatalogs,
  onSelectTrack,
  onSelectChapter,
  onSelectCircuit,
  onOpenTools,
  onOpenCase,
  onOpenTroubleshooting,
  onOpenMachines,
}) => {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | SearchItem['kind']>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const items = useMemo<SearchItem[]>(() => {
    const out: SearchItem[] = [];
    const trackIds = Object.keys(trackChapters) as HomeTrackId[];

    // Tracks & tools
    for (const id of trackIds) {
      const lbl = TRACK_LABELS[id];
      out.push({
        key: `tr-${id}`,
        kind: 'track',
        title: lbl[lang],
        subtitle: tr(lang, `Filière · ${trackChapters[id].length} chapitres`, `مسار · ${trackChapters[id].length} فصول`, `Track · ${trackChapters[id].length} chapters`),
        haystack: `${lbl.fr} ${lbl.en} ${lbl.ar} ${id}`.toLowerCase(),
        action: () => onSelectTrack(id),
      });
      out.push({
        key: `tool-${id}`,
        kind: 'tool',
        title: `${lbl[lang]} — ${tr(lang, 'Testeur & Outils', 'أدوات المختبر', 'Tester & Tools')}`,
        subtitle: tr(lang, 'Calculateurs & banc de test', 'حاسبات ومنصة اختبار', 'Calculators & test bench'),
        haystack: `outil tool testeur calculator ${lbl.fr} ${lbl.en} ${lbl.ar}`.toLowerCase(),
        action: () => onOpenTools(id),
      });
    }

    // Real machines
    for (const m of REAL_MACHINES) {
      out.push({
        key: `machine-${m.id}`,
        kind: 'machine',
        title: m.title[lang],
        subtitle: `${tr(lang, 'Machines réelles', 'الآلات الحقيقية', 'Real machines')} · ${m.powerSpec}`,
        haystack: `machine reelle appareil principe fonctionnement ${m.id} ${m.title.fr} ${m.title.en} ${m.title.ar} ${m.subtitle.fr} ${m.tags.join(' ')}`.toLowerCase(),
        action: () => onOpenMachines(m.id),
      });
    }

    // Troubleshooting faults
    for (const fc of FAULT_CASES) {
      out.push({
        key: `fault-${fc.id}`,
        kind: 'fault',
        title: fc.title[lang],
        subtitle: `${tr(lang, 'Dépannage', 'تشخيص الأعطال', 'Troubleshooting')} · ${fc.difficulty[lang]}`,
        haystack: `panne fault depannage diagnostic dmm ${fc.title.fr} ${fc.title.en} ${fc.title.ar} ${fc.symptom.fr} ${fc.tag}`.toLowerCase(),
        action: () => onOpenTroubleshooting(fc.id),
      });
    }

    // Practical cases
    for (const pc of PRACTICAL_CASES) {
      out.push({
        key: `case-${pc.id}`,
        kind: 'case',
        title: pc.title[lang],
        subtitle: `${tr(lang, 'Cas pratique', 'حالة تطبيقية', 'Practical case')} · ${pc.tags.slice(0, 3).join(' / ')}`,
        haystack: `${pc.title.fr} ${pc.title.en} ${pc.title.ar} ${pc.tags.join(' ')} ${pc.subtitle.fr} ${pc.subtitle.en}`.toLowerCase(),
        action: () => onOpenCase(pc.id),
      });
    }

    // Chapters
    for (const id of trackIds) {
      const lbl = TRACK_LABELS[id][lang];
      for (const ch of trackChapters[id]) {
        out.push({
          key: `ch-${id}-${ch.id}`,
          kind: 'chapter',
          title: ch.title[lang],
          subtitle: `${lbl} · ${tr(lang, 'Ch.', 'ف.', 'Ch.')} ${ch.id}${ch.formula ? ` · ${ch.formula}` : ''}`,
          haystack: `${ch.title.fr} ${ch.title.en} ${ch.title.ar} ${ch.formula} ${ch.slug} ${lbl}`.toLowerCase(),
          action: () => onSelectChapter(id, ch.id),
        });
      }
    }

    // Catalog circuits
    for (const id of trackIds) {
      const lbl = TRACK_LABELS[id][lang];
      for (const c of trackCatalogs[id]) {
        out.push({
          key: `cat-${id}-${c.id}`,
          kind: 'catalog',
          title: c.titleBi[lang] || c.title,
          subtitle: `${lbl} · ${tr(lang, 'Catalogue', 'دليل الدارات', 'Catalog')} · ${c.supply}`,
          haystack: `${c.title} ${c.titleBi.fr} ${c.titleBi.en} ${c.titleBi.ar} ${c.parts.join(' ')} ${c.category} ${lbl}`.toLowerCase(),
          action: () => onSelectCircuit(id, c.id),
        });
      }
    }

    return out;
  }, [lang, trackChapters, trackCatalogs, onSelectTrack, onSelectChapter, onSelectCircuit, onOpenTools, onOpenCase, onOpenTroubleshooting, onOpenMachines]);

  const queryMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const terms = q.split(/\s+/).filter(Boolean);
    return items.filter((it) => terms.every((term) => it.haystack.includes(term)));
  }, [items, query]);

  const countsByKind = useMemo(() => {
    const counts: Record<'all' | SearchItem['kind'], number> = {
      all: queryMatches.length,
      track: 0,
      chapter: 0,
      catalog: 0,
      case: 0,
      fault: 0,
      machine: 0,
      tool: 0,
    };
    for (const it of queryMatches) counts[it.kind] += 1;
    return counts;
  }, [queryMatches]);

  const filteredMatches = useMemo(
    () => (kindFilter === 'all' ? queryMatches : queryMatches.filter((it) => it.kind === kindFilter)),
    [queryMatches, kindFilter]
  );

  const results = useMemo(
    () => filteredMatches.slice(0, query.trim() || kindFilter !== 'all' ? 30 : 14),
    [filteredMatches, query, kindFilter]
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setKindFilter('all');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, kindFilter]);

  useEffect(() => {
    itemRefs.current[activeIdx]?.scrollIntoView({ block: 'nearest' });
  }, [activeIdx]);

  if (!open) return null;

  const iconFor = (kind: SearchItem['kind']) => {
    switch (kind) {
      case 'chapter':
        return <BookOpen className="w-4 h-4 text-[#0078BF] dark:text-sky-400 shrink-0" />;
      case 'case':
        return <FlaskConical className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0" />;
      case 'fault':
        return <Wrench className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />;
      case 'machine':
        return <Cog className="w-4 h-4 text-[#0078BF] dark:text-sky-400 shrink-0" />;
      default:
        return <CircuitBoard className="w-4 h-4 text-[#00875A] dark:text-emerald-400 shrink-0" />;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      results[activeIdx].action();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-slate-950/45 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={tr(lang, 'Recherche rapide', 'بحث سريع', 'Quick search')}
    >
      <div
        className="w-full max-w-2xl border-[1.5px] border-[#0078BF] dark:border-sky-400 bg-[#FAF8F2] dark:bg-[#0d1b2c] shadow-[6px_6px_0_#00875A] dark:shadow-[6px_6px_0_#34d399] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#0078BF]/40 dark:border-sky-400/35 bg-white dark:bg-[#091524]">
          <Search className="w-4 h-4 text-[#0078BF] dark:text-sky-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr(
              lang,
              'Rechercher un cours, circuit, formule, panne, cas pratique…',
              'ابحث عن درس أو دارة أو صيغة أو عطل أو حالة تطبيقية…',
              'Search chapters, circuits, formulas, faults, practical cases…'
            )}
            className="flex-1 bg-transparent border-0 outline-none focus:outline-none text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={tr(lang, 'Effacer', 'مسح', 'Clear')}
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer text-[11px] font-mono-num"
            >
              {tr(lang, 'Effacer', 'مسح', 'Clear')}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={tr(lang, 'Fermer', 'إغلاق', 'Close')}
            className="p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Kind Filter Tabs */}
        <div className="flex items-center gap-1 px-3 py-2 border-b border-[#0078BF]/25 dark:border-sky-400/25 bg-[#FAF8F2] dark:bg-[#0b1726] overflow-x-auto">
          {(
            [
              { id: 'all', label: tr(lang, 'Tous', 'الكل', 'All') },
              { id: 'track', label: tr(lang, 'Filières', 'المسارات', 'Tracks') },
              { id: 'chapter', label: tr(lang, 'Chapitres', 'الفصول', 'Chapters') },
              { id: 'catalog', label: tr(lang, 'Circuits', 'الدارات', 'Circuits') },
              { id: 'case', label: tr(lang, 'Cas pratiques', 'الحالات', 'Cases') },
              { id: 'fault', label: tr(lang, 'Dépannage', 'الأعطال', 'Faults') },
              { id: 'machine', label: tr(lang, 'Machines', 'الآلات', 'Machines') },
              { id: 'tool', label: tr(lang, 'Outils', 'الأدوات', 'Tools') },
            ] as const
          ).map((tab) => {
            const active = kindFilter === tab.id;
            const count = countsByKind[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setKindFilter(tab.id)}
                className={`px-2 py-1 text-[11px] font-bold whitespace-nowrap border transition-colors cursor-pointer flex items-center gap-1 shrink-0 ${
                  active
                    ? 'border-[#0078BF] bg-[#0078BF] text-[#FAF8F2] dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-transparent text-[#005892] dark:text-sky-200 hover:border-[#0078BF]/40 dark:hover:border-sky-400/35'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`font-mono-num text-[10px] ${active ? 'opacity-85' : 'text-[#00875A] dark:text-emerald-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="max-h-[54vh] overflow-y-auto divide-y divide-slate-200/70 dark:divide-slate-800">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {tr(lang, 'Aucun résultat trouvé.', 'لا توجد نتائج مطابقة.', 'No matching results.')}
            </div>
          ) : (
            results.map((it, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={it.key}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    it.action();
                    onClose();
                  }}
                  className={`w-full px-4 py-2.5 flex items-center gap-3 text-start cursor-pointer transition-colors ${
                    active ? 'bg-[#0078BF]/12 dark:bg-sky-400/15' : 'bg-transparent hover:bg-[#0078BF]/6'
                  }`}
                >
                  {iconFor(it.kind)}
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{it.title}</div>
                    <div className="text-[11px] font-mono-num text-slate-600 dark:text-slate-300 truncate">{it.subtitle}</div>
                  </div>
                  {active && <CornerDownLeft className="w-3.5 h-3.5 text-[#0078BF] dark:text-sky-400 shrink-0" />}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#0078BF]/25 dark:border-sky-400/25 flex items-center justify-between gap-3 text-[10px] font-mono-num text-slate-500 dark:text-slate-400">
          <span>↑↓ {tr(lang, 'Naviguer', 'التنقل', 'Navigate')} · ↵ {tr(lang, 'Ouvrir', 'فتح', 'Open')}</span>
          <span>
            {filteredMatches.length > results.length
              ? `${results.length} / ${filteredMatches.length}`
              : `${filteredMatches.length}`}{' '}
            {tr(lang, 'résultat(s)', 'نتيجة', 'result(s)')} · Esc {tr(lang, 'Fermer', 'إغلاق', 'Close')}
          </span>
        </div>
      </div>
    </div>
  );
};
