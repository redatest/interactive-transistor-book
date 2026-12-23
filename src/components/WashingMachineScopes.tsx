import React from 'react';
import { Lang, tr } from '../types';
import { WashSimParams, WashSimState, ntcResistanceKOhm, pressostatFrequencyHz } from '../data/realMachines';

interface Props {
  params: WashSimParams;
  sim: WashSimState;
  lang: Lang;
}

export const WashingMachineScopes: React.FC<Props> = ({ params, sim, lang }) => {
  // 1) Triac phase-angle 230 V~ conduction waveform (2 half-cycles = 20 ms)
  const triacPath = (() => {
    const w = 280;
    const h = 88;
    const mid = h / 2;
    const amp = 34;
    const alpha = sim.triacAngleDeg;
    const pts: string[] = [];
    for (let i = 0; i <= 140; i += 1) {
      const deg = (i / 140) * 360;
      const local = deg % 180;
      const x = 10 + (i / 140) * w;
      const on = local >= alpha && alpha < 178;
      const y = mid - (on ? Math.sin((deg * Math.PI) / 180) * amp : 0);
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const refSine = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i += 1) {
      const deg = (i / 120) * 360;
      const x = 10 + (i / 120) * 280;
      const y = 44 - Math.sin((deg * Math.PI) / 180) * 34;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  // 2) Tachometer waveform scaled by RPM (flatline if tacho-open)
  const tachoPath = (() => {
    const cycles = params.fault === 'tacho-open' ? 0 : Math.min(18, Math.max(0, sim.tachoHz / 11));
    const amp = params.fault === 'tacho-open' ? 0 : Math.min(30, 5 + (sim.actualRpm / 1400) * 25);
    const pts: string[] = [];
    for (let i = 0; i <= 140; i += 1) {
      const t = i / 140;
      const x = 10 + t * 280;
      const y = 44 - (cycles > 0 ? Math.sin(t * cycles * Math.PI * 2) * amp : 0);
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  // 3) NTC 10 kΩ log curve (10 °C → 95 °C)
  const ntcCurve = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i += 1) {
      const temp = 10 + (i / 60) * 85;
      const r = ntcResistanceKOhm(temp);
      const x = 18 + (i / 60) * 265;
      const y = 80 - ((Math.log10(Math.max(0.5, r)) - Math.log10(0.8)) / (Math.log10(25) - Math.log10(0.8))) * 68;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${Math.max(8, Math.min(82, y)).toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const ntcDot = (tempC: number) => {
    const t = Math.max(10, Math.min(95, tempC));
    const r = ntcResistanceKOhm(t);
    const x = 18 + ((t - 10) / 85) * 265;
    const y = 80 - ((Math.log10(Math.max(0.5, r)) - Math.log10(0.8)) / (Math.log10(25) - Math.log10(0.8))) * 68;
    return { x, y: Math.max(8, Math.min(82, y)), r };
  };
  const ntcReal = ntcDot(sim.ntcTrueTempC);
  const ntcMeas = ntcDot(sim.ntcMeasuredTempC);

  // 4) Pressostat curve (0..100% water → 26.5..21.8 kHz)
  const pressDotX = 18 + (Math.max(0, Math.min(100, params.waterLevelPct)) / 100) * 265;
  const pressDotY = 14 + ((26500 - pressostatFrequencyHz(params.waterLevelPct)) / 4700) * 64;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Scope 1: Triac phase angle */}
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">
            {tr(lang, 'Triac moteur Q1 (angle α)', 'ترياك المحرّك Q1 (الزاوية α)', 'Motor triac Q1 (angle α)')}
          </span>
          <span className={`font-bold ${params.fault === 'triac-short' ? 'text-rose-600 dark:text-rose-400' : 'text-[#00875A] dark:text-emerald-400'}`} dir="ltr">
            α = {Math.round(sim.triacAngleDeg)}° · {Math.round(sim.actualRpm)} rpm
          </span>
        </div>
        <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <line x1="10" y1="44" x2="290" y2="44" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
          <path d={refSine} fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
          <path d={triacPath} fill="none" stroke={params.fault === 'triac-short' ? '#f87171' : '#fcd34d'} strokeWidth="2.4" />
        </svg>
        </div>
        <p className="text-[11px] text-[#005892] dark:text-sky-200/80">
          {tr(
            lang,
            'Plus α diminue, plus la portion de sinusoïde transmise au moteur est grande et plus le tambour accélère.',
            'كلّما صغرت الزاوية α زادت الطاقة الممررة للمحرّك وارتفعت سرعة الدوران.',
            'Smaller α delivers more of each 50 Hz half-cycle to the motor, increasing drum speed.'
          )}
        </p>
      </div>

      {/* Scope 2: Tachometer feedback */}
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">
            {tr(lang, 'Signal tachymètre (bobine)', 'إشارة حسّاس السرعة (التاكو)', 'Tachometer coil signal')}
          </span>
          <span className={`font-bold ${params.fault === 'tacho-open' ? 'text-rose-600 dark:text-rose-400' : 'text-[#00875A] dark:text-emerald-400'}`} dir="ltr">
            {sim.tachoHz.toFixed(1)} Hz
          </span>
        </div>
        <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <line x1="10" y1="44" x2="290" y2="44" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
          <path d={tachoPath} fill="none" stroke={params.fault === 'tacho-open' ? '#f87171' : '#38bdf8'} strokeWidth="2.2" />
        </svg>
        </div>
        <p className="text-[11px] text-[#005892] dark:text-sky-200/80">
          {tr(
            lang,
            '8 impulsions par tour moteur : en cas de coupure tachy (E06), le signal retombe à zéro et le MCU stoppe par sécurité.',
            '8 نبضات لكل دورة محرّك: عند انقطاع التاكو (E06) يهبط الجهد للصفر فيوقف المعالج الدوران حمايةً.',
            '8 pulses per motor rev: when open (E06), feedback drops to flat zero and the MCU cuts power.'
          )}
        </p>
      </div>

      {/* Scope 3: NTC thermistor curve */}
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">
            {tr(lang, 'Courbe thermistance NTC (10 kΩ)', 'منحنى حسّاس الحرارة NTC', 'NTC thermistor curve (10 kΩ)')}
          </span>
          <span className={`font-bold ${params.fault === 'ntc-drift' ? 'text-rose-600 dark:text-rose-400' : 'text-[#00875A] dark:text-emerald-400'}`} dir="ltr">
            {sim.ntcKOhm.toFixed(1)} kΩ ({Math.round(sim.ntcMeasuredTempC)} °C)
          </span>
        </div>
        <div dir="ltr">
        <svg viewBox="0 0 300 92" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <path d={ntcCurve} fill="none" stroke="#86efac" strokeWidth="2.2" />
          <circle cx={ntcReal.x} cy={ntcReal.y} r="4.5" fill="#38bdf8" />
          {params.fault === 'ntc-drift' && (
            <>
              <line x1={ntcReal.x} y1={ntcReal.y} x2={ntcMeas.x} y2={ntcMeas.y} stroke="#f87171" strokeDasharray="3 2" strokeWidth="1.5" />
              <circle cx={ntcMeas.x} cy={ntcMeas.y} r="5" fill="#f87171" />
            </>
          )}
          <text x="20" y="88" fontSize="8" fill="#94a3b8" fontFamily="monospace">10 °C</text>
          <text x="260" y="88" fontSize="8" fill="#94a3b8" fontFamily="monospace">95 °C</text>
        </svg>
        </div>
        <p className="text-[11px] text-[#005892] dark:text-sky-200/80">
          {tr(
            lang,
            'La résistance chute exponentiellement quand l’eau chauffe. Une dérive NTC (E04) trompe le relais K1.',
            'تنخفض المقاومة أسّياً مع ارتفاع حرارة الماء، وانحرافها (E04) يخدع مرحّل التسخين K1.',
            'Resistance drops exponentially with water temperature. Drift (E04) tricks relay K1 into cutting out early.'
          )}
        </p>
      </div>

      {/* Scope 4: Pressostat curve */}
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">
            {tr(lang, 'Pressostat électronique (niveau)', 'حسّاس مستوى الماء (ضغط)', 'Electronic pressure switch')}
          </span>
          <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">
            {(sim.pressostatHz / 1000).toFixed(2)} kHz · {Math.round(params.waterLevelPct)}%
          </span>
        </div>
        <div dir="ltr">
        <svg viewBox="0 0 300 92" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <line x1="18" y1="14" x2="283" y2="78" stroke="#f0abfc" strokeWidth="2.2" />
          <circle cx={pressDotX} cy={pressDotY} r="5" fill="#fde047" />
          <text x="20" y="88" fontSize="8" fill="#94a3b8" fontFamily="monospace">0% · 26.5 kHz</text>
          <text x="208" y="88" fontSize="8" fill="#94a3b8" fontFamily="monospace">100% · 21.8 kHz</text>
        </svg>
        </div>
        <p className="text-[11px] text-[#005892] dark:text-sky-200/80">
          {tr(
            lang,
            'Quand l’eau monte, la colonne d’air déplace une ferrite dans une bobine et fait baisser la fréquence.',
            'كلّما ارتفع الماء زاد ضغط الهواء فينخفض تردد دائرة الرنين بالملف والنواة الفيريتية.',
            'Rising water compresses trapped air, moving a ferrite core inside a coil and lowering frequency.'
          )}
        </p>
      </div>
    </div>
  );
};
