import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, Wrench, XCircle } from 'lucide-react';
import { Lang, tr } from '../types';
import { FAULT_CASES } from '../data/troubleshootingCases';
import { PcbFrame } from './pcb/PcbEngine';

const SOLVED_KEY = 'troubleshooting-solved-v1';
function readSolved(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(SOLVED_KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface Props {
  lang: Lang;
  initialCaseId?: string;
}

export const TroubleshootingView: React.FC<Props> = ({ lang, initialCaseId }) => {
  const [activeId, setActiveId] = useState<string>(() =>
    FAULT_CASES.some((c) => c.id === initialCaseId) ? (initialCaseId as string) : FAULT_CASES[0].id
  );
  const [filter, setFilter] = useState<'all' | 'smps-tx' | 'power' | 'general'>('all');
  const [solvedIds, setSolvedIds] = useState<string[]>(() => readSolved());
  const [choice, setChoice] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showFixed, setShowFixed] = useState(false);

  const filterCases = (next: 'all' | 'smps-tx' | 'power' | 'general') => {
    if (next === 'smps-tx') return FAULT_CASES.filter((c) => c.category === 'smps-tx');
    if (next === 'power') return FAULT_CASES.filter((c) => c.category === 'power');
    if (next === 'general') return FAULT_CASES.filter((c) => !c.category || c.category === 'general');
    return FAULT_CASES;
  };

  const visibleCases = useMemo(() => filterCases(filter), [filter]);

  const current = useMemo(
    () => FAULT_CASES.find((c) => c.id === activeId) ?? FAULT_CASES[0],
    [activeId]
  );

  const selectCase = (id: string) => {
    setActiveId(id);
    setChoice(null);
    setShowHint(false);
    setShowFixed(false);
  };

  const handleFilter = (next: 'all' | 'smps-tx' | 'power' | 'general') => {
    setFilter(next);
    const list = filterCases(next);
    if (list.length > 0 && !list.some((c) => c.id === activeId)) {
      selectCase(list[0].id);
    }
  };

  const handleAnswer = (idx: number) => {
    setChoice(idx);
    if (idx === current.correctIndex) {
      setShowFixed(true);
      setSolvedIds((prev) => {
        if (prev.includes(current.id)) return prev;
        const next = [...prev, current.id];
        try {
          localStorage.setItem(SOLVED_KEY, JSON.stringify(next));
        } catch {
          /* stockage indisponible */
        }
        return next;
      });
    }
  };

  const isCorrect = choice === current.correctIndex;
  const resetProgress = () => {
    setSolvedIds([]);
    try {
      localStorage.removeItem(SOLVED_KEY);
    } catch {
      /* stockage indisponible */
    }
    setChoice(null);
    setShowHint(false);
    setShowFixed(false);
  };

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      {/* Header */}
      <section className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-[#0078BF] dark:border-sky-400/60 pb-4">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
            <Wrench className="w-3.5 h-3.5" />
            {tr(lang, 'Laboratoire de dépannage', 'مختبر تشخيص الأعطال', 'Troubleshooting Lab')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0078BF] dark:text-sky-100">
            {tr(lang, 'Trouver la panne sur la carte', 'اكتشف العطل على البطاقة', 'Find the fault on the board')}
          </h1>
          <p className="text-sm text-[#005892] dark:text-sky-100/85 max-w-2xl">
            {tr(
              lang,
              'Utilisez la sonde multimètre DMM directement sur les pistes et points de mesure pour identifier le composant défectueux.',
              'استخدم مسبار DMM مباشرةً على المسارات ونقاط القياس لتحديد المكوّن المعطل.',
              'Use the live DMM probe directly on traces and test points to pinpoint the defective component.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono-num">
          <span className="font-bold text-[#004e82] dark:text-sky-200 tabular-nums">
            {solvedIds.length}/{FAULT_CASES.length} {tr(lang, 'résolus', 'محلولة', 'solved')}
          </span>
          {solvedIds.length > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#0078BF]/50 dark:border-sky-400/50 text-[#0078BF] dark:text-sky-200 hover:bg-[#0078BF]/10 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              {tr(lang, 'Réinitialiser', 'إعادة', 'Reset')}
            </button>
          )}
        </div>
      </section>

      {/* Category filter */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num">
        {(
          [
            { id: 'all', label: tr(lang, 'Tous', 'الكل', 'All'), count: FAULT_CASES.length },
            { id: 'smps-tx', label: tr(lang, 'Transformateurs SMPS', 'محوّلات SMPS', 'SMPS Transformers'), count: filterCases('smps-tx').length },
            { id: 'power', label: tr(lang, 'Alimentation & Puissance', 'التغذية والقدرة', 'Power & Supplies'), count: filterCases('power').length },
            { id: 'general', label: tr(lang, 'Autres pannes', 'أعطال أخرى', 'Other faults'), count: filterCases('general').length },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilter(tab.id)}
              className={`px-3 py-1.5 border font-semibold transition-colors cursor-pointer ${
                active
                  ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:border-sky-400 dark:text-slate-950'
                  : 'border-[#0078BF]/40 dark:border-sky-400/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200 hover:border-[#0078BF]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>

      {/* Selector strip */}
      <div
        className={`grid grid-cols-2 sm:grid-cols-3 ${
          filter === 'power' || filter === 'general' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
        } gap-2.5`}
      >
        {visibleCases.map((fc) => {
          const idx = FAULT_CASES.findIndex((c) => c.id === fc.id);
          const active = fc.id === current.id;
          const solved = solvedIds.includes(fc.id);
          return (
            <button
              key={fc.id}
              type="button"
              onClick={() => selectCase(fc.id)}
              className={`text-start p-3 border transition-colors cursor-pointer flex flex-col gap-1 ${
                active
                  ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:border-sky-400 dark:text-slate-950'
                  : 'border-[#0078BF]/40 dark:border-sky-400/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-100 hover:border-[#0078BF]'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono-num font-bold">
                <span>
                  {String(idx + 1).padStart(2, '0')}
                  {fc.category === 'smps-tx' && (
                    <span className={active ? 'opacity-90' : 'text-[#00875A] dark:text-emerald-400'}> · SMPS</span>
                  )}
                  {fc.category === 'power' && (
                    <span className={active ? 'opacity-90' : 'text-[#0078BF] dark:text-sky-400'}> · PWR</span>
                  )}
                </span>
                {solved && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-white dark:text-slate-950' : 'text-[#00875A] dark:text-emerald-400'}`} />}
              </div>
              <div className="text-xs font-bold leading-snug line-clamp-2">{fc.title[lang]}</div>
              <div className={`text-[10px] ${active ? 'opacity-85' : 'text-slate-500 dark:text-slate-400'}`}>{fc.difficulty[lang]}</div>
            </button>
          );
        })}
      </div>

      {/* Main lab workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono-num font-bold text-[#004e82] dark:text-sky-200">
              {current.title[lang]} · {current.difficulty[lang]}
            </span>
            <button
              type="button"
              onClick={() => setShowFixed((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-xs font-semibold cursor-pointer ${
                showFixed
                  ? 'border-[#00875A] bg-[#00875A] text-white'
                  : 'border-[#0078BF]/50 dark:border-sky-400/50 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200 hover:bg-sky-50 dark:hover:bg-sky-900/30'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {showFixed
                ? tr(lang, 'Voir carte en panne', 'عرض البطاقة المعطلة', 'Show faulty board')
                : tr(lang, 'Comparer carte saine', 'مقارنة بالبطاقة السليمة', 'Compare healthy board')}
            </button>
          </div>
          <PcbFrame
            key={`${current.id}-${showFixed ? 'ok' : 'fault'}`}
            lang={lang}
            defaultProbe={true}
            umax={current.umax}
            tag={`${current.tag}${showFixed ? ' · OK' : ' · FAULT'}`}
            build={(b) => current.build(b, showFixed)}
          />
        </div>

        {/* Diagnosis panel */}
        <aside className="lg:col-span-4 riso-card riso-shadow-blue p-4 sm:p-5 flex flex-col gap-4">
          <div>
            <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              {tr(lang, 'Symptôme constaté', 'العَرض الملاحظ', 'Observed symptom')}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
              {current.symptom[lang]}
            </p>
          </div>

          <div className="border-t border-[#0078BF]/25 dark:border-sky-400/25 pt-3">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="text-xs font-semibold text-[#0078BF] dark:text-sky-300 hover:underline cursor-pointer"
            >
              {showHint
                ? tr(lang, 'Masquer l’indice', 'إخفاء التلميح', 'Hide hint')
                : tr(lang, 'Afficher un indice de mesure', 'عرض تلميح القياس', 'Show probing hint')}
            </button>
            {showHint && (
              <p className="mt-2 text-xs leading-relaxed bg-sky-50 dark:bg-sky-950/50 border border-[#0078BF]/30 dark:border-sky-400/30 p-2.5 text-slate-700 dark:text-sky-100">
                {current.hint[lang]}
              </p>
            )}
          </div>

          <div className="border-t border-[#0078BF]/25 dark:border-sky-400/25 pt-3 flex flex-col gap-2">
            <div className="text-sm font-bold text-[#004e82] dark:text-sky-100">{current.question[lang]}</div>
            {current.options.map((opt, idx) => {
              const selected = choice === idx;
              const right = idx === current.correctIndex;
              let cls = 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-[#0078BF]';
              if (choice !== null) {
                if (right) cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
                else if (selected) cls = 'border-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAnswer(idx)}
                  className={`text-start text-xs leading-snug p-2.5 border transition-colors cursor-pointer flex items-start gap-2 ${cls}`}
                >
                  <span className="font-mono-num font-bold shrink-0">{String.fromCharCode(65 + idx)}.</span>
                  <span>{opt[lang]}</span>
                </button>
              );
            })}
          </div>

          {choice !== null && (
            <div
              className={`p-3 border text-xs leading-relaxed flex flex-col gap-1.5 ${
                isCorrect
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100'
                  : 'border-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                {isCorrect ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                {isCorrect
                  ? tr(lang, 'Diagnostic correct ! Carte réparée.', 'تشخيص صحيح! تم إصلاح البطاقة.', 'Correct diagnosis! Board repaired.')
                  : tr(lang, 'Pas tout à fait — regardez la mesure DMM.', 'ليس تماماً — راجع قياس DMM.', 'Not quite — check the DMM probe reading.')}
              </div>
              <p>{current.explanation[lang]}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
