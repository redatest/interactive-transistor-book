import React, { useMemo, useState } from 'react';
import { Calculator, Combine, Search, Thermometer } from 'lucide-react';
import { Lang, tr } from '../types';
import { decodeZenerCode, fmtA, fmtOhm, fmtW, pickE12Below, ref1N47, ZENER_E24, zenerDeratedPmax, zenerResistorWindow, zenerTc } from '../utils/zenerPhysics';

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

const Result: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-teal-700 dark:text-teal-400' }) => (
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

const BAD = 'text-rose-700 dark:text-rose-400';
const RATINGS = [0.25, 0.5, 1, 2, 3, 5, 10];

export const ZenerToolsView: React.FC<Props> = ({ lang }) => {
  // 1. Limiting resistor
  const [vinMin, setVinMin] = useState(9);
  const [vinMax, setVinMax] = useState(15);
  const [vz, setVz] = useState(5.1);
  const [ilMin, setIlMin] = useState(0);
  const [ilMax, setIlMax] = useState(30);
  const [izMin, setIzMin] = useState(1);
  const [pz, setPz] = useState(1);
  const design = useMemo(() => {
    const izMax = pz / vz;
    const w = zenerResistorWindow(vinMin, vinMax, vz, ilMin / 1000, ilMax / 1000, izMin / 1000, izMax);
    const r = w.feasible ? pickE12Below(w.rMax, w.rMin) : null;
    const pr = r ? (vinMax - vz) ** 2 / r : NaN;
    const izHigh = r ? (vinMax - vz) / r - ilMin / 1000 : NaN;
    const izLow = r ? (vinMin - vz) / r - ilMax / 1000 : NaN;
    return { ...w, izMax, r, pr, rating: RATINGS.find((x) => x >= 2 * pr) ?? 10, izHigh, izLow };
  }, [vinMin, vinMax, vz, ilMin, ilMax, izMin, pz]);

  // 2. Marking decoder
  const [code, setCode] = useState('BZX84-C5V1');
  const decoded = useMemo(() => decodeZenerCode(code), [code]);

  // 3. Thermal
  const [tVz, setTVz] = useState(5.1);
  const [tIz, setTIz] = useState(100);
  const [ta, setTa] = useState(50);
  const [rth, setRth] = useState(150);
  const [tjMax, setTjMax] = useState(200);
  const [tPmax, setTPmax] = useState(1);
  const thermal = useMemo(() => {
    const p = (tVz * tIz) / 1000;
    const tj = ta + rth * p;
    const pAllowed = zenerDeratedPmax(tPmax, ta, tjMax, rth);
    return { p, tj, pAllowed, ok: p <= pAllowed };
  }, [tVz, tIz, ta, rth, tjMax, tPmax]);

  // 4. Combination for a target voltage
  const [target, setTarget] = useState(15.3);
  const combo = useMemo(() => {
    const opts: { label: string; v: number; tc: number }[] = [];
    for (const a of ZENER_E24) {
      opts.push({ label: `${a} V`, v: a, tc: zenerTc(a) });
      for (let d = 1; d <= 2; d++) opts.push({ label: `${a} V + ${d} × 1N4148`, v: a + 0.7 * d, tc: zenerTc(a) - 0.002 * d });
      for (const b of ZENER_E24) if (b >= a) opts.push({ label: `${a} V + ${b} V`, v: a + b, tc: zenerTc(a) + zenerTc(b) });
    }
    return opts
      .map((o) => ({ ...o, err: o.v - target }))
      .sort((x, y) => Math.abs(x.err) - Math.abs(y.err) || x.label.length - y.label.length)
      .slice(0, 5);
  }, [target]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        icon={<Calculator className="w-4 h-4 text-teal-600" />}
        title={tr(lang, 'Résistance de limitation', 'مقاومة التحديد', 'Limiting Resistor')}
        subtitle={tr(lang, 'Fenêtre R_min … R_max pour une plage de V_in et de charge, valeur E12 et puissance.', 'النافذة R_min … R_max لمجال من V_in والحمل، وقيمة E12 والقدرة.', 'R_min … R_max window for a range of V_in and load, E12 value and power.')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label="V_in min" value={vinMin} onChange={setVinMin} unit="V" step={0.5} />
          <Field label="V_in max" value={vinMax} onChange={setVinMax} unit="V" step={0.5} />
          <Field label="V_Z" value={vz} onChange={setVz} unit="V" step={0.1} min={0.1} />
          <Field label="P_Z max" value={pz} onChange={setPz} unit="W" step={0.25} min={0.05} />
          <Field label="I_L min" value={ilMin} onChange={setIlMin} unit="mA" />
          <Field label="I_L max" value={ilMax} onChange={setIlMax} unit="mA" />
          <Field label="I_Z min" value={izMin} onChange={setIzMin} unit="mA" step={0.25} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Result label="R_max" value={design.rMax > 0 ? fmtOhm(design.rMax) : '—'} tone="text-sky-700 dark:text-sky-400" />
          <Result label="R_min" value={fmtOhm(design.rMin)} tone="text-rose-700 dark:text-rose-400" />
          <Result label={tr(lang, 'Valeur E12', 'قيمة E12', 'E12 value')} value={design.r ? fmtOhm(design.r) : '—'} tone={design.r ? undefined : BAD} />
          <Result label={tr(lang, 'Puissance R', 'قدرة R', 'R power')} value={design.r ? `${fmtW(design.pr)} → ${design.rating} W` : '—'} tone="text-amber-700 dark:text-amber-400" />
        </div>
        <p className="text-xs text-stone-600 dark:text-stone-400">
          {design.r
            ? tr(
                lang,
                `Avec ${fmtOhm(design.r)}, I_Z reste entre ${fmtA(design.izLow)} et ${fmtA(design.izHigh)} (I_ZM = ${fmtA(design.izMax)}).`,
                `مع ${fmtOhm(design.r)} يبقى I_Z بين ${fmtA(design.izLow)} و ${fmtA(design.izHigh)} (I_ZM = ${fmtA(design.izMax)}).`,
                `With ${fmtOhm(design.r)}, I_Z stays between ${fmtA(design.izLow)} and ${fmtA(design.izHigh)} (I_ZM = ${fmtA(design.izMax)}).`
              )
            : tr(
                lang,
                'Aucune valeur ne convient : Zener plus puissante, plage plus étroite ou transistor ballast.',
                'لا قيمة مناسبة: زينر أقوى أو مجال أضيق أو ترانزستور تمرير.',
                'No value works: a more powerful Zener, a narrower range or a ballast transistor.'
              )}
        </p>
      </Card>

      <Card
        icon={<Search className="w-4 h-4 text-teal-600" />}
        title={tr(lang, 'Décodeur de référence', 'مفكّك المرجع', 'Part Code Decoder')}
        subtitle={tr(lang, 'Lit les marquages BZX (BZX84-C5V1, BZX55C12, BZX79-B6V2…) : V = séparateur décimal, lettre = tolérance.', 'يقرأ ترميزات BZX (BZX84-C5V1، BZX55C12، BZX79-B6V2…): V = الفاصلة العشرية، الحرف = التفاوت.', 'Reads BZX markings (BZX84-C5V1, BZX55C12, BZX79-B6V2…): V = decimal point, letter = tolerance.')}
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 font-mono-num text-sm"
          dir="ltr"
        />
        <div className="flex flex-wrap gap-1.5">
          {['BZX84-C3V3', 'BZX55C5V1', 'BZX79-B6V2', 'BZX84-C12', 'C24'].map((x) => (
            <button key={x} type="button" onClick={() => setCode(x)} className="px-2 py-1 rounded border border-stone-300 dark:border-stone-700 text-[11px] font-mono-num cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800">
              {x}
            </button>
          ))}
        </div>
        {decoded ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Result label="V_Z" value={`${decoded.vz} V`} />
            <Result label={tr(lang, 'Tolérance', 'التفاوت', 'Tolerance')} value={decoded.tolPct ? `± ${decoded.tolPct} %` : '—'} tone="text-amber-700 dark:text-amber-400" />
            <Result
              label={tr(lang, 'Plage', 'المجال', 'Range')}
              value={decoded.tolPct ? `${(decoded.vz * (1 - decoded.tolPct / 100)).toFixed(2)}…${(decoded.vz * (1 + decoded.tolPct / 100)).toFixed(2)} V` : '—'}
              tone="text-sky-700 dark:text-sky-400"
            />
            <Result label={tr(lang, 'Équivalent 1 W', 'المكافئ 1 W', '1 W equivalent')} value={ref1N47(decoded.vz) ?? '—'} tone="text-stone-900 dark:text-stone-100" />
            <Result label={tr(lang, 'TC typique', 'TC النموذجي', 'Typical TC')} value={`${zenerTc(decoded.vz) >= 0 ? '+' : ''}${(zenerTc(decoded.vz) * 1000).toFixed(1)} mV/K`} tone="text-rose-700 dark:text-rose-400" />
            <Result label={tr(lang, 'Série E24', 'سلسلة E24', 'E24 series')} value={ZENER_E24.some((v) => Math.abs(v - decoded.vz) < 1e-6) ? '✓' : '✗'} />
          </div>
        ) : (
          <p className={`text-xs ${BAD}`}>{tr(lang, 'Marquage non reconnu.', 'ترميز غير معروف.', 'Marking not recognised.')}</p>
        )}
      </Card>

      <Card
        icon={<Thermometer className="w-4 h-4 text-teal-600" />}
        title={tr(lang, 'Puissance et température', 'القدرة والحرارة', 'Power and Temperature')}
        subtitle={tr(lang, 'P_Z = V_Z·I_Z, T_j = T_a + R_θJA·P_Z et puissance admissible après déclassement.', 'P_Z = V_Z·I_Z و T_j = T_a + R_θJA·P_Z والقدرة المسموح بها بعد التخفيض.', 'P_Z = V_Z·I_Z, T_j = T_a + R_θJA·P_Z and the allowed power after derating.')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <Field label="V_Z" value={tVz} onChange={setTVz} unit="V" step={0.1} />
          <Field label="I_Z" value={tIz} onChange={setTIz} unit="mA" />
          <Field label="T_a" value={ta} onChange={setTa} unit="°C" min={-55} />
          <Field label="R_θJA" value={rth} onChange={setRth} unit="K/W" min={1} />
          <Field label="T_j max" value={tjMax} onChange={setTjMax} unit="°C" />
          <Field label="P_Z max" value={tPmax} onChange={setTPmax} unit="W" step={0.25} min={0.05} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Result label="P_Z" value={fmtW(thermal.p)} tone={thermal.ok ? undefined : BAD} />
          <Result label="T_j" value={`${thermal.tj.toFixed(0)} °C`} tone={thermal.tj > tjMax ? BAD : 'text-sky-700 dark:text-sky-400'} />
          <Result label={tr(lang, 'P admissible', 'P المسموح بها', 'Allowed P')} value={fmtW(thermal.pAllowed)} tone="text-amber-700 dark:text-amber-400" />
        </div>
      </Card>

      <Card
        icon={<Combine className="w-4 h-4 text-teal-600" />}
        title={tr(lang, 'Obtenir une tension hors série', 'الحصول على جهد خارج السلسلة', 'Reaching an Off-Series Voltage')}
        subtitle={tr(lang, 'Meilleures combinaisons de Zener E24 en série, avec ou sans diodes en direct (0,7 V, −2 mV/K).', 'أفضل تركيبات زينر E24 على التوالي، مع دايودات مباشرة أو بدونها (0.7 V، −2 mV/K).', 'Best combinations of E24 Zeners in series, with or without forward diodes (0.7 V, −2 mV/K).')}
      >
        <Field label={tr(lang, 'Tension visée', 'الجهد المطلوب', 'Target voltage')} value={target} onChange={setTarget} unit="V" step={0.1} min={1} />
        <div className="flex flex-col gap-1.5">
          {combo.map((o) => (
            <div key={o.label} className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-1.5 text-xs font-mono-num" dir="ltr">
              <span className="font-semibold text-stone-900 dark:text-stone-100">{o.label}</span>
              <span className="text-teal-700 dark:text-teal-400">{o.v.toFixed(2)} V</span>
              <span className={Math.abs(o.err) < 0.05 ? 'text-emerald-600' : 'text-amber-600'}>
                {o.err >= 0 ? '+' : ''}
                {(o.err * 1000).toFixed(0)} mV
              </span>
              <span className="text-stone-500">
                {o.tc >= 0 ? '+' : ''}
                {(o.tc * 1000).toFixed(1)} mV/K
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
