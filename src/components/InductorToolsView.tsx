import React, { useMemo, useState } from 'react';
import { Calculator, Palette, Radio, Ruler, Zap } from 'lucide-react';
import { Lang, tr } from '../types';
import { buckRipple, decodeInductorCode, fmtA, fmtH, fmtHz, fmtOhm, solenoidInductance, wheelerInductance } from '../utils/inductorPhysics';

interface Props {
  lang: Lang;
}

const Field: React.FC<{ label: string; value: number; onChange: (v: number) => void; unit: string; step?: number; min?: number }> = ({ label, value, onChange, unit, step = 1, min = 0 }) => (
  <label className="flex flex-col gap-1 text-xs">
    <span className="text-stone-600 dark:text-stone-400">{label}</span>
    <div className="flex items-center rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 overflow-hidden">
      <input
        type="number"
        value={value}
        step={step}
        min={min}
        onChange={(e) => onChange(Math.max(min, Number(e.target.value) || 0))}
        className="w-full px-2.5 py-1.5 bg-transparent font-mono-num text-sm text-stone-900 dark:text-stone-100 focus:outline-none"
        dir="ltr"
      />
      <span className="px-2 text-stone-500 font-mono-num text-xs">{unit}</span>
    </div>
  </label>
);

const Result: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-violet-700 dark:text-violet-400' }) => (
  <div className="rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800 p-2.5">
    <div className="text-[11px] text-stone-500 dark:text-stone-400">{label}</div>
    <div className={`font-mono-num text-base font-bold ${tone}`} dir="ltr">
      {value}
    </div>
  </div>
);

const Card: React.FC<{ icon: React.ReactNode; title: string; subtitle: string; children: React.ReactNode }> = ({ icon, title, subtitle, children }) => (
  <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-5 flex flex-col gap-4">
    <div>
      <div className="flex items-center gap-2 text-sm font-bold text-stone-900 dark:text-stone-50">
        {icon}
        {title}
      </div>
      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">{subtitle}</p>
    </div>
    {children}
  </section>
);

// Inductor colour code (values in µH)
const COLORS = [
  { name: { fr: 'Noir', ar: 'أسود', en: 'Black' }, hex: '#111827', digit: 0, mult: 1 },
  { name: { fr: 'Marron', ar: 'بنّي', en: 'Brown' }, hex: '#78350f', digit: 1, mult: 10 },
  { name: { fr: 'Rouge', ar: 'أحمر', en: 'Red' }, hex: '#dc2626', digit: 2, mult: 100 },
  { name: { fr: 'Orange', ar: 'برتقالي', en: 'Orange' }, hex: '#f97316', digit: 3, mult: 1000 },
  { name: { fr: 'Jaune', ar: 'أصفر', en: 'Yellow' }, hex: '#facc15', digit: 4, mult: 10000 },
  { name: { fr: 'Vert', ar: 'أخضر', en: 'Green' }, hex: '#16a34a', digit: 5, mult: NaN },
  { name: { fr: 'Bleu', ar: 'أزرق', en: 'Blue' }, hex: '#2563eb', digit: 6, mult: NaN },
  { name: { fr: 'Violet', ar: 'بنفسجي', en: 'Violet' }, hex: '#7c3aed', digit: 7, mult: NaN },
  { name: { fr: 'Gris', ar: 'رمادي', en: 'Grey' }, hex: '#6b7280', digit: 8, mult: NaN },
  { name: { fr: 'Blanc', ar: 'أبيض', en: 'White' }, hex: '#f5f5f4', digit: 9, mult: NaN },
  { name: { fr: 'Or', ar: 'ذهبي', en: 'Gold' }, hex: '#ca8a04', digit: NaN, mult: 0.1 },
  { name: { fr: 'Argent', ar: 'فضّي', en: 'Silver' }, hex: '#a8a29e', digit: NaN, mult: 0.01 },
];

const E6 = [1, 1.5, 2.2, 3.3, 4.7, 6.8];
const nextE6 = (uH: number) => {
  const dec = 10 ** Math.floor(Math.log10(uH));
  for (const m of [...E6, 10]) if (m * dec >= uH * 0.999) return +(m * dec).toPrecision(2);
  return uH;
};

export const InductorToolsView: React.FC<Props> = ({ lang }) => {
  // Coil designer
  const [n, setN] = useState(30);
  const [dMM, setDMM] = useState(8);
  const [lMM, setLMM] = useState(15);
  const [mur, setMur] = useState(1);
  const [targetUH, setTargetUH] = useState(10);
  const coil = useMemo(() => {
    const d = dMM / 1000;
    const l = lMM / 1000;
    const sol = solenoidInductance(n, l, d, mur);
    const wh = wheelerInductance(n, l, d) * mur;
    const dIn = dMM / 25.4;
    const lIn = lMM / 25.4;
    const nNeeded = Math.sqrt((targetUH / mur) * (18 * dIn + 40 * lIn)) / dIn;
    return { sol, wh, nNeeded, valid: l > 0.4 * d };
  }, [n, dMM, lMM, mur, targetUH]);

  // Marking
  const [code, setCode] = useState('4R7');
  const decoded = decodeInductorCode(code);
  const [bands, setBands] = useState<[number, number, number]>([2, 2, 1]);
  const [tol, setTol] = useState<'gold' | 'silver' | 'none'>('silver');
  const bandValue = (COLORS[bands[0]].digit * 10 + COLORS[bands[1]].digit) * COLORS[bands[2]].mult;

  // Reactance & resonance
  const [lmH, setLmH] = useState(1);
  const [cuF, setCuF] = useState(10);
  const [fHz, setFHz] = useState(1000);
  const w = 2 * Math.PI * fHz;
  const xl = w * lmH * 1e-3;
  const xc = 1 / (w * cuF * 1e-6);
  const f0 = 1 / (2 * Math.PI * Math.sqrt(lmH * 1e-3 * cuF * 1e-6));

  // Buck sizing
  const [vin, setVin] = useState(12);
  const [vout, setVout] = useState(5);
  const [fsw, setFsw] = useState(500);
  const [iout, setIout] = useState(2);
  const [ripplePct, setRipplePct] = useState(30);
  const buck = useMemo(() => {
    const vo = Math.min(vout, vin * 0.99);
    const d = vo / vin;
    const lMin = ((vin - vo) * d) / ((ripplePct / 100) * iout * fsw * 1e3);
    const lStd = nextE6(lMin * 1e6);
    const { ripple } = buckRipple(vin, vo, lStd * 1e-6, fsw * 1e3);
    return { d, lMin, lStd, ripple, ipk: iout + ripple / 2 };
  }, [vin, vout, fsw, iout, ripplePct]);

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-5">
        <p className="text-xs font-mono-num text-violet-700 dark:text-violet-400">
          {tr(lang, 'Filière Bobines · Outils de l’atelier', 'مسار الوشائع · أدوات الورشة', 'Inductor Track · Workshop Tools')}
        </p>
        <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50 mt-1">
          {tr(lang, 'Calculateurs pour bobines', 'حاسبات الوشائع', 'Inductor Calculators')}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          icon={<Ruler className="w-4 h-4 text-violet-600" />}
          title={tr(lang, 'Concepteur de bobine à une couche', 'مصمّم وشيعة بطبقة واحدة', 'Single-Layer Coil Designer')}
          subtitle={tr(
            lang,
            'Compare la formule du solénoïde long et la formule empirique de Wheeler (plus réaliste pour les bobines courtes).',
            'يقارن صيغة الوشيعة الطويلة بصيغة Wheeler التجريبية (أكثر واقعية للوشائع القصيرة).',
            'Compares the long-solenoid formula with Wheeler’s empirical formula (more realistic for short coils).'
          )}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Field label={tr(lang, 'Spires N', 'اللفّات N', 'Turns N')} value={n} onChange={setN} unit="" />
            <Field label={tr(lang, 'Diamètre', 'القطر', 'Diameter')} value={dMM} onChange={setDMM} unit="mm" step={0.5} />
            <Field label={tr(lang, 'Longueur', 'الطول', 'Length')} value={lMM} onChange={setLMM} unit="mm" step={0.5} />
            <Field label="µr" value={mur} onChange={(v) => setMur(Math.max(1, v))} unit="" min={1} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Result label={tr(lang, 'Solénoïde long µ0µrN²A/l', 'الوشيعة الطويلة µ0µrN²A/l', 'Long solenoid µ0µrN²A/l')} value={fmtH(coil.sol)} tone="text-stone-700 dark:text-stone-300" />
            <Result label={tr(lang, 'Wheeler (× µr)', 'Wheeler (× µr)', 'Wheeler (× µr)')} value={fmtH(coil.wh)} />
          </div>
          {!coil.valid && (
            <p className="text-xs text-rose-700 dark:text-rose-300">
              {tr(lang, 'l < 0,4·d : hors du domaine de validité de Wheeler.', 'l < 0.4·d: خارج مجال صلاحية صيغة Wheeler.', 'l < 0.4·d: outside the validity range of Wheeler’s formula.')}
            </p>
          )}
          <div className="grid grid-cols-2 gap-3 items-end">
            <Field label={tr(lang, 'Inductance visée', 'المحاثة المطلوبة', 'Target inductance')} value={targetUH} onChange={setTargetUH} unit="µH" step={0.1} />
            <Result label={tr(lang, 'Spires nécessaires (Wheeler)', 'اللفّات اللازمة (Wheeler)', 'Turns needed (Wheeler)')} value={`${Math.ceil(coil.nNeeded)}`} />
          </div>
        </Card>

        <Card
          icon={<Palette className="w-4 h-4 text-violet-600" />}
          title={tr(lang, 'Décodeur de marquage', 'فاكّ رموز الوسم', 'Marking Decoder')}
          subtitle={tr(
            lang,
            'Code CMS (« 100 », « 4R7 », « 47N ») et code couleurs des bobines axiales : valeurs en µH.',
            'رمز CMS («100»، «4R7»، «47N») ورمز الألوان للوشائع المحورية: القيم بالميكروهنري.',
            'SMD code (“100”, “4R7”, “47N”) and axial-inductor colour code: values in µH.'
          )}
        >
          <div className="grid grid-cols-2 gap-3 items-end">
            <label className="flex flex-col gap-1 text-xs">
              <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Code CMS', 'رمز CMS', 'SMD code')}</span>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.slice(0, 4))}
                className="px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 font-mono-num text-sm uppercase"
                dir="ltr"
              />
            </label>
            <Result
              label={tr(lang, 'Valeur', 'القيمة', 'Value')}
              value={decoded === null ? tr(lang, 'Code inconnu', 'رمز غير معروف', 'Unknown code') : fmtH(decoded * 1e-6)}
              tone={decoded === null ? 'text-rose-600' : undefined}
            />
          </div>

          <div className="flex items-center gap-4">
            <svg viewBox="0 0 200 50" className="w-48 shrink-0" direction="ltr" aria-hidden="true">
              <line x1={0} y1={25} x2={200} y2={25} stroke="#a8a29e" strokeWidth={3} />
              <rect x={40} y={8} width={120} height={34} rx={14} fill="#d6d3d1" />
              {[0, 1, 2].map((i) => (
                <rect key={i} x={60 + i * 18} y={8} width={10} height={34} fill={COLORS[bands[i]].hex} />
              ))}
              {tol !== 'none' && <rect x={136} y={8} width={8} height={34} fill={tol === 'gold' ? '#ca8a04' : '#a8a29e'} stroke="#57534e" strokeWidth={0.5} />}
            </svg>
            <Result label={tr(lang, 'Valeur', 'القيمة', 'Value')} value={`${fmtH(bandValue * 1e-6)} ±${tol === 'gold' ? 5 : tol === 'silver' ? 10 : 20} %`} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[0, 1, 2].map((b) => (
              <label key={b} className="flex flex-col gap-1">
                <span className="text-stone-600 dark:text-stone-400">
                  {b < 2 ? tr(lang, `Chiffre ${b + 1}`, `الرقم ${b + 1}`, `Digit ${b + 1}`) : tr(lang, 'Multiplicateur', 'المضاعف', 'Multiplier')}
                </span>
                <select
                  value={bands[b]}
                  onChange={(e) => {
                    const next = [...bands] as [number, number, number];
                    next[b] = Number(e.target.value);
                    setBands(next);
                  }}
                  className="px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950"
                >
                  {COLORS.map((c, i) =>
                    (b < 2 ? Number.isFinite(c.digit) : Number.isFinite(c.mult)) ? (
                      <option key={i} value={i}>
                        {c.name[lang]} {b < 2 ? `(${c.digit})` : `(×${c.mult})`}
                      </option>
                    ) : null
                  )}
                </select>
              </label>
            ))}
            <label className="flex flex-col gap-1">
              <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Tolérance', 'الدقّة', 'Tolerance')}</span>
              <select value={tol} onChange={(e) => setTol(e.target.value as typeof tol)} className="px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950">
                <option value="gold">{tr(lang, 'Or ±5 %', 'ذهبي ±5 %', 'Gold ±5 %')}</option>
                <option value="silver">{tr(lang, 'Argent ±10 %', 'فضّي ±10 %', 'Silver ±10 %')}</option>
                <option value="none">{tr(lang, 'Aucune ±20 %', 'بدون ±20 %', 'None ±20 %')}</option>
              </select>
            </label>
          </div>
          <p className="text-[11px] text-stone-500 dark:text-stone-400">
            {tr(
              lang,
              'Certaines bobines militaires portent une large bande argent en tête (identification) : ignorez-la. Une bande or entre deux chiffres joue le rôle de virgule.',
              'تحمل بعض الوشائع العسكرية شريطاً فضّياً عريضاً في البداية (للتعريف): تجاهله. والشريط الذهبي بين رقمين يقوم مقام الفاصلة العشرية.',
              'Some military-grade inductors carry a wide leading silver band (identification): ignore it. A gold band between two digits acts as the decimal point.'
            )}
          </p>
        </Card>

        <Card
          icon={<Radio className="w-4 h-4 text-violet-600" />}
          title={tr(lang, 'Réactance & résonance LC', 'المفاعلة والرنين LC', 'Reactance & LC Resonance')}
          subtitle={tr(lang, 'X_L = 2πfL, X_C = 1/(2πfC) et fréquence de résonance f₀.', 'X_L = 2πfL و X_C = 1/(2πfC) وتردد الرنين f₀.', 'X_L = 2πfL, X_C = 1/(2πfC) and the resonant frequency f₀.')}
        >
          <div className="grid grid-cols-3 gap-3">
            <Field label="L" value={lmH} onChange={setLmH} unit="mH" step={0.1} />
            <Field label="C" value={cuF} onChange={setCuF} unit="µF" step={0.1} />
            <Field label="f" value={fHz} onChange={setFHz} unit="Hz" step={10} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Result label="X_L" value={fmtOhm(xl)} />
            <Result label="X_C" value={fmtOhm(xc)} tone="text-sky-700 dark:text-sky-400" />
            <Result label="f₀" value={fmtHz(f0)} tone="text-emerald-700 dark:text-emerald-400" />
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            {fHz < f0
              ? tr(lang, 'f < f₀ : X_C > X_L, le circuit série est capacitif.', 'f < f₀: X_C > X_L، الدارة التسلسلية سعوية.', 'f < f₀: X_C > X_L, the series circuit is capacitive.')
              : tr(lang, 'f > f₀ : X_L > X_C, le circuit série est inductif.', 'f > f₀: X_L > X_C، الدارة التسلسلية حثّية.', 'f > f₀: X_L > X_C, the series circuit is inductive.')}
          </p>
        </Card>

        <Card
          icon={<Zap className="w-4 h-4 text-violet-600" />}
          title={tr(lang, 'Choisir la self d’un convertisseur Buck', 'اختيار وشيعة محوّل Buck', 'Sizing a Buck Converter Choke')}
          subtitle={tr(
            lang,
            'Calcule L minimale pour l’ondulation visée, la valeur normalisée E6 au-dessus et le courant de saturation conseillé.',
            'يحسب L الدنيا للتموّج المطلوب، والقيمة القياسية E6 الأعلى منها، وتيار التشبّع الموصى به.',
            'Computes the minimum L for the target ripple, the next E6 standard value and the recommended saturation current.'
          )}
        >
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <Field label="V_in" value={vin} onChange={setVin} unit="V" step={0.5} />
            <Field label="V_out" value={vout} onChange={setVout} unit="V" step={0.1} />
            <Field label="f" value={fsw} onChange={setFsw} unit="kHz" step={10} />
            <Field label="I_out" value={iout} onChange={setIout} unit="A" step={0.1} />
            <Field label="ΔI / I_out" value={ripplePct} onChange={setRipplePct} unit="%" step={5} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Result label="D" value={`${(buck.d * 100).toFixed(1)} %`} tone="text-amber-700 dark:text-amber-400" />
            <Result label="L_min" value={fmtH(buck.lMin)} tone="text-stone-700 dark:text-stone-300" />
            <Result label={tr(lang, 'Valeur E6', 'القيمة E6', 'E6 value')} value={fmtH(buck.lStd * 1e-6)} />
            <Result label={tr(lang, 'I_sat conseillé', 'I_sat الموصى به', 'Recommended I_sat')} value={`≥ ${fmtA(buck.ipk * 1.3)}`} tone="text-rose-700 dark:text-rose-400" />
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400 flex items-start gap-1.5">
            <Calculator className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span dir="ltr" className="font-mono-num">
              L = (V_in − V_out)·D / (ΔI·f) · ΔI({fmtH(buck.lStd * 1e-6)}) = {fmtA(buck.ripple)} · I_pk = {fmtA(buck.ipk)}
            </span>
          </p>
        </Card>
      </div>
    </div>
  );
};
