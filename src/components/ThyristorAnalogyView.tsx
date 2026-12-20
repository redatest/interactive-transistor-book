import React from 'react';
import { RichText } from './RichText';
import { Lang, tr } from '../types';
import { simulateRectifier, ThyristorSimParams, ThyristorSimReadout } from '../utils/thyristorPhysics';

interface Props {
  params: ThyristorSimParams;
  sim: ThyristorSimReadout;
  lang: Lang;
  analogyTitle: string;
  analogyText: string;
}

const Stream: React.FC<{ d: string; flow: number }> = ({ d, flow }) =>
  flow > 0.02 ? (
    <path d={d} fill="none" stroke="#38bdf8" strokeWidth={3 + 6 * flow} strokeDasharray="10 12" className="ind-flow" style={{ animationDuration: `${Math.max(0.35, 2.4 - 2 * flow)}s`, opacity: 0.3 + 0.7 * flow }} />
  ) : null;

/** Vanne à clapet : ouverte (horizontale) ou fermée (verticale). */
const Flap: React.FC<{ x: number; y: number; open: number }> = ({ x, y, open }) => (
  <g>
    <rect x={x - 4} y={y - 34} width={8} height={10} fill="#94a3b8" />
    <g transform={`rotate(${-80 * open} ${x} ${y - 24})`}>
      <rect x={x - 3} y={y - 24} width={6} height={48} rx={2} fill={open > 0.05 ? '#22d3ee' : '#64748b'} />
    </g>
  </g>
);

/** ch. 11 : la marée (secteur) remplit un canal (v_d) qui entraîne une roue à aubes lourde (L = inertie, E = charge de la roue). */
function rectifierScene(p: ThyristorSimParams, sim: ThyristorSimReadout, lang: Lang) {
  const v = sim.v;
  const r = simulateRectifier(p, 360);
  const x0 = 100;
  const w = 330;
  const y0 = 120;
  const amp = 70;
  const vm = Math.SQRT2 * p.mainsV;
  const X = (d: number) => x0 + (d / 720) * w;
  const Y = (u: number) => y0 - (amp * u) / vm;
  const tide = r.pts.map((q) => `${X(q.th).toFixed(1)},${Y(q.vs).toFixed(1)}`).join(' ');
  const vd = r.pts.map((q) => `${X(q.th).toFixed(1)},${Y(q.vd).toFixed(1)}`).join(' ');
  const area = `${X(0)},${y0} ${vd} ${X(720)},${y0}`;
  const spin = Math.abs(v.iAvg) > 0.05;
  const dur = Math.max(0.6, Math.min(6, 8 / Math.max(0.1, Math.abs(v.iAvg))));
  const wx = 500;
  const wy = 120;
  const note = v.inverter
    ? tr(lang, 'Roue entraînée par la charge (E < 0) : l’eau repart vers la mer', 'عجلة يدفعها الحمل (E < 0): يعود الماء نحو البحر', 'Wheel driven by the load (E < 0): water flows back to the sea')
    : spin
    ? v.cont
      ? tr(lang, 'La roue lourde (L) ne s’arrête jamais : conduction continue', 'العجلة الثقيلة (L) لا تتوقّف أبداً بين مدّين: توصيل مستمرّ', 'The heavy wheel (L) never stops: continuous conduction')
      : tr(lang, 'La roue s’arrête entre deux marées : conduction discontinue', 'تتوقّف العجلة قبل المدّ التالي: توصيل متقطّع', 'The wheel stops before the next tide: discontinuous conduction')
    : tr(lang, 'Les vannes s’ouvrent trop tard : la roue reste immobile', 'تُفتح الصمّامات متأخّرة جداً: تبقى العجلة ساكنة', 'The gates open too late: the wheel stays still');
  return {
    scene: (
      <g>
        <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke="#475569" strokeWidth={1} />
        <polygon points={area} fill={v.vd < 0 ? '#f43f5e' : '#22d3ee'} opacity={0.3} />
        <polyline points={tide} fill="none" stroke="#7dd3fc" strokeWidth={1.5} strokeDasharray="5 4" />
        <polyline points={vd} fill="none" stroke="#fbbf24" strokeWidth={2.5} />
        <line x1={X(0)} y1={Y(v.vd)} x2={X(720)} y2={Y(v.vd)} stroke="#fbbf24" strokeWidth={1} strokeDasharray="3 3" />
        <text x={x0} y={y0 - amp - 12} fontSize="11" fill="#67e8f9" fontWeight="700">
          {tr(lang, 'marée = secteur · trait jaune = canal v_d', 'المدّ = الشبكة · الخط الأصفر = القناة v_d', 'tide = mains · yellow = channel v_d')}
        </text>
        <Stream d={`M${x0 + w},${y0 + 40} L${wx - 40},${y0 + 40}`} flow={spin ? Math.min(1, sim.flow + 0.2) : 0} />
        <g>
          {spin && <animateTransform attributeName="transform" type="rotate" from={`0 ${wx} ${wy}`} to={`${v.inverter ? -360 : 360} ${wx} ${wy}`} dur={`${dur.toFixed(2)}s`} repeatCount="indefinite" />}
          <circle cx={wx} cy={wy} r={42} fill="none" stroke="#e2e8f0" strokeWidth={6} />
          {[0, 45, 90, 135].map((a) => (
            <line key={a} x1={wx - 42 * Math.cos((a * Math.PI) / 180)} y1={wy - 42 * Math.sin((a * Math.PI) / 180)} x2={wx + 42 * Math.cos((a * Math.PI) / 180)} y2={wy + 42 * Math.sin((a * Math.PI) / 180)} stroke="#94a3b8" strokeWidth={4} />
          ))}
        </g>
        <circle cx={wx} cy={wy} r={8} fill="#64748b" />
        <text x={wx} y={wy + 62} textAnchor="middle" fontSize="11" fill="#c4b5fd" fontWeight="700">
          {tr(lang, 'roue lourde = L', 'عجلة ثقيلة = L', 'heavy wheel = L')}
        </text>
        <text x={wx} y={wy - 54} textAnchor="middle" fontSize="11" fill="#86efac" fontWeight="700">
          E = {v.E.toFixed(0)} V
        </text>
      </g>
    ),
    note,
  };
}

/** Ondes du secteur : zones où « l'écluse » est ouverte, sur deux périodes. */
function tideScene(p: ThyristorSimParams, sim: ThyristorSimReadout, lang: Lang) {
  const v = sim.v;
  const x0 = 110;
  const w = 420;
  const y0 = 120;
  const amp = 70;
  const half = p.topology === 'scr-ac';
  const burst = p.topology === 'burst';
  const alphaDeg = p.topology === 'dimmer' ? (v.lit ? v.alpha : 180) : p.topology === 'thermal' || burst ? 0 : p.alphaDeg;
  const inductive = p.topology === 'inductive';
  const full = inductive && v.full > 0;
  const span = inductive ? (full ? 180 : Math.min(v.beta, alphaDeg + 180) - alphaDeg) : 180 - alphaDeg;
  const X = (d: number) => x0 + (d / 720) * w;
  const Y = (d: number) => y0 - amp * Math.sin((d * Math.PI) / 180);
  const pts: string[] = [];
  for (let d = 0; d <= 720; d += 3.6) pts.push(`${X(d).toFixed(1)},${Y(d).toFixed(1)}`);
  const nOnShown = burst ? Math.round((2 * p.nOn) / Math.max(1, p.nTot)) : 2;
  const areas: React.ReactNode[] = [];
  for (let k = 0; k < 2; k++) {
    if (k >= nOnShown) continue;
    for (let h = 0; h < 2; h++) {
      if (half && h === 1) continue;
      const a0 = k * 360 + h * 180 + (full ? 0 : alphaDeg);
      const a1 = Math.min(720, a0 + (full ? 180 : span));
      if (a1 - a0 < 1) continue;
      const seg: string[] = [];
      for (let d = a0; d <= a1; d += 2) seg.push(`${X(d).toFixed(1)},${Y(d).toFixed(1)}`);
      areas.push(<polygon key={`${k}-${h}`} points={`${X(a0).toFixed(1)},${y0} ${seg.join(' ')} ${X(a1).toFixed(1)},${y0}`} fill="#22d3ee" opacity={0.35} />);
      if (!full && alphaDeg > 0) areas.push(<line key={`g${k}-${h}`} x1={X(a0)} y1={y0 - amp - 6} x2={X(a0)} y2={y0 + amp + 6} stroke="#22d3ee" strokeWidth={1.5} strokeDasharray="4 3" />);
    }
  }
  const lit = p.topology === 'dimmer' ? v.lit > 0 : burst ? v.ledOk > 0 : true;
  const note = burst && !lit
    ? tr(lang, 'Le faisceau lumineux est trop faible : l’écluse ne s’ouvre pas', 'الشعاع الضوئي ضعيف جداً: لا ينفتح الهويس', 'The light beam is too weak: the lock does not open')
    : burst
    ? tr(lang, `Écluse grande ouverte ${p.nOn} marées sur ${p.nTot}`, `هويس مفتوح كلياً ${p.nOn} من ${p.nTot} مدّات`, `Lock wide open ${p.nOn} tides out of ${p.nTot}`)
    : half
    ? tr(lang, `Clapet anti-retour ouvert à α = ${alphaDeg.toFixed(0)}° : seule la marée montante passe`, `صمّام عدم رجوع يُفتح عند α = ${alphaDeg.toFixed(0)}°: لا يمرّ إلا المدّ`, `Check valve opened at α = ${alphaDeg.toFixed(0)}°: only the rising tide passes`)
    : lit
    ? tr(lang, `Écluse ouverte à α = ${alphaDeg.toFixed(0)}° à chaque marée`, `الهويس يُفتح عند α = ${alphaDeg.toFixed(0)}° مع كل مدّ`, `Lock opened at α = ${alphaDeg.toFixed(0)}° every tide`)
    : tr(lang, 'Le bassin de retard n’atteint jamais la marque : l’écluse reste fermée', 'حوض التأخير لا يبلغ العلامة أبداً: يبقى الهويس مغلقاً', 'The delay basin never reaches the mark: the lock stays shut');
  return {
    scene: (
      <g>
        <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke="#475569" strokeWidth={1} />
        {lit && areas}
        <polyline points={pts.join(' ')} fill="none" stroke="#7dd3fc" strokeWidth={2.5} />
        <text x={x0 + w} y={y0 + amp + 22} textAnchor="end" fontSize="11" fill="#94a3b8">
          {tr(lang, 'marée = tension du secteur', 'المدّ = جهد الشبكة', 'tide = mains voltage')}
        </text>
        <text x={x0} y={y0 - amp - 12} fontSize="11" fill="#67e8f9" fontWeight="700">
          {tr(lang, 'zone bleue = l’eau passe', 'المنطقة الزرقاء = يمرّ الماء', 'blue area = water flows')}
        </text>
      </g>
    ),
    note,
  };
}

export const ThyristorAnalogyView: React.FC<Props> = ({ params: p, sim, lang, analogyTitle, analogyText }) => {
  const v = sim.v;
  const flow = Math.max(0, Math.min(1, sim.flow));
  const on = Math.max(0, Math.min(1, sim.on));
  let scene: React.ReactNode;
  let note: string;
  let tank = true;

  if (p.topology === 'relax') {
    tank = true;
    const dur = v.osc ? Math.max(0.6, Math.min(4, v.T * (v.T < 0.01 ? 300 : 20))) : 0;
    scene = (
      <g>
        <path d="M80,60 L180,60 L180,80" fill="none" stroke="#94a3b8" strokeWidth={8} />
        <Stream d="M80,60 L180,60 L180,90" flow={0.4} />
        <text x={130} y={50} textAnchor="middle" fontSize="11" fill="#fcd34d" fontWeight="700">
          R
        </text>
        <g>
          {v.osc ? (
            <animateTransform attributeName="transform" type="rotate" values="0 230 200; 0 230 200; 70 230 200; 0 230 200" keyTimes="0; 0.86; 0.93; 1" dur={`${dur}s`} repeatCount="indefinite" />
          ) : null}
          <rect x={150} y={110} width={80} height={90} fill="none" stroke="#e2e8f0" strokeWidth={3} />
          <rect x={152} y={198} width={76} height={0} fill="#1d4ed8" opacity={0.8}>
            {v.osc ? (
              <>
                <animate attributeName="height" values="0;86;86;0" keyTimes="0;0.86;0.93;1" dur={`${dur}s`} repeatCount="indefinite" />
                <animate attributeName="y" values="198;112;112;198" keyTimes="0;0.86;0.93;1" dur={`${dur}s`} repeatCount="indefinite" />
              </>
            ) : (
              <>
                <set attributeName="height" to={String(Math.max(0, Math.min(84, (84 * p.supplyV) / Math.max(1, v.vbo))))} />
                <set attributeName="y" to={String(198 - Math.max(0, Math.min(84, (84 * p.supplyV) / Math.max(1, v.vbo))))} />
              </>
            )}
          </rect>
          <line x1={145} y1={112} x2={235} y2={112} stroke="#22d3ee" strokeDasharray="5 4" strokeWidth={2} />
          <text x={240} y={116} fontSize="11" fill="#67e8f9" fontWeight="700">
            V_BO = {v.vbo} V
          </text>
          <text x={190} y={222} textAnchor="middle" fontSize="11" fill="#f9a8d4">
            C
          </text>
        </g>
        <text x={420} y={150} textAnchor="middle" fontSize="12" fill="#e2e8f0">
          {v.osc ? `T = ${(v.T * 1e3).toFixed(1)} ms` : tr(lang, 'E ≤ V_BO', 'E ≤ V_BO', 'E ≤ V_BO')}
        </text>
      </g>
    );
    note = v.osc
      ? tr(lang, 'Le seau se remplit jusqu’à la marque, bascule et recommence', 'يمتلئ الدلو حتى العلامة، ينقلب ويعيد الكرّة', 'The bucket fills to the mark, tips over and starts again')
      : tr(lang, 'La pression est trop faible : le seau n’atteint jamais la marque', 'الضغط ضعيف جداً: لا يبلغ الدلو العلامة أبداً', 'Pressure too low: the bucket never reaches the mark');
  } else if (p.topology === 'scr-dc' || p.topology === 'quadrant' || p.topology === 'iv') {
    const gateActive = p.topology === 'iv' ? p.ig > 0 : p.topology === 'scr-dc' ? p.ig >= 2e-3 : v.fires > 0;
    scene = (
      <g>
        <rect x={80} y={95} width={420} height={50} fill="#1e3a5f" />
        <rect x={80} y={91} width={420} height={4} fill="#94a3b8" />
        <rect x={80} y={145} width={420} height={4} fill="#94a3b8" />
        <Flap x={300} y={120} open={on} />
        <Stream d="M80,120 L500,120" flow={on > 0.05 ? flow : 0} />
        <line x1={300} y1={86} x2={340} y2={50} stroke={gateActive ? '#22d3ee' : '#64748b'} strokeWidth={4} strokeLinecap="round" />
        <circle cx={340} cy={50} r={6} fill={gateActive ? '#22d3ee' : '#64748b'} />
        <text x={350} y={44} fontSize="11" fill="#67e8f9" fontWeight="700">
          {tr(lang, 'levier = gâchette', 'الذراع = البوابة', 'lever = gate')}
        </text>
        <path d="M300,170 q10,10 0,20 q-10,10 0,20" fill="none" stroke="#a8a29e" strokeWidth={2} />
        <text x={312} y={200} fontSize="11" fill="#a8a29e">
          {tr(lang, 'ressort (I_H)', 'النابض (I_H)', 'spring (I_H)')}
        </text>
      </g>
    );
    note =
      p.topology === 'scr-dc'
        ? on
          ? tr(lang, 'Le débit maintient la vanne ouverte : plus besoin du levier', 'التدفّق يُبقي الصمّام مفتوحاً: لا حاجة للذراع بعد الآن', 'The flow holds the valve open: the lever is no longer needed')
          : tr(lang, 'Vanne fermée : un coup de levier peut l’ouvrir si le débit suffit (I_L)', 'صمّام مغلق: ضربة على الذراع تفتحه إن كفى التدفّق (I_L)', 'Valve shut: a tap on the lever can open it if the flow is enough (I_L)')
        : p.topology === 'quadrant'
        ? tr(lang, `Quadrant Q${v.q} : ${v.fires ? 'le geste suffit' : 'il faut forcer davantage sur le levier'}`, `الربع Q${v.q}: ${v.fires ? 'الحركة كافية' : 'يجب الضغط أكثر على الذراع'}`, `Quadrant Q${v.q}: ${v.fires ? 'the move is enough' : 'the lever needs more force'}`)
        : tr(lang, 'La digue cède à V_BO ; la gâchette la fait céder plus tôt', 'ينهار السدّ عند V_BO؛ والبوابة تجعله ينهار أبكر', 'The dam gives way at V_BO; the gate makes it give way sooner');
  } else if (p.topology === 'rectifier') {
    tank = false;
    const t = rectifierScene(p, sim, lang);
    scene = t.scene;
    note = t.note;
  } else {
    tank = false;
    const t = tideScene(p, sim, lang);
    scene = t.scene;
    note = t.note;
  }

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col gap-3">
      <svg viewBox="0 0 560 250" className="w-full" direction="ltr" role="img" aria-label={analogyTitle}>
        {tank && (
          <>
            <rect x={20} y={20} width={60} height={200} fill="none" stroke="#94a3b8" strokeWidth={2} />
            <rect x={22} y={218 - 150} width={56} height={150} fill="#1d4ed8" opacity={0.75} />
            <text x={50} y={238} textAnchor="middle" fontSize="11" fill="#7dd3fc">
              {tr(lang, 'pression = E', 'الضغط = E', 'pressure = E')}
            </text>
          </>
        )}
        {scene}
        <text x={300} y={242} textAnchor="middle" fontSize="12" fill="#a5f3fc" fontWeight="700">
          {note}
        </text>
      </svg>
      <div className="lab-analogy-note rounded-lg bg-slate-900/80 border border-slate-800 p-3">
        <div className="text-xs font-bold text-cyan-300">{analogyTitle}</div>
        <div className="text-sm text-slate-200 mt-1 leading-relaxed">
          <RichText text={analogyText} />
        </div>
      </div>
    </div>
  );
};
