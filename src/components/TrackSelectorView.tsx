import React from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  ChevronDown,
  Eye,
  Library,
  ListChecks,
  Presentation,
  Route,
  Sigma,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { Lang, tr } from '../types';
import { HOME_TRACKS, HomeTrackId, KEY_FORMULAS, LEVELS } from './home/homeData';
import { TRACK_EMBLEMS } from './home/TrackEmblems';
import { OhmMiniLab } from './home/OhmMiniLab';

interface Props {
  lang: Lang;
  bjtChapterCount: number;
  bjtCatalogCount: number;
  mosfetChapterCount: number;
  mosfetCatalogCount: number;
  kirchhoffChapterCount: number;
  kirchhoffCatalogCount: number;
  inductorChapterCount: number;
  inductorCatalogCount: number;
  zenerChapterCount: number;
  zenerCatalogCount: number;
  motorChapterCount: number;
  motorCatalogCount: number;
  capacitorChapterCount: number;
  capacitorCatalogCount: number;
  diodeChapterCount: number;
  diodeCatalogCount: number;
  resistorChapterCount: number;
  resistorCatalogCount: number;
  thyristorChapterCount: number;
  thyristorCatalogCount: number;
  onSelectTrack: (track: HomeTrackId) => void;
}

const SectionTitle: React.FC<{ icon: React.ReactNode; kicker: string; title: string; lead?: string; ar?: boolean }> = ({ icon, kicker, title, lead, ar }) => (
  <div className="max-w-3xl">
    <p className={`flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 ${ar ? 'font-semibold' : 'font-mono-num uppercase tracking-[.14em]'}`}>
      {icon}
      {kicker}
    </p>
    <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50">{title}</h2>
    {lead && <p className="mt-2 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-300">{lead}</p>}
  </div>
);

export const TrackSelectorView: React.FC<Props> = (props) => {
  const { lang, onSelectTrack } = props;
  const L = (t: { fr: string; ar: string; en: string }) => t[lang];
  const arrow = `w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`;

  const counts: Record<HomeTrackId, [number, number]> = {
    resistor: [props.resistorChapterCount, props.resistorCatalogCount],
    kirchhoff: [props.kirchhoffChapterCount, props.kirchhoffCatalogCount],
    capacitor: [props.capacitorChapterCount, props.capacitorCatalogCount],
    inductor: [props.inductorChapterCount, props.inductorCatalogCount],
    diode: [props.diodeChapterCount, props.diodeCatalogCount],
    zener: [props.zenerChapterCount, props.zenerCatalogCount],
    motor: [props.motorChapterCount, props.motorCatalogCount],
    bjt: [props.bjtChapterCount, props.bjtCatalogCount],
    mosfet: [props.mosfetChapterCount, props.mosfetCatalogCount],
    thyristor: [props.thyristorChapterCount, props.thyristorCatalogCount],
  };
  const totalChapters = Object.values(counts).reduce((s, [c]) => s + c, 0);
  const totalCircuits = Object.values(counts).reduce((s, [, m]) => s + m, 0);
  const byNum = Object.fromEntries(HOME_TRACKS.map((t) => [t.num, t]));

  const scrollToPath = () => document.getElementById('parcours')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const steps = [
    {
      icon: <BookOpenCheck className="w-5 h-5" />,
      title: tr(lang, 'Lire le cours', 'اقرأ الدرس', 'Read the lesson'),
      text: tr(lang, 'Une notion par chapitre, les formules utiles et des exemples chiffrés résolus.', 'مفهوم واحد في كل فصل، مع المعادلات المفيدة وأمثلة محلولة بالأرقام.', 'One idea per chapter, the formulas you need and worked numerical examples.'),
    },
    {
      icon: <SlidersHorizontal className="w-5 h-5" />,
      title: tr(lang, 'Manipuler le banc', 'جرّب على المنصّة', 'Use the bench'),
      text: tr(lang, 'Changez une tension ou une valeur de composant : tout est recalculé immédiatement.', 'غيّر جهداً أو قيمة مكوّن: يُعاد حساب كل شيء فوراً.', 'Change a voltage or a component value: everything is recalculated at once.'),
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: tr(lang, 'Observer sous 4 angles', 'لاحظ من 4 زوايا', 'See it 4 ways'),
      text: tr(lang, 'Carte PCB animée, schéma normalisé, graphe ou oscilloscope, analogie hydraulique.', 'لوحة PCB متحرّكة، مخطط قياسي، منحنى أو راسم إشارة، وتشبيه مائي.', 'Animated PCB, standard schematic, plot or scope, hydraulic analogy.'),
    },
    {
      icon: <Calculator className="w-5 h-5" />,
      title: tr(lang, 'Vérifier le calcul', 'تحقّق من الحساب', 'Check the maths'),
      text: tr(lang, 'Le calcul est détaillé étape par étape, avec les valeurs du banc.', 'يُعرض الحساب خطوة بخطوة بقيم المنصّة.', 'The calculation is shown step by step, using the bench values.'),
    },
  ];

  const extras = [
    {
      icon: <Library className="w-4 h-4" />,
      title: tr(lang, 'Catalogue', 'دليل الدارات', 'Catalog'),
      text: tr(lang, `${totalCircuits} montages réels à simuler : alimentation, capteur, commande de moteur…`, `${totalCircuits} دارة حقيقية للمحاكاة: تغذية، حساسات، قيادة محركات…`, `${totalCircuits} real circuits to simulate: supplies, sensors, motor drives…`),
    },
    {
      icon: <Wrench className="w-4 h-4" />,
      title: tr(lang, 'Outils', 'الأدوات', 'Tools'),
      text: tr(lang, 'Calculateurs, décodeurs de marquage et testeurs pour l’atelier.', 'حاسبات، مفكّكات رموز وفاحصات للورشة.', 'Calculators, marking decoders and testers for the workbench.'),
    },
    {
      icon: <Presentation className="w-4 h-4" />,
      title: tr(lang, 'Mode enseignant', 'وضع المعلّم', 'Teacher mode'),
      text: tr(lang, 'Affichage épuré et agrandi pour projeter un chapitre en classe.', 'عرض مبسّط ومكبّر لعرض الفصل في القسم.', 'A clean, enlarged layout to project a chapter in class.'),
    },
  ];

  return (
    <div className="flex flex-col gap-14 py-2">
      {/* 1 · Hero with a live Ohm's-law bench */}
      <section className="hw-lab-hero relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.25fr_.75fr] gap-8 lg:gap-12 items-center">
          <div>
            <p className={`inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 text-[11px] font-bold text-cyan-100 ${lang === 'ar' ? '' : 'uppercase tracking-[.16em]'}`}>
              <span className="hw-live-dot" />
              {tr(lang, 'Laboratoire d’électronique interactif · FR / EN / AR', 'مختبر إلكترونيات تفاعلي · FR / EN / AR', 'Interactive electronics lab · FR / EN / AR')}
            </p>
            <h1 className="mt-5 max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-white">
              {tr(lang, 'Apprenez l’électronique en faisant fonctionner les circuits.', 'تعلّم الإلكترونيات بتشغيل الدارات بنفسك.', 'Learn electronics by making circuits work.')}
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
              {tr(
                lang,
                'Un parcours progressif, de la loi d’Ohm aux transistors de puissance. Chaque chapitre associe un cours, un banc de mesure en direct et le calcul détaillé, pour relier ce que l’on voit à ce que l’on calcule.',
                'مسار متدرّج من قانون أوم إلى ترانزستورات القدرة. يجمع كل فصل بين الدرس ومنصّة قياس مباشرة والحساب المفصّل، لربط ما تراه بما تحسبه.',
                'A step-by-step path from Ohm’s law to power transistors. Each chapter pairs a lesson, a live measurement bench and the detailed calculation, so what you see matches what you compute.'
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectTrack('resistor')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300 cursor-pointer transition-colors"
              >
                {tr(lang, 'Commencer : la loi d’Ohm', 'ابدأ: قانون أوم', 'Start: Ohm’s law')}
                <ArrowRight className={arrow} />
              </button>
              <button
                type="button"
                onClick={scrollToPath}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer transition-colors"
              >
                {tr(lang, 'Voir le parcours complet', 'عرض المسار الكامل', 'See the full path')}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
              {[
                [HOME_TRACKS.length, tr(lang, 'filières', 'مسارات', 'tracks')],
                [totalChapters, tr(lang, 'chapitres', 'فصلاً', 'chapters')],
                [totalCircuits, tr(lang, 'montages réels', 'دارة حقيقية', 'real circuits')],
                [3, tr(lang, 'langues', 'لغات', 'languages')],
              ].map(([v, l]) => (
                <div key={String(l)} className="border-s border-white/15 ps-3">
                  <dd className="font-mono-num text-2xl font-bold text-white">{v}</dd>
                  <dt className="text-xs text-slate-300">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
          <OhmMiniLab lang={lang} onOpen={() => onSelectTrack('resistor')} />
        </div>
        <div className="hw-hero-orbit" aria-hidden="true" />
      </section>

      {/* 2 · Learning path by level */}
      <section id="parcours" className="scroll-mt-24 flex flex-col gap-8">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<Route className="w-4 h-4" />}
          kicker={tr(lang, 'Parcours recommandé', 'المسار المقترح', 'Recommended path')}
          title={tr(lang, `${HOME_TRACKS.length} filières, ${LEVELS.length} niveaux, dans l’ordre où les notions s’enchaînent`, `${HOME_TRACKS.length} مسارات و${LEVELS.length} مستويات، بالترتيب الذي تتسلسل به المفاهيم`, `${HOME_TRACKS.length} tracks, ${LEVELS.length} levels, in the order the ideas build on each other`)}
          lead={tr(
            lang,
            'Chaque filière indique ses prérequis. Vous pouvez entrer où vous voulez, mais une filière s’appuie sur les précédentes.',
            'يذكر كل مسار متطلّباته المسبقة. يمكنك البدء من حيث تشاء، لكن كل مسار يعتمد على ما قبله.',
            'Each track lists its prerequisites. You can start anywhere, but each track builds on the earlier ones.'
          )}
        />

        {LEVELS.map((lv) => {
          const tracks = HOME_TRACKS.filter((t) => t.level === lv.level);
          return (
            <div key={lv.level} className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 lg:gap-8">
              <div className="lg:pt-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 dark:bg-stone-100 font-mono-num text-sm font-bold text-white dark:text-stone-900">
                    {lv.level}
                  </span>
                  <div>
                    <div className={`text-[11px] text-stone-500 dark:text-stone-400 ${lang === 'ar' ? '' : 'font-mono-num uppercase tracking-wider'}`}>
                      {tr(lang, 'Niveau', 'المستوى', 'Level')} {lv.level}
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 dark:text-stone-50 leading-tight">{L(lv.title)}</h3>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{L(lv.aim)}</p>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${tracks.length === 3 ? 'xl:grid-cols-3' : ''}`}>
                {tracks.map((t) => {
                  const [ch, ci] = counts[t.id];
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSelectTrack(t.id)}
                      className={`group relative text-start rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#afd0ce61] dark:bg-stone-900/75 overflow-hidden flex flex-col cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-lg ${t.hover}`}
                    >
                      <span className={`absolute inset-x-0 top-0 h-1 ${t.bar}`} aria-hidden="true" />
                      <div className="p-5 flex flex-col gap-3 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className={`text-xs font-semibold ${t.text}`}>
                              <span className="font-mono-num">{t.num}</span> · {L(t.kicker)}
                            </div>
                            <h4 className="mt-1 text-lg font-bold leading-snug text-stone-900 dark:text-stone-50">{L(t.title)}</h4>
                          </div>
                          {TRACK_EMBLEMS[t.id]('w-14 h-14 shrink-0')}
                        </div>
                        <p className="text-xs font-mono-num text-stone-500 dark:text-stone-400" dir="ltr">
                          {t.formulas}
                        </p>
                        <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-200">
                          <span className="font-semibold">{tr(lang, 'Vous saurez : ', 'ستتعلّم: ', 'You will: ')}</span>
                          {L(t.goal)}
                        </p>
                        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2 text-[11px]">
                          {t.prereq.length === 0 ? (
                            <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                              {tr(lang, 'Point de départ', 'نقطة البداية', 'Starting point')}
                            </span>
                          ) : (
                            <>
                              <span className="text-stone-500 dark:text-stone-400">{tr(lang, 'Prérequis', 'المتطلّبات', 'Requires')}</span>
                              {t.prereq.map((n) => (
                                <span key={n} className="rounded-full bg-stone-100 dark:bg-stone-800 px-2 py-0.5 text-stone-700 dark:text-stone-300" title={L(byNum[n].title)}>
                                  {n} {L(byNum[n].short)}
                                </span>
                              ))}
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t border-stone-100 dark:border-stone-800 px-5 py-3 text-xs">
                        <span className="text-stone-500 dark:text-stone-400">
                          {ch} {tr(lang, 'chapitres', 'فصول', 'chapters')} · {ci} {tr(lang, 'montages', 'دارة', 'circuits')}
                        </span>
                        <span className={`inline-flex items-center gap-1 font-semibold ${t.text}`}>
                          {tr(lang, 'Ouvrir', 'افتح', 'Open')}
                          <ArrowRight className={`${arrow} transition-transform group-hover:translate-x-0.5`} />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* 3 · How a lesson works */}
      <section className="flex flex-col gap-6">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<ListChecks className="w-4 h-4" />}
          kicker={tr(lang, 'Méthode', 'المنهجية', 'Method')}
          title={tr(lang, 'Comment se déroule un chapitre', 'كيف يجري الفصل', 'How a chapter works')}
          lead={tr(
            lang,
            'La même démarche dans toutes les filières : comprendre, manipuler, observer, puis vérifier par le calcul.',
            'نفس الطريقة في كل المسارات: الفهم، التجريب، الملاحظة، ثم التحقق بالحساب.',
            'The same approach in every track: understand, experiment, observe, then check by calculation.'
          )}
        />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, k) => (
            <li key={k} className="relative rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">{s.icon}</span>
                <span className="font-mono-num text-3xl font-bold text-stone-200 dark:text-stone-800">{k + 1}</span>
              </div>
              <h3 className="mt-4 font-bold text-stone-900 dark:text-stone-50">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {extras.map((x) => (
            <div key={x.title} className="flex gap-3 rounded-xl bg-stone-100/80 dark:bg-stone-900/50 p-4">
              <span className="mt-0.5 text-stone-700 dark:text-stone-300">{x.icon}</span>
              <div>
                <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">{x.title}</div>
                <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 · Key formulas */}
      <section className="flex flex-col gap-6">
        <SectionTitle
          ar={lang === 'ar'}
          icon={<Sigma className="w-4 h-4" />}
          kicker={tr(lang, 'Aide-mémoire', 'ملخّص', 'Cheat sheet')}
          title={tr(lang, 'Les 12 relations à connaître', 'العلاقات الاثنتا عشرة الأساسية', 'The 12 relations to know')}
          lead={tr(lang, 'Cliquez sur une formule pour ouvrir la filière où elle est expliquée.', 'انقر على معادلة لفتح المسار الذي يشرحها.', 'Click a formula to open the track that explains it.')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {KEY_FORMULAS.map((k) => {
            const t = byNum[k.track];
            return (
              <button
                key={k.f}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className={`text-start rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 p-4 cursor-pointer transition-colors ${t.hover}`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-stone-700 dark:text-stone-300">{L(k.name)}</span>
                  <span className={`font-mono-num ${t.text}`}>{k.track}</span>
                </div>
                <div className="mt-2 font-mono-num text-[15px] font-semibold text-stone-900 dark:text-stone-50" dir="ltr">
                  {k.f}
                </div>
                <div className="mt-1 text-[11px] font-mono-num text-stone-500 dark:text-stone-400" dir="ltr">
                  {k.units}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5 · Quick reference, one row per track */}
      <section className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-5 sm:p-6">
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-50">
          {tr(lang, 'Repère comparatif des filières', 'مقارنة سريعة بين المسارات', 'Track quick reference')}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400">
                <th className="py-2 pe-4 text-start font-semibold">{tr(lang, 'Filière', 'المسار', 'Track')}</th>
                <th className="py-2 pe-4 text-start font-semibold">{tr(lang, 'Grandeurs clés', 'المقادير الأساسية', 'Key quantities')}</th>
                <th className="py-2 pe-4 text-start font-semibold">{tr(lang, 'Principe', 'المبدأ', 'Principle')}</th>
                <th className="py-2 text-start font-semibold">{tr(lang, 'Outils du labo', 'أدوات المختبر', 'Lab tools')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70 text-stone-700 dark:text-stone-300">
              {HOME_TRACKS.map((t) => (
                <tr key={t.id}>
                  <td className="py-2.5 pe-4 whitespace-nowrap">
                    <button type="button" onClick={() => onSelectTrack(t.id)} className={`font-semibold hover:underline cursor-pointer ${t.text}`}>
                      <span className="font-mono-num">{t.num}</span> {L(t.title)}
                    </button>
                  </td>
                  <td className="py-2.5 pe-4 font-mono-num text-xs">{L(t.focus)}</td>
                  <td className="py-2.5 pe-4 text-xs">{L(t.principle)}</td>
                  <td className="py-2.5 font-mono-num text-xs">{L(t.tools)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
