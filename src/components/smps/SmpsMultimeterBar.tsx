import React from 'react';
import { AlertTriangle, Power, ShieldAlert, Zap } from 'lucide-react';
import { Lang, tr } from '../../types';
import { SmpsRoleId } from '../../data/smpsGuideData';

export type MeterMode = 'vdc' | 'vac' | 'ohm';
export type ProbeSide = 'primary' | 'secondary';
export type TestNodeId =
  | 'ac_l'
  | 'ac_n'
  | 'bulk_p'
  | 'gnd_ht'
  | 'sw_drain'
  | 'gate'
  | 'cs_shunt'
  | 'vcc'
  | 'gnd_sec'
  | 'v12'
  | 'ref_25'
  | 'opto_k';

export interface SmpsTestNode {
  id: TestNodeId;
  x: number;
  y: number;
  side: ProbeSide;
  label: string;
  shortDesc: { fr: string; ar: string; en: string };
}

export const SMPS_TEST_NODES: SmpsTestNode[] = [
  { id: 'ac_l', x: 56, y: 154, side: 'primary', label: 'AC L', shortDesc: { fr: 'Phase entrée 230 V~', ar: 'طور الدخل 230V~', en: 'AC Live input' } },
  { id: 'ac_n', x: 56, y: 244, side: 'primary', label: 'AC N', shortDesc: { fr: 'Neutre entrée', ar: 'الحيادي', en: 'AC Neutral' } },
  { id: 'bulk_p', x: 236, y: 122, side: 'primary', label: '+325V', shortDesc: { fr: 'Bulk HT (+)', ar: 'المكثف الرئيسي (+)', en: 'HV Bulk (+)' } },
  { id: 'gnd_ht', x: 215, y: 342, side: 'primary', label: 'GND HT', shortDesc: { fr: 'Masse primaire (−325 V)', ar: 'أرضي الابتدائي الساخن', en: 'Primary HOT GND' } },
  { id: 'sw_drain', x: 374, y: 200, side: 'primary', label: 'DRAIN', shortDesc: { fr: 'MOSFET Drain / SW', ar: 'مصرف MOSFET', en: 'MOSFET Drain / SW' } },
  { id: 'gate', x: 319, y: 274, side: 'primary', label: 'GATE', shortDesc: { fr: 'Grille Q1 (signal PWM)', ar: 'بوابة Q1', en: 'Q1 Gate (PWM)' } },
  { id: 'cs_shunt', x: 360, y: 298, side: 'primary', label: 'CS', shortDesc: { fr: 'Haut du Shunt (0,1–0,8 V)', ar: 'مقاومة الشنت CS', en: 'Shunt sense CS' } },
  { id: 'vcc', x: 470, y: 222, side: 'primary', label: 'VCC', shortDesc: { fr: 'Alim contrôleur PWM', ar: 'تغذية متحكم PWM', en: 'PWM IC VCC' } },
  { id: 'gnd_sec', x: 696, y: 342, side: 'secondary', label: 'GND BT', shortDesc: { fr: 'Masse secondaire isolée', ar: 'أرضي الثانوي المعزول', en: 'Isolated secondary GND' } },
  { id: 'v12', x: 860, y: 160, side: 'secondary', label: '+12V', shortDesc: { fr: 'Sortie +12 V DC', ar: 'خرج +12V مستمر', en: '+12 V DC output' } },
  { id: 'ref_25', x: 790, y: 260, side: 'secondary', label: 'REF', shortDesc: { fr: 'Broche REF TL431 (2,50 V)', ar: 'طرف REF لـ TL431', en: 'TL431 REF (2.50 V)' } },
  { id: 'opto_k', x: 580, y: 298, side: 'secondary', label: 'OPTO K', shortDesc: { fr: 'Cathode LED PC817', ar: 'كاثود المقرنة PC817', en: 'PC817 LED cathode' } },
];

export interface MeterReading {
  display: string;
  unit: string;
  status: 'safe' | 'warn' | 'danger';
  note: string;
}

const fmt1 = (n: number) => n.toFixed(1).replace('.', ',');
const fmt2 = (n: number) => n.toFixed(2).replace('.', ',');

export function computeSmpsReading(params: {
  lang: Lang;
  mode: MeterMode;
  powerOn: boolean;
  comNode: SmpsTestNode;
  redNode: SmpsTestNode;
  faultRole: SmpsRoleId | null;
  phase: number;
}): MeterReading {
  const { lang, mode, powerOn, comNode, redNode, faultRole, phase } = params;
  const pair = `${comNode.id}:${redNode.id}`;

  // Same pad
  if (comNode.id === redNode.id) {
    return {
      display: mode === 'ohm' ? '0.0' : '0.00',
      unit: mode === 'ohm' ? 'Ω' : 'V',
      status: 'safe',
      note: tr(lang, 'Les deux pointes touchent le même point.', 'الطرفان على نفس النقطة.', 'Both probes touch the same pad.'),
    };
  }

  // Danger 1: Crossing 4 kV isolation barrier
  if (comNode.side !== redNode.side) {
    return {
      display: mode === 'ohm' ? 'OL' : 'FLOATING',
      unit: mode === 'ohm' ? 'MΩ' : '⚠',
      status: 'danger',
      note: tr(
        lang,
        'BARRIÈRE 4 kV ! Ne jamais référencer une mesure primaire par rapport à la masse secondaire (ni inversement).',
        'حاجز عزل 4kV! ممنوع وضع طرف في الابتدائي والآخر في الثانوي.',
        '4 kV BARRIER! Never reference a primary measurement to secondary GND (or vice versa).'
      ),
    };
  }

  // Danger 2: Ohms mode while powered ON
  if (mode === 'ohm' && powerOn) {
    return {
      display: 'ERR!',
      unit: '⚡',
      status: 'danger',
      note: tr(
        lang,
        'DANGER : coupez l’alimentation et déchargez le condensateur 325 V avant toute mesure en ohmmètre !',
        'خطر: افصل الكهرباء وفرّغ المكثف الرئيسي قبل القياس بالأوم!',
        'DANGER: unplug power and discharge the 325 V bulk cap before measuring ohms!'
      ),
    };
  }

  // Unplugged special case: Bleeder open traps +325 V on Bulk!
  if (!powerOn && mode === 'vdc') {
    const bulkPair = pair === 'gnd_ht:bulk_p' || pair === 'bulk_p:gnd_ht';
    if (bulkPair && faultRole === 'bleeder') {
      const sign = comNode.id === 'bulk_p' ? '−' : '';
      return {
        display: `${sign}324.8`,
        unit: 'V DC',
        status: 'danger',
        note: tr(
          lang,
          '⚠ PIÈGE ! Bleeder coupée : 325 V toujours piégés même débranchée. Décharger via résistance 1–10 kΩ 5 W !',
          '⚠ خطر! مقاومة التفريغ مقطوعة: لا يزال 325V محبوساً رغم فصل الكهرباء!',
          '⚠ TRAP! Open bleeder: lethal 325 V remains trapped unplugged. Discharge safely!'
        ),
      };
    }
    if (comNode.side === 'primary' && (redNode.id === 'bulk_p' || comNode.id === 'bulk_p')) {
      return {
        display: '1.8',
        unit: 'V DC',
        status: 'safe',
        note: tr(lang, 'Bulk déchargé correctement par la résistance Bleeder (< 15 V).', 'المكثف الرئيسي مفرّغ بأمان عبر مقاومة Bleeder.', 'Bulk safely discharged via bleeder resistor (< 15 V).'),
      };
    }
    return {
      display: '0.00',
      unit: 'V DC',
      status: 'safe',
      note: tr(lang, 'Circuit hors tension et déchargé.', 'الدارة مفصولة ومفرّغة.', 'Board unplugged and discharged.'),
    };
  }

  // Unplugged OHM / continuity measurements
  if (!powerOn && mode === 'ohm') {
    const has = (a: TestNodeId, b: TestNodeId) => pair === `${a}:${b}` || pair === `${b}:${a}`;
    if (has('ac_l', 'ac_n')) {
      if (faultRole === 'mov') {
        return { display: '0.4', unit: 'Ω', status: 'danger', note: tr(lang, 'MOV en court-circuit franc ! Le fusible sautera dès le branchement.', 'قِصر مباشر في MOV! سيحترق الفيوز فوراً عند التوصيل.', 'Shorted MOV varistor! Main fuse will blow immediately.') };
      }
      return { display: 'OL', unit: 'MΩ', status: 'safe', note: tr(lang, 'Entrée secteur L-N saine (aucun court-circuit franc, MOV ouverte à froid).', 'دخل الكهرباء L-N سليم (لا يوجد قِصر).', 'AC input L-N healthy (no short, MOV open cold).') };
    }
    if (has('bulk_p', 'gnd_ht')) {
      if (faultRole === 'bleeder') {
        return { display: 'OL', unit: 'MΩ', status: 'warn', note: tr(lang, 'Bleeder coupée ! Résistance infinie → 325 V ne se déchargeront plus.', 'مقاومة التفريغ مقطوعة! لن يتفرغ المكثف الرئيسي.', 'Open bleeder! Infinite Ω → bulk cap will not self-discharge.') };
      }
      return { display: '330', unit: 'kΩ', status: 'safe', note: tr(lang, 'Valeur normale de la résistance Bleeder en parallèle du bulk 400 V.', 'قيمة سليمة لمقاومة التفريغ.', 'Normal bleeder resistance across 400 V bulk cap.') };
    }
    if (has('cs_shunt', 'gnd_ht')) {
      if (faultRole === 'shunt') {
        return { display: '1.85', unit: 'Ω', status: 'warn', note: tr(lang, 'Shunt dérivé à la hausse (au lieu de 0,33 Ω) → faux déclenchement hiccup !', 'مقاومة الشنت مرتفعة القيمة (انحراف) ← تفعيل الحماية خطأً!', 'Shunt drifted high (vs 0.33 Ω) → false OCP hiccup!') };
      }
      return { display: '0.33', unit: 'Ω', status: 'safe', note: tr(lang, 'Shunt de mesure de courant conforme (valeur < 1 Ω).', 'مقاومة الشنت سليمة (<1 Ω).', 'Current-sense shunt healthy (< 1 Ω).') };
    }
    if (has('gate', 'gnd_ht')) {
      if (faultRole === 'pulldown') {
        return { display: 'OL', unit: 'MΩ', status: 'warn', note: tr(lang, 'Pull-Down absente/coupée : la grille flotte !', 'مقاومة السحب مفقودة: البوابة عائمة!', 'Missing pull-down: gate left floating!') };
      }
      return { display: '10.0', unit: 'kΩ', status: 'safe', note: tr(lang, 'Résistance Pull-Down 10 kΩ présente entre Grille et Masse/Source.', 'مقاومة السحب 10 kΩ سليمة.', 'Healthy 10 kΩ gate pull-down resistor.') };
    }
    if (has('bulk_p', 'vcc')) {
      if (faultRole === 'startup') {
        return { display: 'OL', unit: 'MΩ', status: 'danger', note: tr(lang, 'Résistance de démarrage coupée ! Le CI PWM ne démarrera jamais.', 'مقاومة الإقلاع مقطوعة! لن يقلع المتحكم.', 'Open startup resistor! PWM IC will never wake up.') };
      }
      return { display: '470', unit: 'kΩ', status: 'safe', note: tr(lang, 'Résistance de démarrage (Startup) intacte entre +325 V et VCC.', 'مقاومة الإقلاع سليمة بين +325V و VCC.', 'Startup resistor healthy from +325 V to VCC.') };
    }
    if (has('v12', 'gnd_sec')) {
      return { display: '24.0', unit: 'kΩ', status: 'safe', note: tr(lang, 'Somme R_H + R_L (19 kΩ + 5 kΩ) : aucun court-circuit secondaire.', 'مجموع R_H + R_L: لا يوجد قِصر بالثانوي.', 'R_H + R_L total (19 k + 5 k): no secondary short.') };
    }
    return {
      display: 'OL',
      unit: 'kΩ',
      status: 'safe',
      note: tr(lang, 'Impédance élevée / diode en inverse entre ces deux nœuds.', 'ممانعة عالية بين هاتين النقطتين.', 'High impedance / reverse-biased path between these nodes.'),
    };
  }

  // POWERED ON: AC mode
  if (mode === 'vac') {
    const acPair = pair === 'ac_n:ac_l' || pair === 'ac_l:ac_n';
    if (acPair) {
      if (faultRole === 'mov') {
        return { display: '0.0', unit: 'V AC', status: 'danger', note: tr(lang, 'Fusible grillé par la MOV en court-circuit ! 0 V après fusible.', 'احترق الفيوز بسبب قِصر MOV!', 'Main fuse blown by shorted MOV!') };
      }
      return { display: '230.4', unit: 'V AC', status: 'safe', note: tr(lang, 'Tension secteur normale (50 Hz).', 'جهد الشبكة سليم (50Hz).', 'Normal mains AC voltage (50 Hz).') };
    }
    return { display: '0.2', unit: 'V AC', status: 'safe', note: tr(lang, 'Ce couple de nœuds est un rail DC (passez en V DC pour la vraie valeur).', 'هذا المسار مستمر DC؛ بدّل إلى V DC.', 'DC rail — switch dial to V DC for accurate reading.') };
  }

  // POWERED ON: DC mode (live voltages react to the active simulated fault!)
  const deadPrimary = faultRole === 'mov' || faultRole === 'ntc' || faultRole === 'emi_y';
  const deadPwm = deadPrimary || faultRole === 'startup' || faultRole === 'gate';
  const hiccup = !deadPwm && (faultRole === 'vcc_decouple' || faultRole === 'shunt');
  const hiccupLow = Math.sin(phase * 4) < 0;

  // Compute node potentials relative to each side's own GND
  const getPrimaryVdc = (id: TestNodeId): number => {
    if (id === 'gnd_ht') return 0;
    if (id === 'bulk_p') return deadPrimary ? 0 : 324.8;
    if (id === 'vcc') {
      if (deadPrimary || faultRole === 'startup') return 0;
      if (faultRole === 'vcc_decouple') return hiccupLow ? 9.1 : 14.9;
      return 14.6;
    }
    if (id === 'gate') {
      if (deadPwm) return 0;
      if (hiccup) return hiccupLow ? 0 : 4.2;
      if (faultRole === 'pulldown') return 5.8 + 1.4 * Math.sin(phase * 7);
      return 4.3;
    }
    if (id === 'cs_shunt') {
      if (deadPwm) return 0;
      if (faultRole === 'shunt') return hiccupLow ? 0.1 : 1.08;
      return 0.42;
    }
    if (id === 'sw_drain') {
      if (deadPrimary) return 0;
      if (deadPwm) return 324.8;
      if (faultRole === 'snubber_rcd') return 352.0; // elevated average due to huge ringing spikes
      return 324.8;
    }
    return 0;
  };

  const getSecondaryVdc = (id: TestNodeId): number => {
    if (id === 'gnd_sec') return 0;
    if (deadPwm) return 0;
    if (hiccup) return hiccupLow ? 1.8 : 9.4;
    if (faultRole === 'feedback') {
      if (id === 'v12') return 24.8;
      if (id === 'ref_25') return 5.18;
      if (id === 'opto_k') return 23.6;
      return 0;
    }
    if (id === 'v12') return faultRole === 'low_esr' ? 11.1 + 0.5 * Math.sin(phase * 8) : 12.02;
    if (id === 'ref_25') return 2.50;
    if (id === 'opto_k') return 10.75;
    return 0;
  };

  if (redNode.id === 'ac_l' || redNode.id === 'ac_n' || comNode.id === 'ac_l' || comNode.id === 'ac_n') {
    return {
      display: '0.0',
      unit: 'V DC',
      status: 'warn',
      note: tr(lang, 'Entrée alternative (AC) : passez le sélecteur sur V AC pour lire 230 V~.', 'دخل متناوب: بدّل المؤشر إلى V AC لقراءة 230V~.', 'AC mains terminal — switch dial to V AC to read 230 V~.'),
    };
  }

  const vRed = redNode.side === 'primary' ? getPrimaryVdc(redNode.id) : getSecondaryVdc(redNode.id);
  const vCom = comNode.side === 'primary' ? getPrimaryVdc(comNode.id) : getSecondaryVdc(comNode.id);
  const diff = vRed - vCom;
  const absDiff = Math.abs(diff);
  const sign = diff < -0.05 ? '−' : '';

  let status: 'safe' | 'warn' | 'danger' = 'safe';
  let note = tr(lang, 'Mesure normale pour cette alimentation en charge.', 'قياس طبيعي في حالة عمل سليمة.', 'Normal live reading for this stage.');

  if (redNode.side === 'primary' && absDiff > 60) {
    status = 'danger';
    note = faultRole === 'snubber_rcd' && (redNode.id === 'sw_drain' || comNode.id === 'sw_drain')
      ? tr(lang, '⚠ Pics dangereux > 800 V non écrêtés (snubber primaire coupé) !', '⚠ ذروات خطيرة >800V بسبب تعطل Snubber!', '⚠ Dangerous unclamped spikes >800 V (open snubber)!')
      : tr(lang, 'HAUTE TENSION PRIMAIRE (~325 V DC) — danger mortel, ne pas toucher.', 'جهد عالٍ جداً في الابتدائي (~325V)!', 'HIGH PRIMARY VOLTAGE (~325 V DC) — lethal shock hazard.');
  } else if (faultRole === 'feedback' && redNode.side === 'secondary' && absDiff > 15) {
    status = 'danger';
    note = tr(lang, '⚠ SURTENSION SECONDAIRE ! Boucle de feedback ouverte (PC817/TL431).', '⚠ جهد خرج مرتفع جداً! حلقة التغذية العكسية مفتوحة.', '⚠ OVERVOLTAGE! Open feedback loop (PC817/TL431).');
  } else if (hiccup && (redNode.id === 'vcc' || redNode.id === 'v12' || redNode.id === 'cs_shunt')) {
    status = 'warn';
    note = tr(lang, 'Tension instable en mode hiccup (tic-tic-tic) à cause de la panne active.', 'جهد متذبذب (تكتكة / Hiccup) بسبب العطل المحاكى.', 'Pulsing hiccup voltage caused by active fault.');
  } else if (deadPwm && (redNode.id === 'vcc' || redNode.id === 'v12' || redNode.id === 'gate')) {
    status = 'warn';
    note = tr(lang, '0 V attendu car la panne active empêche le contrôleur PWM de démarrer.', '0V بسبب العطل النشط الذي يمنع إقلاع PWM.', '0 V because the simulated fault stops the PWM IC.');
  } else if (redNode.id === 'ref_25' && comNode.id === 'gnd_sec') {
    note = tr(lang, '2,50 V précis : le pont diviseur R_H/R_L et le TL431 régulent parfaitement !', '2.50V دقيقة: التنظيم عبر TL431 سليم تماماً!', 'Spot-on 2.50 V: R_H/R_L and TL431 regulate cleanly!');
  } else if (redNode.id === 'v12' && comNode.id === 'gnd_sec' && faultRole === 'low_esr') {
    status = 'warn';
    note = tr(lang, 'Tension affaissée et ondulée : condensateur de sortie Low-ESR sec/gonflé.', 'جهد هابط ومتموج بسبب جفاف مكثف الخرج Low-ESR.', 'Sagging, rippled rail: dry/bulged Low-ESR output cap.');
  }

  return {
    display: `${sign}${absDiff >= 100 ? fmt1(absDiff) : fmt2(absDiff)}`,
    unit: 'V DC',
    status,
    note,
  };
}

export const SmpsMultimeterPanel: React.FC<{
  lang: Lang;
  mode: MeterMode;
  setMode: (m: MeterMode) => void;
  powerOn: boolean;
  setPowerOn: (v: boolean) => void;
  activeProbe: 'com' | 'red';
  setActiveProbe: (p: 'com' | 'red') => void;
  comNode: SmpsTestNode;
  redNode: SmpsTestNode;
  reading: MeterReading;
  faultActive: boolean;
  faultLabel?: string;
}> = ({
  lang,
  mode,
  setMode,
  powerOn,
  setPowerOn,
  activeProbe,
  setActiveProbe,
  comNode,
  redNode,
  reading,
  faultActive,
  faultLabel,
}) => {
  const borderClass =
    reading.status === 'danger'
      ? 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/35'
      : reading.status === 'warn'
      ? 'border-amber-400 bg-amber-50/80 dark:bg-amber-950/30'
      : 'border-[#00875A]/50 bg-emerald-50/50 dark:bg-emerald-950/20';

  return (
    <div className={`mt-3 p-3.5 border-2 ${borderClass} grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-3 items-center`}>
      {/* Controls */}
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPowerOn(!powerOn)}
            className={`px-2.5 py-1.5 text-xs font-extrabold border flex items-center gap-1.5 cursor-pointer transition-colors ${
              powerOn
                ? 'bg-rose-600 text-white border-rose-700'
                : 'bg-slate-800 text-emerald-300 border-slate-600'
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            <span>{powerOn ? tr(lang, 'Alim ON (230 V)', 'موصل 230V', 'Power ON (230 V)') : tr(lang, 'Débranchée (0 V)', 'مفصولة 0V', 'Unplugged (0 V)')}</span>
          </button>

          {(['vdc', 'vac', 'ohm'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-2.5 py-1.5 text-xs font-mono-num font-bold border cursor-pointer ${
                mode === m
                  ? 'bg-[#0078BF] text-white border-[#0078BF]'
                  : 'bg-white dark:bg-[#091524] text-[#005892] dark:text-sky-200 border-[#0078BF]/35'
              }`}
            >
              {m === 'vdc' ? 'V DC' : m === 'vac' ? 'V AC' : 'Ω / Diode'}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-slate-600 dark:text-slate-300">
            {tr(lang, 'Pointe à placer :', 'ضع الطرف:', 'Active probe:')}
          </span>
          <button
            type="button"
            onClick={() => setActiveProbe('com')}
            className={`px-2.5 py-1 font-mono-num font-bold border cursor-pointer flex items-center gap-1.5 ${
              activeProbe === 'com'
                ? 'bg-slate-900 text-white border-slate-950 ring-2 ring-sky-400'
                : 'bg-white dark:bg-[#091524] text-slate-800 dark:text-slate-200 border-slate-400'
            }`}
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-slate-950 border border-white" />
            <span>COM : {comNode.label}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveProbe('red')}
            className={`px-2.5 py-1 font-mono-num font-bold border cursor-pointer flex items-center gap-1.5 ${
              activeProbe === 'red'
                ? 'bg-rose-600 text-white border-rose-700 ring-2 ring-amber-300'
                : 'bg-white dark:bg-[#091524] text-rose-700 dark:text-rose-300 border-rose-400'
            }`}
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500 border border-white" />
            <span>{tr(lang, 'ROUGE', 'الأحمر', 'RED')} : {redNode.label}</span>
          </button>
          {faultActive && faultLabel && (
            <span className="text-[10.5px] font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1">
              <Zap className="w-3 h-3" />
              {faultLabel}
            </span>
          )}
        </div>
      </div>

      {/* LCD Digital Readout */}
      <div className="bg-[#081611] border-2 border-[#334155] p-3 flex flex-col gap-1.5 rounded-[3px]">
        <div className="flex items-baseline justify-between gap-3" dir="ltr">
          <div className={`font-mono-num text-2xl md:text-3xl font-black tracking-tight ${
            reading.status === 'danger' ? 'text-rose-400' : reading.status === 'warn' ? 'text-amber-300' : 'text-emerald-300'
          }`}>
            {reading.display}
            <span className="text-sm font-bold ml-1.5 text-slate-300">{reading.unit}</span>
          </div>
          <span className="text-[10px] font-mono-num text-slate-400 uppercase">
            {redNode.label} − {comNode.label}
          </span>
        </div>
        <div className={`text-[11px] leading-snug flex items-start gap-1.5 ${
          reading.status === 'danger' ? 'text-rose-300' : reading.status === 'warn' ? 'text-amber-200' : 'text-emerald-100/90'
        }`}>
          {reading.status === 'danger' ? (
            <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-400" />
          ) : reading.status === 'warn' ? (
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-300" />
          ) : null}
          <span>{reading.note}</span>
        </div>
      </div>
    </div>
  );
};
