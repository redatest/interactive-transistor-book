import React, { useMemo, useState } from 'react';
import { Anchor, Calculator, Gauge, Ruler } from 'lucide-react';
import { Lang, tr } from '../types';
import { dcMaxEffCurrent, dcSteady, fmtA, fmtNm, fmtOhm, fmtPct, fmtRpm, fmtW, hoistSizing, kvToK, radsOf, stepAngle, syncRpm } from '../utils/motorPhysics';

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
      <span className="px-2 text-stone-500 font-mono-num text-xs whitespace-nowrap">{unit}</span>
    </div>
  </label>
);

const Result: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-orange-700 dark:text-orange-400' }) => (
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

export const MotorToolsView: React.FC<Props> = ({ lang }) => {
  // 1. AC speed & slip
  const [f, setF] = useState(50);
  const [p, setP] = useState(2);
  const [n, setN] = useState(1440);
  const ac = useMemo(() => {
    const ns = syncRpm(f, Math.max(1, Math.round(p)));
    const g = (ns - n) / ns;
    return { ns, g, fr: g * f };
  }, [f, p, n]);

  // 2. DC motor from datasheet
  const [u, setU] = useState(12);
  const [n0, setN0] = useState(4500);
  const [i0, setI0] = useState(0.2);
  const [iS, setIS] = useState(10);
  const dc = useMemo(() => {
    const r = u / iS;
    const w0 = radsOf(n0);
    // no-load: U = R·I0 + k·Ω0
    const k = (u - r * i0) / w0;
    const t0 = k * i0;
    const tStall = k * iS - t0;
    const iBest = dcMaxEffCurrent(u, r, k, t0);
    const best = dcSteady(u, r, k, k * iBest - t0, t0);
    const iP = (u / r + t0 / k) / 2;
    const pm = dcSteady(u, r, k, k * iP - t0, t0);
    return { r, k, t0, tStall, best, pm, ok: k > 0 && iS > i0 };
  }, [u, n0, i0, iS]);

  // 3. Hoist sizing
  const [m, setM] = useState(200);
  const [v, setV] = useState(0.5);
  const [rd, setRd] = useState(10);
  const [gear, setGear] = useState(20);
  const [eta, setEta] = useState(85);
  const h = useMemo(() => hoistSizing(m, v, rd / 100, Math.max(gear, 0.01), Math.max(eta, 1) / 100), [m, v, rd, gear, eta]);

  // 4. Stepper resolution & Kv
  const [spr, setSpr] = useState(200);
  const [micro, setMicro] = useState(16);
  const [lead, setLead] = useState(8);
  const [feed, setFeed] = useState(50);
  const [kv, setKv] = useState(920);
  const st = useMemo(() => {
    const ang = stepAngle(Math.max(1, spr), Math.max(1, micro));
    const res = (lead / (spr * micro)) * 1000; // µm per microstep
    const fPulse = (feed / lead) * spr * micro; // Hz
    const rpm = (feed / lead) * 60;
    return { ang, res, fPulse, rpm, k: kvToK(Math.max(1, kv)) };
  }, [spr, micro, lead, feed, kv]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        icon={<Gauge className="w-4 h-4 text-orange-600" />}
        title={tr(lang, 'Vitesse de synchronisme et glissement', 'سرعة التزامن والانزلاق', 'Synchronous Speed and Slip')}
        subtitle={tr(lang, 'n_s = 60·f/p, g = (n_s − n)/n_s et fréquence rotorique f_r = g·f.', 'n_s = 60·f/p و g = (n_s − n)/n_s وتردّد الدوّار f_r = g·f.', 'n_s = 60·f/p, s = (n_s − n)/n_s and rotor frequency f_r = s·f.')}
      >
        <div className="grid grid-cols-3 gap-3">
          <Field label={tr(lang, 'Fréquence f', 'التردد f', 'Frequency f')} value={f} onChange={setF} unit="Hz" />
          <Field label={tr(lang, 'Paires de pôles p', 'أزواج الأقطاب p', 'Pole pairs p')} value={p} onChange={setP} unit="" min={1} />
          <Field label={tr(lang, 'Vitesse mesurée n', 'السرعة المقاسة n', 'Measured speed n')} value={n} onChange={setN} unit="min⁻¹" step={10} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Result label="n_s" value={fmtRpm(ac.ns)} tone={SKY} />
          <Result label={tr(lang, 'Glissement g', 'الانزلاق g', 'Slip s')} value={fmtPct(ac.g)} tone={ac.g < 0 ? ROSE : AMBER} />
          <Result label="f_r" value={`${ac.fr.toFixed(2)} Hz`} tone={EMERALD} />
        </div>
        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono-num" dir="ltr">
          {[1, 2, 3, 4].map((pp) => (
            <span key={pp} className="px-2 py-1 rounded border border-stone-200 dark:border-stone-800">
              p = {pp} ({2 * pp} {tr(lang, 'pôles', 'أقطاب', 'poles')}) → {fmtRpm(syncRpm(f, pp))}
            </span>
          ))}
        </div>
        {ac.g < 0 && <p className={`text-xs ${ROSE}`}>{tr(lang, 'n > n_s : la machine fonctionne en génératrice.', 'n > n_s: تعمل الآلة مولّداً.', 'n > n_s: the machine is generating.')}</p>}
      </Card>

      <Card
        icon={<Calculator className="w-4 h-4 text-orange-600" />}
        title={tr(lang, 'MCC : modèle à partir de la fiche technique', 'محرّك تيار مستمر: النموذج من ورقة البيانات', 'DC Motor: Model from the Datasheet')}
        subtitle={tr(lang, 'Avec U, n₀, I₀ et I_d on obtient R, k, le couple de démarrage, le rendement maximal et la puissance maximale.', 'من U و n₀ و I₀ و I_d نحصل على R و k وعزم الإقلاع والمردود الأقصى والقدرة القصوى.', 'From U, n₀, I₀ and I_stall you get R, k, the stall torque, peak efficiency and maximum power.')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label="U" value={u} onChange={setU} unit="V" step={0.5} />
          <Field label={tr(lang, 'n₀ (à vide)', 'n₀ (فراغ)', 'n₀ (no load)')} value={n0} onChange={setN0} unit="min⁻¹" step={50} />
          <Field label={tr(lang, 'I₀ (à vide)', 'I₀ (فراغ)', 'I₀ (no load)')} value={i0} onChange={setI0} unit="A" step={0.05} />
          <Field label={tr(lang, 'I_d (calé)', 'I_d (متوقّف)', 'I_stall')} value={iS} onChange={setIS} unit="A" step={0.5} min={0.01} />
        </div>
        {dc.ok ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Result label="R = U / I_d" value={fmtOhm(dc.r)} tone={AMBER} />
            <Result label="k" value={`${(dc.k * 1000).toFixed(2)} mN·m/A`} />
            <Result label={tr(lang, 'Couple de démarrage', 'عزم الإقلاع', 'Stall torque')} value={fmtNm(dc.tStall)} tone={ROSE} />
            <Result label={tr(lang, 'η max', 'η القصوى', 'Peak η')} value={`${fmtPct(dc.best.eff)} · ${fmtA(dc.best.i)}`} tone={EMERALD} />
            <Result label={tr(lang, 'P_u max', 'P_u القصوى', 'Max P_out')} value={`${fmtW(dc.pm.pout)} · ${fmtRpm((dc.pm.w * 60) / (2 * Math.PI))}`} tone={SKY} />
            <Result label="T₀ = k·I₀" value={fmtNm(dc.t0)} tone="text-stone-900 dark:text-stone-100" />
          </div>
        ) : (
          <p className={`text-xs ${ROSE}`}>{tr(lang, 'Valeurs incohérentes (I_d doit être > I₀ et U > R·I₀).', 'قيم غير متّسقة (يجب I_d > I₀ و U > R·I₀).', 'Inconsistent values (I_stall must exceed I₀ and U > R·I₀).')}</p>
        )}
      </Card>

      <Card
        icon={<Anchor className="w-4 h-4 text-orange-600" />}
        title={tr(lang, 'Dimensionner un treuil', 'تحديد أبعاد رافعة', 'Sizing a Hoist')}
        subtitle={tr(lang, 'P = m·g·v / η, couple et vitesse au moteur après le réducteur, puissance normalisée IEC.', 'P = m·g·v / η، العزم والسرعة عند المحرّك بعد المخفّض، والقدرة القياسية IEC.', 'P = m·g·v / η, motor torque and speed after the gearbox, IEC standard power.')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <Field label="m" value={m} onChange={setM} unit="kg" step={10} />
          <Field label="v" value={v} onChange={setV} unit="m/s" step={0.05} />
          <Field label="r" value={rd} onChange={setRd} unit="cm" />
          <Field label="i" value={gear} onChange={setGear} unit=":1" min={0.01} />
          <Field label="η" value={eta} onChange={setEta} unit="%" min={1} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Result label={tr(lang, 'Puissance moteur', 'قدرة المحرّك', 'Motor power')} value={fmtW(h.pMotor)} />
          <Result label={tr(lang, 'Vitesse moteur', 'سرعة المحرّك', 'Motor speed')} value={fmtRpm(h.nMotor)} tone={SKY} />
          <Result label={tr(lang, 'Couple moteur', 'عزم المحرّك', 'Motor torque')} value={fmtNm(h.tMotor)} tone={AMBER} />
          <Result label={tr(lang, 'Moteur IEC', 'محرّك IEC', 'IEC motor')} value={h.kw ? `${h.kw} kW` : '> 30 kW'} tone={ROSE} />
        </div>
      </Card>

      <Card
        icon={<Ruler className="w-4 h-4 text-orange-600" />}
        title={tr(lang, 'Pas à pas sur vis et constante K_v', 'محرّك خطوي على لولب والثابت K_v', 'Stepper on a Lead Screw and K_v')}
        subtitle={tr(lang, 'Résolution linéaire, fréquence d’impulsions pour une vitesse d’avance, et conversion K_v → k.', 'الدقّة الخطّية وتردّد النبضات لسرعة تقدّم معيّنة، وتحويل K_v ← k.', 'Linear resolution, pulse rate for a feed speed, and K_v → k conversion.')}
      >
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <Field label={tr(lang, 'Pas/tour', 'خطوات/دورة', 'Steps/rev')} value={spr} onChange={setSpr} unit="" min={1} />
          <Field label={tr(lang, 'Micro-pas', 'خطوات دقيقة', 'Microsteps')} value={micro} onChange={setMicro} unit="" min={1} />
          <Field label={tr(lang, 'Pas de vis', 'خطوة اللولب', 'Screw lead')} value={lead} onChange={setLead} unit="mm" step={0.5} min={0.1} />
          <Field label={tr(lang, 'Avance', 'التقدّم', 'Feed')} value={feed} onChange={setFeed} unit="mm/s" />
          <Field label="K_v (min⁻¹/V)" value={kv} onChange={setKv} unit="" step={10} min={1} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <Result label={tr(lang, 'Angle', 'الزاوية', 'Angle')} value={`${+st.ang.toFixed(4)}°`} tone={EMERALD} />
          <Result label={tr(lang, 'Résolution', 'الدقّة', 'Resolution')} value={`${st.res.toFixed(2)} µm`} />
          <Result label={tr(lang, 'Impulsions', 'النبضات', 'Pulse rate')} value={st.fPulse >= 1000 ? `${(st.fPulse / 1000).toFixed(2)} kHz` : `${st.fPulse.toFixed(0)} Hz`} tone={SKY} />
          <Result label={tr(lang, 'Vitesse', 'السرعة', 'Speed')} value={fmtRpm(st.rpm)} tone={AMBER} />
          <Result label="k = 60/(2π·K_v)" value={`${(st.k * 1000).toFixed(2)} mN·m/A`} tone="text-stone-900 dark:text-stone-100" />
        </div>
      </Card>
    </div>
  );
};
