import React, { useMemo, useState } from 'react';
import { Lightbulb, ShieldCheck, Waves } from 'lucide-react';
import { Lang, tr } from '../types';
import { diodeVoltage, DIODES, DiodeKind, fmtA, fmtOhm, fmtS, fmtV, fmtW, nextE12, simulateFlyback, simulateRectifier, smoothingCap } from '../utils/diodePhysics';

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

const Result: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-indigo-700 dark:text-indigo-400' }) => (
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
const CAP_SERIES = [1, 1.5, 2.2, 3.3, 4.7, 6.8];
const CAP_VOLTS = [6.3, 10, 16, 25, 35, 50, 63, 100, 160, 250, 400];
const nextCap = (uF: number) => {
  const dec = 10 ** Math.floor(Math.log10(Math.max(uF, 1e-3)));
  for (const m of CAP_SERIES) if (m * dec >= uF * 0.9999) return +(m * dec).toPrecision(3);
  return 10 * dec;
};

const Seg: React.FC<{ options: { id: string; label: string; color?: string }[]; value: string; onChange: (id: string) => void }> = ({ options, value, onChange }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900 w-fit">
    {options.map((o) => (
      <button
        key={o.id}
        type="button"
        onClick={() => onChange(o.id)}
        className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${value === o.id ? 'bg-indigo-600 text-white' : 'text-stone-600 dark:text-stone-300'}`}
      >
        {o.color && <span className="w-2 h-2 rounded-full inline-block border border-stone-400" style={{ background: o.color }} />}
        {o.label}
      </button>
    ))}
  </div>
);

export const DiodeToolsView: React.FC<Props> = ({ lang }) => {
  // 1. Résistance de LED
  const [e, setE] = useState(12);
  const [kind, setKind] = useState<DiodeKind>('LED-red');
  const [nLed, setNLed] = useState(1);
  const [iT, setIT] = useState(15);
  const led = useMemo(() => {
    const d = DIODES[kind];
    const vfOne = diodeVoltage(d, iT / 1000); // V_F au courant visé
    const vfTot = nLed * vfOne;
    const rExact = (e - vfTot) / (iT / 1000);
    const r = rExact > 0 ? nextE12(rExact) : 0;
    // courant réel : E = n·V_F(I) + R·I, résolu par dichotomie
    let lo = 0;
    let hi = e / Math.max(r, 1e-3);
    for (let k = 0; k < 60 && r > 0; k++) {
      const m = (lo + hi) / 2;
      if (nLed * diodeVoltage(d, m) + m * r > e) hi = m;
      else lo = m;
    }
    const i = r > 0 ? lo : 0;
    return { vfOne, vfTot, rExact, r, i, pr: i * i * r, pLed: (i * (e - i * r)) / Math.max(1, nLed), ok: rExact > 0, over: i > d.ifMax };
  }, [e, kind, nLed, iT]);

  // 2. Alimentation redressée + filtrée
  const [vRms, setVRms] = useState(12);
  const [mode, setMode] = useState<'half' | 'bridge' | 'center'>('bridge');
  const [iLoad, setILoad] = useState(200);
  const [ripple, setRipple] = useState(1);
  const [freq, setFreq] = useState(50);
  const psu = useMemo(() => {
    const vPk = vRms * Math.SQRT2;
    const nD = mode === 'bridge' ? 2 : 1;
    const vOutPk = vPk - nD * 0.85;
    const fr = mode === 'half' ? freq : 2 * freq;
    const cExact = smoothingCap(iLoad / 1000, fr, Math.max(0.01, ripple)) * 1e6;
    const cStd = nextCap(cExact);
    const uC = CAP_VOLTS.find((u) => u >= 1.25 * vOutPk) ?? 450;
    const rl = (vOutPk - ripple / 2) / Math.max(1e-6, iLoad / 1000);
    const sim = vOutPk > 0 && rl > 0 ? simulateRectifier(mode, vPk, freq, rl, cStd * 1e-6, '1N4007') : null;
    const piv = mode === 'bridge' ? vPk : 2 * vPk;
    return { vPk, vOutPk, cExact, cStd, uC, sim, piv, rl };
  }, [vRms, mode, iLoad, ripple, freq]);

  // 3. Roue libre
  const [vs, setVs] = useState(12);
  const [lmH, setLmH] = useState(500);
  const [rc, setRc] = useState(240);
  const fly = useMemo(() => {
    const l = lmH / 1000;
    const runs = (['none', 'diode', 'zener'] as const).map((m) => ({ m, r: simulateFlyback(vs, l, rc, m) }));
    return { i0: vs / rc, w: 0.5 * l * (vs / rc) ** 2, tau: l / rc, runs };
  }, [vs, lmH, rc]);

  const flyName = (m: 'none' | 'diode' | 'zener') =>
    m === 'none' ? tr(lang, 'Sans diode', 'بدون دايود', 'No diode') : m === 'diode' ? tr(lang, 'Diode seule', 'دايود وحده', 'Diode only') : tr(lang, 'Diode + Zener 24 V', 'دايود + زينر 24 V', 'Diode + 24 V Zener');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        icon={<Lightbulb className="w-4 h-4 text-indigo-600" />}
        title={tr(lang, 'Résistance de LED', 'مقاومة LED', 'LED Resistor')}
        subtitle={tr(lang, 'R = (E − n·V_F) / I, valeur E12 supérieure, courant réel et puissances.', 'R = (E − n·V_F) / I، القيمة E12 الأعلى، التيار الفعلي والقدرات.', 'R = (E − n·V_F) / I, next E12 value up, actual current and power.')}
      >
        <Seg
          options={(['LED-red', 'LED-green', 'LED-blue', 'LED-white'] as DiodeKind[]).map((k) => ({ id: k, label: DIODES[k].name[lang], color: DIODES[k].led }))}
          value={kind}
          onChange={(k) => setKind(k as DiodeKind)}
        />
        <div className="grid grid-cols-3 gap-3">
          <Field label="E" value={e} onChange={setE} unit="V" step={0.5} />
          <Field label={tr(lang, 'LED en série', 'LED على التوالي', 'LEDs in series')} value={nLed} onChange={(x) => setNLed(Math.max(1, Math.round(x)))} unit="×" min={1} />
          <Field label="I_F" value={iT} onChange={setIT} unit="mA" min={0.5} />
        </div>
        {led.ok ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Result label={tr(lang, 'n·V_F', 'n·V_F', 'n·V_F')} value={fmtV(led.vfTot)} tone="text-stone-900 dark:text-stone-100" />
            <Result label={tr(lang, 'R calculée', 'R المحسوبة', 'Computed R')} value={fmtOhm(led.rExact)} tone="text-sky-700 dark:text-sky-400" />
            <Result label="E12" value={fmtOhm(led.r)} />
            <Result label={tr(lang, 'I réel', 'I الفعلي', 'Actual I')} value={fmtA(led.i)} tone={led.over ? BAD : 'text-emerald-700 dark:text-emerald-400'} />
            <Result label="P_R" value={fmtW(led.pr)} tone="text-amber-700 dark:text-amber-400" />
            <Result label={tr(lang, 'P par LED', 'P لكل LED', 'P per LED')} value={fmtW(led.pLed)} tone="text-amber-700 dark:text-amber-400" />
          </div>
        ) : (
          <p className={`text-xs ${BAD}`}>{tr(lang, 'E est inférieure à la somme des V_F : réduisez le nombre de LED.', 'E أقل من مجموع V_F: قلّل عدد LED.', 'E is below the sum of V_F: use fewer LEDs.')}</p>
        )}
      </Card>

      <Card
        icon={<Waves className="w-4 h-4 text-indigo-600" />}
        title={tr(lang, 'Redresseur + condensateur', 'مقوّم + مكثّف', 'Rectifier + Capacitor')}
        subtitle={tr(lang, 'C = I / (f_r·ΔV), valeur normalisée, tension de service et vérification par simulation.', 'C = I / (f_r·ΔV)، القيمة المعيارية، جهد العمل والتحقّق بالمحاكاة.', 'C = I / (f_r·ΔV), standard value, voltage rating and a simulation check.')}
      >
        <Seg
          options={[
            { id: 'half', label: tr(lang, 'Simple alt.', 'أحادي', 'Half-wave') },
            { id: 'bridge', label: tr(lang, 'Pont', 'جسر', 'Bridge') },
            { id: 'center', label: tr(lang, 'Point milieu', 'نقطة وسطى', 'Centre-tap') },
          ]}
          value={mode}
          onChange={(m) => setMode(m as 'half' | 'bridge' | 'center')}
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label={tr(lang, 'Secondaire (eff.)', 'الثانوي (فعّال)', 'Secondary (rms)')} value={vRms} onChange={setVRms} unit="V" step={0.5} min={1} />
          <Field label="I_L" value={iLoad} onChange={setILoad} unit="mA" min={1} />
          <Field label="ΔV" value={ripple} onChange={setRipple} unit="V" step={0.1} min={0.05} />
          <Field label="f" value={freq} onChange={setFreq} unit="Hz" min={1} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Result label="V̂_out" value={fmtV(psu.vOutPk)} tone="text-stone-900 dark:text-stone-100" />
          <Result label={tr(lang, 'C calculée', 'C المحسوبة', 'Computed C')} value={`${psu.cExact.toFixed(0)} µF`} tone="text-sky-700 dark:text-sky-400" />
          <Result label={tr(lang, 'C normalisée', 'C المعيارية', 'Standard C')} value={`${psu.cStd} µF / ${psu.uC} V`} />
          <Result label="PIV" value={`${fmtV(psu.piv)} → 1N4007`} tone="text-rose-700 dark:text-rose-400" />
        </div>
        {psu.sim && (
          <p className="text-xs text-stone-600 dark:text-stone-400">
            {tr(
              lang,
              `Simulation (charge ${fmtOhm(psu.rl)}) : V_moy = ${fmtV(psu.sim.vdc)}, ΔV = ${fmtV(psu.sim.ripple)}, pointes de ${fmtA(psu.sim.idPeak)} dans les diodes.`,
              `المحاكاة (حمل ${fmtOhm(psu.rl)}): V_moy = ${fmtV(psu.sim.vdc)}، ΔV = ${fmtV(psu.sim.ripple)}، نبضات ${fmtA(psu.sim.idPeak)} في الدايودات.`,
              `Simulation (load ${fmtOhm(psu.rl)}): V_mean = ${fmtV(psu.sim.vdc)}, ΔV = ${fmtV(psu.sim.ripple)}, ${fmtA(psu.sim.idPeak)} peaks in the diodes.`
            )}
          </p>
        )}
      </Card>

      <Card
        icon={<ShieldCheck className="w-4 h-4 text-indigo-600" />}
        title={tr(lang, 'Protection de bobine (roue libre)', 'حماية الوشيعة (العجلة الحرّة)', 'Coil Protection (Freewheel)')}
        subtitle={tr(lang, 'Énergie ½·L·I₀², surtension et temps de retombée selon la protection.', 'الطاقة ½·L·I₀²، فرط الجهد وزمن التحرّر حسب الحماية.', 'Energy ½·L·I₀², voltage spike and release time for each protection.')}
      >
        <div className="grid grid-cols-3 gap-3">
          <Field label="V_s" value={vs} onChange={setVs} unit="V" step={0.5} min={1} />
          <Field label="L" value={lmH} onChange={setLmH} unit="mH" min={1} />
          <Field label={tr(lang, 'R bobine', 'R الوشيعة', 'Coil R')} value={rc} onChange={setRc} unit="Ω" min={1} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Result label="I₀" value={fmtA(fly.i0)} tone="text-amber-700 dark:text-amber-400" />
          <Result label="W = ½LI₀²" value={`${(fly.w * 1000).toFixed(3)} mJ`} />
          <Result label="τ = L/R" value={fmtS(fly.tau)} tone="text-sky-700 dark:text-sky-400" />
        </div>
        <div className="flex flex-col gap-1.5">
          {fly.runs.map(({ m, r }) => (
            <div key={m} className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-1.5 text-xs font-mono-num">
              <span className="font-semibold text-stone-900 dark:text-stone-100">{flyName(m)}</span>
              <span className={m === 'none' ? BAD : 'text-indigo-700 dark:text-indigo-400'} dir="ltr">
                v_CE {fmtV(r.vPeak)}
              </span>
              <span className="text-stone-500" dir="ltr">
                {tr(lang, 'retombée', 'التحرّر', 'release')} {fmtS(r.tRelease)}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

