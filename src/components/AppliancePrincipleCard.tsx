import React from 'react';
import { BookOpen, ShieldAlert } from 'lucide-react';
import { Lang, tr } from '../types';
import { MACHINE_PRINCIPLES, RealMachineId } from '../data/realMachines';

interface Props {
  machineId: RealMachineId;
  lang: Lang;
}

export const AppliancePrincipleCard: React.FC<Props> = ({ machineId, lang }) => {
  const principle = MACHINE_PRINCIPLES[machineId];

  return (
    <section className="riso-card riso-shadow-blue bg-white dark:bg-[#0d1b2c] p-4 sm:p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#0078BF]/35 dark:border-sky-400/30 pb-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-[#0078BF] dark:text-sky-300">
          <BookOpen className="w-4 h-4 text-[#00875A] dark:text-emerald-400" />
          <span>{tr(lang, 'Principe de fonctionnement', 'مبدأ التشغيل', 'Operating Principle')}</span>
        </div>
        <span className="text-[10px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400 uppercase">
          {tr(lang, 'Chaîne fonctionnelle', 'سلسلة الوظائف', 'Functional chain')}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[#004e82] dark:text-sky-100/90 max-w-4xl">
        {principle.summary[lang]}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {principle.steps.map((step) => (
          <div
            key={step.num}
            className="border border-[#0078BF]/35 dark:border-sky-400/30 bg-[#FAF8F2] dark:bg-[#091524] p-3 flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between gap-2 font-mono-num text-[10px] font-bold">
              <span className="px-1.5 py-0.5 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950">
                {step.num}
              </span>
              <span className="text-[#00875A] dark:text-emerald-400 truncate" dir="ltr">
                {step.spec}
              </span>
            </div>
            <h3 className="text-xs font-extrabold text-[#004e82] dark:text-sky-100 leading-snug">
              {step.title[lang]}
            </h3>
            <p className="text-[11px] leading-relaxed text-[#005892] dark:text-sky-200/85">
              {step.detail[lang]}
            </p>
          </div>
        ))}
      </div>

      <div className="px-3 py-2 border border-amber-600/50 bg-amber-50 dark:bg-amber-950/35 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
        <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <span>{principle.safety[lang]}</span>
      </div>
    </section>
  );
};
