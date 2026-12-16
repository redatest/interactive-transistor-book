import React from 'react';
import { Lang, tr } from '../types';
import { SimParams, SimReadout } from '../utils/physics';
import { BjtStageDetail, MCU_IMAX_MA, PP_RL, PAR_VCE, REG_R1, REG_RSA, RTH_CS, SOA41, STAGE_U, TIP41_RJC, bjtParallelStage, bridgeStageBjt, soaSbLimit } from '../utils/bjtStages';
import { Dot, Losses, Tag, Wire } from './MosfetStageView';

/**
 * Schéma animé des étages de puissance bipolaires (chapitre 11) : côté bas, côté haut,
 * push-pull complémentaire et pont en H, avec répartition de la tension et pertes.
 */

interface Props {
  params: SimParams;
  sim: SimReadout;
  lang: Lang;
}

const RAIL = '#f87171';
const NEG = '#60a5fa';
const GND = '#94a3b8';
const WIRE = '#94a3b8';
const ON = '#fbbf24';
const BASE = '#a78bfa';
const HOT = '#fb7185';
const OK = '#4ade80';
const TXT = '#e2e8f0';
const DIM = '#94a3b8';
const SKY = '#7dd3fc';

const fW = (w: number) => (Math.abs(w) < 1 ? `${(w * 1000).toFixed(0)} mW` : `${w.toFixed(2)} W`);
const fV = (v: number) => `${v.toFixed(2)} V`;

/**
 * Transistor bipolaire : barre de base verticale, deux pattes en haut et en bas.
 * `emTop` place l’émetteur en haut (PNP côté haut) ; `right` met la base à droite.
 */
const Bjt: React.FC<{ x: number; y: number; name: string; type: 'N' | 'P'; on: boolean; emTop?: boolean; right?: boolean; hot?: boolean; sub?: string }> = ({ x, y, name, type, on, emTop, right, hot, sub }) => {
  const s = right ? -1 : 1;
  const col = hot ? HOT : on ? ON : '#7c8ea6';
  const bx = x - 8 * s;
  const ey = emTop ? -1 : 1; // sens de la patte d’émetteur
  // patte d’émetteur : de (bx, y + 6·ey) à (x, y + 14·ey)
  const ex0 = bx;
  const ey0 = y + 6 * ey;
  const ex1 = x;
  const ey1 = y + 14 * ey;
  const len = Math.hypot(ex1 - ex0, ey1 - ey0);
  let dx = (ex1 - ex0) / len;
  let dy = (ey1 - ey0) / len;
  if (type === 'P') {
    dx = -dx;
    dy = -dy;
  }
  const mx = (ex0 + ex1) / 2;
  const my = (ey0 + ey1) / 2;
  const tip = [mx + dx * 4, my + dy * 4];
  const b1 = [mx - dx * 3 - dy * 3.2, my - dy * 3 + dx * 3.2];
  const b2 = [mx - dx * 3 + dy * 3.2, my - dy * 3 - dx * 3.2];
  return (
    <g>
      <line x1={x} y1={y - 26} x2={x} y2={y - 14} stroke={on ? ON : WIRE} strokeWidth={2} />
      <line x1={x} y1={y + 14} x2={x} y2={y + 26} stroke={on ? ON : WIRE} strokeWidth={2} />
      <line x1={bx} y1={y - 12} x2={bx} y2={y + 12} stroke={col} strokeWidth={3} />
      <line x1={bx} y1={y - 6 * ey} x2={x} y2={y - 14 * ey} stroke={col} strokeWidth={2} />
      <line x1={ex0} y1={ey0} x2={ex1} y2={ey1} stroke={col} strokeWidth={2} />
      <path d={`M ${tip[0]} ${tip[1]} L ${b1[0]} ${b1[1]} L ${b2[0]} ${b2[1]} z`} fill={col} />
      <line x1={bx} y1={y} x2={bx - 18 * s} y2={y} stroke={BASE} strokeWidth={2} />
      <text x={x + 10 * s} y={y - 2} fill={on ? ON : TXT} fontSize={11} fontWeight={700} fontFamily="monospace" textAnchor={right ? 'end' : 'start'}>
        {name}
      </text>
      <text x={x + 10 * s} y={y + 11} fill={DIM} fontSize={9} fontFamily="monospace" textAnchor={right ? 'end' : 'start'}>
        {sub ?? (type === 'N' ? 'NPN' : 'PNP')}
      </text>
    </g>
  );
};

/** Résistance verticale (rectangle) entre y1 et y1 + h. */
const Res: React.FC<{ x: number; y: number; h?: number; on?: boolean; label: string; left?: boolean }> = ({ x, y, h = 44, on, label, left }) => (
  <g>
    <rect x={x - 9} y={y} width={18} height={h} rx={3} fill="none" stroke={on ? ON : WIRE} strokeWidth={2} />
    <Tag x={left ? x - 15 : x + 15} y={y + h / 2 + 4} t={label} anchor={left ? 'end' : 'start'} />
  </g>
);

/** Résistance horizontale entre x1 et x1 + w. */
const ResH: React.FC<{ x: number; y: number; w?: number; label: string }> = ({ x, y, w = 34, label }) => (
  <g>
    <rect x={x} y={y - 7} width={w} height={14} rx={3} fill="none" stroke={BASE} strokeWidth={2} />
    <Tag x={x + w / 2} y={y - 12} t={label} anchor="middle" c={BASE} />
  </g>
);

/** Source de commande (broche de microcontrôleur). */
const Mcu: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g>
    <rect x={x} y={y - 16} width={58} height={32} rx={5} fill="#1e1b4b" stroke={BASE} strokeWidth={1.5} />
    <text x={x + 29} y={y - 3} fill={TXT} fontSize={10} fontFamily="monospace" textAnchor="middle" fontWeight={700}>
      µC
    </text>
    <text x={x + 29} y={y + 10} fill={BASE} fontSize={9.5} fontFamily="monospace" textAnchor="middle">
      {label}
    </text>
  </g>
);

/** Barre horizontale de répartition de la tension d’alimentation. */
const Split: React.FC<{ x: number; y: number; w: number; title: string; total: number; parts: { label: string; v: number; c: string }[] }> = ({ x, y, w, title, total, parts }) => {
  let acc = 0;
  return (
    <g>
      <text x={x} y={y} fill="#cbd5e1" fontSize={10.5} fontWeight={700}>
        {title}
      </text>
      {parts.map((p, k) => {
        const x0 = x + (acc / total) * w;
        const ww = Math.max(0, (Math.max(0, p.v) / total) * w);
        acc += Math.max(0, p.v);
        return <rect key={k} x={x0} y={y + 8} width={ww} height={14} fill={p.c} fillOpacity={0.85} />;
      })}
      <rect x={x} y={y + 8} width={w} height={14} fill="none" stroke="#334155" />
      {parts.map((p, k) => (
        <g key={`l${k}`}>
          <rect x={x} y={y + 30 + k * 14} width={8} height={8} fill={p.c} />
          <text x={x + 12} y={y + 37.5 + k * 14} fill="#cbd5e1" fontSize={9.5} fontFamily="monospace">
            {p.label} : {fV(p.v)}
          </text>
        </g>
      ))}
    </g>
  );
};

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 640 330" className="w-full h-auto" direction="ltr">
    <rect width={640} height={330} fill="#0b1220" rx={12} />
    {children}
  </svg>
);

const Lines: React.FC<{ x: number; y: number; lines: { t: string; c?: string }[] }> = ({ x, y, lines }) => (
  <g>
    {lines.map((l, k) => (
      <Tag key={k} x={x} y={y + k * 15} t={l.t} c={l.c ?? TXT} />
    ))}
  </g>
);

const lossItems = (st: BjtStageDetail, lang: Lang) => st.losses.map((l) => ({ label: l[lang], w: l.w, c: l.fr === 'R_B' ? BASE : HOT }));

// --------------------------------------------------------------------------- côté bas
const LowScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.bjtStage!;
  const on = sim.conducting;
  const darl = p.lsDevice === 'darlington';
  const qx = 300;
  const qy = 200;
  const hot = st.tj > 125;
  return (
    <Frame>
      <Tag x={20} y={26} t={`+U = ${STAGE_U} V`} c={RAIL} />
      <line x1={20} y1={36} x2={420} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={20} y1={300} x2={420} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={20} y={316} t="0 V" c={GND} />
      <Wire d={`M ${qx} 36 V 70`} c={on ? ON : WIRE} flow={on} />
      <Res x={qx} y={70} h={60} on={on} label={`R_L = ${(STAGE_U / (p.stageLoadA ?? 1)).toFixed(1)} Ω`} />
      <Wire d={`M ${qx} 130 V ${qy - 26}`} c={on ? ON : WIRE} flow={on} />
      <Tag x={qx + 15} y={160} t={`U_charge = ${fV(st.vLoad)}`} c={OK} />
      <Bjt x={qx} y={qy} name="Q1" type="N" on={on} hot={hot} sub={darl ? 'TIP120 (Darlington)' : 'TIP31C'} />
      <Wire d={`M ${qx} ${qy + 26} V 300`} c={on ? ON : WIRE} flow={on} />
      <Tag x={qx + 15} y={qy + 34} t={`V_CE = ${fV(st.vce)}`} c={st.saturated ? TXT : HOT} />
      <Mcu x={40} y={qy} label="5 V" />
      <Wire d={`M 98 ${qy} H 130`} c={BASE} />
      <ResH x={130} y={qy} w={44} label={`R_B = ${st.rb! >= 1000 ? `${(st.rb! / 1000).toFixed(1)} k` : st.rb!.toFixed(0)}Ω`} />
      <Wire d={`M 174 ${qy} H ${qx - 26}`} c={BASE} flow={st.ibMA > 0} />
      <Tag x={190} y={qy + 22} t={`I_B = ${st.ibMA.toFixed(st.ibMA < 10 ? 1 : 0)} mA`} c={st.ibMA > MCU_IMAX_MA ? HOT : BASE} />
      <Tag x={190} y={qy + 37} t={`β × I_B = ${((st.beta * st.ibMA) / 1000).toFixed(2)} A`} c={DIM} />
      <Tag x={20} y={60} t={st.saturated ? tr(lang, 'Q1 saturé : interrupteur fermé', 'Q1 مشبع: مفتاح مغلق', 'Q1 saturated: switch closed') : tr(lang, 'Q1 en régime linéaire : il freine le courant', 'Q1 في المنطقة الخطية: يكبح التيار', 'Q1 in linear region: it throttles the current')} c={st.saturated ? OK : HOT} />
      <Split
        x={440}
        y={50}
        w={185}
        title={tr(lang, 'Répartition des 12 V', 'توزيع 12 V', 'Where the 12 V go')}
        total={STAGE_U}
        parts={[
          { label: tr(lang, 'charge', 'الحمل', 'load'), v: st.vLoad, c: OK },
          { label: 'Q1 V_CE', v: st.vce, c: HOT },
        ]}
      />
      <Losses x={440} y={140} w={185} title={`${tr(lang, 'Pertes', 'الضياع', 'Losses')} : ${fW(st.pQ)}`} items={lossItems(st, lang)} />
      <Lines
        x={440}
        y={240}
        lines={[
          { t: `I_C = ${st.iLoad.toFixed(2)} A` },
          { t: `T_j ≈ ${st.tj.toFixed(0)} °C ${tr(lang, '(sans radiateur)', '(دون مبدّد)', '(no heatsink)')}`, c: hot ? HOT : TXT },
          { t: `${tr(lang, 'broche µC', 'منفذ µC', 'MCU pin')} : ${st.ibMA > MCU_IMAX_MA ? tr(lang, 'surchargée', 'محمّل زائد', 'overloaded') : 'OK'}`, c: st.ibMA > MCU_IMAX_MA ? HOT : OK },
        ]}
      />
    </Frame>
  );
};

// --------------------------------------------------------------------------- côté haut
const HighScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.bjtStage!;
  const on = sim.conducting;
  const fol = (p.hsMode ?? 'follower') === 'follower';
  const qx = 300;
  const qy = 92;
  const hot = st.tj > 125;
  const rl = STAGE_U / (p.stageLoadA ?? 1);
  return (
    <Frame>
      <Tag x={20} y={26} t={`+U = ${STAGE_U} V`} c={RAIL} />
      <line x1={20} y1={36} x2={420} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={20} y1={300} x2={420} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={20} y={316} t="0 V" c={GND} />
      <Wire d={`M ${qx} 36 V ${qy - 26}`} c={on ? ON : WIRE} flow={on} />
      <Bjt x={qx} y={qy} name="Q1" type={fol ? 'N' : 'P'} emTop={!fol} on={on} hot={hot} sub={fol ? 'TIP31C' : 'TIP32C'} />
      <Wire d={`M ${qx} ${qy + 26} V 180`} c={on ? ON : WIRE} flow={on} />
      <Dot x={qx} y={150} />
      <Tag x={qx + 15} y={154} t={`U_charge = ${fV(st.vLoad)}`} c={fol ? HOT : OK} />
      <Res x={qx} y={180} h={70} on={on} label={`R_L = ${rl.toFixed(1)} Ω`} />
      <Wire d={`M ${qx} 250 V 300`} c={on ? ON : WIRE} flow={on} />
      <Tag x={qx + 15} y={qy - 30} t={`${fol ? 'V_CE' : 'V_EC'} = ${fV(st.vce)}`} c={fol ? HOT : TXT} />
      {fol ? (
        <g>
          <Mcu x={40} y={qy} label="5 V" />
          <Wire d={`M 98 ${qy} H ${qx - 26}`} c={BASE} flow />
          <Tag x={40} y={qy + 40} t={`V_E = 5 − V_BE ≈ ${fV(st.vLoad)}`} c={BASE} />
          <Tag x={40} y={qy + 56} t={tr(lang, 'l’émetteur suit la base', 'الباعث يتبع القاعدة', 'the emitter follows the base')} c={HOT} />
        </g>
      ) : (
        <g>
          {/* R_BE entre base et émetteur (+U), R_B vers le BC547 */}
          <Wire d={`M 274 ${qy} H 230 V 60`} c={BASE} />
          <rect x={221} y={42} width={18} height={18} rx={3} fill="none" stroke={WIRE} strokeWidth={2} />
          <Wire d={`M 230 42 V 36`} c={WIRE} />
          <Tag x={215} y={56} t="R_BE 1k" anchor="end" c={DIM} />
          <Wire d={`M 230 ${qy} V 130`} c={BASE} flow />
          <rect x={221} y={130} width={18} height={40} rx={3} fill="none" stroke={BASE} strokeWidth={2} />
          <Tag x={215} y={154} t={`R_B = ${st.rb!.toFixed(0)} Ω`} anchor="end" c={BASE} />
          <Wire d={`M 230 170 V 194`} c={BASE} flow />
          <Bjt x={230} y={220} name="Q2" type="N" on={on} sub="BC547" />
          <Wire d={`M 230 246 V 300`} c={BASE} flow />
          <Wire d={`M 98 220 H 204`} c={BASE} />
          <Mcu x={40} y={220} label="5 V" />
          <Tag x={110} y={250} t={`I_B(Q1) = ${st.ibMA.toFixed(0)} mA`} c={BASE} />
        </g>
      )}
      <Split
        x={440}
        y={50}
        w={185}
        title={tr(lang, 'Répartition des 12 V', 'توزيع 12 V', 'Where the 12 V go')}
        total={STAGE_U}
        parts={[
          { label: fol ? 'Q1 V_CE' : 'Q1 V_EC', v: st.vce, c: HOT },
          { label: tr(lang, 'charge', 'الحمل', 'load'), v: st.vLoad, c: OK },
        ]}
      />
      <Losses x={440} y={140} w={185} title={`${tr(lang, 'Pertes', 'الضياع', 'Losses')} : ${fW(st.pQ + (st.losses[2]?.w ?? 0))}`} items={lossItems(st, lang)} />
      <Lines
        x={440}
        y={240}
        lines={[
          { t: `I = ${st.iLoad.toFixed(2)} A · P_charge = ${fW(st.pLoad)}` },
          { t: `T_j(Q1) ≈ ${st.tj.toFixed(0)} °C`, c: hot ? HOT : TXT },
        ]}
      />
    </Frame>
  );
};

// --------------------------------------------------------------------------- push-pull
const PushScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.bjtStage!;
  const ab = p.ppBias === 'AB';
  const vin = st.vin ?? [];
  const vout = st.vout ?? [];
  const pos = Math.max(...vout) > 0.02;
  const neg = Math.min(...vout) < -0.02;
  const nx = 250;
  const ny = 95;
  const py = 235;
  const outY = 165;
  // tracé de l’oscillogramme
  const gx = 440;
  const gy = 60;
  const gw = 185;
  const gh = 120;
  const amp = Math.max(1, ...vin.map(Math.abs));
  const X = (k: number) => gx + (k / Math.max(1, vin.length - 1)) * gw;
  const Y = (v: number) => gy + gh / 2 - (v / amp) * (gh / 2 - 6);
  const path = (arr: number[]) => arr.map((v, k) => `${k === 0 ? 'M' : 'L'} ${X(k).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  const thd = st.thdPct ?? 0;
  return (
    <Frame>
      <Tag x={20} y={26} t={`+${STAGE_U} V`} c={RAIL} />
      <line x1={20} y1={36} x2={420} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <Tag x={20} y={318} t={`−${STAGE_U} V`} c={NEG} />
      <line x1={20} y1={306} x2={420} y2={306} stroke={NEG} strokeWidth={2.5} />
      <Wire d={`M ${nx} 36 V ${ny - 26}`} c={pos ? ON : WIRE} flow={pos} />
      <Bjt x={nx} y={ny} name="Q1" type="N" on={pos} sub="TIP41C" />
      <Wire d={`M ${nx} ${ny + 26} V 128`} c={pos ? ON : WIRE} flow={pos} />
      <rect x={nx - 7} y={128} width={14} height={22} rx={2} fill="none" stroke={WIRE} strokeWidth={1.6} />
      <Tag x={nx - 12} y={143} t="0,47 Ω" anchor="end" c={DIM} />
      <Wire d={`M ${nx} 150 V 180`} c={WIRE} />
      <rect x={nx - 7} y={180} width={14} height={22} rx={2} fill="none" stroke={WIRE} strokeWidth={1.6} />
      <Wire d={`M ${nx} 202 V ${py - 26}`} c={neg ? NEG : WIRE} flow={neg} />
      <Bjt x={nx} y={py} name="Q2" type="P" emTop on={neg} sub="TIP42C" />
      <Wire d={`M ${nx} ${py + 26} V 306`} c={neg ? NEG : WIRE} flow={neg} />
      {/* sortie vers le haut-parleur */}
      <Dot x={nx} y={outY} />
      <Wire d={`M ${nx} ${outY} H 360 V 200`} c={pos || neg ? ON : WIRE} />
      <rect x={350} y={200} width={20} height={26} fill="none" stroke={TXT} strokeWidth={1.8} />
      <path d="M 370 200 L 388 186 V 240 L 370 226" fill="none" stroke={TXT} strokeWidth={1.8} />
      <Tag x={396} y={218} t={`${PP_RL} Ω`} />
      <Wire d={`M 360 226 V 270`} c={WIRE} />
      <line x1={350} y1={270} x2={370} y2={270} stroke={GND} strokeWidth={2} />
      <line x1={354} y1={275} x2={366} y2={275} stroke={GND} strokeWidth={2} />
      <Tag x={268} y={outY - 6} t={`±${(st.voutPk ?? 0).toFixed(2)} V`} c={ON} />
      {/* entrée et polarisation */}
      <circle cx={70} cy={outY} r={16} fill="none" stroke={TXT} strokeWidth={1.6} />
      <path d={`M 60 ${outY} q 5 -10 10 0 t 10 0`} fill="none" stroke={TXT} strokeWidth={1.6} />
      <Tag x={70} y={outY + 34} t={`V_in ±${(p.ppVinPk ?? 2).toFixed(1)} V`} anchor="middle" c={BASE} />
      <Wire d={`M 70 ${outY + 16} V 290`} c={GND} />
      <Wire d={`M 86 ${outY} H 170`} c={BASE} />
      {ab ? (
        <g>
          {/* deux diodes : base de Q1 à +0,67 V, base de Q2 à −0,67 V, polarisées par deux résistances */}
          <Wire d={`M 170 ${outY} V ${outY - 24}`} c={BASE} />
          {/* D1 : anode côté base de Q1 (haut), cathode côté entrée */}
          <path d={`M 162 ${outY - 36} h 16 l -8 12 z`} fill={BASE} />
          <line x1={162} y1={outY - 24} x2={178} y2={outY - 24} stroke={BASE} strokeWidth={2} />
          <Wire d={`M 170 ${outY - 36} V ${ny} H ${nx - 26}`} c={BASE} />
          <Wire d={`M 170 ${outY} V ${outY + 22}`} c={BASE} />
          {/* D2 : anode côté entrée, cathode côté base de Q2 (bas) */}
          <path d={`M 162 ${outY + 22} h 16 l -8 12 z`} fill={BASE} />
          <line x1={162} y1={outY + 34} x2={178} y2={outY + 34} stroke={BASE} strokeWidth={2} />
          <Wire d={`M 170 ${outY + 34} V ${py} H ${nx - 26}`} c={BASE} />
          <Wire d={`M 170 ${ny} V 36`} c={WIRE} dash />
          <Wire d={`M 170 ${py} V 306`} c={WIRE} dash />
          <Tag x={156} y={outY - 26} t="1N4148" c={DIM} anchor="end" />
          <Tag x={156} y={outY + 34} t="1N4148" c={DIM} anchor="end" />
          <Tag x={176} y={62} t="R 2,2k" c={DIM} />
          <Tag x={176} y={280} t="R 2,2k" c={DIM} />
        </g>
      ) : (
        <Wire d={`M 170 ${outY} V ${ny} H ${nx - 26} M 170 ${outY} V ${py} H ${nx - 26}`} c={BASE} />
      )}
      <Tag x={20} y={60} t={ab ? tr(lang, 'Classe AB', 'الصنف AB', 'Class AB') : tr(lang, 'Classe B : bases reliées', 'الصنف B: قاعدتان موصولتان', 'Class B: bases tied')} c={ab ? OK : HOT} />
      <Tag x={20} y={75} t={ab ? tr(lang, `I_repos = ${(st.iqMA ?? 0).toFixed(1)} mA`, `تيار الراحة = ${(st.iqMA ?? 0).toFixed(1)} mA`, `idle = ${(st.iqMA ?? 0).toFixed(1)} mA`) : tr(lang, 'zone morte ±0,6 V', 'منطقة ميتة ±0.6 V', '±0.6 V dead zone')} c={ab ? OK : HOT} />
      {/* oscillogramme */}
      <rect x={gx - 6} y={gy - 30} width={gw + 12} height={gh + 40} rx={8} fill="#020617" stroke="#334155" />
      <text x={gx} y={gy - 14} fill="#cbd5e1" fontSize={10.5} fontWeight={700}>
        {tr(lang, 'Entrée et sortie', 'الدخل والخرج', 'Input and output')}
      </text>
      <line x1={gx} y1={Y(0)} x2={gx + gw} y2={Y(0)} stroke="#2c3a4f" strokeDasharray="2 3" />
      <path d={path(vin)} fill="none" stroke={BASE} strokeWidth={1.5} strokeDasharray="4 3" />
      <path d={path(vout)} fill="none" stroke={ON} strokeWidth={2} />
      <Tag x={gx} y={gy + gh + 4} t="— V_in" c={BASE} />
      <Tag x={gx + 70} y={gy + gh + 4} t="— V_out" c={ON} />
      <Lines
        x={440}
        y={220}
        lines={[
          { t: `THD = ${thd.toFixed(thd < 1 ? 2 : 1)} %`, c: thd > 3 ? HOT : OK },
          { t: `P_out = ${fW(st.pLoad)} · η = ${(st.effPct ?? 0).toFixed(0)} %` },
          { t: `P_D = ${fW(st.pQ / 2)} ${tr(lang, 'par transistor', 'لكل ترانزستور', 'per transistor')}` },
          { t: `T_j ≈ ${st.tj.toFixed(0)} °C`, c: st.tj > 125 ? HOT : TXT },
        ]}
      />
    </Frame>
  );
};

// --------------------------------------------------------------------------- pont en H
const BridgeScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.bjtStage!;
  const on = st.onSet ?? [false, false, false, false];
  const tech = p.hbTech ?? 'discrete';
  const l298 = tech === 'l298';
  const hiSub = tech === 'discrete' ? 'TIP42C' : tech === 'darlington' ? 'TIP125' : 'L298';
  const loSub = tech === 'discrete' ? 'TIP41C' : tech === 'darlington' ? 'TIP120' : 'L298';
  const xl = 120;
  const xr = 330;
  const yt = 90;
  const yb = 230;
  const mid = 160;
  const drive = on[0] || on[1];
  const fwd = on[0];
  const leftOn = on[0] || on[2];
  const rightOn = on[1] || on[3];
  const cmp = (['discrete', 'darlington', 'l298'] as const).map((t) => ({ t, st: bridgeStageBjt({ ...p, hbTech: t, hbDir: 'fwd' }) }));
  const name = (t: string) => (t === 'discrete' ? 'TIP41/42' : t === 'darlington' ? 'TIP120/125' : 'L298');
  return (
    <Frame>
      <Tag x={20} y={26} t={`+U = ${STAGE_U} V`} c={RAIL} />
      <line x1={20} y1={36} x2={420} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={20} y1={300} x2={420} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={20} y={316} t="0 V" c={GND} />
      {l298 && <rect x={70} y={44} width={320} height={244} rx={10} fill="none" stroke="#334155" strokeDasharray="6 4" />}
      {l298 && <Tag x={380} y={60} t="L298 (1/2)" anchor="end" c={DIM} />}
      <Wire d={`M ${xl} 36 V ${yt - 26}`} c={on[0] ? ON : WIRE} flow={on[0]} />
      <Wire d={`M ${xr} 36 V ${yt - 26}`} c={on[1] ? ON : WIRE} flow={on[1]} />
      <Bjt x={xl} y={yt} name="Q1" type="P" emTop on={on[0]} sub={hiSub} />
      <Bjt x={xr} y={yt} name="Q2" type="P" emTop right on={on[1]} sub={hiSub} />
      <Wire d={`M ${xl} ${yt + 26} V ${yb - 26}`} c={leftOn && drive ? ON : WIRE} flow={leftOn && drive} />
      <Wire d={`M ${xr} ${yt + 26} V ${yb - 26}`} c={rightOn && drive ? ON : WIRE} flow={rightOn && drive} />
      <Bjt x={xl} y={yb} name="Q3" type="N" on={on[2]} sub={loSub} />
      <Bjt x={xr} y={yb} name="Q4" type="N" right on={on[3]} sub={loSub} />
      <Wire d={`M ${xl} ${yb + 26} V 300`} c={on[2] ? ON : WIRE} flow={on[2] && drive} />
      <Wire d={`M ${xr} ${yb + 26} V 300`} c={on[3] ? ON : WIRE} flow={on[3] && drive} />
      <Dot x={xl} y={mid} />
      <Dot x={xr} y={mid} />
      <Wire d={`M ${xl} ${mid} H 196 M 254 ${mid} H ${xr}`} c={drive ? ON : WIRE} flow={drive} />
      <circle cx={225} cy={mid} r={28} fill="#0f172a" stroke={drive ? ON : WIRE} strokeWidth={2.2} />
      <text x={225} y={mid + 5} fill={TXT} fontSize={14} fontWeight={700} textAnchor="middle">
        M
      </text>
      <Tag x={225} y={mid + 46} t={drive ? `U_M = ${fV(st.vLoad)} ${fwd ? '→' : '←'}` : p.hbDir === 'brake' ? tr(lang, 'moteur court-circuité', 'المحرك مقصور', 'motor shorted') : tr(lang, 'roue libre', 'دوران حر', 'coasting')} anchor="middle" c={drive ? OK : TXT} />
      <Tag x={225} y={mid - 40} t={`I = ${st.iLoad.toFixed(2)} A`} anchor="middle" c={ON} />
      {drive && <Tag x={fwd ? xl - 14 : xr + 14} y={yt - 32} t={`−${fV(st.dropHi ?? 0)}`} anchor={fwd ? 'end' : 'start'} c={HOT} />}
      {drive && <Tag x={fwd ? xr + 14 : xl - 14} y={yb + 40} t={`−${fV(st.dropLo ?? 0)}`} anchor={fwd ? 'start' : 'end'} c={HOT} />}
      <Split
        x={440}
        y={50}
        w={185}
        title={tr(lang, 'Répartition des 12 V', 'توزيع 12 V', 'Where the 12 V go')}
        total={STAGE_U}
        parts={[
          { label: tr(lang, 'haut', 'علوي', 'high'), v: st.dropHi ?? 0, c: HOT },
          { label: 'U_M', v: st.vLoad, c: OK },
          { label: tr(lang, 'bas', 'سفلي', 'low'), v: st.dropLo ?? 0, c: HOT },
        ]}
      />
      <text x={440} y={150} fill="#cbd5e1" fontSize={10.5} fontWeight={700}>
        {tr(lang, `U_M à ${(p.stageLoadA ?? 1).toFixed(1)} A selon le pont`, `U_M عند ${(p.stageLoadA ?? 1).toFixed(1)} A حسب الجسر`, `U_M at ${(p.stageLoadA ?? 1).toFixed(1)} A by bridge`)}
      </text>
      {cmp.map((c, k) => {
        const yy = 166 + k * 28;
        const len = (185 - 70) * (c.st.vLoad / STAGE_U);
        const sel = c.t === tech;
        return (
          <g key={c.t}>
            <text x={440} y={yy + 9} fill={sel ? ON : '#94a3b8'} fontSize={9.5} fontFamily="monospace" fontWeight={sel ? 700 : 400}>
              {name(c.t)}
            </text>
            <rect x={440} y={yy + 13} width={len} height={8} rx={2} fill={sel ? OK : '#334155'} />
            <text x={440 + len + 5} y={yy + 20.5} fill={TXT} fontSize={9.5} fontFamily="monospace">
              {fV(c.st.vLoad)}
            </text>
          </g>
        );
      })}
      <Lines
        x={440}
        y={266}
        lines={[
          { t: `${tr(lang, 'Pertes', 'الضياع', 'Losses')} : ${fW(st.pQ)} · T_j ≈ ${st.tj.toFixed(0)} °C`, c: st.tj > 125 ? HOT : TXT },
          { t: `${tr(lang, 'Commande', 'القيادة', 'Drive')} : ${l298 ? tr(lang, 'entrées logiques', 'مداخل منطقية', 'logic inputs') : `I_B ≈ ${st.ibMA.toFixed(0)} mA`}`, c: st.ibMA > MCU_IMAX_MA ? HOT : TXT },
        ]}
      />
    </Frame>
  );
};


// --------------------------------------------------------------------------- ch. 12 : régulateur série
const RegScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.bjtStage!;
  const r = st.reg!;
  const on = r.i > 0.001;
  const qx = 210;
  const qy = 110;
  const lim = r.mode !== 'none';
  const hot = st.tj > 150;
  const zx = 120;
  const ox = lim ? 320 : 300;
  // caractéristique V_out(I)
  const X0 = 430;
  const X1 = 620;
  const Y0 = 300;
  const Y1 = 200;
  const iMax = Math.max(2.2, ...r.curve.map((c) => c.i)) * 1.05;
  const vMax = 7;
  const gx = (i: number) => X0 + (i / iMax) * (X1 - X0);
  const gy = (v: number) => Y0 - (Math.min(vMax, v) / vMax) * (Y0 - Y1);
  const pts = r.curve.map((c) => `${gx(c.i).toFixed(1)},${gy(c.v).toFixed(1)}`).join(' ');
  const rlTxt = r.rl === 0 ? tr(lang, 'court-circuit', 'قصر', 'short') : `R_L = ${r.rl.toFixed(1)} Ω`;
  return (
    <Frame>
      <Tag x={20} y={26} t={`V_in = ${r.vin.toFixed(1)} V`} c={RAIL} />
      <line x1={20} y1={36} x2={qx + 20} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={20} y1={300} x2={410} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={20} y={316} t="0 V" c={GND} />
      {/* R1 + Zener */}
      <Wire d={`M ${zx} 36 V 52`} c={BASE} flow />
      <Res x={zx} y={52} h={40} on label={`R1 ${REG_R1} Ω`} left />
      <Wire d={`M ${zx} 92 V ${qy}`} c={BASE} flow />
      <Dot x={zx} y={qy} c={BASE} />
      <Wire d={`M ${zx} ${qy} V 200`} c={r.zenerOff ? DIM : BASE} flow={!r.zenerOff} />
      <path d={`M ${zx - 11} 216 L ${zx + 11} 216 L ${zx} 200 z`} fill="none" stroke={r.zenerOff ? DIM : OK} strokeWidth={2} transform={`rotate(180 ${zx} 208)`} />
      <path d={`M ${zx - 13} 198 H ${zx + 11} l 4 -5`} fill="none" stroke={r.zenerOff ? DIM : OK} strokeWidth={2} />
      <Tag x={zx - 16} y={212} t={r.zener} c={r.zenerOff ? HOT : OK} anchor="end" />
      <Tag x={zx - 16} y={227} t={`I_Z = ${(r.iz * 1000).toFixed(1)} mA`} c={r.iz < 0.003 ? HOT : DIM} anchor="end" />
      <Wire d={`M ${zx} 216 V 300`} c={WIRE} />
      <Tag x={zx + 6} y={qy - 6} t={`V_B = ${r.vb.toFixed(2)} V`} c={BASE} />
      <Wire d={`M ${zx} ${qy} H ${qx - 26}`} c={BASE} flow />
      {/* ballast */}
      <Wire d={`M ${qx} 36 V ${qy - 26}`} c={on ? ON : WIRE} flow={on} />
      <Bjt x={qx} y={qy} name="Q1" type="N" on={on} hot={hot} sub={st.part} />
      <Tag x={qx + 14} y={qy + 34} t={`V_CE = ${fV(r.vceQ)}`} c={hot ? HOT : TXT} />
      <Wire d={`M ${qx} ${qy + 26} V 170`} c={on ? ON : WIRE} flow={on} />
      {lim ? (
        <>
          <Wire d={`M ${qx} 170 H 236`} c={ON} flow={on} />
          <rect x={236} y={163} width={40} height={14} rx={3} fill="none" stroke={ON} strokeWidth={2} />
          <Tag x={256} y={158} t={`R_S ${r.rs} Ω`} c={ON} anchor="middle" />
          <Wire d={`M 276 170 H ${ox}`} c={ON} flow={on} />
          <rect x={232} y={186} width={52} height={30} rx={4} fill="#1e1b4b" stroke={r.limited ? HOT : BASE} strokeWidth={1.5} />
          <Tag x={258} y={199} t="Q2" c={r.limited ? HOT : TXT} anchor="middle" />
          <Tag x={258} y={211} t="BC547" c={DIM} anchor="middle" />
          <Wire d={`M 232 201 H ${zx + 30} V ${qy}`} c={r.limited ? HOT : DIM} dash />
          <Tag x={238} y={232} t={r.limited ? tr(lang, 'Q2 vole le courant de base', 'Q2 يسرق تيار القاعدة', 'Q2 steals base current') : tr(lang, 'Q2 bloqué', 'Q2 محجوب', 'Q2 off')} c={r.limited ? HOT : DIM} />
        </>
      ) : (
        <Wire d={`M ${qx} 170 H ${ox}`} c={on ? ON : WIRE} flow={on} />
      )}
      <Dot x={ox} y={170} c={OK} />
      <Tag x={ox + 8} y={190} t={`V_out = ${fV(r.vout)}`} c={OK} />
      <Wire d={`M ${ox} 170 V 200`} c={on ? ON : WIRE} flow={on} />
      <Res x={ox} y={200} h={50} on={on} label={rlTxt} />
      <Wire d={`M ${ox} 250 V 300`} c={on ? ON : WIRE} flow={on} />
      <Tag x={ox + 14} y={276} t={`I = ${r.i.toFixed(2)} A`} c={ON} />
      {/* panneau droit */}
      <Split
        x={430}
        y={34}
        w={190}
        title={tr(lang, `Répartition de V_in`, `توزيع V_in`, `Where V_in goes`)}
        total={r.vin}
        parts={[
          { label: tr(lang, 'charge', 'الحمل', 'load'), v: r.vout, c: OK },
          { label: 'Q1 V_CE', v: r.vceQ, c: HOT },
          ...(lim ? [{ label: 'R_S', v: r.i * r.rs, c: ON }] : []),
        ]}
      />
      <Tag x={430} y={lim ? 128 : 114} t={`P_Q1 = ${fW(r.pQ)} · T_j ≈ ${st.tj.toFixed(0)} °C`} c={hot ? HOT : ON} />
      <Tag x={430} y={lim ? 143 : 129} t={tr(lang, `η = ${r.eff.toFixed(0)} % · radiateur ${REG_RSA} K/W`, `η = ${r.eff.toFixed(0)} % · مبدّد ${REG_RSA} K/W`, `η = ${r.eff.toFixed(0)} % · ${REG_RSA} K/W heatsink`)} c={DIM} />
      <Tag x={430} y={192} t={tr(lang, 'V_out selon I (R_L de 200 Ω à 0)', 'V_out بدلالة I (R_L من 200 Ω إلى 0)', 'V_out vs I (R_L from 200 Ω to 0)')} c="#cbd5e1" />
      <rect x={X0} y={Y1} width={X1 - X0} height={Y0 - Y1} fill="#020617" stroke="#334155" />
      {[1, 2].map((i) => (i < iMax ? <Tag key={i} x={gx(i)} y={Y0 + 12} t={`${i} A`} c={DIM} anchor="middle" /> : null))}
      <Tag x={X0 + 4} y={gy(5) - 4} t="5 V" c={DIM} />
      <line x1={X0} y1={gy(5)} x2={X1} y2={gy(5)} stroke="#2c3a4f" />
      <polyline points={pts} fill="none" stroke={SKY} strokeWidth={2} />
      <circle cx={gx(r.i)} cy={gy(r.vout)} r={5} fill={r.limited ? HOT : OK} stroke="#0b1220" strokeWidth={2} />
    </Frame>
  );
};

// --------------------------------------------------------------------------- ch. 13 : mise en parallèle
const ParScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.bjtStage!;
  const q = st.par!;
  const xs = [150, 270];
  const col = (t: number) => (t > 150 ? HOT : t > 125 ? '#fb923c' : ON);
  const sweep = [0, 0.1, 0.22, 0.47].map((re) => bjtParallelStage({ ...p, btRe: re }).par!);
  const itot = st.iLoad;
  return (
    <Frame>
      <Tag x={20} y={26} t={`V_CE ≈ ${PAR_VCE} V · I = ${itot.toFixed(1)} A`} c={RAIL} />
      <Tag x={400} y={26} t={tr(lang, '2 × TIP41C en régime linéaire', '2 × TIP41C في النظام الخطي', '2 × TIP41C in linear mode')} c={TXT} anchor="end" />
      <line x1={90} y1={46} x2={330} y2={46} stroke={RAIL} strokeWidth={2.5} />
      <line x1={90} y1={236} x2={330} y2={236} stroke={GND} strokeWidth={2.5} />
      <Wire d={`M 40 120 H ${xs[1] - 26}`} c={BASE} />
      <Tag x={40} y={112} t={tr(lang, 'base commune', 'قاعدة مشتركة', 'common base')} c={BASE} />
      {xs.map((x, k) => (
        <g key={k}>
          <Wire d={`M ${x} 46 V 94`} c={ON} flow />
          <Bjt x={x} y={120} name={`Q${k + 1}`} type="N" on hot={q.tj[k] > 125} sub={k === 0 && (p.btVbeMv ?? 0) > 0 ? `V_BE −${p.btVbeMv} mV` : 'TIP41C'} />
          <Wire d={`M ${x} 146 V 160`} c={ON} flow />
          {q.re > 0 ? <Res x={x} y={160} h={36} on label={`${q.re} Ω`} /> : <Wire d={`M ${x} 160 V 196`} c={ON} flow />}
          <Wire d={`M ${x} 196 V 236`} c={ON} flow />
          <Tag x={x - 12} y={212} t={`${q.i[k].toFixed(2)} A`} c={ON} anchor="end" />
          <Tag x={x - 12} y={226} t={`${q.tj[k].toFixed(0)} °C`} c={col(q.tj[k])} anchor="end" />
        </g>
      ))}
      <rect x={110} y={258} width={200} height={16} rx={3} fill="#334155" />
      {Array.from({ length: 20 }, (_, k) => (
        <line key={k} x1={114 + k * 10} y1={274} x2={114 + k * 10} y2={288} stroke="#475569" strokeWidth={3} />
      ))}
      <Tag x={110} y={306} t={tr(lang, `Dissipateur ${p.btRsa ?? 1.5} K/W · T_s = ${q.ts.toFixed(0)} °C`, `مبدّد ${p.btRsa ?? 1.5} K/W · T_s = ${q.ts.toFixed(0)} °C`, `Heatsink ${p.btRsa ?? 1.5} K/W · T_s = ${q.ts.toFixed(0)} °C`)} c={DIM} />
      {q.runaway && <Tag x={20} y={60} t={tr(lang, 'EMBALLEMENT THERMIQUE', 'انفلات حراري', 'THERMAL RUNAWAY')} c={HOT} />}
      <Tag x={410} y={56} t={tr(lang, 'Part de Q1 selon R_E', 'حصّة Q1 بدلالة R_E', 'Q1 share vs R_E')} c="#cbd5e1" />
      {sweep.map((s, k) => {
        const f = s.i[0] / (s.i[0] + s.i[1]);
        const sel = Math.abs(s.re - q.re) < 1e-9;
        return (
          <g key={k}>
            <Tag x={410} y={84 + k * 30} t={`${s.re} Ω`} c={sel ? ON : DIM} />
            <rect x={460} y={74 + k * 30} width={160} height={14} fill="#1e293b" />
            <rect x={460} y={74 + k * 30} width={160 * f} height={14} fill={s.runaway ? HOT : sel ? ON : '#64748b'} />
            <line x1={540} y1={74 + k * 30} x2={540} y2={88 + k * 30} stroke={TXT} strokeDasharray="2 2" />
            <Tag x={616} y={101 + k * 30} t={`${(f * 100).toFixed(0)} % · ${Math.max(...s.tj).toFixed(0)} °C`} c={s.runaway ? HOT : DIM} anchor="end" />
          </g>
        );
      })}
      <Tag x={410} y={212} t={tr(lang, `Q1 à froid : ${q.iCold[0].toFixed(2)} A`, `Q1 بارداً: ${q.iCold[0].toFixed(2)} A`, `Q1 cold: ${q.iCold[0].toFixed(2)} A`)} c={TXT} />
      <Tag x={410} y={228} t={tr(lang, `Q1 à chaud : ${q.i[0].toFixed(2)} A`, `Q1 ساخناً: ${q.i[0].toFixed(2)} A`, `Q1 hot: ${q.i[0].toFixed(2)} A`)} c={ON} />
      <Tag x={410} y={256} t={tr(lang, 'V_BE baisse de 2,2 mV/°C : le plus', 'V_BE ينخفض 2.2 mV/°C: الأسخن', 'V_BE drops 2.2 mV/°C: the hottest')} c={DIM} />
      <Tag x={410} y={270} t={tr(lang, 'chaud prend encore plus de courant.', 'يأخذ تياراً أكبر بعد.', 'takes even more current.')} c={DIM} />
      <Tag x={410} y={290} t={tr(lang, 'R_E·I contre-réagit (ballast).', 'R_E·I يعاكس ذلك (موازنة).', 'R_E·I pushes back (ballast).')} c={SKY} />
    </Frame>
  );
};

// --------------------------------------------------------------------------- ch. 13 : SOA bipolaire
const BjtSoaScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const o = sim.bjtStage!.soa!;
  const X0 = 60;
  const X1 = 380;
  const Y0 = 290;
  const Y1 = 50;
  const lx = (v: number) => X0 + (Math.log10(v) / 2) * (X1 - X0); // 1 V .. 100 V
  const ly = (i: number) => Y0 - ((Math.log10(i) + 2) / 3) * (Y0 - Y1); // 0,01 A .. 10 A
  const cy = (i: number) => Math.min(Y0, Math.max(Y1, ly(i)));
  const v2 = SOA41.pd / SOA41.ic;
  const outline: string[] = [`${lx(1)},${ly(SOA41.ic)}`, `${lx(v2)},${ly(SOA41.ic)}`];
  for (let k = 1; k <= 40; k++) {
    const v = v2 * (SOA41.vceo / v2) ** (k / 40);
    outline.push(`${lx(v).toFixed(1)},${cy(soaSbLimit(v)).toFixed(1)}`);
  }
  outline.push(`${lx(SOA41.vceo)},${Y0}`);
  const pdOnly: string[] = [];
  for (let k = 0; k <= 20; k++) {
    const v = SOA41.vsb * (SOA41.vceo / SOA41.vsb) ** (k / 20);
    pdOnly.push(`${lx(v).toFixed(1)},${cy(SOA41.pd / v).toFixed(1)}`);
  }
  const hyper: string[] = [];
  for (let k = 0; k <= 40; k++) {
    const v = 10 ** ((2 * k) / 40);
    const i = o.pMaxHere / v;
    if (i <= 10 && i >= 0.01) hyper.push(`${lx(v).toFixed(1)},${ly(i).toFixed(1)}`);
  }
  const ok = o.inSoa && o.tj <= 125;
  const hs = p.btHeatsink !== false;
  return (
    <Frame>
      <Tag x={20} y={26} t={tr(lang, 'Aire de sécurité TIP41C en continu (log-log)', 'منطقة الأمان TIP41C المستمرة (لوغاريتمي)', 'TIP41C DC safe operating area (log-log)')} c={TXT} />
      <rect x={X0} y={Y1} width={X1 - X0} height={Y0 - Y1} fill="#020617" stroke="#334155" />
      {[1, 10, 100].map((v) => (
        <g key={v}>
          <line x1={lx(v)} y1={Y1} x2={lx(v)} y2={Y0} stroke="#2c3a4f" />
          <Tag x={lx(v)} y={Y0 + 14} t={`${v} V`} c={DIM} anchor="middle" />
        </g>
      ))}
      {[0.01, 0.1, 1, 10].map((i) => (
        <g key={i}>
          <line x1={X0} y1={ly(i)} x2={X1} y2={ly(i)} stroke="#2c3a4f" />
          <Tag x={X0 - 6} y={ly(i) + 4} t={`${i} A`} c={DIM} anchor="end" />
        </g>
      ))}
      <polygon points={`${X0},${Y0} ${outline.join(' ')}`} fill="#22d3ee" fillOpacity={0.08} stroke="#22d3ee" strokeWidth={1.8} />
      <polyline points={pdOnly.join(' ')} fill="none" stroke="#22d3ee" strokeOpacity={0.45} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={lx(SOA41.vsb)} y1={Y1} x2={lx(SOA41.vsb)} y2={Y0} stroke={HOT} strokeOpacity={0.35} strokeDasharray="2 4" />
      <Tag x={lx(SOA41.vsb) + 4} y={Y0 - 8} t={tr(lang, 'second claquage', 'الانهيار الثانوي', 'second breakdown')} c={HOT} />
      <polyline points={hyper.join(' ')} fill="none" stroke="#fb923c" strokeWidth={1.8} strokeDasharray="5 4" />
      <Tag x={X0 + 6} y={Y0 - 40} t={`I_C 6 A · P_D 65 W (T_C = 25 °C)`} c="#22d3ee" />
      <Tag x={X0 + 6} y={Y0 - 26} t={tr(lang, `ce refroidissement : ${o.pMaxHere.toFixed(1)} W`, `هذا التبريد: ${o.pMaxHere.toFixed(1)} W`, `this cooling: ${o.pMaxHere.toFixed(1)} W`)} c="#fb923c" />
      <circle cx={lx(Math.min(100, Math.max(1, o.vce)))} cy={cy(Math.max(0.01, o.ic))} r={6} fill={ok ? '#34d399' : o.inSoa ? '#fbbf24' : HOT} stroke="#0b1220" strokeWidth={2} />
      <Tag x={lx(Math.min(100, Math.max(1, o.vce))) + 9} y={cy(Math.max(0.01, o.ic)) - 8} t={`${o.vce} V · ${o.ic.toFixed(2)} A`} c={TXT} />
      <Tag x={410} y={60} t={tr(lang, 'Chaîne thermique', 'السلسلة الحرارية', 'Thermal chain')} c="#cbd5e1" />
      {[
        { l: 'T_j', v: `${o.tj.toFixed(0)} °C`, c: o.tj > 150 ? HOT : o.tj > 125 ? '#fb923c' : ON },
        ...(hs ? [{ l: 'R_θJC', v: `${TIP41_RJC} K/W`, c: DIM }, { l: 'R_θCS', v: `${RTH_CS} K/W`, c: DIM }, { l: 'R_θSA', v: `${p.btRsa ?? 1} K/W`, c: DIM }] : [{ l: 'R_θJA', v: '62.5 K/W', c: DIM }]),
        { l: 'T_a', v: '25 °C', c: SKY },
      ].map((r, k) => (
        <g key={r.l}>
          <rect x={410} y={70 + k * 32} width={210} height={24} rx={4} fill="#111827" stroke="#1e293b" />
          <Tag x={418} y={86 + k * 32} t={r.l} c={TXT} />
          <Tag x={612} y={86 + k * 32} t={r.v} c={r.c} anchor="end" />
        </g>
      ))}
      <Tag x={410} y={250} t={`P = ${o.p.toFixed(1)} W · I_C max(${o.vce} V) = ${o.iSb.toFixed(2)} A`} c={ON} />
      <Tag x={410} y={266} t={`T_j = 25 + ${o.p.toFixed(1)} × ${o.rth.toFixed(2)}`} c={DIM} />
      <Tag x={410} y={290} t={o.rsaMax > 0 ? `T_j ≤ 125 °C ⇒ R_θSA ≤ ${o.rsaMax.toFixed(2)} K/W` : tr(lang, 'Aucun dissipateur ne suffit', 'لا يكفي أيّ مبدّد', 'No heatsink is enough')} c={o.rsaMax > 0 ? SKY : HOT} />
    </Frame>
  );
};

export const BjtStageView: React.FC<Props> = (props) => {
  const st = props.sim.bjtStage;
  if (!st) return null;
  const Scene = st.kind === 'low' ? LowScene : st.kind === 'high' ? HighScene : st.kind === 'push' ? PushScene : st.kind === 'reg' ? RegScene : st.kind === 'par' ? ParScene : st.kind === 'soa' ? BjtSoaScene : BridgeScene;
  const warn = props.lang === 'fr' ? props.sim.warningFr : props.lang === 'ar' ? props.sim.warningAr : props.sim.warningEn;
  const status = props.lang === 'fr' ? props.sim.statusFr : props.lang === 'ar' ? props.sim.statusAr : props.sim.statusEn;
  return (
    <div className="flex flex-col gap-2">
      <div className="rounded-xl overflow-hidden border border-stone-800">
        <Scene {...props} />
      </div>
      <div className="text-xs font-mono-num text-stone-700 dark:text-stone-300">{status}</div>
      {warn && <div className="text-xs rounded-lg px-3 py-2 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900">{warn}</div>}
    </div>
  );
};
