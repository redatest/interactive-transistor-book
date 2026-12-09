import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Droplets } from 'lucide-react';
import { RichText } from './RichText';
import { CatalogCircuit, Lang, tr } from '../types';
import { buildInductorReport, computeInductorSimulation, InductorSimParams } from '../utils/inductorPhysics';
import { buildInductorCatalogParams } from '../data/inductorCatalog';
import { InductorBench } from './InductorBench';
import { VoltageCalculationCard } from './VoltageCalculationCard';

interface Props {
  circuits: CatalogCircuit[];
  activeCircuitId: string;
  onSelectCircuit: (id: string) => void;
  onBackToCatalog: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
}

export const InductorCatalogLabView: React.FC<Props> = ({ circuits, activeCircuitId, onSelectCircuit, onBackToCatalog, lang, muted, onToggleMute }) => {
  const circuit = circuits.find((c) => c.id === activeCircuitId) ?? circuits[0];
  const [params, setParams] = useState<InductorSimParams>(() => buildInductorCatalogParams(circuit.id));
  useEffect(() => setParams(buildInductorCatalogParams(circuit.id)), [circuit.id]);
  const sim = useMemo(() => computeInductorSimulation(params), [params]);

  return (
    <div className="flex flex-col gap-6">
      <button
        type="button"
        onClick={onBackToCatalog}
        className="w-fit px-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800"
      >
        <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
        <span>{tr(lang, 'Retour au catalogue', 'العودة إلى الدليل', 'Back to catalog')}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 flex flex-col gap-2 max-h-[80vh] overflow-y-auto">
          {circuits.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCircuit(c.id)}
              className={`text-start p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                c.id === circuit.id ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-950/25' : 'border-stone-200 dark:border-stone-800 hover:border-stone-400 bg-white dark:bg-stone-900/70'
              }`}
            >
              <div className="font-mono-num text-violet-700 dark:text-violet-400">#{i + 1} · Ch. {c.page}</div>
              <div className="font-semibold text-stone-900 dark:text-stone-100 mt-0.5">{c.titleBi[lang]}</div>
            </button>
          ))}
        </aside>

        <section className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-5">
            <div className="text-xs font-mono-num text-violet-700 dark:text-violet-400">
              {circuit.transistors.join(' · ')} · {circuit.supply}
            </div>
            <h1 className="text-xl font-bold text-stone-900 dark:text-stone-50 mt-1">{circuit.titleBi[lang]}</h1>
            <div className="text-sm text-stone-700 dark:text-stone-300 mt-2 leading-relaxed">
              <RichText text={circuit.concept[lang]} />
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {circuit.parts.map((p) => (
                <span key={p} className="px-2 py-0.5 rounded border text-[11px] font-mono-num bg-violet-100 dark:bg-violet-900/50 text-violet-900 dark:text-violet-200 border-violet-200 dark:border-violet-800">
                  {p}
                </span>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-violet-50/70 dark:bg-violet-950/25 border border-violet-200 dark:border-violet-900/50 p-3">
              <div className="text-xs font-bold text-violet-800 dark:text-violet-300 flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 shrink-0" />
                <span>{circuit.analogyTitle[lang]}</span>
              </div>
              <div className="text-sm text-stone-700 dark:text-stone-300 mt-1">
                <RichText text={circuit.analogyText[lang]} />
              </div>
            </div>
          </div>
          <VoltageCalculationCard report={buildInductorReport(sim, lang)} lang={lang} accent="violet" />
        </section>

        <section className="lg:col-span-5 lg:sticky lg:top-20">
          <InductorBench
            params={params}
            setParams={setParams}
            sim={sim}
            onReset={() => setParams(buildInductorCatalogParams(circuit.id))}
            lang={lang}
            muted={muted}
            onToggleMute={onToggleMute}
            analogyTitle={circuit.analogyTitle[lang]}
            analogyText={circuit.analogyText[lang]}
          />
        </section>
      </div>
    </div>
  );
};
