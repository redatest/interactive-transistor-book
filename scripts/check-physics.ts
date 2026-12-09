// Contrôles de cohérence des modèles. Lancer : npm run check:physics
import { computeAmplifier, ampParamsFromSim } from '../src/utils/amplifier';
import { computeCatalogSimulation, createDefaultSimParams, R_220, VLED, VS_9V } from '../src/utils/physics';
import { computeMosfetSimulation, createDefaultMosfetParams, FET_SPECS, MosfetModelId, solveFetDc } from '../src/utils/mosfetPhysics';
import { computeKirchhoffSimulation, createDefaultKirchhoffParams } from '../src/utils/kirchhoffPhysics';
import {
  buckRipple,
  combineInductors,
  computeInductorSimulation,
  createDefaultInductorParams,
  decodeInductorCode,
  lcLowpassGain,
  realCoilImpedance,
  rlTransient,
  solenoidInductance,
  solveTransformer,
  wheelerInductance,
} from '../src/utils/inductorPhysics';
import { INDUCTOR_CHAPTERS } from '../src/data/inductorChapters';
import { INDUCTOR_CATALOG } from '../src/data/inductorCatalog';
import { buildInductorCatalogParams, buildInductorParams } from '../src/data/inductorCatalog';
import {
  antiSeriesCurrent,
  clipperOutput,
  computeZenerSimulation,
  decodeZenerCode,
  pickE12Below,
  seriesZenerVoltage,
  solveShunt,
  zenerDeratedPmax,
  zenerDynamicResistance,
  zenerReverseCurrent,
  zenerResistorWindow,
  zenerTc,
  zenerVoltageAt,
  ZenerModel,
} from '../src/utils/zenerPhysics';
import { ZENER_CHAPTERS } from '../src/data/zenerChapters';
import { ZENER_CATALOG, buildZenerCatalogParams, buildZenerParams } from '../src/data/zenerCatalog';

let failures = 0;
const check = (name: string, ok: boolean, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
};

// 1. BJT : loi des mailles V_cc = V_LED + R·I_C + V_CE sur toute la plage de pression (circuit le plus simple)
for (const vs of [6, 9]) {
  let worst = 0;
  for (let pr = 0; pr <= 100; pr += 5) {
    const sim = computeCatalogSimulation(createDefaultSimParams({ catalogId: 'worlds-simplest', pressure: pr, supplySelect6or9: vs as 6 | 9 }));
    const residual = Math.abs(vs - VLED - (sim.icMA / 1000) * R_220 - sim.vce);
    worst = Math.max(worst, residual);
  }
  check(`KVL BJT ${vs} V`, worst < 1e-9, `résidu max ${worst.toExponential(2)} V`);
}

// 2. MOSFET : le modèle à température fixe (25 °C) est continu en V_GS, y compris à la frontière saturation/triode
for (const model of ['irf540n', 'irlz44n', '2n7000'] as MosfetModelId[]) {
  let maxJump = 0;
  let prevId = 0;
  let regimes = new Set<string>();
  // On part à V_ov = 0,2 V : juste au-dessus du seuil, I_D ∝ V_ov² varie naturellement très vite.
  for (let v = FET_SPECS[model].vth + 0.2; v <= 12; v += 0.01) {
    const op = solveFetDc(FET_SPECS[model], v, 12, 3, 25);
    regimes.add(op.region);
    if (prevId > 0) maxJump = Math.max(maxJump, Math.abs(op.idA - prevId) / prevId);
    prevId = op.idA;
  }
  check(`Continuité I_D(V_GS) ${model} (25 °C)`, maxJump < 0.2, `saut relatif max par pas de 10 mV = ${(maxJump * 100).toFixed(1)} % ; régimes : ${[...regimes].join(', ')}`);
}

// 3. MOSFET ch.2 : cohérence de la droite de charge, V_DS + R_L·I_D = 12 V
{
  const rl = 12 / 4;
  const s = computeMosfetSimulation(createDefaultMosfetParams({ chapterId: 2, exampleId: 'x', fetModel: 'irlz44n', vgs: 5, loadCurrentA: 4 }));
  check('Droite de charge IRLZ44N 5 V', Math.abs(s.vds + rl * s.idA - 12) < 1e-6, `V_DS=${s.vds.toFixed(3)} V, I_D=${s.idA.toFixed(2)} A, R_DS=${(s.rdsOhms * 1000).toFixed(1)} mΩ`);
}

// 4. Cas pédagogique : l'IRF540N sous 5 V ne doit pas être « sain », l'IRLZ44N si
{
  const a = computeMosfetSimulation(createDefaultMosfetParams({ chapterId: 2, exampleId: 'x', fetModel: 'irf540n', vgs: 5, loadCurrentA: 4 }));
  const b = computeMosfetSimulation(createDefaultMosfetParams({ chapterId: 2, exampleId: 'x', fetModel: 'irlz44n', vgs: 5, loadCurrentA: 4 }));
  check('IRF540N @5 V en difficulté', a.tempC > 95 && a.region !== 'ohmic', `${a.region}, ${Math.round(a.tempC)} °C, I_D=${a.idA.toFixed(2)} A`);
  check('IRLZ44N @5 V sain', b.tempC < 80 && b.region === 'ohmic', `${b.region}, ${Math.round(b.tempC)} °C`);
}

// 5. Chapitre 10 : gain en tension
{
  const run = (o: Record<string, unknown>) =>
    computeAmplifier(ampParamsFromSim(createDefaultSimParams({ chapterId: 10, ...o })));
  const ce = run({ exampleId: 'ce-gain' });
  check('A_v émetteur commun ≈ −R_C/r_e (≈ −96)', ce.avSmallSignal < -94 && ce.avSmallSignal > -99, `A_v = ${ce.avSmallSignal.toFixed(1)}`);
  const half = run({ exampleId: 'ce-gain', ampIcUA: 57 });
  check('Gain proportionnel à I_C (57 µA ≈ moitié)', Math.abs(half.avSmallSignal / ce.avSmallSignal - 0.5) < 0.02, `${half.avSmallSignal.toFixed(1)} vs ${ce.avSmallSignal.toFixed(1)}`);
  const d0 = run({ exampleId: 'emitter-degeneration', ampRe: 0 });
  const d100 = run({ exampleId: 'emitter-degeneration', ampRe: 100 });
  const d470 = run({ exampleId: 'emitter-degeneration', ampRe: 470 });
  check('R_E réduit le gain', Math.abs(d0.avSmallSignal) > Math.abs(d100.avSmallSignal) && Math.abs(d100.avSmallSignal) > Math.abs(d470.avSmallSignal));
  check('R_E réduit la distorsion', d0.thdPercent > d100.thdPercent && d100.thdPercent > d470.thdPercent, `${d0.thdPercent.toFixed(1)} % > ${d100.thdPercent.toFixed(1)} % > ${d470.thdPercent.toFixed(1)} %`);
  const pre = run({ exampleId: 'book-preamp' });
  check('Pré-ampli du livre : gain ≈ 100', pre.avSmallSignal > 97 && pre.avSmallSignal < 101, `A_v = ${pre.avSmallSignal.toFixed(1)}`);
  const preBig = run({ exampleId: 'book-preamp', ampVinMV: 60 });
  check('Pré-ampli : écrêtage au-delà de ≈ 40 mV', !pre.clipped && preBig.clipped, `V_in max propre = ${(pre.maxCleanVinV * 1000).toFixed(0)} mV`);
  const inverted = run({ exampleId: 'ce-gain' }).avMeasured < 0 && run({ exampleId: 'book-preamp' }).avMeasured > 0;
  check('Phase : émetteur commun inverse, pré-ampli non', inverted);
}

// 6. Filière Kirchhoff ch. 12-15 : Norton, Superposition, Mixte & RC transitoire
{
  const th = computeKirchhoffSimulation(createDefaultKirchhoffParams({ topology: 'thevenin-equiv', e1: 12, r1: 2000, r2: 2000, rLoad: 1000, loadConnected: true }));
  const no = computeKirchhoffSimulation(createDefaultKirchhoffParams({ topology: 'norton-equiv', e1: 12, r1: 2000, r2: 2000, rLoad: 1000, loadConnected: true }));
  check('Dualité Thévenin = Norton (V_L, I_L)', Math.abs(th.uLoad - no.uLoad) < 1e-9 && Math.abs(th.iLoadMA - no.iLoadMA) < 1e-9, `V_L=${no.uLoad.toFixed(2)} V, I_L=${no.iLoadMA.toFixed(2)} mA`);

  const sup1 = computeKirchhoffSimulation(createDefaultKirchhoffParams({ topology: 'superposition-2mesh', e1: 12, e2: 6, r1: 1000, r2: 1000, r3: 1000, superpositionMode: 'e1-only' }));
  const sup2 = computeKirchhoffSimulation(createDefaultKirchhoffParams({ topology: 'superposition-2mesh', e1: 12, e2: 6, r1: 1000, r2: 1000, r3: 1000, superpositionMode: 'e2-only' }));
  const supBoth = computeKirchhoffSimulation(createDefaultKirchhoffParams({ topology: 'superposition-2mesh', e1: 12, e2: 6, r1: 1000, r2: 1000, r3: 1000, superpositionMode: 'both' }));
  check('Superposition V_A = V_A1 + V_A2', Math.abs(sup1.vA + sup2.vA - supBoth.vA) < 1e-9, `${sup1.vA.toFixed(2)} + ${sup2.vA.toFixed(2)} = ${supBoth.vA.toFixed(2)} V`);

  const mix = computeKirchhoffSimulation(createDefaultKirchhoffParams({ topology: 'mixed-series-parallel', e1: 12, r1: 1000, r2: 2000, r3: 2000 }));
  check('Mixte KVL & KCL exacts', Math.abs(mix.kvlLoop1ResidualV) < 1e-9 && Math.abs(mix.kclNodeResidualMA) < 1e-9, `R_eq=${mix.rEq} Ω, I_1=${mix.i1MA.toFixed(2)} mA`);

  const rcTau = computeKirchhoffSimulation(createDefaultKirchhoffParams({ topology: 'rc-transient', e1: 10, r1: 2000, capacitanceUF: 470, rcPhase: 'charge', timeRatioTau: 1.0 }));
  check('RC Charge à t=1τ ≈ 63.2 % & KVL=0', Math.abs((rcTau.chargePct ?? 0) - 63.212) < 0.05 && Math.abs(rcTau.kvlLoop1ResidualV) < 1e-9, `u_C=${rcTau.u2.toFixed(2)} V (${(rcTau.chargePct ?? 0).toFixed(1)} %)`);
}

// 7. Filière Bobines
{
  const L1 = solenoidInductance(200, 0.04, 0.01);
  const L2 = solenoidInductance(400, 0.04, 0.01);
  check('Solénoïde : L ∝ N²', Math.abs(L2 / L1 - 4) < 1e-12, `${(L1 * 1e6).toFixed(1)} µH → ${(L2 * 1e6).toFixed(1)} µH`);
  check('Solénoïde : 200 sp. Ø10 l40 ≈ 98,7 µH', Math.abs(L1 * 1e6 - 98.7) < 0.1);
  const wh = wheelerInductance(200, 0.04, 0.01) * 1e6;
  check('Wheeler < solénoïde long (effets de bord)', wh < L1 * 1e6 && wh > 80, `${wh.toFixed(1)} µH`);

  // RL : KVL à tout instant et 63,2 % à τ
  let worst = 0;
  for (const phase of ['rise', 'decay'] as const)
    for (let k = 0; k <= 50; k++) {
      const r = rlTransient(12, 100, 0.1, k * 1e-4, phase);
      const kvl = phase === 'rise' ? 12 - r.uR - r.uL : r.uR + r.uL;
      worst = Math.max(worst, Math.abs(kvl));
    }
  const atTau = rlTransient(12, 100, 0.1, 1e-3, 'rise');
  check('RL : KVL exacte et i(τ) = 63,2 %', worst < 1e-12 && Math.abs(atTau.i / atTau.iFinal - 0.63212) < 1e-4, `i(τ) = ${(atTau.i * 1000).toFixed(1)} mA`);

  // Énergie : ∫ R·i² dt = ½·L·I²
  const L = 0.1, I = 0.5, R = 1000, tau = L / R;
  let e = 0;
  const dt = tau / 20000;
  for (let t = 0; t < 20 * tau; t += dt) e += R * (I * Math.exp(-(t + dt / 2) / tau)) ** 2 * dt;
  check('Énergie restituée = ½LI²', Math.abs(e / (0.5 * L * I * I) - 1) < 1e-6, `${(e * 1000).toFixed(3)} mJ`);

  // Transformateur : idéal si k = 1 et L₁ grand ; puissance conservée (sans pertes) pour tout k
  const ratio = 60 / 1150;
  const t1 = solveTransformer(230, 50, 5, 5 * ratio * ratio, 1, 10);
  const u2 = Math.hypot(t1.u2.re, t1.u2.im);
  check('Transfo k = 1 : U₂ = U₁·N₂/N₁', Math.abs(u2 / (230 * ratio) - 1) < 1e-9, `U₂ = ${u2.toFixed(3)} V`);
  for (const k of [0.3, 0.9, 0.99]) {
    const t = solveTransformer(230, 50, 5, 5 * ratio * ratio, k, 10);
    const pin = 230 * t.i1.re; // Re(U₁·I₁*) with U₁ real
    const pout = (t.u2.re ** 2 + t.u2.im ** 2) / 10;
    check(`Transfo k = ${k} : P_in = P_out`, Math.abs(pin / pout - 1) < 1e-9, `${pout.toFixed(2)} W`);
  }

  // Réactance : U² = U_R² + U_L²
  const ac = computeInductorSimulation(createDefaultInductorParams({ topology: 'ac-reactance', inductanceMH: 100, freqHz: 50, voltageV: 12, resistanceOhm: 10 }));
  check('R-L série : X_L(50 Hz, 100 mH) = 31,4 Ω', ac.cards[0].value === '31.4 Ω', ac.cards[0].value);

  check('Parallèle 10 // 10 = 5 mH', Math.abs(combineInductors([10, 10], 'parallel') - 5) < 1e-12);
  check('Parallèle 10 // 22 // 47 ≈ 6,00 mH', Math.abs(combineInductors([10, 22, 47], 'parallel') - 6.0) < 0.01);

  // Bobine réelle : |Z| maximal à la SRF, comportement capacitif au-delà
  const Lr = 100e-6, Cp = 10e-12, srf = 1 / (2 * Math.PI * Math.sqrt(Lr * Cp));
  const zs = [0.9, 1, 1.1].map((k) => realCoilImpedance(Lr, 0.2, Cp, k * srf));
  const abs = zs.map((z) => Math.hypot(z.re, z.im));
  check('Bobine réelle : pic de |Z| à la SRF', abs[1] > abs[0] && abs[1] > abs[2], `SRF = ${(srf / 1e6).toFixed(2)} MHz`);
  check('Bobine réelle : inductive sous SRF, capacitive au-dessus', zs[0].im > 0 && zs[2].im < 0);

  const { ripple } = buckRipple(12, 5, 22e-6, 200e3);
  check('Buck 12→5 V, 22 µH, 200 kHz : ΔI ≈ 0,663 A', Math.abs(ripple - 0.6629) < 1e-3, `${ripple.toFixed(4)} A`);

  const Lf = 1e-3, Cf = 10e-6, Rf = 10, f0 = 1 / (2 * Math.PI * Math.sqrt(Lf * Cf));
  check('Filtre LC : |H(f₀)| = Q = R·√(C/L)', Math.abs(lcLowpassGain(Lf, Cf, Rf, f0) - Rf * Math.sqrt(Cf / Lf)) < 1e-9);
  check('Filtre LC : ≈ −40 dB/décade', Math.abs(20 * Math.log10(lcLowpassGain(Lf, Cf, Rf, 100 * f0) / lcLowpassGain(Lf, Cf, Rf, 10 * f0)) + 40) < 0.2);

  check('Code CMS 4R7 / 101 / 47N', decodeInductorCode('4R7') === 4.7 && decodeInductorCode('101') === 100 && Math.abs((decodeInductorCode('47N') ?? 0) - 0.047) < 1e-12);

  // Tous les exemples et montages du catalogue se simulent sans valeur non finie
  let bad = 0;
  const all = [
    ...INDUCTOR_CHAPTERS.flatMap((c) => c.examples.map((e) => buildInductorParams(c.id, e.id))),
    ...INDUCTOR_CATALOG.map((c) => buildInductorCatalogParams(c.id)),
  ];
  for (const p of all) {
    for (const mode of ['default', 'alt'] as const) {
      const s = computeInductorSimulation({ ...p, plotMode: mode });
      const finite = s.plot.traces.every((t) => t.points.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
      if (!finite || s.cards.some((c) => /NaN|undefined/.test(c.value))) bad++;
    }
  }
  check(`Bobines : ${all.length} préréglages simulés sans NaN`, bad === 0, bad ? `${bad} échec(s)` : '');
}

// ── Diodes Zener ──
{
  const m: ZenerModel = { vz: 5.1, rz: 7, izt: 0.049, tempC: 25 };
  check('Zener : V(I_ZT) = V_Z à 25 °C', Math.abs(zenerVoltageAt(m, 0.049) - 5.1) < 1e-6, `${zenerVoltageAt(m, 0.049).toFixed(4)} V`);
  check('Zener : courant inverse ↔ tension (inverse exacte)', Math.abs(zenerReverseCurrent(m, zenerVoltageAt(m, 0.02)) - 0.02) < 1e-6);
  check('Zener : r_d(I_ZT) ≈ r_z', Math.abs(zenerDynamicResistance(m, 0.049) - 7) / 7 < 0.01, `${zenerDynamicResistance(m, 0.049).toFixed(2)} Ω`);

  const sh = solveShunt(m, 12, 470, 1000);
  check('Shunt : KCL I_R = I_Z + I_L', Math.abs(sh.ir - sh.iz - sh.il) < 1e-7, `I_R ${(sh.ir * 1e3).toFixed(2)} mA`);

  const w = zenerResistorWindow(9, 15, 5.1, 0, 0.03, 0.001, 1 / 5.1);
  check('Calcul de R : R_max ≈ 126 Ω, R_min ≈ 50,5 Ω', Math.abs(w.rMax - 125.8) < 0.2 && Math.abs(w.rMin - 50.5) < 0.1, `${w.rMax.toFixed(1)} / ${w.rMin.toFixed(1)} Ω`);
  check('Calcul de R : valeur E12 = 120 Ω', pickE12Below(w.rMax, w.rMin) === 120);
  check('Déclassement : 1 W, 150 K/W, 70 °C → 0,867 W', Math.abs(zenerDeratedPmax(1, 70, 200, 150) - 0.8667) < 1e-3);

  const m12: ZenerModel = { vz: 12, rz: 9, izt: 0.021, tempC: 25 };
  check('Série : 12 V + 12 V ≈ 24 V à I_ZT', Math.abs(seriesZenerVoltage(m12, m12, 0.021) - 24) < 1e-6);
  const tcRef = zenerTc(6.2) - 0.002;
  check('Zener 6,2 V + diode : TC ≈ +0,1 mV/K', Math.abs(tcRef * 1000 - 0.1) < 0.05, `${(tcRef * 1000).toFixed(2)} mV/K`);

  const pos = clipperOutput(m, 12, 470, null, 'double');
  const neg = clipperOutput(m, -12, 470, null, 'double');
  check('Écrêteur tête-bêche symétrique', Math.abs(pos + neg) < 1e-6 && pos > 5 && pos < 6.5, `±${pos.toFixed(2)} V`);
  check('Tête-bêche : courant impair', Math.abs(antiSeriesCurrent(m, 5.8) + antiSeriesCurrent(m, -5.8)) < 1e-9);

  const d = decodeZenerCode('BZX84-C5V1');
  check('Code BZX84-C5V1 → 5,1 V ± 5 %', d?.vz === 5.1 && d?.tolPct === 5);

  let bad = 0;
  const all = [
    ...ZENER_CHAPTERS.flatMap((c) => c.examples.map((e) => buildZenerParams(c.id, e.id))),
    ...ZENER_CATALOG.map((c) => buildZenerCatalogParams(c.id)),
  ];
  for (const p of all) {
    const s = computeZenerSimulation(p);
    const finite = s.plot.traces.every((t) => t.points.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
    if (!finite || s.cards.some((c) => /NaN|undefined|Infinity/.test(c.value))) bad++;
  }
  check(`Zener : ${all.length} préréglages simulés sans NaN`, bad === 0, bad ? `${bad} échec(s)` : '');
}

void VS_9V;
process.exit(failures ? 1 : 0);
