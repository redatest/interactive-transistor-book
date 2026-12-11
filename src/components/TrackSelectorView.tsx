import React from 'react';
import { ArrowRight, Gauge, BookOpen, Cpu, GitFork, Activity, CircuitBoard, Zap, Magnet, ShieldCheck, Cog, BatteryCharging, MoveRight } from 'lucide-react';
import { Lang, tr } from '../types';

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
  onSelectTrack: (track: 'bjt' | 'mosfet' | 'kirchhoff' | 'inductor' | 'zener' | 'motor' | 'capacitor' | 'diode' | 'resistor') => void;
}

export const TrackSelectorView: React.FC<Props> = ({
  lang,
  bjtChapterCount,
  bjtCatalogCount,
  mosfetChapterCount,
  mosfetCatalogCount,
  kirchhoffChapterCount,
  kirchhoffCatalogCount,
  inductorChapterCount,
  inductorCatalogCount,
  zenerChapterCount,
  zenerCatalogCount,
  motorChapterCount,
  motorCatalogCount,
  capacitorChapterCount,
  capacitorCatalogCount,
  diodeChapterCount,
  diodeCatalogCount,
  resistorChapterCount,
  resistorCatalogCount,
  onSelectTrack,
}) => {
  return (
    <div className="flex flex-col gap-8 py-2">
      {/* Editorial Header */}
      <section className="max-w-5xl">
        <p className="text-xs font-mono-num text-amber-700 dark:text-amber-400">
          {tr(
            lang,
            'Laboratoire interactif d’électronique · Trilingue FR / EN / AR',
            'مختبر الإلكترونيات التفاعلي · ثلاثي اللغات FR / EN / AR',
            'Interactive Electronics Lab · Trilingual FR / EN / AR'
          )}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 mt-2 leading-tight">
          {tr(
            lang,
            'Choisissez votre filière d’apprentissage en électronique',
            'اختر مسارك لتعلّم الإلكترونيات',
            'Choose Your Electronics Learning Track'
          )}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 mt-3 leading-relaxed">
          {tr(
            lang,
            'Comprenez comment fonctionnent réellement les circuits électroniques grâce à une platine 3D interactive, des schémas normalisés, des analogies hydrauliques et des instruments de mesure en direct.',
            'اكتشف كيف تعمل الدوائر الإلكترونية حقاً عبر لوحة 3D تفاعلية، ومخططات قياسية، وتشبيهات مائية مبسّطة، وأدوات قياس تعمل لحظة بلحظة.',
            'Understand how electronic circuits really work through an interactive 3D board, standard schematics, hydraulic analogies and live measurement instruments.'
          )}
        </p>
      </section>

      {/* Immersive laboratory introduction */}
      <section className="hw-lab-hero relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.35fr_.65fr] gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-cyan-100">
              <span className="hw-live-dot" />
              {tr(lang, 'Laboratoire virtuel · Simulation en direct', 'مختبر افتراضي · محاكاة مباشرة', 'Virtual Lab · Live Simulation')}
            </div>
            <h2 className="mt-5 max-w-3xl text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
              {tr(lang, 'Comprendre un circuit en le faisant fonctionner.', 'افهم الدارة بتشغيلها وتجربتها بنفسك.', 'Understand a circuit by bringing it to life.')}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
              {tr(lang, 'Modifiez la valeur des composants, observez le courant circuler en direct et reliez chaque mesure à sa formule : vous expérimentez au lieu de lire des schémas figés.', 'عدّل قيم المكوّنات، وراقب تدفّق التيار مباشرة، واربط كل قراءة بمعادلتها. هنا تجرّب وتتعلّم عملياً بدلاً من الاكتفاء بمخططات جامدة.', 'Change component values, watch current flow in real time and link every reading to its formula: you experiment instead of reading static diagrams.')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="hw-hero-chip"><CircuitBoard className="h-3.5 w-3.5" /> {tr(lang, 'Montages interactifs', 'دارات تفاعلية', 'Interactive circuits')}</span>
              <span className="hw-hero-chip"><Activity className="h-3.5 w-3.5" /> {tr(lang, 'Mesures dynamiques', 'قياسات مباشرة', 'Live measurements')}</span>
              <span className="hw-hero-chip"><Zap className="h-3.5 w-3.5" /> {tr(lang, 'Physique appliquée', 'فيزياء تطبيقية', 'Applied physics')}</span>
            </div>
          </div>
          <div className="hw-hero-instrument" aria-label="Laboratory telemetry preview">
            <div className="flex items-center justify-between text-[10px] font-mono-num uppercase tracking-[.18em] text-cyan-100/70">
              <span>LIVE / DC LAB</span><span className="flex items-center gap-1.5"><span className="hw-live-dot" /> SYSTEM READY</span>
            </div>
            <svg viewBox="0 0 340 142" className="mt-4 w-full" role="img" aria-label="Animated electrical signal">
              <defs><linearGradient id="hwTrace" x1="0" x2="1"><stop offset="0" stopColor="#22d3ee" stopOpacity=".2"/><stop offset=".5" stopColor="#67e8f9"/><stop offset="1" stopColor="#fbbf24"/></linearGradient></defs>
              <path d="M0 28H340M0 71H340M0 114H340M42 0V142M127 0V142M212 0V142M297 0V142" stroke="rgba(148,197,215,.13)" strokeWidth="1"/>
              <path d="M0 90 L32 90 L48 90 L62 30 L77 30 L93 90 L126 90 L142 90 L157 48 L172 48 L188 90 L220 90 L236 90 L251 17 L266 17 L282 90 L340 90" fill="none" stroke="url(#hwTrace)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="hw-signal-trace"/>
              <circle cx="251" cy="17" r="5" fill="#fbbf24"/><circle cx="251" cy="17" r="11" fill="#fbbf24" opacity=".16"/>
            </svg>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <div><div className="text-[10px] text-slate-400">VOLTAGE</div><div className="font-mono-num text-lg text-white">12.0 V</div></div>
              <div><div className="text-[10px] text-slate-400">CURRENT</div><div className="font-mono-num text-lg text-cyan-300">24 mA</div></div>
              <div><div className="text-[10px] text-slate-400">STATUS</div><div className="font-mono-num text-lg text-emerald-300">ACTIVE</div></div>
            </div>
          </div>
        </div>
        <div className="hw-hero-orbit" aria-hidden="true" />
      </section>

      {/* Primary Track Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* TRACK 1: RESISTORS */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-rose-500/60">
          <div>
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-rose-300">
                  {tr(lang, 'FILIÈRE 01 · LOI D’OHM', 'المسار 01 · قانون أوم', 'TRACK 01 · OHM’S LAW')}
                </div>
                <h2 className="text-2xl font-bold mt-1">{tr(lang, 'Résistances', 'المقاومات', 'Resistors')}</h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  U = R·I · Série/Parallèle · P = R·I² · E12/E24 · CTN/LDR
                </p>
              </div>

              {/* Axial resistor emblem */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
                <line x1="12" y1="50" x2="98" y2="50" stroke="#cbd5e1" strokeWidth="2.4" />
                <rect x="30" y="39" width="50" height="22" rx="8" fill="#d6c3a0" stroke="#fda4af" strokeWidth="1.4" />
                <rect x="38" y="39" width="4" height="22" fill="#eab308" />
                <rect x="47" y="39" width="4" height="22" fill="#7c3aed" />
                <rect x="56" y="39" width="4" height="22" fill="#dc2626" />
                <rect x="70" y="39" width="3" height="22" fill="#ca8a04" />
                <text x="55" y="80" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#fda4af">4,7 kΩ</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'Le premier composant à maîtriser : loi d’Ohm et conductance, associations série et parallèle, puissance dissipée et échauffement, code couleur, séries E et tolérance, technologies et coefficient de température, potentiomètres et rhéostats, puis capteurs résistifs (CTN, Pt1000, LDR).',
                  'أوّل مكوّن يجب إتقانه: قانون أوم والموصلية، التركيب على التوالي والتوازي، القدرة المبدّدة والتسخين، رمز الألوان وسلاسل E والتفاوت، التقنيات ومعامل الحرارة، المقاومات المتغيرة، ثم الحساسات المقاوِمة (NTC، Pt1000، LDR).',
                  'The first component to master: Ohm’s law and conductance, series and parallel combinations, power dissipation and heating, color code, E-series and tolerance, technologies and temperature coefficient, potentiometers and rheostats, then resistive sensors (NTC, Pt1000, LDR).'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Lois', 'القوانين', 'Laws')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">U = R·I · P = U·I</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-rose-700 dark:text-rose-400 mt-0.5">{resistorChapterCount}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-rose-700 dark:text-rose-400 mt-0.5">{resistorCatalogCount}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Code couleur · Combinaisons E12/E24', 'رمز الألوان · تركيبات E12/E24', 'Color Code · E12/E24 Combos')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('resistor')}
              className="px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <Gauge className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours Résistances', 'دخول مسار المقاومات', 'Open Resistor Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>

        {/* TRACK 2: KIRCHHOFF (MAILLES & NOEUDS) */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-emerald-500/60">
          <div>
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-emerald-300">
                  {tr(lang, 'FILIÈRE 02 · KIRCHHOFF & THÉVENIN', 'المسار 02 · كيرشوف وثيفنان', 'TRACK 02 · KIRCHHOFF & THÉVENIN')}
                </div>
                <h2 className="text-2xl font-bold mt-1">
                  {tr(lang, 'Mailles, Nœuds & Thévenin', 'الحلقات والعقد وثيفنان', 'KVL, KCL & Thévenin')}
                </h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  KVL/KCL · Diviseurs · Thévenin/Norton · Superposition · RC
                </p>
              </div>

              {/* Clean KVL/KCL Loop & Node Emblem */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                <rect x="26" y="28" width="58" height="44" rx="4" fill="none" stroke="#34d399" strokeWidth="2.2" />
                <line x1="55" y1="28" x2="55" y2="72" stroke="#38bdf8" strokeWidth="2.2" />
                <circle cx="55" cy="28" r="4.5" fill="#fbbf24" />
                <circle cx="55" cy="72" r="4.5" fill="#2dd4bf" />
                <path d="M 35 55 A 7 7 0 1 1 46 55" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
                <path d="M 64 55 A 7 7 0 1 1 75 55" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
                <text x="55" y="20" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#fbbf24">Nœud A</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'Les bases indispensables pour calculer et dépanner n’importe quel montage, étape par étape : lois de Kirchhoff (mailles et nœuds), diviseurs de tension, Millman, Thévenin, Norton, superposition et charge/décharge RC.',
                  'الأساسيات الضرورية لحساب أي دارة وإصلاح أعطالها. تقدّم خطوة بخطوة عبر قانوني كيرشوف (الحلقات والعقد)، وميلمان، وثيفنان، ونورتن، والتراكب، وشحن وتفريغ المكثف RC.',
                  'The essential foundations for calculating and troubleshooting any circuit, step by step: Kirchhoff’s laws (loops and nodes), voltage dividers, Millman, Thévenin, Norton, superposition and RC charge/discharge.'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Lois', 'القوانين', 'Laws')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                    KVL · KCL · Thév.
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                    {kirchhoffChapterCount}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                    {kirchhoffCatalogCount}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Résolveur 2 mailles · Défis', 'حلّال الحلقات · تمارين', '2-Mesh Solver · Puzzles')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('kirchhoff')}
              className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <GitFork className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir Mailles & Nœuds', 'دخول مسار كيرشوف', 'Open Kirchhoff Track')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>

        {/* TRACK 3: CAPACITORS */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-fuchsia-500/60">
          <div>
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-fuchsia-300">
                  {tr(lang, 'FILIÈRE 03 · STOCKAGE ÉLECTROSTATIQUE', 'المسار 03 · التخزين الكهروستاتيكي', 'TRACK 03 · ELECTROSTATIC STORAGE')}
                </div>
                <h2 className="text-2xl font-bold mt-1">{tr(lang, 'Condensateurs', 'المكثّفات', 'Capacitors')}</h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  Q = C·U · i = C·du/dt · W = ½CU² · X_C = 1/(2πfC) · τ = RC
                </p>
              </div>

              {/* Capacitor emblem: two plates with charges */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#d946ef" strokeWidth="2" />
                <line x1="14" y1="50" x2="47" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
                <line x1="63" y1="50" x2="96" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
                <line x1="47" y1="28" x2="47" y2="72" stroke="#f0abfc" strokeWidth="5" />
                <line x1="63" y1="28" x2="63" y2="72" stroke="#f0abfc" strokeWidth="5" />
                <text x="38" y="33" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#fca5a5">+</text>
                <text x="72" y="33" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#93c5fd">−</text>
                <text x="55" y="94" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#f5d0fe">C</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'Des armatures au circuit imprimé : principe, capacité et technologies, relation i = C du/dt, énergie stockée, associations série et parallèle, comportement en continu et en alternatif, réactance, circuits RC, défauts réels (ESR, ESL, fuites) puis applications (lissage, temporisation, filtrage, découplage).',
                  'من اللبوسين إلى الدارة المطبوعة: المبدأ، السعة والتقنيات، العلاقة i = C du/dt، الطاقة المخزّنة، التركيب على التوالي والتوازي، السلوك في المستمر والمتناوب، الممانعة، دارات RC، العيوب الحقيقية (ESR و ESL والتسرّب) ثم التطبيقات (التنعيم، التوقيت، الترشيح، فصل التغذية).',
                  'From plates to the circuit board: principle, capacitance and technologies, the i = C du/dt relation, stored energy, series and parallel combinations, DC and AC behaviour, reactance, RC circuits, real-world defects (ESR, ESL, leakage) then applications (smoothing, timing, filtering, decoupling).'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Grandeur', 'المقدار', 'Quantity')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">{tr(lang, 'C en farads (F)', 'C بالفاراد (F)', 'C in farads (F)')}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-fuchsia-700 dark:text-fuchsia-400 mt-0.5">{capacitorChapterCount}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-fuchsia-700 dark:text-fuchsia-400 mt-0.5">{capacitorCatalogCount}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Code 104 · RC · Lissage', 'رمز 104 · RC · التنعيم', '104 Code · RC · Smoothing')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('capacitor')}
              className="px-4 py-2.5 rounded-xl bg-fuchsia-700 hover:bg-fuchsia-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <BatteryCharging className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours Condensateurs', 'دخول مسار المكثّفات', 'Open Capacitor Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>
        {/* TRACK 4: INDUCTORS (BOBINES) */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-violet-500/60">
          <div>
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-violet-300">
                  {tr(lang, 'FILIÈRE 04 · INDUCTANCE', 'المسار 04 · المحاثة', 'TRACK 04 · INDUCTANCE')}
                </div>
                <h2 className="text-2xl font-bold mt-1">
                  {tr(lang, 'Bobines & Inductance', 'الوشائع والمحاثة', 'Inductors & Inductance')}
                </h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  u = L·di/dt · W = ½LI² · X_L = 2πfL · τ = L/R
                </p>
              </div>

              {/* Inductor symbol emblem */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#8b5cf6" strokeWidth="2" />
                <line x1="14" y1="54" x2="25" y2="54" stroke="#e2e8f0" strokeWidth="2.5" />
                <path d="M25,54 a7.5,7.5 0 0 1 15,0 a7.5,7.5 0 0 1 15,0 a7.5,7.5 0 0 1 15,0 a7.5,7.5 0 0 1 15,0" fill="none" stroke="#a78bfa" strokeWidth="3" />
                <line x1="85" y1="54" x2="96" y2="54" stroke="#e2e8f0" strokeWidth="2.5" />
                <line x1="26" y1="36" x2="84" y2="36" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3" />
                <polygon points="84,32 92,36 84,40" fill="#38bdf8" />
                <text x="55" y="76" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#c4b5fd">L</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'Du fil enroulé au convertisseur à découpage : définition et loi de Lenz, inductance et formules, u = L·di/dt, énergie ½LI², réactance en alternatif, associations, mutuelle et transformateurs, régime RL, bobines réelles (R, C parasite, saturation) et applications.',
                  'من السلك الملفوف إلى مغذّية التقطيع: التعريف وقانون لنز، المحاثة وصيغها، u = L·di/dt، الطاقة ½LI²، المفاعلة في المتناوب، التركيب على التوالي والتوازي، المحاثة المتبادلة والمحوّلات، النظام الانتقالي RL، الوشائع الحقيقية (المقاومة، السعة الطفيلية، التشبّع) والتطبيقات.',
                  'From wound wire to switch-mode converter: definition and Lenz’s law, inductance and formulas, u = L·di/dt, ½LI² energy, AC reactance, combinations, mutual inductance and transformers, RL transients, real coils (R, parasitic C, saturation) and applications.'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Grandeur', 'المقدار', 'Quantity')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                    {tr(lang, 'L en henrys', 'L بالهنري', 'L in henries')}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-violet-700 dark:text-violet-400 mt-0.5">{inductorChapterCount}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-violet-700 dark:text-violet-400 mt-0.5">{inductorCatalogCount}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Wheeler · Code CMS · Self Buck', 'Wheeler · رمز CMS · وشيعة Buck', 'Wheeler · SMD Code · Buck Choke')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('inductor')}
              className="px-4 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <Magnet className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours Bobines', 'دخول مسار الوشائع', 'Open Inductor Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>
        {/* TRACK 5: DIODES */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-indigo-500/60">
          <div>
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-indigo-300">
                  {tr(lang, 'FILIÈRE 05 · JONCTION PN', 'المسار 05 · الوصلة PN', 'TRACK 05 · PN JUNCTION')}
                </div>
                <h2 className="text-2xl font-bold mt-1">{tr(lang, 'Diodes', 'الدايودات', 'Diodes')}</h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  I = I_S(e^(V/nV_T) − 1) · V_F ≈ 0,7 V · ΔV = I/(f·C) · PIV
                </p>
              </div>

              {/* Diode emblem */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
                <line x1="14" y1="50" x2="42" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
                <line x1="68" y1="50" x2="96" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
                <polygon points="42,34 42,66 66,50" fill="#a5b4fc" />
                <line x1="67" y1="33" x2="67" y2="67" stroke="#a5b4fc" strokeWidth="4" />
                <text x="30" y="40" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">A</text>
                <text x="80" y="40" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">K</text>
                <text x="55" y="94" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#c7d2fe">PN</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'Le composant à sens unique : jonction PN et seuil, loi de Shockley et température, familles (silicium, Schottky, germanium, LED), redressement simple et double alternance, filtrage par condensateur, écrêtage et verrouillage, puis diode de roue libre pour protéger un transistor.',
                  'المكوّن ذو الاتجاه الواحد: الوصلة PN والعتبة، قانون شوكلي والحرارة، العائلات (سيليسيوم، شوتكي، جرمانيوم، LED)، التقويم أحادي وثنائي النصف، الترشيح بالمكثّف، القصّ وتثبيت المستوى، ثم دايود العجلة الحرّة لحماية الترانزستور.',
                  'The one-way component: PN junction and threshold, Shockley law and temperature, families (silicon, Schottky, germanium, LED), half- and full-wave rectification, capacitor filtering, clipping and clamping, then the freewheel diode that protects a transistor.'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Grandeur', 'المقدار', 'Quantity')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">{tr(lang, 'V_F, I_F, V_RRM', 'V_F، I_F، V_RRM', 'V_F, I_F, V_RRM')}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-indigo-700 dark:text-indigo-400 mt-0.5">{diodeChapterCount}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-indigo-700 dark:text-indigo-400 mt-0.5">{diodeCatalogCount}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, '1N4148 · 1N4007 · LED · Pont', '1N4148 · 1N4007 · LED · جسر', '1N4148 · 1N4007 · LED · Bridge')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('diode')}
              className="px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <MoveRight className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours Diodes', 'دخول مسار الدايودات', 'Open Diode Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>
        {/* TRACK 6: ZENER DIODES */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-teal-500/60">
          <div>
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-teal-300">
                  {tr(lang, 'FILIÈRE 06 · CLAQUAGE INVERSE', 'المسار 06 · الانهيار العكسي', 'TRACK 06 · REVERSE BREAKDOWN')}
                </div>
                <h2 className="text-2xl font-bold mt-1">{tr(lang, 'Diodes Zener', 'دايودات زينر', 'Zener Diodes')}</h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  V_Z · I_Z = (E − V_Z)/R − I_L · P_Z = V_Z·I_Z · r_z
                </p>
              </div>

              {/* Zener symbol emblem */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#14b8a6" strokeWidth="2" />
                <line x1="14" y1="50" x2="44" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
                <polygon points="44,36 44,64 66,50" fill="#2dd4bf" />
                <path d="M60,32 L66,36 L66,64 L72,68" fill="none" stroke="#2dd4bf" strokeWidth="3" />
                <line x1="66" y1="50" x2="96" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
                <text x="55" y="82" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#99f6e4">Z</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'De la jonction PN au régulateur : effet Zener et avalanche, courbe I-V, tension de claquage et coefficient de température, polarisation directe et inverse, régulation shunt, calcul de la résistance de limitation, puissance et déclassement thermique, paramètres de fiche technique, associations et applications (ballast, protection, références).',
                  'من الوصلة PN إلى المنظّم: ظاهرة زينر والانهيار الجليدي، منحنى I-V، جهد الانهيار ومعامل الحرارة، الانحياز المباشر والعكسي، التنظيم التفرعي، حساب مقاومة التحديد، القدرة والتخفيض الحراري، معاملات ورقة البيانات، التركيبات والتطبيقات (التمرير، الحماية، المراجع).',
                  'From PN junction to regulator: Zener and avalanche effects, I-V curve, breakdown voltage and temperature coefficient, forward and reverse bias, shunt regulation, limiting-resistor design, power and thermal derating, datasheet parameters, combinations and applications (ballast, protection, references).'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Grandeur', 'المقدار', 'Quantity')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">{tr(lang, 'V_Z en volts', 'V_Z بالفولط', 'V_Z in volts')}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-teal-700 dark:text-teal-400 mt-0.5">{zenerChapterCount}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-teal-700 dark:text-teal-400 mt-0.5">{zenerCatalogCount}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Calcul de R · Code BZX · Thermique', 'حساب R · رمز BZX · الحرارة', 'R Design · BZX Code · Thermal')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('zener')}
              className="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours Zener', 'دخول مسار زينر', 'Open Zener Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>
        {/* TRACK 7: ELECTRIC MOTORS */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-orange-500/60">
          <div>
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-orange-300">
                  {tr(lang, 'FILIÈRE 07 · CONVERSION ÉLECTROMÉCANIQUE', 'المسار 07 · التحويل الكهروميكانيكي', 'TRACK 07 · ELECTROMECHANICAL CONVERSION')}
                </div>
                <h2 className="text-2xl font-bold mt-1">{tr(lang, 'Moteurs électriques', 'المحركات الكهربائية', 'Electric Motors')}</h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  F = B·I·L · T = k·I · E = k·Ω · n_s = 60f/p · P = T·Ω
                </p>
              </div>

              {/* Motor emblem: stator ring + rotor */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#f97316" strokeWidth="2" />
                <path d="M27,50 A28,28 0 0 1 41,26" fill="none" stroke="#ef4444" strokeWidth="6" />
                <path d="M83,50 A28,28 0 0 1 69,74" fill="none" stroke="#3b82f6" strokeWidth="6" />
                <circle cx="55" cy="50" r="15" fill="#334155" stroke="#fb923c" strokeWidth="2" />
                <line x1="44" y1="50" x2="66" y2="50" stroke="#fdba74" strokeWidth="3" />
                <circle cx="55" cy="50" r="3" fill="#fed7aa" />
                <text x="55" y="94" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#fed7aa">M</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'De la force de Laplace à l’atelier : principe et classification, moteur à courant continu, asynchrone à cage, synchrone, pas à pas, brushless (BLDC), couple, puissance et rendement, hacheur MLI et variateur U/f, puis dimensionnement des applications (ventilation, levage, positionnement).',
                  'من قوّة لابلاس إلى الورشة: المبدأ والتصنيف، محرّك التيار المستمر، اللاتزامني بقفص، التزامني، الخطوي، بدون فرش (BLDC)، العزم والقدرة والمردود، المقطّع PWM ومغيّر U/f، ثم تحديد أبعاد التطبيقات (التهوية، الرفع، التموضع).',
                  'From the Laplace force to the workshop: principle and classification, DC motor, squirrel-cage induction, synchronous, stepper, brushless (BLDC), torque, power and efficiency, PWM chopper and V/f drive, then sizing real applications (ventilation, hoisting, positioning).'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Grandeur', 'المقدار', 'Quantity')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">{tr(lang, 'T en N·m, n en min⁻¹', 'T بـ N·m و n بـ min⁻¹', 'T in N·m, n in rpm')}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-orange-700 dark:text-orange-400 mt-0.5">{motorChapterCount}</dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-orange-700 dark:text-orange-400 mt-0.5">{motorCatalogCount}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Glissement · Modèle MCC · Treuil', 'الانزلاق · نموذج المستمر · الرافعة', 'Slip · DC Model · Hoist')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('motor')}
              className="px-4 py-2.5 rounded-xl bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <Cog className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours Moteurs', 'دخول مسار المحركات', 'Open Motor Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>
        {/* TRACK 8: BJT */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-amber-500/60">
          <div>
            {/* Schematic Visual Header */}
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-amber-400">
                  {tr(lang, 'FILIÈRE 08 · BIPOLAIRE', 'المسار 08 · ثنائي القطب', 'TRACK 08 · BIPOLAR')}
                </div>
                <h2 className="text-2xl font-bold mt-1">
                  {tr(lang, 'Transistors BJT', 'ترانزستورات BJT', 'BJT Transistors')}
                </h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  NPN BC547 · PNP BC557 · I_C = β · I_B
                </p>
              </div>

              {/* Clean IEEE BJT Symbol */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="58" cy="50" r="38" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                <line x1="16" y1="50" x2="46" y2="50" stroke="#38bdf8" strokeWidth="2.5" />
                <line x1="46" y1="30" x2="46" y2="70" stroke="#e2e8f0" strokeWidth="3.5" />
                <line x1="46" y1="40" x2="72" y2="22" stroke="#f59e0b" strokeWidth="2.5" />
                <line x1="46" y1="60" x2="72" y2="78" stroke="#f59e0b" strokeWidth="2.5" />
                <polygon points="70,76 58,74 64,65" fill="#f59e0b" />
                <text x="10" y="45" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#38bdf8">B</text>
                <text x="76" y="24" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#f59e0b">C</text>
                <text x="76" y="83" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#f59e0b">E</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'Le parcours complet « 1-100 Transistor Circuits », expliqué pas à pas : seuil base-émetteur (0,6–0,7 V), amplification en courant, paires Darlington, temporisations RC, oscillateurs et sources de courant constant.',
                  'المنهج الكامل المستوحى من كتاب «1-100 Transistor Circuits» مشروحاً خطوة بخطوة. أتقن عتبة القاعدة والباعث (0.6–0.7 V)، وتكبير التيار، وأزواج دارلنغتون، ومؤقتات RC، والمذبذبات، ومصادر التيار الثابت.',
                  'The complete “1-100 Transistor Circuits” path, explained step by step: base-emitter threshold (0.6–0.7 V), current amplification, Darlington pairs, RC timers, oscillators and constant-current sources.'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Commande', 'التحكم', 'Control')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                    {tr(lang, 'Courant I_B', 'بالتيار I_B', 'Current I_B')}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-amber-700 dark:text-amber-400 mt-0.5">
                    {bjtChapterCount}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-amber-700 dark:text-amber-400 mt-0.5">
                    {bjtCatalogCount}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Multimètre ×10/×10k · Code couleurs', 'فاحص BJT · ألوان المقاومات', 'BJT Tester · Color Code')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('bjt')}
              className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours BJT', 'دخول مسار BJT', 'Open BJT Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>

        {/* TRACK 9: MOSFET */}
        <article className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between transition-colors hover:border-sky-500/60">
          <div>
            {/* Schematic Visual Header */}
            <div className="workbench-mat border-b border-stone-800/50 p-5 flex items-center justify-between gap-4">
              <div className="text-stone-100">
                <div className="text-xs font-mono-num text-sky-400">
                  {tr(lang, 'FILIÈRE 09 · EFFET DE CHAMP', 'المسار 09 · تأثير المجال', 'TRACK 09 · FIELD-EFFECT')}
                </div>
                <h2 className="text-2xl font-bold mt-1">
                  {tr(lang, 'Transistors MOSFET', 'ترانزستورات MOSFET', 'MOSFET Transistors')}
                </h2>
                <p className="text-xs font-mono-num text-stone-300 mt-1" dir="ltr">
                  IRLZ44N · IRF9540 · V_GS &gt; V_th · I_G ≈ 0
                </p>
              </div>

              {/* Clean IEEE MOSFET Symbol */}
              <svg viewBox="0 0 110 100" className="w-24 h-24 shrink-0" direction="ltr" aria-hidden="true">
                <circle cx="58" cy="50" r="38" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                <line x1="16" y1="62" x2="43" y2="62" stroke="#38bdf8" strokeWidth="2.5" />
                <line x1="43" y1="30" x2="43" y2="68" stroke="#38bdf8" strokeWidth="3" />
                <line x1="51" y1="30" x2="51" y2="39" stroke="#e2e8f0" strokeWidth="3" />
                <line x1="51" y1="45" x2="51" y2="55" stroke="#e2e8f0" strokeWidth="3" />
                <line x1="51" y1="61" x2="51" y2="70" stroke="#e2e8f0" strokeWidth="3" />
                <line x1="51" y1="34" x2="73" y2="34" stroke="#f59e0b" strokeWidth="2.2" />
                <line x1="73" y1="18" x2="73" y2="34" stroke="#f59e0b" strokeWidth="2.2" />
                <line x1="51" y1="50" x2="73" y2="50" stroke="#e2e8f0" strokeWidth="2" />
                <line x1="51" y1="66" x2="73" y2="66" stroke="#e2e8f0" strokeWidth="2.2" />
                <line x1="73" y1="50" x2="73" y2="82" stroke="#e2e8f0" strokeWidth="2.2" />
                <polygon points="54,50 63,46 63,54" fill="#38bdf8" />
                <text x="10" y="57" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#38bdf8">G</text>
                <text x="79" y="26" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#f59e0b">D</text>
                <text x="79" y="80" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">S</text>
              </svg>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {tr(
                  lang,
                  'Commandez la puissance par une simple tension, sans courant de grille continu : isolant SiO₂, piège du 5 V sur Arduino (R_DS(on)), montages P-MOS, paires CMOS, diode de corps, hacheur Boost et pont en H.',
                  'تعلّم التحكم بالقدرة عبر الجهد وحده دون تيار مستمر في البوابة. ستكتشف عازل SiO₂، وفخ جهد 5 V على أردوينو (R_DS(on))، ودارات P-MOS، وأزواج CMOS، والدايود الداخلي، ورافع الجهد Boost، وجسر H.',
                  'Control power with voltage alone, with no steady gate current: SiO₂ insulator, the 5 V Arduino trap (R_DS(on)), P-MOS circuits, CMOS pairs, body diode, Boost converter and H-bridge.'
                )}
              </p>

              <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Commande', 'التحكم', 'Control')}</dt>
                  <dd className="font-mono-num font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                    {tr(lang, 'Tension V_GS', 'بالجهد V_GS', 'Voltage V_GS')}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Chapitres', 'الفصول', 'Chapters')}</dt>
                  <dd className="font-mono-num font-bold text-sky-700 dark:text-sky-400 mt-0.5">
                    {mosfetChapterCount}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">{tr(lang, 'Montages', 'الدارات', 'Circuits')}</dt>
                  <dd className="font-mono-num font-bold text-sky-700 dark:text-sky-400 mt-0.5">
                    {mosfetCatalogCount}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="p-5 pt-0 flex items-center justify-between gap-3">
            <span className="text-xs font-mono-num text-stone-500 dark:text-stone-400">
              {tr(lang, 'Test verrouillage · Calcul thermique R_DS', 'فاحص قفل البوابة · حاسبة الحرارة', 'Gate-Latch Tester · Thermal Calc')}
            </span>
            <button
              type="button"
              onClick={() => onSelectTrack('mosfet')}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>{tr(lang, 'Ouvrir le cours MOSFET', 'دخول مسار MOSFET', 'Open MOSFET Course')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </article>
      </section>

      {/* Concise Side-by-Side Comparison Strip */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-5">
        <h3 className="text-sm font-bold text-stone-900 dark:text-stone-50 mb-3">
          {tr(lang, 'Repère comparatif rapide : Résistances · Kirchhoff · Condensateurs · Bobines · Diodes · Zener · Moteurs · BJT · MOSFET', 'مقارنة سريعة بين المسارات التسعة', 'Quick Reference: Resistors · Kirchhoff · Capacitors · Inductors · Diodes · Zener · Motors · BJT · MOSFET')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start border-collapse">
            <thead>
              <tr className="border-b border-stone-200 dark:border-stone-800 text-stone-500 dark:text-stone-400">
                <th className="py-2 pe-4 font-semibold">{tr(lang, 'Critère', 'المعيار', 'Criterion')}</th>
                <th className="py-2 pe-4 font-semibold text-rose-700 dark:text-rose-400">{tr(lang, 'Résistances (R)', 'المقاومات (R)', 'Resistors (R)')}</th>
                <th className="py-2 pe-4 font-semibold text-emerald-700 dark:text-emerald-400">Kirchhoff (KVL / KCL)</th>
                <th className="py-2 pe-4 font-semibold text-fuchsia-700 dark:text-fuchsia-400">{tr(lang, 'Condensateurs (C)', 'المكثّفات (C)', 'Capacitors (C)')}</th>
                <th className="py-2 pe-4 font-semibold text-violet-700 dark:text-violet-400">{tr(lang, 'Bobines (L)', 'الوشائع (L)', 'Inductors (L)')}</th>
                <th className="py-2 pe-4 font-semibold text-indigo-700 dark:text-indigo-400">{tr(lang, 'Diodes (1N4148 / 1N4007 / LED)', 'الدايودات (1N4148 / 1N4007 / LED)', 'Diodes (1N4148 / 1N4007 / LED)')}</th>
                <th className="py-2 pe-4 font-semibold text-teal-700 dark:text-teal-400">Zener (1N47xx / BZX)</th>
                <th className="py-2 pe-4 font-semibold text-orange-700 dark:text-orange-400">{tr(lang, 'Moteurs (MCC / asynchrone)', 'المحركات (مستمر / لاتزامني)', 'Motors (DC / induction)')}</th>
                <th className="py-2 pe-4 font-semibold text-amber-700 dark:text-amber-400">BJT (BC547 / 2N3055)</th>
                <th className="py-2 font-semibold text-sky-700 dark:text-sky-400">MOSFET (IRLZ44N / IRF9540)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70 text-stone-700 dark:text-stone-300">
              <tr>
                <td className="py-2.5 pe-4 font-medium">{tr(lang, 'Objet', 'المحور', 'Focus')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'R · G = 1/R · P · tolérance · α', 'R · G = 1/R · P · التفاوت · α', 'R · G = 1/R · P · tolerance · α')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Mailles (∑U=0) · Nœuds (∑I=0) · Thévenin', 'الحلقات (∑U=0) · العقد · ثيفنان', 'KVL Loops · KCL Nodes · Thévenin')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Charge Q · Capacité C · Énergie ½CU² · τ', 'الشحنة Q · السعة C · الطاقة ½CU² · τ', 'Charge Q · Capacitance C · Energy ½CU² · τ')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Champ B · Flux NΦ · Inductance L', 'الحقل B · التدفق NΦ · المحاثة L', 'Field B · Flux NΦ · Inductance L')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Anode (A) · Cathode (K) · V_F · PIV', 'المصعد (A) · المهبط (K) · V_F · PIV', 'Anode (A) · Cathode (K) · V_F · PIV')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'V_Z · I_Z · r_z · P_Z max', 'V_Z · I_Z · r_z · P_Z max', 'V_Z · I_Z · r_z · P_Z max')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Couple T · Vitesse n · Glissement g · η', 'العزم T · السرعة n · الانزلاق g · η', 'Torque T · Speed n · Slip s · η')}</td>
                <td className="py-2.5 pe-4 font-mono-num">Base (B) · Collector (C) · Emitter (E)</td>
                <td className="py-2.5 font-mono-num">Gate (G) · Drain (D) · Source (S)</td>
              </tr>
              <tr>
                <td className="py-2.5 pe-4 font-medium">{tr(lang, 'Mécanisme', 'المبدأ', 'Core Principle')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'Proportionnalité U = R·I, dissipation en chaleur P = R·I²', 'التناسب U = R·I وتبديد حراري P = R·I²', 'Proportionality U = R·I, heat dissipation P = R·I²')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'Conservation (U, I) & réduction (E_th, R_th)', 'حفظ الجهد والتيار والاختزال المكافئ (E_th, R_th)', 'Voltage/current conservation & (E_th, R_th) reduction')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'S’oppose aux variations de tension (i = C·du/dt)', 'يعارض تغيّرات الجهد (i = C·du/dt)', 'Opposes changes in voltage (i = C·du/dt)')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'S’oppose aux variations de courant (u = L·di/dt)', 'تعارض تغيّرات التيار (u = L·di/dt)', 'Opposes changes in current (u = L·di/dt)')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'Conduit dans un seul sens au-delà de V_F (loi exponentielle)', 'يوصل في اتجاه واحد بعد V_F (قانون أُسّي)', 'Conducts one way only beyond V_F (exponential law)')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'Claquage inverse contrôlé : V quasi constante quand I varie', 'انهيار عكسي مضبوط: جهد شبه ثابت مع تغيّر التيار', 'Controlled reverse breakdown: nearly constant V as I varies')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'Force de Laplace F = B·I·L et champ tournant (n_s = 60f/p)', 'قوّة لابلاس F = B·I·L والحقل الدوّار (n_s = 60f/p)', 'Laplace force F = B·I·L and rotating field (n_s = 60f/p)')}</td>
                <td className="py-2.5 pe-4">{tr(lang, 'Courant permanent I_B (V_BE ≈ 0,7 V)', 'تيار مستمر في القاعدة I_B (V_BE ≈ 0.7 V)', 'Steady Base current I_B (V_BE ≈ 0.7 V)')}</td>
                <td className="py-2.5">{tr(lang, 'Champ électrique sans courant (V_GS > V_th, I_G ≈ 0)', 'مجال كهربائي بالجهد دون تيار مستمر (V_GS > V_th, I_G ≈ 0)', 'Electric field by voltage, zero DC current (V_GS > V_th, I_G ≈ 0)')}</td>
              </tr>
              <tr>
                <td className="py-2.5 pe-4 font-medium">{tr(lang, 'Outils labo', 'أدوات المختبر', 'Lab Tools')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Code couleur · Combinaisons E · Puissance · Diviseur', 'رمز الألوان · تركيبات E · القدرة · المقسّم', 'Color Code · E Combos · Wattage · Divider')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Solveur Millman · Réducteur Thévenin', 'حلّال ميلمان · مختزل ثيفنان', 'Millman Solver · Thévenin Reducer')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Code 104K · RC · Lissage · Série', 'رمز 104K · RC · التنعيم · التوالي', '104K Code · RC · Smoothing · Series')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Wheeler · Code CMS · Résonance LC', 'Wheeler · رمز CMS · رنين LC', 'Wheeler · SMD Code · LC Resonance')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'R de LED · Redresseur + C · Roue libre', 'R الـ LED · مقوّم + C · العجلة الحرّة', 'LED R · Rectifier + C · Freewheel')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Calcul de R · Code BZX · Thermique', 'حساب R · رمز BZX · الحرارة', 'R Design · BZX Code · Thermal')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Glissement · Modèle MCC · Treuil · Pas à pas', 'الانزلاق · نموذج المستمر · الرافعة · الخطوي', 'Slip · DC Model · Hoist · Stepper')}</td>
                <td className="py-2.5 pe-4 font-mono-num">{tr(lang, 'Multimètre ×10/×10k · Code couleurs', 'فاحص BJT · ألوان المقاومات', 'BJT Tester · Color Code')}</td>
                <td className="py-2.5 font-mono-num">{tr(lang, 'Verrouillage G · Calcul thermique', 'فاحص قفل البوابة · حاسبة الحرارة', 'Gate Latch · Thermal Calc')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
