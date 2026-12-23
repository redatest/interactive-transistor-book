import { RichText } from './RichText';
import React, { useEffect, useMemo, useState } from 'react';
import { Play, RotateCcw, Search, X } from 'lucide-react';
import { CatalogCategory, CatalogCircuit, Lang, tr } from '../types';
import { ACCENTS, AccentName } from './lesson/accents';

interface Props {
  circuits: CatalogCircuit[];
  lang: Lang;
  onLaunchCatalogSim: (circuitId: string) => void;
  track?: 'bjt' | 'mosfet' | 'kirchhoff' | 'inductor' | 'zener' | 'motor' | 'capacitor' | 'diode' | 'resistor' | 'thyristor';
}

const TRACK_ACCENT: Record<NonNullable<Props['track']>, AccentName> = {
  bjt: 'amber',
  mosfet: 'sky',
  kirchhoff: 'emerald',
  inductor: 'violet',
  zener: 'teal',
  motor: 'orange',
  capacitor: 'fuchsia',
  diode: 'indigo',
  resistor: 'rose',
  thyristor: 'cyan',
};

const CATEGORIES: { id: CatalogCategory; fr: string; ar: string; en: string }[] = [
  { id: 'all', fr: 'Tous', ar: 'الكل', en: 'All' },
  { id: 'basics', fr: 'Bases', ar: 'الأساسيات', en: 'Basics' },
  { id: 'leds', fr: 'LEDs & Clignotants', ar: 'مصابيح ووماضات', en: 'LEDs & Flashers' },
  { id: 'sensors', fr: 'Capteurs & Tactile', ar: 'حساسات ولمس', en: 'Sensors & Touch' },
  { id: 'audio', fr: 'Audio & Sirènes', ar: 'صوتيات وصفارات', en: 'Audio & Sirens' },
  { id: 'power', fr: 'Énergie & Solaire', ar: 'طاقة وشحن شمسي', en: 'Power & Solar' },
  { id: 'testers', fr: 'Testeurs', ar: 'أجهزة فحص', en: 'Testers' },
];

export const CatalogView: React.FC<Props> = ({ circuits, lang, onLaunchCatalogSim, track = 'bjt' }) => {
  const [cat, setCat] = useState<CatalogCategory>('all');
  const [query, setQuery] = useState('');
  const A = ACCENTS[TRACK_ACCENT[track]];

  useEffect(() => {
    setCat('all');
    setQuery('');
  }, [track]);

  const countsByCat = useMemo(() => {
    const counts: Partial<Record<CatalogCategory, number>> = { all: circuits.length };
    for (const c of circuits) {
      counts[c.category] = (counts[c.category] ?? 0) + 1;
    }
    return counts;
  }, [circuits]);

  const visibleCategories = useMemo(
    () => CATEGORIES.filter((c) => c.id === 'all' || (countsByCat[c.id] ?? 0) > 0),
    [countsByCat]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return circuits.filter((c) => {
      if (cat !== 'all' && c.category !== cat) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.titleBi[lang].toLowerCase().includes(q) ||
        c.parts.some((p) => p.toLowerCase().includes(q)) ||
        String(c.page).includes(q)
      );
    });
  }, [circuits, cat, query, lang]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-[1.5px] border-[#0078BF]/50 dark:border-sky-400/40 pb-5">
        <div>
          <p className={`text-[11px] font-mono-num font-bold uppercase tracking-wider ${A.text}`}>
            {track === 'mosfet'
              ? tr(lang, 'Filière MOSFET · Montages de puissance & commande', 'مسار MOSFET · دارات القدرة والتحكم', 'MOSFET Track · Power & Switching Circuits')
              : track === 'kirchhoff'
              ? tr(lang, 'Filière Mailles & Nœuds · Lois de Kirchhoff (KVL & KCL)', 'مسار الحلقات والعقد · قوانين كيرشوف', 'Kirchhoff Track · KVL Loops & KCL Nodes')
              : track === 'inductor'
              ? tr(lang, 'Filière Bobines · Inductance, transformateurs & convertisseurs', 'مسار الوشائع · المحاثة والمحوّلات ومغذّيات التقطيع', 'Inductor Track · Inductance, Transformers & Converters')
              : track === 'zener'
              ? tr(lang, 'Filière Zener · Régulation, protection & références', 'مسار زينر · التنظيم والحماية ومراجع الجهد', 'Zener Track · Regulation, Protection & References')
              : track === 'motor'
              ? tr(lang, 'Filière Moteurs · Entraînement, variation de vitesse & dimensionnement', 'مسار المحركات · الإدارة وتغيير السرعة وتحديد الأبعاد', 'Motor Track · Drives, Speed Control & Sizing')
              : track === 'capacitor'
              ? tr(lang, 'Filière Condensateurs · Stockage, filtrage & temporisation', 'مسار المكثّفات · التخزين والترشيح والتوقيت', 'Capacitor Track · Storage, Filtering & Timing')
              : track === 'diode'
              ? tr(lang, 'Filière Diodes · Redressement, LED, protection & mise en forme', 'مسار الدايودات · التقويم و LED والحماية وتشكيل الإشارات', 'Diode Track · Rectification, LEDs, Protection & Signal Shaping')
              : track === 'resistor'
              ? tr(lang, 'Filière Résistances · Polarisation, mesure, puissance & capteurs', 'مسار المقاومات · الاستقطاب والقياس والقدرة والحساسات', 'Resistor Track · Biasing, Sensing, Power & Sensors')
              : track === 'thyristor'
              ? tr(lang, 'Filière Thyristors · Commande du secteur, variateurs & protections', 'مسار الثايرستورات · التحكّم في الشبكة والمُخفِّتات والحماية', 'Thyristor Track · Mains Control, Dimmers & Protection')
              : '1-100 Transistor Circuits · Colin Mitchell'}
          </p>
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50 mt-1">
            {track === 'mosfet'
              ? tr(lang, 'Explorateur de montages MOSFET', 'دليل دارات الموسفيت التطبيقية', 'MOSFET Circuit Explorer')
              : track === 'kirchhoff'
              ? tr(lang, 'Explorateur de réseaux KVL / KCL', 'دليل شبكات كيرشوف التطبيقية', 'Kirchhoff Circuit Explorer')
              : track === 'inductor'
              ? tr(lang, 'Explorateur de montages à bobines', 'دليل الدارات ذات الوشائع', 'Inductor Circuit Explorer')
              : track === 'zener'
              ? tr(lang, 'Explorateur de montages Zener', 'دليل دارات زينر', 'Zener Circuit Explorer')
              : track === 'motor'
              ? tr(lang, 'Explorateur de montages à moteurs', 'دليل دارات المحركات', 'Motor Circuit Explorer')
              : track === 'capacitor'
              ? tr(lang, 'Explorateur de montages à condensateurs', 'دليل دارات المكثّفات', 'Capacitor Circuit Explorer')
              : track === 'diode'
              ? tr(lang, 'Explorateur de montages à diodes', 'دليل دارات الدايودات', 'Diode Circuit Explorer')
              : track === 'resistor'
              ? tr(lang, 'Explorateur de montages à résistances', 'دليل دارات المقاومات', 'Resistor Circuit Explorer')
              : track === 'thyristor'
              ? tr(lang, 'Explorateur de montages à thyristors', 'دليل دارات الثايرستورات', 'Thyristor Circuit Explorer')
              : tr(lang, 'Explorateur de circuits concrets', 'دليل الدارات التطبيقية من الكتاب', 'Hands-On Circuit Explorer')}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-300 mt-1 max-w-2xl">
            {track === 'mosfet'
              ? tr(
                  lang,
                  'Parcourez les montages MOSFET essentiels (N-MOS, P-MOS, CMOS, Boost, Pont en H, charge constante) et lancez directement leur simulation.',
                  'تصفّح أهم دارات الموسفيت (N-MOS وP-MOS وCMOS وBoost وجسر H والحِمل بتيار ثابت) وافتح محاكاتها التفاعلية مباشرة.',
                  'Browse the essential MOSFET circuits (N-MOS, P-MOS, CMOS, Boost, H-bridge, constant-current load) and launch their interactive simulation directly.'
                )
              : track === 'kirchhoff'
              ? tr(
                  lang,
                  'Testez des réseaux concrets : pont diviseur en charge, deux sources, nœuds (KCL), piège des LEDs en parallèle, Millman, pont de Wheatstone et résistance interne r_i d’une pile.',
                  'اختبر شبكات عملية: مقسّم الجهد تحت الحِمل، مصدران، العقد (KCL)، فخّ مصابيح LED على التوازي، ميلمان، جسر ويتستون، والمقاومة الداخلية r_i للبطارية.',
                  'Test real networks: loaded voltage divider, two sources, nodes (KCL), the parallel-LED trap, Millman, Wheatstone bridge and a battery’s internal resistance r_i.'
                )
              : track === 'inductor'
              ? tr(
                  lang,
                  'Testez des montages concrets : bobine à air, antenne ferrite, relais et diode de roue libre, convertisseur Buck, filtres LC, transformateur, recharge sans fil et saturation.',
                  'اختبر دارات عملية: وشيعة هوائية، هوائي فريت، مرحّل ودايود حماية، محوّل Buck، مرشحات LC، محوّل، شحن لاسلكي وتشبّع.',
                  'Test real circuits: air-core coil, ferrite antenna, relay and flyback diode, Buck converter, LC filters, transformer, wireless charging and saturation.'
                )
              : track === 'zener'
              ? tr(
                  lang,
                  'Testez des montages concrets : régulateur shunt 5,1 V, ballast transistor, protection de grille et d’entrée CAN, écrêteur, associations série/parallèle, référence compensée et pièges thermiques.',
                  'اختبر دارات عملية: منظّم تفرعي 5.1 V، ترانزستور تمرير، حماية البوابة ومدخل ADC، مقلّم، تركيبات التوالي والتوازي، مرجع معوَّض وفخاخ حرارية.',
                  'Test real circuits: 5.1 V shunt regulator, transistor ballast, gate and ADC-input protection, clipper, series/parallel combinations, compensated reference and thermal traps.'
                )
              : track === 'motor'
              ? tr(
                  lang,
                  'Testez des montages concrets : jouet 6 V, essuie-glace calé, perceuse, pompe, démarrage direct, convoyeur, ventilateur à variateur, synchrone et cos φ, imprimante 3D, perte de pas, drone, hacheur et treuil.',
                  'اختبر دارات عملية: لعبة 6 V، ماسحة متوقّفة، مثقب، مضخّة، إقلاع مباشر، ناقل، مروحة بمغيّر، تزامني و cos φ، طابعة ثلاثية الأبعاد، ضياع الخطوات، طائرة مسيّرة، مقطّع ورافعة.',
                  'Test real circuits: 6 V toy, stalled wiper, drill, pump, direct-on-line start, conveyor, fan on a drive, synchronous and cos φ, 3D printer, missed steps, drone, chopper and hoist.'
                )
              : track === 'capacitor'
              ? tr(
                  lang,
                  'Testez des montages concrets : flash photo, supercondensateur, courant d’appel, série déséquilibrée, liaison audio, alimentation capacitive, moteur monophasé, anti-rebond, MLI filtrée, découplage, électrolytique gonflé, alimentation lissée et minuterie 555.',
                  'اختبر دارات عملية: وميض التصوير، مكثّف فائق، تيار الاندفاع، توالٍ غير متوازن، ربط صوتي، تغذية سعوية، محرّك أحادي الطور، مانع الارتداد، PWM مرشّحة، فصل التغذية، كهركيميائي منتفخ، تغذية منعّمة ومؤقّت 555.',
                  'Test real circuits: camera flash, supercapacitor, inrush current, unbalanced series bank, audio coupling, capacitive dropper, single-phase motor, debounce, filtered PWM, decoupling, bulging electrolytic, smoothed supply and 555 timer.'
                )
              : track === 'diode'
              ? tr(
                  lang,
                  'Testez des montages concrets : protection de polarité, voyants LED 12 V et USB, thermomètre à diode, chargeur simple alternance, alimentations filtrées, limiteur audio, protection d’entrée, restitution de continu et diodes de roue libre.',
                  'اختبر دارات عملية: حماية القطبية، مؤشّرات LED على 12 V و USB، ميزان حرارة بدايود، شاحن أحادي النصف، تغذيات مرشَّحة، محدّد صوتي، حماية المدخل، استرجاع المركّبة المستمرة ودايودات العجلة الحرّة.',
                  'Test real circuits: polarity protection, 12 V and USB LED indicators, diode thermometer, half-wave charger, filtered supplies, audio limiter, input protection, DC restorer and freewheel diodes.'
                )
              : track === 'thyristor'
              ? tr(
                  lang,
                  'Testez des montages concrets : alarme à mémoire, protection crowbar, demi-chauffe, générateur à DIAC, allumeur à SIDAC, TRIAC piloté par microcontrôleur, variateur de lampe, halogène progressif, ventilateur, thermostat à train d’ondes, relais statique et dissipateur.',
                  'اختبر دارات عملية: إنذار بذاكرة، حماية crowbar، نصف التسخين، مولّد بـ DIAC، مُشعل بـ SIDAC، TRIAC يقوده متحكّم، مُخفِّت مصباح، هالوجين تدريجي، مروحة، منظّم حرارة بقطار موجات، مرحّل صلب ومبدّد حراري.',
                  'Test real circuits: latching alarm, crowbar protection, half-heat, DIAC pulser, SIDAC igniter, MCU-driven TRIAC, lamp dimmer, halogen soft start, fan control, burst-fired thermostat, solid-state relay and heatsink.'
                )
              : track === 'resistor'
              ? tr(
                  lang,
                  'Testez des montages concrets : pull-up, chaîne haute tension, résistances en parallèle, shunt de mesure, chute de tension qui chauffe, surveillance de batterie, température d’enroulement, volume, réglage de courant, ventilateur à CTN, sonde Pt1000 et veilleuse à LDR.',
                  'اختبر دارات عملية: مقاومة سحب، سلسلة جهد عالٍ، مقاومات على التوازي، مقاومة قياس التيار، مقاومة إسقاط ساخنة، مراقبة البطارية، حرارة الملف، التحكم في الصوت، ضبط التيار، مروحة بـ NTC، مسبار Pt1000 وإنارة ليلية بـ LDR.',
                  'Test real circuits: pull-up, high-voltage chain, parallel resistors, current shunt, hot dropper, battery monitor, winding temperature, volume control, current adjust, NTC fan, Pt1000 probe and LDR night light.'
                )
              : tr(
                  lang,
                  'Parcourez les montages emblématiques du livre, avec leur page exacte et leurs composants, puis lancez directement leur simulation interactive.',
                  'تصفّح أشهر دارات الكتاب مع رقم الصفحة والمكوّنات الحقيقية وافتح محاكاتها التفاعلية مباشرة.',
                  'Browse iconic circuits from the book with exact page numbers and real components, then launch their interactive simulations.'
                )}
          </p>
        </div>

        <div className="relative w-full md:w-80 shrink-0">
          <Search className="w-4 h-4 text-[#0078BF]/70 dark:text-sky-400/70 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              track === 'mosfet'
                ? tr(lang, 'Chercher (IRLZ44N, P-MOS, Boost...)', 'ابحث (IRLZ44N، P-MOS، Boost...)', 'Search (IRLZ44N, P-MOS, Boost...)')
                : track === 'kirchhoff'
                ? tr(lang, 'Chercher (KVL, Millman, Pont...)', 'ابحث (KVL، ميلمان، جسر...)', 'Search (KVL, Millman, Bridge...)')
                : track === 'inductor'
                ? tr(lang, 'Chercher (relais, Buck, 22 µH...)', 'ابحث (مرحّل، Buck، 22 µH...)', 'Search (relay, Buck, 22 µH...)')
                : track === 'zener'
                ? tr(lang, 'Chercher (5V1, BZX, ballast...)', 'ابحث (5V1، BZX، تمرير...)', 'Search (5V1, BZX, ballast...)')
                : track === 'motor'
                ? tr(lang, 'Chercher (BLDC, PWM, 1500 min⁻¹...)', 'ابحث (BLDC، PWM، 1500 min⁻¹...)', 'Search (BLDC, PWM, 1500 rpm...)')
                : track === 'capacitor'
                ? tr(lang, 'Chercher (ESR, RC, 555...)', 'ابحث (ESR، RC، 555...)', 'Search (ESR, RC, 555...)')
                : track === 'diode'
                ? tr(lang, 'Chercher (1N4007, LED, pont...)', 'ابحث (1N4007، LED، جسر...)', 'Search (1N4007, LED, bridge...)')
                : track === 'resistor'
                ? tr(lang, 'Chercher (4k7, shunt, CTN...)', 'ابحث (4k7، شنت، NTC...)', 'Search (4k7, shunt, NTC...)')
                : track === 'thyristor'
                ? tr(lang, 'Chercher (TRIAC, DB3, MOC...)', 'ابحث (TRIAC، DB3، MOC...)', 'Search (TRIAC, DB3, MOC...)')
                : tr(lang, 'Chercher (BC547, LDR, p. 50...)', 'ابحث (BC547، LDR، صفحة 50...)', 'Search (BC547, LDR, p. 50...)')
            }
            className="w-full ps-9 pe-8 py-2 text-sm border-[1.5px] border-[#0078BF]/50 dark:border-sky-400/40 bg-white dark:bg-[#0d1b2c] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#0078BF] dark:focus:border-sky-400 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={tr(lang, 'Effacer la recherche', 'مسح البحث', 'Clear search')}
              className="absolute top-1/2 -translate-y-1/2 end-2.5 p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Strip + Live Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center border border-[#0078BF]/45 dark:border-sky-400/35 bg-white/70 dark:bg-[#0d1b2c]/70 divide-x divide-[#0078BF]/25 dark:divide-sky-400/20 rtl:divide-x-reverse">
          {visibleCategories.map((c) => {
            const active = cat === c.id;
            const count = countsByCat[c.id] ?? 0;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#0078BF] text-[#FAF8F2] dark:bg-sky-500 dark:text-slate-950'
                    : 'text-[#005892] dark:text-sky-200 hover:bg-[#0078BF]/10 dark:hover:bg-sky-400/15'
                }`}
              >
                <span>{c[lang]}</span>
                <span className={`font-mono-num text-[10px] ${active ? 'opacity-85' : 'text-[#00875A] dark:text-emerald-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {(cat !== 'all' || query.trim()) && (
          <div className="flex items-center gap-3 text-xs font-mono-num text-slate-600 dark:text-slate-300">
            <span>
              {tr(lang, `${filtered.length} / ${circuits.length} affiché(s)`, `${filtered.length} / ${circuits.length} ظاهر`, `${filtered.length} / ${circuits.length} shown`)}
            </span>
            <button
              type="button"
              onClick={() => {
                setCat('all');
                setQuery('');
              }}
              className="inline-flex items-center gap-1 font-bold text-[#0078BF] dark:text-sky-400 hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{tr(lang, 'Réinitialiser', 'إعادة ضبط', 'Reset')}</span>
            </button>
          </div>
        )}
      </div>

      {/* Circuit Cards Grid */}
      {filtered.length === 0 ? (
        <div className="riso-card py-12 px-6 text-center flex flex-col items-center gap-3">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            {tr(lang, 'Aucun circuit ne correspond à votre recherche.', 'لا توجد دارات مطابقة لبحثك.', 'No circuits match your search.')}
          </p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setQuery('');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-[#0078BF] dark:border-sky-400 text-xs font-bold text-[#0078BF] dark:text-sky-300 hover:bg-[#0078BF] hover:text-white dark:hover:bg-sky-500 dark:hover:text-slate-950 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Afficher tous les circuits', 'عرض كل الدارات', 'Show all circuits')}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const num = circuits.findIndex((c) => c.id === item.id) + 1;
            const useChPrefix = track === 'inductor' || track === 'zener' || track === 'motor' || track === 'capacitor' || track === 'diode' || track === 'resistor' || track === 'thyristor';
            return (
              <article
                key={item.id}
                className="riso-card riso-shadow-blue p-5 flex flex-col justify-between gap-4 transition-transform"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-num text-slate-500 dark:text-slate-400" dir="ltr">
                    <span className={`font-extrabold ${A.text}`}>#{String(num).padStart(2, '0')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{useChPrefix ? 'Ch.' : 'p.'} {item.page}</span>
                    {item.transistors.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.transistors.join(' + ')}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="text-[#00875A] dark:text-emerald-400 font-semibold">{item.supply}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 leading-snug">
                    {item.titleBi[lang]}
                  </h3>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <RichText text={item.concept[lang]} />
                  </div>
                </div>

                <div className="pt-3 border-t border-[#0078BF]/25 dark:border-sky-400/25 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400 truncate" dir="ltr">
                    {item.parts.slice(0, 4).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onLaunchCatalogSim(item.id)}
                    className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap transition-colors ${A.primary}`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{tr(lang, 'Simuler', 'محاكاة', 'Simulate')}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
