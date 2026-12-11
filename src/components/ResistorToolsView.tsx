import React, { useMemo, useState } from 'react';
import { Flame, Palette, Shuffle, SplitSquareVertical } from 'lucide-react';
import { Lang, tr } from '../types';
import {
  colorBands,
  deratedPower,
  DIGIT_BANDS,
  dividerWorstCase,
  ESeries,
  fmtA,
  fmtOhm,
  fmtV,
  fmtW,
  hotSpot,
  MULT_BANDS,
  nearestE,
  RATINGS,
  SERIES,
  seriesForTol,
  TOL_BANDS,
} from '../utils/resistorPhysics';
import { BandStrip } from './ResistorBench';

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

const Result: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-rose-700 dark:text-rose-400' }) => (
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

const Seg: React.FC<{ options: { id: string; label: string }[]; value: string; onChange: (id: string) => void }> = ({ options, value, onChange }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900 w-fit">
    {options.map((o) => (
      <button
        key={o.id}
        type="button"
        onClick={() => onChange(o.id)}
        className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${value === o.id ? 'bg-rose-600 text-white' : 'text-stone-600 dark:text-stone-300'}`}
      >
        {o.label}
      </button>
    ))}
  </div>
);

const ColorSelect: React.FC<{ label: string; value: number; options: { v: number; color: string; name: string }[]; onChange: (v: number) => void }> = ({ label, value, options, onChange }) => (
  <label className="flex flex-col gap-1 text-xs">
    <span className="text-stone-600 dark:text-stone-400">{label}</span>
    <div className="flex items-center gap-1.5">
      <span className="w-4 h-4 rounded border border-stone-400 shrink-0" style={{ background: options.find((o) => o.v === value)?.color }} />
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100"
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.name}
          </option>
        ))}
      </select>
    </div>
  </label>
);

const BAD = 'text-rose-700 dark:text-rose-400';
const GOOD = 'text-emerald-700 dark:text-emerald-400';

/** Toutes les valeurs d'une série entre 1 Ω et 10 MΩ. */
const allValues = (s: ESeries) => {
  const out: number[] = [];
  for (let e = 0; e <= 6; e++) for (const m of SERIES[s]) out.push(+(m * 10 ** e).toPrecision(3));
  out.push(1e7);
  return out;
};

export const ResistorToolsView: React.FC<Props> = ({ lang }) => {
  // 1. Code couleur
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [val, setVal] = useState(4700);
  const [tol, setTol] = useState(5);
  const [nBands, setNBands] = useState<4 | 5>(4);
  const [digits, setDigits] = useState([4, 7, 0]);
  const [mult, setMult] = useState(2);
  const [dTol, setDTol] = useState(5);
  const decoded = useMemo(() => {
    const d = nBands === 4 ? digits[0] * 10 + digits[1] : digits[0] * 100 + digits[1] * 10 + digits[2];
    return +(d * 10 ** mult).toPrecision(6);
  }, [digits, mult, nBands]);
  const enc = useMemo(() => colorBands(Math.max(0.1, val), tol), [val, tol]);
  const eSeries = seriesForTol(tol);
  const eNear = nearestE(Math.max(0.1, val), eSeries);

  // 2. Combinaisons série / parallèle
  const [target, setTarget] = useState(5000);
  const [cs, setCs] = useState<ESeries>('E12');
  const combo = useMemo(() => {
    const vals = allValues(cs);
    const err = (x: number) => Math.abs(x / target - 1);
    let single = vals[0];
    for (const v of vals) if (err(v) < err(single)) single = v;
    let ser = { a: vals[0], b: vals[0], r: 2 * vals[0] };
    let par = { a: vals[0], b: vals[0], r: vals[0] / 2 };
    for (let i = 0; i < vals.length; i++) {
      for (let k = i; k < vals.length; k++) {
        const s = vals[i] + vals[k];
        if (err(s) < err(ser.r)) ser = { a: vals[i], b: vals[k], r: s };
        const p = (vals[i] * vals[k]) / (vals[i] + vals[k]);
        if (err(p) < err(par.r)) par = { a: vals[i], b: vals[k], r: p };
      }
    }
    return { single, ser, par, err };
  }, [target, cs]);

  // 3. Puissance
  const [pu, setPu] = useState(12);
  const [pr, setPr] = useState(100);
  const [ta, setTa] = useState(25);
  const pow = useMemo(() => {
    const i = pu / Math.max(1e-6, pr);
    const p = pu * i;
    const rating = RATINGS.find((r) => deratedPower(r, ta) >= 2 * p);
    return { i, p, rating, t: rating ? hotSpot(p, rating, ta) : NaN };
  }, [pu, pr, ta]);

  // 4. Pont diviseur
  const [dE, setDE] = useState(12);
  const [dOut, setDOut] = useState(3.3);
  const [dR2, setDR2] = useState(10000);
  const [dTolS, setDTolS] = useState(1);
  const div = useMemo(() => {
    const r1Exact = (dR2 * (dE - dOut)) / Math.max(1e-6, dOut);
    const s = seriesForTol(dTolS);
    const r1 = nearestE(r1Exact, s);
    const r2 = nearestE(dR2, s);
    const wc = dividerWorstCase(dE, r1, r2, dTolS);
    return { r1Exact, r1, r2, s, ...wc, i: dE / (r1 + r2) };
  }, [dE, dOut, dR2, dTolS]);

  const digitOpts = DIGIT_BANDS.map((b, i) => ({ v: i, color: b.color, name: `${i} · ${b.name[lang]}` }));
  const multOpts = MULT_BANDS.map((m) => ({ v: m.exp, color: m.band.color, name: `×10^${m.exp} · ${m.band.name[lang]}` }));
  const tolOpts = TOL_BANDS.map((t) => ({ v: t.tol, color: t.band.color, name: `±${t.tol} % · ${t.band.name[lang]}` }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        icon={<Palette className="w-4 h-4 text-rose-600" />}
        title={tr(lang, 'Code couleur', 'رمز الألوان', 'Colour code')}
        subtitle={tr(lang, 'Valeur → anneaux, ou anneaux → valeur (CEI 60062).', 'القيمة ← الحلقات، أو الحلقات ← القيمة (CEI 60062).', 'Value → bands, or bands → value (IEC 60062).')}
      >
        <Seg
          options={[
            { id: 'encode', label: tr(lang, 'Valeur → anneaux', 'القيمة ← الحلقات', 'Value → bands') },
            { id: 'decode', label: tr(lang, 'Anneaux → valeur', 'الحلقات ← القيمة', 'Bands → value') },
          ]}
          value={mode}
          onChange={(m) => setMode(m as 'encode' | 'decode')}
        />
        {mode === 'encode' ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Field label={tr(lang, 'Valeur', 'القيمة', 'Value')} value={val} onChange={setVal} unit="Ω" min={0.1} />
              <label className="flex flex-col gap-1 text-xs">
                <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Tolérance', 'التفاوت', 'Tolerance')}</span>
                <select value={tol} onChange={(e) => setTol(Number(e.target.value))} className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100">
                  {TOL_BANDS.map((t) => (
                    <option key={t.tol} value={t.tol}>
                      ±{t.tol} %
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <BandStrip r={Math.max(0.1, val)} tol={tol} lang={lang} />
            <div className={`text-xs ${Math.abs(eNear / val - 1) < 0.002 ? GOOD : 'text-amber-700 dark:text-amber-400'}`}>
              {Math.abs(eNear / val - 1) < 0.002
                ? tr(lang, `${fmtOhm(val)} est une valeur ${eSeries}.`, `${fmtOhm(val)} قيمة من ${eSeries}.`, `${fmtOhm(val)} is an ${eSeries} value.`)
                : tr(lang, `${fmtOhm(val)} n’existe pas en ${eSeries} : la plus proche est ${fmtOhm(eNear)}.`, `${fmtOhm(val)} غير موجودة في ${eSeries}: الأقرب هي ${fmtOhm(eNear)}.`, `${fmtOhm(val)} is not in ${eSeries}: the nearest is ${fmtOhm(eNear)}.`)}
              {Math.abs(enc.value / val - 1) > 0.001 && ` ${tr(lang, `Codée : ${fmtOhm(enc.value)}.`, `المرمّزة: ${fmtOhm(enc.value)}.`, `Coded: ${fmtOhm(enc.value)}.`)}`}
            </div>
          </>
        ) : (
          <>
            <Seg
              options={[
                { id: '4', label: tr(lang, '4 anneaux', '4 حلقات', '4 bands') },
                { id: '5', label: tr(lang, '5 anneaux', '5 حلقات', '5 bands') },
              ]}
              value={String(nBands)}
              onChange={(n) => setNBands(Number(n) as 4 | 5)}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Array.from({ length: nBands === 4 ? 2 : 3 }, (_, i) => (
                <ColorSelect key={i} label={tr(lang, `Chiffre ${i + 1}`, `الرقم ${i + 1}`, `Digit ${i + 1}`)} value={digits[i]} options={digitOpts} onChange={(v) => setDigits((d) => d.map((x, k) => (k === i ? v : x)))} />
              ))}
              <ColorSelect label={tr(lang, 'Multiplicateur', 'المضاعِف', 'Multiplier')} value={mult} options={multOpts} onChange={setMult} />
              <ColorSelect label={tr(lang, 'Tolérance', 'التفاوت', 'Tolerance')} value={dTol} options={tolOpts} onChange={setDTol} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Result label={tr(lang, 'Valeur', 'القيمة', 'Value')} value={fmtOhm(decoded)} />
              <Result label="min" value={fmtOhm(decoded * (1 - dTol / 100))} tone="text-sky-700 dark:text-sky-400" />
              <Result label="max" value={fmtOhm(decoded * (1 + dTol / 100))} tone="text-sky-700 dark:text-sky-400" />
            </div>
          </>
        )}
      </Card>

      <Card
        icon={<Shuffle className="w-4 h-4 text-rose-600" />}
        title={tr(lang, 'Obtenir une valeur avec 2 résistances', 'الحصول على قيمة بمقاومتين', 'Reach a value with 2 resistors')}
        subtitle={tr(lang, 'Meilleure valeur unique, paire en série et paire en parallèle dans la série choisie.', 'أفضل قيمة واحدة، وزوج على التوالي وزوج على التوازي من السلسلة المختارة.', 'Best single value, series pair and parallel pair from the chosen series.')}
      >
        <div className="grid grid-cols-2 gap-3 items-end">
          <Field label={tr(lang, 'Valeur visée', 'القيمة المطلوبة', 'Target value')} value={+target.toPrecision(4)} onChange={setTarget} unit="Ω" min={1} />
          <Seg options={(['E12', 'E24'] as ESeries[]).map((s) => ({ id: s, label: s }))} value={cs} onChange={(s) => setCs(s as ESeries)} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Result label={tr(lang, 'Une seule', 'واحدة فقط', 'Single')} value={`${fmtOhm(combo.single)} (${((combo.single / target - 1) * 100).toFixed(1)} %)`} />
          <Result label={tr(lang, 'Série', 'التوالي', 'Series')} value={`${fmtOhm(combo.ser.a)} + ${fmtOhm(combo.ser.b)}`} />
          <Result label={tr(lang, 'Parallèle', 'التوازي', 'Parallel')} value={`${fmtOhm(combo.par.a)} ∥ ${fmtOhm(combo.par.b)}`} />
        </div>
        <div className="text-xs text-stone-600 dark:text-stone-400" dir="ltr">
          {tr(lang, 'Série', 'التوالي', 'Series')}: {fmtOhm(combo.ser.r)} ({((combo.ser.r / target - 1) * 100).toFixed(2)} %) · {tr(lang, 'Parallèle', 'التوازي', 'Parallel')}: {fmtOhm(combo.par.r)} ({((combo.par.r / target - 1) * 100).toFixed(2)} %)
        </div>
      </Card>

      <Card
        icon={<Flame className="w-4 h-4 text-rose-600" />}
        title={tr(lang, 'Puissance et wattage', 'القدرة والقدرة الاسمية', 'Power and wattage')}
        subtitle={tr(lang, 'Choix de la puissance nominale avec marge ×2 et déclassement selon l’ambiante.', 'اختيار القدرة الاسمية بهامش ×2 مع التخفيض بحسب حرارة المحيط.', 'Rating choice with a ×2 margin and derating with ambient temperature.')}
      >
        <div className="grid grid-cols-3 gap-3">
          <Field label="U" value={pu} onChange={setPu} unit="V" step={0.1} />
          <Field label="R" value={pr} onChange={setPr} unit="Ω" min={0.01} />
          <Field label="Ta" value={ta} onChange={setTa} unit="°C" min={-40} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Result label="I" value={fmtA(pow.i)} tone="text-amber-700 dark:text-amber-400" />
          <Result label="P" value={fmtW(pow.p)} />
          <Result label={tr(lang, 'Boîtier conseillé', 'الغلاف المقترح', 'Suggested rating')} value={pow.rating ? `${pow.rating} W` : '> 3 W'} tone={pow.rating ? GOOD : BAD} />
          <Result label={tr(lang, 'Point chaud', 'النقطة الساخنة', 'Hot spot')} value={Number.isFinite(pow.t) ? `${pow.t.toFixed(0)} °C` : '—'} tone="text-orange-700 dark:text-orange-400" />
        </div>
        {!pow.rating && (
          <div className={`text-xs ${BAD}`}>
            {tr(lang, 'Au-delà de 3 W à couche : prendre une résistance bobinée ou céramique avec radiateur, et vérifier sa fiche technique.', 'فوق 3 W من نوع الطبقة: اختر مقاومة ملفوفة أو خزفية مع مشتّت حرارة، وتحقّق من ورقة بياناتها.', 'Beyond 3 W film: use a wirewound or ceramic resistor with a heatsink, and check its datasheet.')}
          </div>
        )}
      </Card>

      <Card
        icon={<SplitSquareVertical className="w-4 h-4 text-rose-600" />}
        title={tr(lang, 'Concevoir un pont diviseur', 'تصميم مقسّم جهد', 'Design a voltage divider')}
        subtitle={tr(lang, 'R1 calculée pour la sortie visée, arrondie à la série normalisée, avec le pire cas.', 'R1 محسوبة للخرج المطلوب، مقرّبة إلى السلسلة الموحّدة، مع أسوأ حالة.', 'R1 computed for the target output, rounded to the standard series, with the worst case.')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label="E" value={dE} onChange={setDE} unit="V" step={0.1} />
          <Field label="V_out" value={dOut} onChange={setDOut} unit="V" step={0.1} />
          <Field label="R2" value={dR2} onChange={setDR2} unit="Ω" min={1} />
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Tolérance', 'التفاوت', 'Tolerance')}</span>
            <select value={dTolS} onChange={(e) => setDTolS(Number(e.target.value))} className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-2 py-1.5 text-xs text-stone-900 dark:text-stone-100">
              {[1, 5, 10].map((t) => (
                <option key={t} value={t}>
                  ±{t} %
                </option>
              ))}
            </select>
          </label>
        </div>
        {dOut > 0 && dOut < dE ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Result label={tr(lang, 'R1 exacte', 'R1 الدقيقة', 'Exact R1')} value={fmtOhm(div.r1Exact)} tone="text-stone-900 dark:text-stone-100" />
            <Result label={`R1 / R2 (${div.s})`} value={`${fmtOhm(div.r1)} / ${fmtOhm(div.r2)}`} />
            <Result label={tr(lang, 'V_out obtenue', 'V_out المحصّلة', 'Resulting V_out')} value={fmtV(div.nom)} tone="text-sky-700 dark:text-sky-400" />
            <Result label={tr(lang, 'Pire cas', 'أسوأ حالة', 'Worst case')} value={`${fmtV(div.lo)} … ${fmtV(div.hi)}`} tone="text-amber-700 dark:text-amber-400" />
          </div>
        ) : (
          <div className={`text-xs ${BAD}`}>{tr(lang, 'Un pont diviseur ne peut donner qu’une tension entre 0 et E.', 'لا يعطي المقسّم إلا جهداً بين 0 وE.', 'A divider can only output a voltage between 0 and E.')}</div>
        )}
        {dOut > 0 && dOut < dE && (
          <div className="text-xs text-stone-600 dark:text-stone-400">
            {tr(lang, `Courant du pont : ${fmtA(div.i)}. La charge branchée en sortie doit être au moins 10 fois plus grande que R2.`, `تيار المقسّم: ${fmtA(div.i)}. يجب أن يكون الحمل الموصول بالخرج أكبر من R2 بعشر مرات على الأقل.`, `Divider current: ${fmtA(div.i)}. Any load on the output should be at least 10 times R2.`)}
          </div>
        )}
      </Card>
    </div>
  );
};
