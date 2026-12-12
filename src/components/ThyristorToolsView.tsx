import React, { useMemo, useState } from 'react';
import { Gauge, Lightbulb, Thermometer, Zap } from 'lucide-react';
import { Lang, tr } from '../types';
import { DEG, DIAC, dimmerAlpha, fmtA, fmtOhm, fmtW, OPTO_VF, OPTOS, OptoPart, phaseFrac, RTH_CS, TRIAC_PARTS, TriacPart, triacLoss } from '../utils/thyristorPhysics';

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

const Result: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-cyan-700 dark:text-cyan-400' }) => (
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
        className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${value === o.id ? 'bg-cyan-600 text-white' : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'}`}
      >
        {o.label}
      </button>
    ))}
  </div>
);

const RED = 'text-rose-700 dark:text-rose-400';
const GREEN = 'text-emerald-700 dark:text-emerald-400';

export const ThyristorToolsView: React.FC<Props> = ({ lang }) => {
  // 1. Variateur RC + DIAC
  const [rK, setRK] = useState(100);
  const [cN, setCN] = useState(100);
  const [pLamp, setPLamp] = useState(60);
  const dim = useMemo(() => dimmerAlpha(rK * 1e3, cN * 1e-9, 230), [rK, cN]);
  const dimP = dim.alpha !== null ? pLamp * phaseFrac(dim.alpha) : 0;

  // 2. Table α → puissance
  const [pMax, setPMax] = useState(2000);

  // 3. Dissipateur
  const [pLoad, setPLoad] = useState(2000);
  const [ta, setTa] = useState(40);
  const [tjTarget, setTjTarget] = useState(100);
  const [part, setPart] = useState<TriacPart>('bta16');
  const d = TRIAC_PARTS[part];
  const iRms = pLoad / 230;
  const pT = triacLoss(iRms, part);
  const tjBare = ta + pT * d.rthJa;
  const rsaMax = (tjTarget - ta) / Math.max(1e-6, pT) - d.rthJc - RTH_CS;

  // 4. Résistance LED d'optotriac
  const [vMcu, setVMcu] = useState(3.3);
  const [margin, setMargin] = useState(1.5);
  const [opto, setOpto] = useState<OptoPart>('moc3063');
  const o = OPTOS[opto];
  const iTarget = o.ift * margin;
  const rLed = (vMcu - OPTO_VF) / iTarget;
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const rStd = (() => {
    if (!(rLed > 0)) return 0;
    const dec = 10 ** Math.floor(Math.log10(rLed));
    const cands = [...E12.map((x) => (x * dec) / 10), ...E12.map((x) => x * dec)].filter((x) => x <= rLed);
    return cands.length ? Math.max(...cands) : (E12[0] * dec) / 10;
  })();
  const iStd = rStd > 0 ? (vMcu - OPTO_VF) / rStd : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        icon={<Lightbulb className="w-4 h-4 text-cyan-600" />}
        title={tr(lang, 'Variateur RC + DIAC', 'مُخفِّت RC + DIAC', 'RC + DIAC Dimmer')}
        subtitle={tr(lang, 'Angle d’amorçage et puissance d’une lampe sur 230 V, DB3 à 32 V (modèle simplifié).', 'زاوية القدح وقدرة مصباح على 230 V، DB3 عند 32 V (نموذج مبسّط).', 'Firing angle and lamp power on 230 V, DB3 at 32 V (simplified model).')}
      >
        <div className="grid grid-cols-3 gap-3">
          <Field label="R" value={rK} onChange={setRK} unit="kΩ" min={1} />
          <Field label="C" value={cN} onChange={setCN} unit="nF" min={1} />
          <Field label={tr(lang, 'Lampe', 'المصباح', 'Lamp')} value={pLamp} onChange={setPLamp} unit="W" min={1} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Result label="φ" value={`${(dim.phi / DEG).toFixed(1)}°`} />
          <Result label="V̂_C" value={`${dim.vcm.toFixed(1)} V`} tone={dim.vcm > DIAC.vbo ? GREEN : RED} />
          <Result label="α" value={dim.alpha !== null ? `${(dim.alpha / DEG).toFixed(1)}°` : '—'} />
          <Result label="P" value={dim.alpha !== null ? fmtW(dimP) : tr(lang, 'éteinte', 'مطفأ', 'off')} tone={dim.alpha !== null ? undefined : RED} />
        </div>
      </Card>

      <Card
        icon={<Gauge className="w-4 h-4 text-cyan-600" />}
        title={tr(lang, 'Angle de phase → puissance', 'زاوية الطور ← القدرة', 'Phase Angle → Power')}
        subtitle={tr(lang, 'Gradateur TRIAC sur charge résistive : P/P_max = 1 − α/π + sin 2α / 2π ; FP = √(P/P_max).', 'مُخفِّت TRIAC على حمل مقاوم: P/P_max = 1 − α/π + sin 2α / 2π ؛ FP = √(P/P_max).', 'TRIAC phase control on a resistive load: P/P_max = 1 − α/π + sin 2α / 2π; PF = √(P/P_max).')}
      >
        <Field label="P_max" value={pMax} onChange={setPMax} unit="W" min={1} />
        <div className="overflow-x-auto">
          <div className="grid grid-cols-4 gap-x-3 gap-y-1 text-xs font-mono-num min-w-[320px]" dir="ltr">
            <div className="font-bold text-stone-500">α</div>
            <div className="font-bold text-stone-500">P/P_max</div>
            <div className="font-bold text-stone-500">P</div>
            <div className="font-bold text-stone-500">{tr(lang, 'FP', 'FP', 'PF')}</div>
            {[0, 30, 45, 60, 90, 120, 135, 150, 180].map((a) => {
              const f = phaseFrac(a * DEG);
              return (
                <React.Fragment key={a}>
                  <div className="text-cyan-700 dark:text-cyan-400 font-bold">{a}°</div>
                  <div className="text-stone-800 dark:text-stone-200">{(f * 100).toFixed(1)} %</div>
                  <div className="text-stone-800 dark:text-stone-200">{fmtW(pMax * f)}</div>
                  <div className="text-stone-800 dark:text-stone-200">{Math.sqrt(Math.max(0, f)).toFixed(2)}</div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </Card>

      <Card
        icon={<Thermometer className="w-4 h-4 text-cyan-600" />}
        title={tr(lang, 'Dissipateur pour TRIAC', 'مبدّد لـ TRIAC', 'TRIAC Heatsink')}
        subtitle={tr(lang, 'Charge résistive pleine onde sur 230 V ; R_th(c-s) = 0,5 K/W (graisse).', 'حمل مقاوم بموجة كاملة على 230 V؛ R_th(c-s) = 0.5 K/W (معجون).', 'Full-wave resistive load on 230 V; R_th(c-s) = 0.5 K/W (grease).')}
      >
        <Seg options={(Object.keys(TRIAC_PARTS) as TriacPart[]).map((k) => ({ id: k, label: TRIAC_PARTS[k].name }))} value={part} onChange={(id) => setPart(id as TriacPart)} />
        <div className="grid grid-cols-3 gap-3">
          <Field label={tr(lang, 'Charge', 'الحمل', 'Load')} value={pLoad} onChange={setPLoad} unit="W" min={1} />
          <Field label="T_a" value={ta} onChange={setTa} unit="°C" />
          <Field label={tr(lang, 'T_j visée', 'T_j المستهدفة', 'Target T_j')} value={tjTarget} onChange={setTjTarget} unit="°C" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Result label="I_eff" value={fmtA(iRms)} tone={iRms > d.itRms ? RED : undefined} />
          <Result label="P_T" value={fmtW(pT)} />
          <Result label={tr(lang, 'T_j sans dissipateur', 'T_j دون مبدّد', 'T_j bare')} value={`${tjBare.toFixed(0)} °C`} tone={tjBare > d.tjMax ? RED : GREEN} />
          <Result label="R_th(s-a) max" value={rsaMax > 0 ? `${rsaMax.toFixed(1)} K/W` : tr(lang, 'impossible', 'مستحيل', 'impossible')} tone={rsaMax > 0 ? undefined : RED} />
        </div>
        {iRms > d.itRms && (
          <p className={`text-xs ${RED}`}>
            {tr(lang, `${d.name} limité à ${d.itRms} A efficaces : choisir un TRIAC plus gros.`, `${d.name} محدود بـ ${d.itRms} A فعّالة: اختر TRIAC أكبر.`, `${d.name} is limited to ${d.itRms} A RMS: choose a bigger TRIAC.`)}
          </p>
        )}
      </Card>

      <Card
        icon={<Zap className="w-4 h-4 text-cyan-600" />}
        title={tr(lang, 'Résistance de LED d’optotriac', 'مقاومة LED المقرنة الضوئية', 'Optotriac LED Resistor')}
        subtitle={tr(lang, `V_F ≈ ${OPTO_VF} V ; on vise I_FT × marge (vieillissement de la LED).`, `V_F ≈ ${OPTO_VF} V؛ نستهدف I_FT × هامش (تقادم LED).`, `V_F ≈ ${OPTO_VF} V; aim for I_FT × margin (LED ageing).`)}
      >
        <Seg options={(Object.keys(OPTOS) as OptoPart[]).map((k) => ({ id: k, label: `${OPTOS[k].name} (${OPTOS[k].ift * 1e3} mA)` }))} value={opto} onChange={(id) => setOpto(id as OptoPart)} />
        <div className="grid grid-cols-2 gap-3">
          <Field label={tr(lang, 'Sortie µC', 'مخرج المتحكّم', 'MCU output')} value={vMcu} onChange={setVMcu} unit="V" step={0.1} />
          <Field label={tr(lang, 'Marge', 'الهامش', 'Margin')} value={margin} onChange={setMargin} unit="×" step={0.1} min={1} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Result label={tr(lang, 'I_F visé', 'I_F المستهدف', 'Target I_F')} value={`${(iTarget * 1e3).toFixed(1)} mA`} />
          <Result label={tr(lang, 'R calculée', 'R المحسوبة', 'Computed R')} value={rLed > 0 ? fmtOhm(rLed) : '—'} tone={rLed > 0 ? undefined : RED} />
          <Result label="E12 ≤" value={rStd > 0 ? `${fmtOhm(rStd)} → ${(iStd * 1e3).toFixed(1)} mA` : '—'} tone={iStd > 0.02 ? RED : undefined} />
        </div>
        {iStd > 0.02 && (
          <p className={`text-xs ${RED}`}>
            {tr(lang, 'Plus de 20 mA : vérifier le courant maximal de la broche du microcontrôleur.', 'أكثر من 20 mA: تحقّق من التيار الأقصى لمنفذ المتحكّم.', 'Over 20 mA: check the microcontroller pin’s maximum current.')}
          </p>
        )}
        <p className="text-xs text-stone-600 dark:text-stone-400">
          {o.zeroCross
            ? tr(lang, 'Détection de zéro : pour le chauffage (train d’ondes), pas pour varier une lampe.', 'كشف الصفر: للتسخين (قطار الموجات) لا لتخفيت مصباح.', 'Zero-cross: for heating (burst firing), not for dimming a lamp.')
            : tr(lang, 'Phase aléatoire : permet l’angle de phase (variateur piloté par µC).', 'طور عشوائي: يسمح بزاوية الطور (مُخفِّت يقوده المتحكّم).', 'Random phase: allows phase-angle control (MCU-driven dimmer).')}
        </p>
      </Card>
    </div>
  );
};
