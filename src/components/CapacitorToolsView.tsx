import React, { useMemo, useState } from 'react';
import { Calculator, Hash, Layers, Timer } from 'lucide-react';
import { Lang, tr } from '../types';
import { combineCaps, decodeCapCode, eng, fmtF, fmtHz, fmtJ, fmtS, fmtV } from '../utils/capacitorPhysics';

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
      {unit && <span className="px-2 text-stone-500 font-mono-num text-xs whitespace-nowrap">{unit}</span>}
    </div>
  </label>
);

const Result: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-fuchsia-700 dark:text-fuchsia-400' }) => (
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

const SKY = 'text-sky-700 dark:text-sky-400';
const AMBER = 'text-amber-700 dark:text-amber-400';
const EMERALD = 'text-emerald-700 dark:text-emerald-400';
const ROSE = 'text-rose-700 dark:text-rose-400';
const STONE = 'text-stone-900 dark:text-stone-100';

const E6 = [1, 1.5, 2.2, 3.3, 4.7, 6.8];
/** Next E6 value ≥ x (x in µF). */
export function nextE6(x: number): number {
  if (!(x > 0)) return 0;
  const dec = Math.floor(Math.log10(x));
  for (let d = dec; d <= dec + 1; d++) for (const m of E6) if (m * 10 ** d >= x * (1 - 1e-9)) return +(m * 10 ** d).toPrecision(3);
  return x;
}

export const CapacitorToolsView: React.FC<Props> = ({ lang }) => {
  // 1. Marking code
  const [code, setCode] = useState('104K');
  const dec = useMemo(() => decodeCapCode(code), [code]);

  // 2. RC timing
  const [rk, setRk] = useState(10);
  const [cu, setCu] = useState(100);
  const [u, setU] = useState(9);
  const [uth, setUth] = useState(6);
  const rc = useMemo(() => {
    const tau = rk * 1e3 * cu * 1e-6;
    const ok = uth > 0 && uth < u;
    return { tau, t: ok ? tau * Math.log(u / (u - uth)) : NaN, ok, fc: 1 / (2 * Math.PI * tau) };
  }, [rk, cu, u, uth]);

  // 3. Smoothing capacitor
  const [il, setIl] = useState(0.5);
  const [fm, setFm] = useState(50);
  const [du, setDu] = useState(1);
  const [vpk, setVpk] = useState(15.6);
  const [full, setFull] = useState(true);
  const sm = useMemo(() => {
    const c = il / ((full ? 2 : 1) * fm * Math.max(du, 1e-6));
    const std = nextE6(c * 1e6);
    return { c, std, w: 0.5 * std * 1e-6 * vpk * vpk, vmin: vpk - du };
  }, [il, fm, du, vpk, full]);

  // 4. Series / parallel
  const [c1, setC1] = useState(10);
  const [c2, setC2] = useState(22);
  const [c3, setC3] = useState(47);
  const [uc, setUc] = useState(30);
  const comb = useMemo(() => {
    const v = [c1, c2, c3].map((x) => Math.max(x, 1e-9) * 1e-6) as [number, number, number];
    return { par: combineCaps(...v, 'parallel', uc), ser: combineCaps(...v, 'series', uc) };
  }, [c1, c2, c3, uc]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        icon={<Hash className="w-4 h-4 text-fuchsia-600" />}
        title={tr(lang, 'Lire le marquage d’un condensateur', 'قراءة ترميز المكثّف', 'Reading a Capacitor Marking')}
        subtitle={tr(lang, 'Code à 3 chiffres en pF : deux chiffres significatifs + nombre de zéros, lettre de tolérance (J = 5 %, K = 10 %, M = 20 %).', 'رمز من 3 أرقام بـ pF: رقمان معنويان + عدد الأصفار، وحرف التفاوت (J = 5 %، K = 10 %، M = 20 %).', '3-digit code in pF: two significant digits + number of zeros, tolerance letter (J = 5 %, K = 10 %, M = 20 %).')}
      >
        <label className="flex flex-col gap-1 text-xs">
          <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Marquage (ex. 104, 473J, 2A223K, 4R7)', 'الترميز (مثلاً 104، 473J، 2A223K، 4R7)', 'Marking (e.g. 104, 473J, 2A223K, 4R7)')}</span>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 font-mono-num text-sm text-stone-900 dark:text-stone-100 focus:outline-none"
            dir="ltr"
          />
        </label>
        {dec ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Result label="pF" value={`${+dec.pF.toPrecision(4)} pF`} />
            <Result label="nF" value={`${+(dec.pF / 1e3).toPrecision(4)} nF`} tone={SKY} />
            <Result label="µF" value={`${+(dec.pF / 1e6).toPrecision(4)} µF`} tone={AMBER} />
            <Result label={tr(lang, 'Tolérance', 'التفاوت', 'Tolerance')} value={dec.tolPct !== undefined ? `± ${dec.tolPct} %` : '—'} tone={STONE} />
          </div>
        ) : (
          <p className={`text-xs ${ROSE}`}>{tr(lang, 'Code non reconnu.', 'رمز غير معروف.', 'Unrecognised code.')}</p>
        )}
      </Card>

      <Card
        icon={<Timer className="w-4 h-4 text-fuchsia-600" />}
        title={tr(lang, 'Temporisation RC', 'التأجيل RC', 'RC Timing')}
        subtitle={tr(lang, 'τ = R·C, instant où u_C atteint un seuil : t = τ·ln(U / (U − U_seuil)), et fréquence de coupure 1/(2πRC).', 'τ = R·C، اللحظة التي يبلغ فيها u_C عتبة: t = τ·ln(U / (U − U_عتبة))، وتردّد القطع 1/(2πRC).', 'τ = R·C, time for u_C to reach a threshold: t = τ·ln(U / (U − U_th)), and cut-off frequency 1/(2πRC).')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label="R" value={rk} onChange={setRk} unit="kΩ" step={1} />
          <Field label="C" value={cu} onChange={setCu} unit="µF" step={1} />
          <Field label="U" value={u} onChange={setU} unit="V" step={0.5} />
          <Field label={tr(lang, 'Seuil', 'العتبة', 'Threshold')} value={uth} onChange={setUth} unit="V" step={0.1} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Result label="τ = R·C" value={fmtS(rc.tau)} />
          <Result label={tr(lang, 'Seuil atteint à', 'بلوغ العتبة عند', 'Threshold reached at')} value={rc.ok ? fmtS(rc.t) : '—'} tone={SKY} />
          <Result label="5τ (99,3 %)" value={fmtS(5 * rc.tau)} tone={AMBER} />
          <Result label="f_c" value={fmtHz(rc.fc)} tone={EMERALD} />
        </div>
        {!rc.ok && <p className={`text-xs ${ROSE}`}>{tr(lang, 'Le seuil doit être compris entre 0 et U.', 'يجب أن تكون العتبة بين 0 و U.', 'The threshold must lie between 0 and U.')}</p>}
      </Card>

      <Card
        icon={<Calculator className="w-4 h-4 text-fuchsia-600" />}
        title={tr(lang, 'Condensateur de lissage', 'مكثّف التنعيم', 'Smoothing Capacitor')}
        subtitle={tr(lang, 'C ≈ I / (k·f·ΔU), k = 2 en double alternance, 1 en simple alternance. Valeur normalisée E6 supérieure.', 'C ≈ I / (k·f·ΔU)، k = 2 لتقويم الموجة الكاملة و 1 لنصف الموجة. القيمة القياسية E6 الأعلى.', 'C ≈ I / (k·f·ΔU), k = 2 for full-wave, 1 for half-wave. Next E6 standard value.')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label={tr(lang, 'Courant I', 'التيار I', 'Current I')} value={il} onChange={setIl} unit="A" step={0.1} />
          <Field label="f" value={fm} onChange={setFm} unit="Hz" />
          <Field label="ΔU" value={du} onChange={setDu} unit="V" step={0.1} min={0.01} />
          <Field label={tr(lang, 'Crête Û', 'الذروة Û', 'Peak Û')} value={vpk} onChange={setVpk} unit="V" step={0.1} />
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900 w-fit">
          {[true, false].map((fw) => (
            <button
              key={String(fw)}
              type="button"
              onClick={() => setFull(fw)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${full === fw ? 'bg-fuchsia-600 text-white' : 'text-stone-600 dark:text-stone-300'}`}
            >
              {fw ? tr(lang, 'Double alternance', 'موجة كاملة', 'Full-wave') : tr(lang, 'Simple alternance', 'نصف موجة', 'Half-wave')}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Result label={tr(lang, 'C minimal', 'C الأدنى', 'Minimum C')} value={fmtF(sm.c)} />
          <Result label={tr(lang, 'Valeur E6', 'القيمة E6', 'E6 value')} value={eng(sm.std * 1e-6, 'F')} tone={EMERALD} />
          <Result label={tr(lang, 'Tension minimale', 'الجهد الأدنى', 'Minimum voltage')} value={fmtV(sm.vmin)} tone={SKY} />
          <Result label={tr(lang, 'Énergie à la crête', 'الطاقة عند الذروة', 'Energy at peak')} value={fmtJ(sm.w)} tone={AMBER} />
        </div>
      </Card>

      <Card
        icon={<Layers className="w-4 h-4 text-fuchsia-600" />}
        title={tr(lang, 'Associations série et parallèle', 'التركيب على التوالي والتوازي', 'Series and Parallel')}
        subtitle={tr(lang, 'Capacité équivalente des deux montages, et répartition des tensions en série (U_k = Q / C_k).', 'السعة المكافئة للتركيبين، وتوزيع الجهود على التوالي (U_k = Q / C_k).', 'Equivalent capacitance of both arrangements, and voltage sharing in series (U_k = Q / C_k).')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label="C₁" value={c1} onChange={setC1} unit="µF" />
          <Field label="C₂" value={c2} onChange={setC2} unit="µF" />
          <Field label="C₃" value={c3} onChange={setC3} unit="µF" />
          <Field label="U" value={uc} onChange={setUc} unit="V" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <Result label={tr(lang, 'Parallèle', 'توازي', 'Parallel')} value={fmtF(comb.par.ceq)} />
          <Result label={tr(lang, 'Série', 'توالي', 'Series')} value={fmtF(comb.ser.ceq)} tone={SKY} />
          <Result label={tr(lang, 'U₁ (série)', 'U₁ (توالي)', 'U₁ (series)')} value={fmtV(comb.ser.us[0])} tone={AMBER} />
          <Result label={tr(lang, 'U₂ (série)', 'U₂ (توالي)', 'U₂ (series)')} value={fmtV(comb.ser.us[1])} tone={AMBER} />
          <Result label={tr(lang, 'U₃ (série)', 'U₃ (توالي)', 'U₃ (series)')} value={fmtV(comb.ser.us[2])} tone={AMBER} />
        </div>
      </Card>
    </div>
  );
};
