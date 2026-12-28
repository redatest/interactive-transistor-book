import React, { useState } from 'react';
import {
  Activity,
  CircuitBoard,
  Cpu,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { Lang, tr } from '../types';
import {
  SMPS_COMPARE_TABLE,
  SMPS_FAULT_GUIDE,
} from '../data/smpsGuideData';
import { SmpsRoleLiveCircuit } from './SmpsRoleLiveCircuit';
import { SmpsTopologiesLab } from './SmpsTopologiesLab';
import { SmpsTransistorConfigsLab } from './SmpsTransistorConfigsLab';

export type SmpsTabId = 'roles' | 'transistors' | 'topologies' | 'memo';

interface SmpsGuideWorkspaceProps {
  lang: Lang;
  initialTab?: SmpsTabId;
}

export const SmpsGuideWorkspace: React.FC<SmpsGuideWorkspaceProps> = ({
  lang,
  initialTab = 'roles',
}) => {
  const [tab, setTab] = useState<SmpsTabId>(initialTab);
  const [selectedFaultId, setSelectedFaultId] = useState<string>(SMPS_FAULT_GUIDE[0].id);

  const activeFault = SMPS_FAULT_GUIDE.find((f) => f.id === selectedFaultId) ?? SMPS_FAULT_GUIDE[0];

  return (
    <div className="flex flex-col gap-6">
      {/* Header Banner */}
      <div className="riso-card riso-shadow-green p-5 md:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              {tr(lang, 'NOTIONS AVANCÉES · AIDE-MÉMOIRE PRATIQUE D’ATELIER', 'مفاهيم متقدّمة · مذكرة عملية لورشة الصيانة', 'ADVANCED CONCEPTS · PRACTICAL BENCH REFERENCE')}
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0078BF] dark:text-sky-100 mt-1">
              {tr(lang, 'Notions avancées — SMPS, Rôles & Topologies', 'مفاهيم متقدّمة — مزودات SMPS والأدوار والطوبولوجيات', 'Advanced Concepts — SMPS, Roles & Topologies')}
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 max-w-3xl">
              {tr(
                lang,
                'Repérez chaque résistance (Gate, Pull-Down, Shunt, Bleeder), snubber et condensateur avec des montages vivants, maîtrisez Buck / Boost / Buck-Boost / Flyback et dépannez étape par étape.',
                'تعرّف على كل مقاومة (Gate، Pull-Down، Shunt، Bleeder) وخمّد ومكثف عبر دارات حية، وأتقن طوبولوجيات Buck و Boost و Buck-Boost و Flyback مع دليل تشخيص الأعطال.',
                'Identify every SMPS resistor (Gate, Pull-Down, Shunt, Bleeder), snubber, and capacitor with live animated circuits, explore Buck / Boost / Buck-Boost / Flyback, and follow a real bench fault tree.'
              )}
            </p>
          </div>

          {/* 4-Tab Switcher */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {(
              [
                {
                  id: 'roles' as const,
                  icon: <CircuitBoard className="w-4 h-4" />,
                  label: tr(lang, 'Rôles des composants', 'أدوار العناصر', 'Component roles'),
                },
                {
                  id: 'transistors' as const,
                  icon: <Cpu className="w-4 h-4" />,
                  label: tr(lang, 'Montages transistors', 'أوضاع الترانزستور', 'Transistor configs'),
                },
                {
                  id: 'topologies' as const,
                  icon: <Activity className="w-4 h-4" />,
                  label: tr(lang, 'Topologies SMPS', 'طوبولوجيات SMPS', 'SMPS topologies'),
                },
                {
                  id: 'memo' as const,
                  icon: <Wrench className="w-4 h-4" />,
                  label: tr(lang, 'Mémo dépannage', 'مذكرة الأعطال', 'Troubleshooting memo'),
                },
              ]
            ).map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-3.5 py-2 text-xs md:text-sm font-extrabold border flex items-center gap-2 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#0078BF] text-white border-[#0078BF] dark:bg-sky-500 dark:text-slate-950'
                      : 'bg-white dark:bg-[#091524] text-[#005892] dark:text-sky-200 border-[#0078BF]/35 dark:border-sky-400/35 hover:border-[#0078BF]'
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Tab Content */}
      {tab === 'roles' && <SmpsRoleLiveCircuit lang={lang} />}
      {tab === 'transistors' && <SmpsTransistorConfigsLab lang={lang} />}
      {tab === 'topologies' && <SmpsTopologiesLab lang={lang} />}

      {tab === 'memo' && (
        <div className="flex flex-col gap-6">
          {/* Mandatory HV Safety Box */}
          <div className="border-2 border-rose-600 bg-rose-50 dark:bg-rose-950/35 p-4 md:p-5 flex items-start gap-3.5">
            <ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs md:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
              <div className="font-extrabold text-sm md:text-base text-rose-700 dark:text-rose-300 mb-1">
                {tr(
                  lang,
                  'RÈGLE DE SÉCURITÉ OBLIGATOIRE — DÉCHARGE DU CONDENSATEUR 325 V',
                  'قاعدة سلامة إلزامية — تفريغ المكثف الرئيسي 325 فولت',
                  'MANDATORY SAFETY RULE — DISCHARGE THE 325 V BULK CAPACITOR'
                )}
              </div>
              <p>
                {tr(
                  lang,
                  'Même débranchée, une alimentation à découpage stocke ~325 V DC mortels dans son gros condensateur 400 V (surtout si la résistance Bleeder est coupée). Mesurer au voltmètre DC, puis décharger à travers une résistance 1 kΩ–10 kΩ / 5 W (ou une ampoule à incandescence 230 V) — JAMAIS avec un tournevis. Ne jamais relier la pince de terre d’un oscilloscope à la masse primaire sans transformateur d’isolement.',
                  'حتى بعد فصل الكهرباء قد يخزن المكثف الرئيسي 400V جهداً قاتلاً (~325V مستمر)، خصوصاً عند تلف مقاومة التفريغ. قِس بالفولتميتر المستمر ثم فرّغ عبر مقاومة 1–10 kΩ بقدرة 5 واط أو مصباح — وليس بمفك أبداً! ولا توصل أرضي الأوسيلوسكوب بالأرضي الابتدائي دون محوّل عزل.',
                  'Even unplugged, an SMPS can hold a lethal ~325 V DC in its 400 V bulk capacitor (especially if the bleeder resistor failed open). Measure with a DC voltmeter first, then discharge via a 1 kΩ–10 kΩ 5 W resistor or incandescent bulb — NEVER a screwdriver. Never clip an earth-referenced scope probe to primary GND without an isolation transformer.'
                )}
              </p>
            </div>
          </div>

          {/* Interactive Symptom Decision Guide */}
          <div className="riso-card riso-shadow-blue p-4 md:p-6">
            <div className="flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              <Wrench className="w-4 h-4" />
              <span>{tr(lang, 'ARBRE DE DÉPANNAGE RAPIDE', 'دليل تشخيص الأعطال السريع', 'QUICK FAULT DECISION GUIDE')}</span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0078BF] dark:text-sky-100 mt-1 mb-4">
              {tr(lang, 'Partir du symptôme réel observé à l’atelier', 'ابدأ من العَرَض الحقيقي الظاهر على اللوحة', 'Start from the real symptom on your bench')}
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-5">
              <div className="flex flex-col gap-2">
                {SMPS_FAULT_GUIDE.map((f) => {
                  const active = f.id === selectedFaultId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFaultId(f.id)}
                      className={`text-start p-3 border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0078BF] bg-[#0078BF]/10 dark:bg-sky-500/15 dark:border-sky-400'
                          : 'border-[#0078BF]/25 dark:border-sky-400/25 smps-sky-card dark:bg-[#091524] hover:border-[#0078BF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{f.symptom[lang]}</span>
                        <span
                          className={`text-[10px] font-mono-num font-bold uppercase shrink-0 ${
                            f.severity === 'danger'
                              ? 'text-rose-600 dark:text-rose-400'
                              : f.severity === 'warn'
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-sky-600 dark:text-sky-400'
                          }`}
                        >
                          {f.severity === 'danger' ? 'HT' : f.severity === 'warn' ? 'CHECK' : 'INFO'}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400 mt-1" dir="ltr">
                        {f.probableParts.join(' · ')}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border border-[#00875A]/45 smps-sky-card dark:bg-[#091524] p-4 md:p-5 flex flex-col gap-4">
                <div>
                  <div className="text-[11px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400 uppercase">
                    {tr(lang, 'PROCÉDURE DANS L’ORDRE', 'خطوات الفحص بالترتيب', 'CHECK SEQUENCE')}
                  </div>
                  <h4 className="text-lg font-extrabold text-[#0078BF] dark:text-sky-100 mt-0.5">
                    {activeFault.symptom[lang]}
                  </h4>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {activeFault.probableParts.map((p) => (
                      <span
                        key={p}
                        dir="ltr"
                        className="px-2 py-0.5 text-[11px] font-mono-num font-bold border border-[#0078BF]/35 text-[#005892] dark:text-sky-200 bg-sky-50/70 dark:bg-sky-950/35"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <ol className="flex flex-col gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                  {activeFault.checks.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="h-5 w-5 shrink-0 flex items-center justify-center bg-[#00875A] text-white font-mono-num text-[11px] font-bold mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step[lang]}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-auto p-3 border border-amber-400/60 bg-amber-50/70 dark:bg-amber-950/25 text-xs md:text-sm text-amber-950 dark:text-amber-200">
                  <strong>{tr(lang, 'Conseil d’atelier :', 'نصيحة الورشة:', 'Bench tip:')}</strong>{' '}
                  {activeFault.benchTip[lang]}
                </div>
              </div>
            </div>
          </div>

          {/* Identification Comparison Table */}
          <div className="riso-card riso-shadow-green p-4 md:p-6">
            <div className="flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              <Cpu className="w-4 h-4" />
              <span>{tr(lang, 'TABLEAU REPÈRE DES RÉSISTANCES, CONDENSATEURS & SNUBBERS', 'جدول مقارنة المقاومات والمكثفات ودوائر الخمّد', 'RESISTOR, CAPACITOR & SNUBBER ID TABLE')}</span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0078BF] dark:text-sky-100 mt-1 mb-4">
              {tr(lang, 'Ne plus jamais confondre Gate, Shunt, Bleeder et Snubber', 'لا تخلط بعد اليوم بين Gate و Shunt و Bleeder و Snubber', 'Quick reference to tell Gate, Shunt, Bleeder & Snubber apart')}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-xs border-collapse">
                <thead>
                  <tr className="bg-[#0078BF]/10 dark:bg-sky-950/60 text-[#005892] dark:text-sky-200 text-start">
                    <th className="p-2.5 border border-[#0078BF]/25 text-start font-mono-num">{tr(lang, 'Rep.', 'رمز', 'Ref')}</th>
                    <th className="p-2.5 border border-[#0078BF]/25 text-start">{tr(lang, 'Rôle / Nom', 'الدور / الاسم', 'Role / Name')}</th>
                    <th className="p-2.5 border border-[#0078BF]/25 text-start font-mono-num">{tr(lang, 'Valeur typique', 'القيمة الشائعة', 'Typical value')}</th>
                    <th className="p-2.5 border border-[#0078BF]/25 text-start font-mono-num">{tr(lang, 'Puissance / Tension', 'القدرة / الجهد', 'Rating')}</th>
                    <th className="p-2.5 border border-[#0078BF]/25 text-start">{tr(lang, 'Test rapide', 'فحص سريع', 'Quick test')}</th>
                    <th className="p-2.5 border border-[#0078BF]/25 text-start">{tr(lang, 'Piège classique', 'فخ شائع', 'Common trap')}</th>
                  </tr>
                </thead>
                <tbody>
                  {SMPS_COMPARE_TABLE.map((row) => (
                    <tr
                      key={row.ref}
                      className="smps-sky-card dark:bg-[#091524] hover:bg-[#d8edf9] dark:hover:bg-sky-900/20"
                    >
                      <td className="p-2.5 border border-[#0078BF]/20 font-mono-num font-extrabold text-[#00875A] dark:text-emerald-400" dir="ltr">
                        {row.ref}
                      </td>
                      <td className="p-2.5 border border-[#0078BF]/20 font-bold text-slate-900 dark:text-slate-100">
                        <div>{row.name[lang]}</div>
                        <div className="text-[10.5px] font-normal text-slate-500 dark:text-slate-400">
                          {row.packageStyle[lang]}
                        </div>
                      </td>
                      <td className="p-2.5 border border-[#0078BF]/20 font-mono-num font-semibold text-[#005892] dark:text-sky-200" dir="ltr">
                        {row.typicalRange}
                      </td>
                      <td className="p-2.5 border border-[#0078BF]/20 font-mono-num text-slate-700 dark:text-slate-300" dir="ltr">
                        {row.powerOrVoltage}
                      </td>
                      <td className="p-2.5 border border-[#0078BF]/20 text-slate-700 dark:text-slate-300">
                        {row.inCircuitTest[lang]}
                      </td>
                      <td className="p-2.5 border border-[#0078BF]/20 text-rose-800 dark:text-rose-300 font-medium">
                        {row.commonTrap[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
