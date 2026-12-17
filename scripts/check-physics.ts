// Contrôles de cohérence des modèles. Lancer : npm run check:physics
import { computeAmplifier, ampParamsFromSim } from '../src/utils/amplifier';
import { computeCatalogSimulation, computeSimulation, createDefaultSimParams, R_220, VLED, VS_9V } from '../src/utils/physics';
import { PP_RL, REG_R1, SOA41, bjtParallelStage, bjtSoaStage, pushPullPoint, regulatorStage, soaSbLimit } from '../src/utils/bjtStages';
import { CHAPTERS } from '../src/data/chapters';
import { BUCK_DCR, BUCK_ESR, computeMosfetSimulation, createDefaultMosfetParams, FET_SPECS, MosfetModelId, solveFetDc } from '../src/utils/mosfetPhysics';
import { MOSFET_CHAPTERS } from '../src/data/mosfetChapters';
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
import { colorBands, computeResistorSimulation, createDefaultResistorParams, nearestE, pt1000R } from '../src/utils/resistorPhysics';
import { RESISTOR_CHAPTERS } from '../src/data/resistorChapters';
import { RESISTOR_CATALOG, buildResistorCatalogParams, buildResistorParams } from '../src/data/resistorCatalog';
import { computeThyristorSimulation, createDefaultThyristorParams, dimmerAlpha, phaseFrac, scrCanLatch } from '../src/utils/thyristorPhysics';
import { THYRISTOR_CHAPTERS } from '../src/data/thyristorChapters';
import { THYRISTOR_CATALOG, buildThyristorCatalogParams, buildThyristorParams } from '../src/data/thyristorCatalog';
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
import {
  computeDiodeSimulation,
  createDefaultDiodeParams,
  diodeCurrent,
  diodeVoltage,
  DIODES,
  leakAt,
  nextE12,
  simulateFlyback,
  simulateRectifier,
  solveSeries,
} from '../src/utils/diodePhysics';
import { DIODE_CHAPTERS } from '../src/data/diodeChapters';
import { DIODE_CATALOG, buildDiodeCatalogParams, buildDiodeParams } from '../src/data/diodeCatalog';
import { ZENER_CHAPTERS } from '../src/data/zenerChapters';
import { busRipple, computeSmpsSimulation, createDefaultSmpsParams, SMPS, vOutSet } from '../src/utils/smpsPhysics';
import { buildSmpsParams, SMPS_CHAPTERS } from '../src/data/smpsChapters';
import { buildTopoParams, TOPO_CHAPTERS } from '../src/data/smpsTopoChapters';
import { computeTopoSimulation, createDefaultTopoParams, TOPO as topoSpecs, TOPO_ORDER, vinMinReg } from '../src/utils/topologyPhysics';
import { ZENER_CATALOG, buildZenerCatalogParams, buildZenerParams } from '../src/data/zenerCatalog';
import { computeHbSimulation, createDefaultHbParams, HB as hbK, R_T as hbRt, rippleOf } from '../src/utils/hbridgePhysics';
import { buildHbParams, HB_CHAPTERS } from '../src/data/hbridgeChapters';
import { computeLiSimulation, createDefaultLiParams, liState, LI as liK, ocvOf } from '../src/utils/liionPhysics';
import { buildLiParams, LI_CHAPTERS } from '../src/data/liionChapters';
import { AB as abK, computeAbSimulation, createDefaultAbParams, iqOf, loopGain, vbiasFor } from '../src/utils/classAbPhysics';
import { AB_CHAPTERS, buildAbParams } from '../src/data/classAbChapters';
import { computeDmSimulation, createDefaultDmParams, DM as dmK, loadRL } from '../src/utils/dimmerPhysics';
import { buildDmParams, DM_CHAPTERS } from '../src/data/dimmerChapters';
import { computeInvSimulation, createDefaultInvParams, INV as invK } from '../src/utils/inverterPhysics';
import { buildInvParams, INV_CHAPTERS } from '../src/data/inverterChapters';
import { BL as blK, computeBlSimulation, createDefaultBlParams, hallCode, hallOf, STEPS as BL_STEPS } from '../src/utils/bldcPhysics';
import { buildBlParams, BL_CHAPTERS } from '../src/data/bldcChapters';
import { MP as mpK, computeMpSimulation, createDefaultMpParams } from '../src/utils/mpptPhysics';
import { buildMpParams, MP_CHAPTERS } from '../src/data/mpptChapters';
import { LD as ldK, computeLdSimulation, createDefaultLdParams, ledV } from '../src/utils/ledPhysics';
import { buildLdParams, LD_CHAPTERS } from '../src/data/ledChapters';
import { TH as thK, bridgeV, computeThSimulation, createDefaultThParams, ntcR } from '../src/utils/thermostatPhysics';
import { buildThParams, TH_CHAPTERS } from '../src/data/thermostatChapters';
import { LF as lfK, besselJ0, computeLfSimulation, createDefaultLfParams, magI } from '../src/utils/lfInverterPhysics';
import { buildLfParams, LF_CHAPTERS } from '../src/data/lfInverterChapters';
import { BM as bmK, computeBmSimulation, createDefaultBmParams, ocv as bmOcv, BmSimParams } from '../src/utils/bmsPhysics';
import { buildBmParams, BM_CHAPTERS } from '../src/data/bmsChapters';
import { IN as inK, computeInSimulation, createDefaultInParams, InSimParams } from '../src/utils/inductionPhysics';
import { buildInParams, IN_CHAPTERS } from '../src/data/inductionChapters';
import {
  bldcPoint,
  computeMotorSimulation,
  createDefaultMotorParams,
  dcMaxEffCurrent,
  dcSteady,
  fanTorque,
  hoistSizing,
  inductionBreakdown,
  inductionModelOf,
  inductionOperating,
  kvToK,
  pwmSteady,
  stageLoss,
  stageMotor,
  stageStop,
  rpmOf,
  stepAngle,
  stepperPullout,
  stepperRpm,
  syncPoint,
  syncRpm,
} from '../src/utils/motorPhysics';
import { MOTOR_CHAPTERS } from '../src/data/motorChapters';
import { MOTOR_CATALOG, buildMotorCatalogParams, buildMotorParams } from '../src/data/motorCatalog';
import {
  combineCaps,
  computeCapSimulation,
  createDefaultCapParams,
  capEnergy,
  decodeCapCode,
  plateCapacitance,
  rcCharge,
  rcSquareLevels,
  reactance,
  realImpedance,
  selfResonance,
  smoothingSim,
} from '../src/utils/capacitorPhysics';
import { CAP_CHAPTERS } from '../src/data/capacitorChapters';
import { CAP_CATALOG, buildCapCatalogParams, buildCapParams } from '../src/data/capacitorCatalog';
import { nextE6 } from '../src/components/CapacitorToolsView';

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

// 4b. MOSFET : étages de puissance (bootstrap, demi-pont synchrone, pont tout N-MOS)
{
  const m = (o: Record<string, unknown>) => computeMosfetSimulation(createDefaultMosfetParams(o));
  const hs = { chapterId: 3, exampleId: 'nmos-highside-bootstrap', loadCurrentA: 2, pwmDuty: 80, pwmFreqKHz: 20 };
  const dir = m({ ...hs, hsDrive: 'direct' });
  const bst = m({ ...hs, hsDrive: 'bootstrap' });
  const rl = 12 / 2;
  check('Source suiveur : V_S = V_G − V_GS et I = V_S/R_L', Math.abs(dir.vout + dir.vgs - 12) < 1e-9 && Math.abs(dir.idA - dir.vout / rl) < 1e-9, `V_GS = ${dir.vgs.toFixed(2)} V, V_S = ${dir.vout.toFixed(2)} V`);
  check('Source suiveur : V_GS à peine au-dessus de V_th, Q1 chauffe', dir.vgs > dir.vth && dir.vgs < dir.vth + 1.5 && dir.powerW > 1, `${dir.powerW.toFixed(2)} W`);
  check('Bootstrap : V_G > U et pertes ÷ 20', (bst.stage?.vg ?? 0) > 12 + 9 && bst.powerW < dir.powerW / 20, `V_G = ${bst.stage?.vg.toFixed(1)} V, ${(bst.powerW * 1000).toFixed(0)} mW`);
  check('Bootstrap : ΔV_boot = (Q_G + I_QBS·α·T)/C_boot ≈ 0,52 V', Math.abs((bst.stage?.droopV ?? 0) - (48e-9 + 100e-6 * 0.8 / 20000) / 100e-9) < 1e-9);
  check('Bootstrap à α = 100 % : Q1 finit bloqué', !m({ ...hs, hsDrive: 'bootstrap', pwmDuty: 100 }).conducting);

  const hb = { chapterId: 4, exampleId: 'sync-half-bridge', loadCurrentA: 3, pwmDuty: 50, pwmFreqKHz: 20 };
  const s200 = m({ ...hb, deadTimeNs: 200 });
  const s0 = m({ ...hb, deadTimeNs: 0 });
  const s1000 = m({ ...hb, deadTimeNs: 1000 });
  const nd = m({ ...hb, syncRect: false });
  check('Demi-pont : synchrone < Schottky', s200.powerW < nd.powerW, `${(s200.powerW * 1000).toFixed(0)} vs ${(nd.powerW * 1000).toFixed(0)} mW`);
  check('Demi-pont : t_m = 0 → conduction croisée et pertes × 10', s0.shootThrough && s0.powerW > 10 * s200.powerW, `${s0.powerW.toFixed(2)} W`);
  check('Demi-pont : t_m trop long → plus de pertes qu’à 200 ns', !s1000.shootThrough && s1000.powerW > s200.powerW);
  check('Demi-pont : somme des pertes cohérente', Math.abs((s200.stage?.losses.reduce((a, l) => a + l.w, 0) ?? 0) - s200.powerW) < 1e-12);

  const br = (t: string, st = 'FWD') => m({ chapterId: 8, exampleId: 'nmos-hbridge-driver', bridgeTech: t, hbridgeState: st });
  const nn = br('NN');
  const pn = br('PN');
  check('Pont en H : N/N perd moins que P/N', nn.powerW < pn.powerW && Math.abs(nn.powerW - 2.4 ** 2 * 0.088) < 1e-9, `${(nn.powerW * 1000).toFixed(0)} vs ${(pn.powerW * 1000).toFixed(0)} mW`);
  check('Pont en H : marche arrière = −U_M', Math.abs(br('NN', 'REV').vout + nn.vout) < 1e-12);

  // ch. 9 : buck synchrone
  const mids = MOSFET_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('MOSFET : 10 chapitres, exemples uniques', MOSFET_CHAPTERS.length === 10 && new Set(mids).size === mids.length, `${mids.length} exemples`);
  const bk = { chapterId: 9, exampleId: 'buck-12v-5v', vdd: 12, buckVout: 5, loadCurrentA: 3, pwmFreqKHz: 100, buckLuH: 22, buckCuF: 100, deadTimeNs: 50 };
  const bs = m({ ...bk, syncRect: true });
  const bd = m({ ...bk, syncRect: false });
  const b = bs.stage!.buck!;
  check('Buck : ΔI_L = (V_in − V_out)·D/(L·f)', Math.abs(b.dI - (12 - 5) * b.d / (22e-6 * 100e3)) < 1e-9 && b.d > 5 / 12 && b.d < 0.44, `D = ${(b.d * 100).toFixed(1)} %, ΔI = ${b.dI.toFixed(2)} A`);
  check('Buck : ΔV = ΔI/(8fC) + ΔI·ESR', Math.abs(b.vRipple - (b.dI / (8 * 100e3 * 100e-6) + b.dI * BUCK_ESR)) < 1e-9, `${(b.vRipple * 1000).toFixed(1)} mV`);
  check('Buck : L(30 %) = (V_in − V_out)·(V_out/V_in)/(0,3·I_out·f)', Math.abs(b.lFor30 - ((12 - 5) * (5 / 12)) / (0.9 * 100e3)) < 1e-12, `${(b.lFor30 * 1e6).toFixed(1)} µH`);
  check('Buck : synchrone > Schottky, somme des pertes cohérente', bs.efficiencyPct > bd.efficiencyPct + 2 && Math.abs(bs.stage!.losses.reduce((a, l) => a + l.w, 0) - bs.powerW) < 1e-12, `${bs.efficiencyPct.toFixed(1)} vs ${bd.efficiencyPct.toFixed(1)} %`);
  check('Buck : P_DCR = I²·DCR (+ ondulation)', bs.stage!.losses.some((l) => Math.abs(l.w - BUCK_DCR * (9 + b.dI ** 2 / 12)) < 1e-6 || Math.abs(l.w - BUCK_DCR * 9) < 1e-6));
  const lt = m({ ...bk, syncRect: true, loadCurrentA: 0.3 }).stage!.buck!;
  const ld = m({ ...bk, syncRect: false, loadCurrentA: 0.3 }).stage!.buck!;
  check('Buck charge légère : i_L < 0 en synchrone, DCM et D réduit avec diode', lt.negI && !lt.dcm && ld.dcm && ld.d < bd.stage!.buck!.d - 0.1, `D_DCM = ${(ld.d * 100).toFixed(1)} %`);
  const f500 = m({ ...bk, syncRect: true, pwmFreqKHz: 500 });
  check('Buck : f × 5 → ΔI ÷ 5, pertes en hausse', Math.abs(f500.stage!.buck!.dI * 5 - b.dI) < 1e-9 && f500.powerW > bs.powerW, `${f500.efficiencyPct.toFixed(1)} %`);

  // ch. 10 : parallèle et SOA
  const pr = (n: number, mm = 20) => m({ chapterId: 10, exampleId: 'parallel-share', loadCurrentA: 20, nPar: n, mismatchPct: mm, rthSa: 2 }).stage!.par!;
  const p1 = pr(1);
  const p2 = pr(2);
  const p4 = pr(4, 0);
  check('Parallèle : Σ I_k = I et Q1 (R plus faible) prend plus', Math.abs(p2.i[0] + p2.i[1] - 20) < 1e-6 && p2.i[0] > p2.i[1], `${p2.i[0].toFixed(2)} / ${p2.i[1].toFixed(2)} A`);
  check('Parallèle : CTP positif resserre l’écart à chaud', p2.i[0] - p2.i[1] < p2.iCold[0] - p2.iCold[1]);
  check('Parallèle : pertes ÷ plus que N (puces plus froides)', p2.pTot < p1.pTot / 2 && p4.pTot < p2.pTot && !p1.runaway, `${p1.pTot.toFixed(1)} → ${p2.pTot.toFixed(1)} → ${p4.pTot.toFixed(1)} W`);
  check('Parallèle : N = 4 sans écart → 5 A chacun', p4.i.every((x) => Math.abs(x - 5) < 1e-6));
  const so = (o: Record<string, unknown>) => m({ chapterId: 10, exampleId: 'linear-soa', linVds: 12, loadCurrentA: 3, heatsink: true, rthSa: 2, ...o }).stage!.soa!;
  const s2 = so({});
  check('SOA : T_j = 25 + P·(1,15 + 0,5 + R_sa)', Math.abs(s2.tj - (25 + 36 * 3.65)) < 1e-9 && s2.inSoa && Math.abs(s2.rsaMax125 - (100 / 36 - 1.65)) < 1e-9, `${s2.tj.toFixed(0)} °C`);
  const bare = so({ heatsink: false });
  check('SOA : boîtier nu à 36 W → limite thermique', !bare.inSoa && bare.limit === 'thermal' && so({ rthSa: 1 }).tj < 125);
  check('SOA : V_DS > 100 V ou I_D > 33 A hors zone', so({ linVds: 110, loadCurrentA: 0.1 }).limit === 'vds' && so({ linVds: 1, loadCurrentA: 35 }).limit === 'id');
}

// 4c. BJT chapitre 11 : étages de puissance bipolaires
{
  const sim = (o: Record<string, unknown>) => computeSimulation(createDefaultSimParams({ chapterId: 11, ...o }));
  const ids = CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('BJT : 13 chapitres, exemples uniques, ch. 11 = 4 étages', CHAPTERS.length === 13 && new Set(ids).size === ids.length && CHAPTERS[10].examples.length === 4, `${ids.length} exemples`);
  let kvl = 0;
  let bad = 0;
  for (const dev of ['single', 'darlington'])
    for (const ib of [1, 5, 20, 50, 120])
      for (const iL of [0.25, 1, 3]) {
        const st = sim({ exampleId: 'bjt-lowside', lsDevice: dev, lsBaseMA: ib, stageLoadA: iL }).bjtStage!;
        kvl = Math.max(kvl, Math.abs(st.vLoad + st.vce - 12));
        if (!Number.isFinite(st.pQ) || !Number.isFinite(st.tj)) bad++;
      }
  check('Côté bas : U = V_charge + V_CE (60 cas)', kvl < 1e-9 && bad === 0, `résidu ${kvl.toExponential(1)} V`);
  const s20 = sim({ exampleId: 'bjt-lowside', lsDevice: 'single', lsBaseMA: 20, stageLoadA: 1 }).bjtStage!;
  check('TIP31C, I_B = 20 mA, 1 A : linéaire, I_C = β·I_B = 0,8 A, V_CE = 2,4 V', !s20.saturated && Math.abs(s20.iLoad - 0.8) < 1e-9 && Math.abs(s20.vce - 2.4) < 1e-9, `${s20.pQ.toFixed(2)} W`);
  const s100 = sim({ exampleId: 'bjt-lowside', lsDevice: 'single', lsBaseMA: 100, stageLoadA: 1 }).bjtStage!;
  const d5 = sim({ exampleId: 'bjt-lowside', lsDevice: 'darlington', lsBaseMA: 5, stageLoadA: 1 }).bjtStage!;
  check('TIP31C saturé (V_CE < 0,3 V) ; TIP120 saturé à 5 mA, V_CE ∈ [0,7 ; 1] V', s100.saturated && s100.vce < 0.3 && d5.saturated && d5.vce > 0.7 && d5.vce < 1, `${s100.vce.toFixed(2)} V / ${d5.vce.toFixed(2)} V`);
  check('Darlington : pertes V_CE·I_C ≥ 3× celles du TIP31C saturé', d5.losses[0].w > 3 * s100.losses[0].w, `${(d5.losses[0].w * 1000).toFixed(0)} / ${(s100.losses[0].w * 1000).toFixed(0)} mW`);
  const fol = sim({ exampleId: 'bjt-highside', hsMode: 'follower', stageLoadA: 1 }).bjtStage!;
  check('NPN suiveur : V_E = 5 − V_BE − I_B·25 Ω < 5 V, Q1 dissipe > 2 W', Math.abs(fol.vLoad - (5 - fol.vbe - (fol.ibMA / 1000) * 25)) < 1e-3 && fol.vLoad < 4.5 && fol.pQ > 2, `${fol.vLoad.toFixed(2)} V, ${fol.pQ.toFixed(2)} W`);
  const pnp = sim({ exampleId: 'bjt-highside', hsMode: 'pnp', stageLoadA: 1 }).bjtStage!;
  check('PNP saturé : U_charge > 11,5 V, R_B ≈ 167 Ω, P_RB ≈ 0,74 W', pnp.vLoad > 11.5 && Math.abs((pnp.rb ?? 0) - 167.25) < 1 && Math.abs(pnp.losses[2].w - 0.743) < 0.01, `${pnp.vLoad.toFixed(2)} V, R_B = ${pnp.rb?.toFixed(0)} Ω`);
  let kcl = 0;
  for (const bias of ['B', 'AB'] as const)
    for (let v = -11.5; v <= 11.5; v += 0.5) {
      const pt = pushPullPoint(v, bias);
      kcl = Math.max(kcl, Math.abs(pt.inA - pt.ipA - pt.vout / PP_RL));
    }
  check('Push-pull : loi des nœuds I_N − I_P = V_out / 8 Ω', kcl < 1e-6, `résidu ${kcl.toExponential(1)} A`);
  const b05 = sim({ exampleId: 'push-pull', ppBias: 'B', ppVinPk: 0.5 }).bjtStage!;
  const b2 = sim({ exampleId: 'push-pull', ppBias: 'B', ppVinPk: 2 }).bjtStage!;
  const ab2 = sim({ exampleId: 'push-pull', ppBias: 'AB', ppVinPk: 2 }).bjtStage!;
  check('Classe B : 0,5 V crête reste dans la zone morte (< 10 mV)', (b05.voutPk ?? 1) < 0.01);
  check('Classe B 2 V : THD > 10 % ; classe AB : THD < 1 %, I_Q ∈ [10 ; 30] mA', (b2.thdPct ?? 0) > 10 && (ab2.thdPct ?? 99) < 1 && (ab2.iqMA ?? 0) > 10 && (ab2.iqMA ?? 0) < 30, `${b2.thdPct?.toFixed(1)} % / ${ab2.thdPct?.toFixed(2)} %, I_Q = ${ab2.iqMA?.toFixed(1)} mA`);
  let effOk = true;
  for (const bias of ['B', 'AB'])
    for (const a of [1, 4, 8, 11.5]) {
      const st = sim({ exampleId: 'push-pull', ppBias: bias, ppVinPk: a }).bjtStage!;
      if (!((st.effPct ?? 0) <= 78.6 && (st.pSupply ?? 0) >= st.pLoad && Number.isFinite(st.thdPct ?? NaN))) effOk = false;
    }
  check('Push-pull : η ≤ π/4 et P_alim ≥ P_out', effOk);
  let bkvl = 0;
  for (const t of ['discrete', 'darlington', 'l298'])
    for (const i of [0.2, 1, 2]) {
      const st = sim({ exampleId: 'bjt-hbridge', hbTech: t, hbDir: 'rev', stageLoadA: i }).bjtStage!;
      bkvl = Math.max(bkvl, Math.abs(st.vLoad + (st.dropHi ?? 0) + (st.dropLo ?? 0) - 12), Math.abs(st.pQ - st.vce * st.iLoad));
    }
  check('Pont en H : U_M = U − V_haut − V_bas et P = chute × I', bkvl < 1e-9);
  const br = (t: string, i: number) => sim({ exampleId: 'bjt-hbridge', hbTech: t, hbDir: 'fwd', stageLoadA: i }).bjtStage!;
  check('L298 : 2,55 V à 1 A, 3,7 V à 2 A (typ. ST)', Math.abs(br('l298', 1).vce - 2.55) < 1e-9 && Math.abs(br('l298', 2).vce - 3.7) < 1e-9);
  check('Pont 1 A : discret < Darlington < L298', br('discrete', 1).vce < br('darlington', 1).vce && br('darlington', 1).vce < br('l298', 1).vce, `${br('discrete', 1).vce.toFixed(2)} / ${br('darlington', 1).vce.toFixed(2)} / ${br('l298', 1).vce.toFixed(2)} V`);
  const brk = sim({ exampleId: 'bjt-hbridge', hbTech: 'discrete', hbDir: 'brake', stageLoadA: 1 });
  check('Freinage Q3+Q4 : pas de courant fourni, onSet = [0,0,1,1]', brk.bjtStage!.iLoad === 0 && JSON.stringify(brk.bjtStage!.onSet) === '[false,false,true,true]');
}

// 4d. BJT chapitres 12-13 : régulateur série, parallèle, SOA
{
  const reg = (o: Record<string, unknown>) => regulatorStage(createDefaultSimParams({ chapterId: 12, exampleId: 'series-regulator', regVin: 12, ...o })).reg!;
  const r1 = reg({ regDevice: 'single', stageLoadA: 1 });
  const r1d = reg({ regDevice: 'darlington', stageLoadA: 1 });
  check('Régulateur : I_R1 = I_Z + I/β (nœud de base)', Math.abs((12 - r1.vb) / REG_R1 - r1.iz - r1.i / 40) < 1e-9 && Math.abs((12 - r1d.vb) / REG_R1 - r1d.iz - r1d.i / 1000) < 1e-9);
  check('Régulateur : P_Q = (V_in − V_out)·I et V_out ≈ V_Z − V_BE', Math.abs(regulatorStage(createDefaultSimParams({ chapterId: 12, exampleId: 'series-regulator', regVin: 12, stageLoadA: 1 })).pQ - (12 - r1.vout) * r1.i) < 1e-9 && Math.abs(r1.vout - (r1.vb - (0.65 + 0.1 * r1.i))) < 1e-9, `${r1.vout.toFixed(2)} V`);
  const lr = (d: string) => reg({ regDevice: d, stageLoadA: 0.1 }).vout - reg({ regDevice: d, stageLoadA: 1 }).vout;
  check('Régulateur : le Darlington régule mieux et nourrit la Zener', lr('darlington') < lr('single') && r1d.iz > 0.02 && r1.iz < 0.01, `ΔV ${lr('single').toFixed(2)} / ${lr('darlington').toFixed(2)} V`);
  check('Régulateur : la Zener s’éteint avec le TIP31C à 1,5 A', reg({ regDevice: 'single', stageLoadA: 1.5 }).zenerOff && !reg({ regDevice: 'darlington', stageLoadA: 1.5 }).zenerOff);
  const cl = (m: 'none' | 'constant' | 'foldback', rl: number) => regulatorStage(createDefaultSimParams({ chapterId: 12, exampleId: 'current-limit', regVin: 12, regLimit: m, regRl: rl }));
  const cc = cl('constant', 0);
  const fb = cl('foldback', 0);
  check('Limitation constante : I_cc = 0,65/0,47 Ω', cc.reg!.limited && Math.abs(cc.reg!.i - 0.65 / 0.47) < 1e-9, `${cc.reg!.i.toFixed(2)} A, ${cc.pQ.toFixed(1)} W`);
  check('Repliement : I_cc = 0,65/(k·R_S) < I_max, P_cc divisée', Math.abs(fb.reg!.i - 0.65 / (2200 / 2530)) < 1e-9 && fb.pQ < cc.pQ * 0.6 && Math.max(...fb.reg!.curve.map((c) => c.i)) > fb.reg!.i * 1.5, `${fb.reg!.i.toFixed(2)} A, ${fb.pQ.toFixed(1)} W`);
  check('Sans limitation : court-circuit destructeur', cl('none', 0).reg!.i > 9 && cl('none', 1).pQ > 30);
  const curve = cl('foldback', 10).reg!.curve;
  check('Caractéristique V_out(I) : 49 points, V_out décroissant', curve.length === 49 && curve.every((c, k) => k === 0 || c.v <= curve[k - 1].v + 1e-9));

  const par = (o: Record<string, unknown>) => bjtParallelStage(createDefaultSimParams({ chapterId: 13, exampleId: 'bjt-parallel', btIa: 3, btVbeMv: 20, btRsa: 1.5, ...o })).par!;
  const p0 = par({ btRe: 0 });
  const p22 = par({ btRe: 0.22 });
  check('Parallèle BJT : Σ I_k = I', Math.abs(p0.i[0] + p0.i[1] - 3) < 1e-6 && Math.abs(p22.i[0] + p22.i[1] - 3) < 1e-6);
  check('Parallèle BJT : sans ballast, la chaleur aggrave l’écart', p0.i[0] - p0.i[1] > 2 * (p0.iCold[0] - p0.iCold[1]) && p0.tj[0] > p0.tj[1] + 50, `${p0.i[0].toFixed(2)} / ${p0.i[1].toFixed(2)} A`);
  check('Parallèle BJT : R_E = 0,22 Ω équilibre (< 5 % d’écart)', Math.abs(p22.i[0] - p22.i[1]) < 0.15 && !p22.runaway);
  check('Parallèle BJT : 4 A sans ballast → emballement', par({ btRe: 0, btIa: 4 }).runaway && !par({ btRe: 0.22, btIa: 4 }).runaway);
  check('Parallèle BJT : ΔV_BE = 18 mV ≈ rapport 2 à froid (R_E = 0)', Math.abs(par({ btRe: 0, btVbeMv: 17.9, btIa: 0.02 }).iCold[0] / par({ btRe: 0, btVbeMv: 17.9, btIa: 0.02 }).iCold[1] - 2) < 0.05);

  const soa = (o: Record<string, unknown>) => bjtSoaStage(createDefaultSimParams({ chapterId: 13, exampleId: 'bjt-soa', btHeatsink: true, btRsa: 1, ...o })).soa!;
  const sLo = soa({ btVce: 24, btIa: 1.5 });
  const sHi = soa({ btVce: 60, btIa: 0.6 });
  check('SOA BJT : 36 W à 24 V dans la SOA, à 60 V second claquage', sLo.inSoa && sHi.limit === 'sb' && Math.abs(sHi.p - sLo.p) < 1e-9, `I_sb(60 V) = ${sHi.iSb.toFixed(2)} A`);
  check('SOA BJT : I_sb continu à 30 V et ∝ 1/V² au-delà', Math.abs(soaSbLimit(30) - SOA41.pd / 30) < 1e-9 && Math.abs(soaSbLimit(60) * 4 - soaSbLimit(30)) < 1e-9);
  const s40 = soa({ btVce: 40, btIa: 0.8 });
  check('SOA BJT : T_j = 25 + P·(1,92 + 0,5 + R_SA)', Math.abs(s40.tj - (25 + 32 * 3.42)) < 1e-9 && Math.abs(s40.rsaMax - (100 / 32 - 2.42)) < 1e-9 && soa({ btVce: 40, btIa: 0.8, btHeatsink: false }).limit === 'thermal');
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

// 6. Filière Kirchhoff ch. 10-13 : Norton, Superposition, Mixte & RC transitoire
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

// ── Moteurs électriques ──
{
  const dc = dcSteady(12, 1.2, 0.025, 0.05, 0.005);
  check('MCC : 12 V, 50 mN·m → 2,2 A', Math.abs(dc.i - 2.2) < 1e-9, `${dc.i.toFixed(3)} A`);
  check('MCC : vitesse ≈ 3575 min⁻¹', Math.abs(rpmOf(dc.w) - 3575) < 2, `${rpmOf(dc.w).toFixed(0)} min⁻¹`);
  check('MCC : bilan P_a = P_u + RI² + T0·Ω', Math.abs(dc.pin - dc.pout - 1.2 * dc.i ** 2 - 0.005 * dc.w) < 1e-9);
  const iBest = dcMaxEffCurrent(12, 1.2, 0.025, 0.005);
  check('MCC : I(η max) = √(I0·Id) = 1,414 A', Math.abs(iBest - Math.SQRT2) < 1e-9);
  // η(I) maximal au point prédit
  const effAt = (i: number) => dcSteady(12, 1.2, 0.025, 0.025 * i - 0.005, 0.005).eff;
  check('MCC : η(I_best) ≥ η(I_best ± 5 %)', effAt(iBest) >= effAt(iBest * 0.95) && effAt(iBest) >= effAt(iBest * 1.05));

  check('n_s = 60 f / p = 1500 min⁻¹', syncRpm(50, 2) === 1500);
  const p = createDefaultMotorParams();
  const im = inductionModelOf(p);
  const op = inductionOperating(im, () => 10);
  check('Asynchrone : g ≈ 3,5 % à 10 N·m', !!op && Math.abs(op.s - 0.035) < 0.002, op ? `${(op.s * 100).toFixed(2)} %` : 'null');
  check('Asynchrone : η < 1 et cos φ ∈ ]0,1[', !!op && op.eff > 0.8 && op.eff < 0.95 && op.pf > 0 && op.pf < 1);
  const tm1 = inductionBreakdown(im).t;
  const tm2 = inductionBreakdown(inductionModelOf({ ...p, r2: 8 })).t;
  check('Asynchrone : T_max indépendant de R2', Math.abs(tm1 - tm2) / tm1 < 0.01, `${tm1.toFixed(2)} / ${tm2.toFixed(2)} N·m`);

  const sp = syncPoint(230, 230, 30, 50, 2, 15);
  check('Synchrone : δ ≈ 26,4° à 15 N·m', Math.abs((sp.delta * 180) / Math.PI - 26.4) < 0.2, `${((sp.delta * 180) / Math.PI).toFixed(2)}°`);
  check('Synchrone : P = T·Ωs (R négligée)', Math.abs(sp.p - 15 * sp.ws) / sp.p < 1e-6);
  check('Synchrone : surexcitation → courant en avance', !syncPoint(230, 280, 30, 50, 2, 15).lagging);

  check('Pas à pas : 200 pas → 1,8°', Math.abs(stepAngle(200, 1) - 1.8) < 1e-12);
  check('Pas à pas : 1/16 → 0,1125°', Math.abs(stepAngle(200, 16) - 0.1125) < 1e-12);
  check('Pas à pas : 1 kHz → 300 min⁻¹', stepperRpm(1000, 200, 1) === 300);
  check('Pas à pas : couple décroissant avec f', stepperPullout(p, 6000) < stepperPullout(p, 1000) && stepperPullout(p, 1) <= p.holdNm);

  check('K_v 920 → k = 10,38 mN·m/A', Math.abs(kvToK(920) - 0.010379) < 1e-5);
  const b = bldcPoint(createDefaultMotorParams({ supplyV: 11.1 }));
  check('BLDC : équilibre U = kΩ + RI', Math.abs(b.u - b.k * b.w - 0.1 * b.i) < 1e-9);
  check('BLDC : 9230 min⁻¹ plein gaz', Math.abs(rpmOf(b.w) - 9230) < 15, `${rpmOf(b.w).toFixed(0)} min⁻¹`);

  const w = pwmSteady(12, 1.2, 1e-3, 3.36, 0.5, 20000);
  check('Hacheur continu : ⟨u⟩ = αU', !w.discontinuous && Math.abs(w.vAvg - 6) < 1e-9);
  check('Hacheur : ΔI ≈ Uα(1−α)/(Lf)', Math.abs(w.iMax - w.iMin - 0.15) / 0.15 < 0.02, `${((w.iMax - w.iMin) * 1000).toFixed(1)} mA`);
  const wd = pwmSteady(12, 1.2, 1e-3, 9, 0.5, 500);
  check('Hacheur 500 Hz faible charge : discontinu, ⟨u⟩ > αU', wd.discontinuous && wd.vAvg > 6);

  const h = hoistSizing(200, 0.5, 0.1, 20, 0.85);
  check('Treuil : P_m = 1,154 kW → 1,5 kW normalisé', Math.abs(h.pMotor - 1154.1) < 1 && h.kw === 1.5, `${h.pMotor.toFixed(1)} W`);
  check('Ventilateur : T(1450) = 10 N·m, T(725) = 2,5 N·m', fanTorque(1450) === 10 && Math.abs(fanTorque(725) - 2.5) < 1e-12);

  const stp = (o: Partial<ReturnType<typeof createDefaultMotorParams>>) => createDefaultMotorParams({ topology: 'stage', duty: 0.5, pwmHz: 20000, ...o });
  const sl = stageMotor(stp({ stage: 'low' }));
  const sh = stageMotor(stp({ stage: 'high' }));
  const s2 = stageMotor(stp({ stage: 'half' }));
  const s4 = stageMotor(stp({ stage: 'full' }));
  check('Côté bas = côté haut (même maille, même diode)', Math.abs(sl.uAvg - sh.uAvg) < 1e-9 && Math.abs(sl.loss.total - sh.loss.total) < 1e-9);
  check('Côté bas : ⟨u_M⟩ < αU (chute R_DS + diode de roue libre)', sl.uAvg < 6 && sl.uAvg > 5.5, `${sl.uAvg.toFixed(2)} V`);
  check('Demi-pont synchrone : pertes < côté bas + Schottky', s2.loss.total < sl.loss.total, `${(s2.loss.total * 1000).toFixed(0)} mW vs ${(sl.loss.total * 1000).toFixed(0)} mW`);
  check('Pont en H : 2 R_DS en série → pertes > demi-pont', s4.loss.total > s2.loss.total && s4.uAvg < s2.uAvg);
  check('Pertes de conduction croissent avec R_DS', stageLoss(stp({ stage: 'half', rdsOnMohm: 40 }), 'half', 0.5) > stageLoss(stp({ stage: 'half' }), 'half', 0.5));
  const rv = computeMotorSimulation(stp({ stage: 'full', bridgeCmd: 'rev' }));
  const fw = computeMotorSimulation(stp({ stage: 'full', bridgeCmd: 'fwd' }));
  check('Pont en H : marche arrière = −vitesse avant', rv.speedRpm < 0 && Math.abs(rv.speedRpm + fw.speedRpm) < 1e-6, `${rv.speedRpm.toFixed(0)} min⁻¹`);
  const pb = stp({ stage: 'half' });
  check('Freinage plus rapide que la roue libre', stageStop(pb, s2.w, true).tStop < stageStop(pb, s2.w, false).tStop);
  check('Côté bas : la marche arrière est refusée', computeMotorSimulation(stp({ stage: 'low', bridgeCmd: 'rev' })).speedRpm > 0);
  check('Temps mort 0 ns sur un pont → alerte shoot-through', !!computeMotorSimulation(stp({ stage: 'half', deadTimeNs: 0 })).warning && !computeMotorSimulation(stp({ stage: 'half' })).warning);

  let bad = 0;
  const all = [
    ...MOTOR_CHAPTERS.flatMap((c) => c.examples.map((e) => buildMotorParams(c.id, e.id))),
    ...MOTOR_CATALOG.map((c) => buildMotorCatalogParams(c.id)),
  ];
  for (const q of all) {
    const s = computeMotorSimulation(q);
    const finite = s.plot.traces.every((t) => t.points.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
    if (!finite || !Number.isFinite(s.speedRpm) || s.cards.some((c) => /NaN|undefined|Infinity/.test(c.value))) bad++;
  }
  check(`Moteurs : ${all.length} préréglages simulés sans NaN`, bad === 0, bad ? `${bad} échec(s)` : '');
  const ids = MOTOR_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Moteurs : 11 chapitres, 34 exemples uniques', MOTOR_CHAPTERS.length === 11 && ids.length === 34 && new Set(ids).size === 34);
}

// ---------------------------------------------------------------- Condensateurs
{
  const near = (a: number, b: number, tol = 0.005) => Math.abs(a - b) <= Math.abs(b) * tol;
  const c0 = plateCapacitance(100, 1000, 1);
  check('Plan : 100 cm², 1 mm, air → 88,5 pF', near(c0, 88.54e-12), `${(c0 * 1e12).toFixed(2)} pF`);
  check('MLCC : 100 couches → 354 nF', near(plateCapacitance(0.01, 5, 2000, 100), 354.2e-9));

  const ser = combineCaps(10e-6, 22e-6, 47e-6, 'series', 30);
  check('Série 10/22/47 µF : C_eq = 6,00 µF', near(ser.ceq, 6.0e-6, 0.002), `${(ser.ceq * 1e6).toFixed(3)} µF`);
  check('Série : U₁ = 18 V, ΣU = 30 V', near(ser.us[0], 18, 0.002) && near(ser.us.reduce((a, b) => a + b, 0), 30, 1e-9));
  const par = combineCaps(10e-6, 22e-6, 47e-6, 'parallel', 12);
  check('Parallèle : 79 µF, Q = 948 µC', near(par.ceq, 79e-6, 1e-9) && near(par.q, 948e-6, 1e-9));
  const mix = combineCaps(10e-6, 22e-6, 47e-6, 'mixed', 12);
  check('Mixte : C₁ + (C₂∥C₃) = 8,73 µF', near(mix.ceq, 8.734e-6, 0.002));

  check('Énergie : ½CU² (1000 µF, 12 V) = 72 mJ', near(capEnergy(1e-3, 12), 0.072, 1e-12));
  check('RC : u(τ) = 63,2 % de U', near(rcCharge(9, 1, 1) / 9, 1 - Math.exp(-1), 1e-12) && near(rcCharge(9, 1, 1), 5.689, 0.001));
  const lv = rcSquareLevels(5, 1000, 100e-6);
  check('Créneau : u_haut + u_bas = U, u_haut = 4,97 V', near(lv.hi + lv.lo, 5, 1e-12) && near(lv.hi, 4.966, 0.001), `${lv.hi.toFixed(3)} V`);
  check('X_C(10 µF, 50 Hz) = 318 Ω', near(reactance(50, 10e-6), 318.3, 0.001));
  const f0 = selfResonance(1e-3, 20e-9);
  check('Autorésonance 1000 µF / 20 nH = 35,6 kHz', near(f0, 35588, 0.002), `${(f0 / 1e3).toFixed(2)} kHz`);
  const zf0 = realImpedance(f0, 1e-3, 0.05, 20e-9, 1e5).mag;
  const zLo = realImpedance(f0 / 3, 1e-3, 0.05, 20e-9, 1e5).mag;
  const zHi = realImpedance(f0 * 3, 1e-3, 0.05, 20e-9, 1e5).mag;
  check('|Z| minimal ≈ ESR à f₀', near(zf0, 0.05, 0.01) && zf0 < zLo && zf0 < zHi, `${(zf0 * 1e3).toFixed(2)} mΩ`);
  const sm = smoothingSim(12, 50, 2200e-6, 0.5);
  check('Lissage : ondulation simulée < I/(2fC)', sm.ripple < sm.approx && sm.ripple > 0.7 * sm.approx, `${sm.ripple.toFixed(2)} < ${sm.approx.toFixed(2)} V`);
  check('Lissage : crête = 12√2 − 1,4 V', near(sm.vpk, 12 * Math.SQRT2 - 1.4, 1e-9));
  const d = decodeCapCode('104K');
  check('Code 104K = 100 nF ±10 %', !!d && d.pF === 100000 && d.tolPct === 10);
  check('Code 4R7 = 4,7 pF', near(decodeCapCode('4R7')?.pF ?? 0, 4.7, 1e-9));
  check('E6 : 1,9 mF → 2,2 mF', near(nextE6(1.9e-3), 2.2e-3, 1e-9));

  let bad = 0;
  const all = [
    createDefaultCapParams(),
    ...CAP_CHAPTERS.flatMap((c) => c.examples.map((e) => buildCapParams(c.id, e.id))),
    ...CAP_CATALOG.map((c) => buildCapCatalogParams(c.id)),
  ];
  for (const q of all) {
    const s = computeCapSimulation(q);
    const finite = s.plot.traces.every((t) => t.points.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
    if (!finite || s.cards.some((c) => /NaN|undefined|Infinity/.test(c.value))) bad++;
  }
  check(`Condensateurs : ${all.length} préréglages simulés sans NaN`, bad === 0, bad ? `${bad} échec(s)` : '');
  const ids = CAP_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Condensateurs : 10 chapitres, 30 exemples uniques, 13 montages', CAP_CHAPTERS.length === 10 && new Set(ids).size === 30 && CAP_CATALOG.length === 13);
}

// ── Diodes ──
{
  const d4148 = DIODES['1N4148'];
  check('1N4148 : V_F(10 mA) = 0,72 V', Math.abs(diodeVoltage(d4148, 0.01) - 0.72) < 1e-6);
  check('Diode : I(V(I)) = I (inverse exacte)', Math.abs(diodeCurrent(d4148, diodeVoltage(d4148, 0.005)) - 0.005) < 1e-7);
  check('Diode : −2 mV/K à courant constant', Math.abs(diodeVoltage(d4148, 0.01, 75) - diodeVoltage(d4148, 0.01) + 0.1) < 1e-6);
  const s9 = solveSeries(d4148, 9, 1000);
  check('9 V / 1 kΩ / 1N4148 : E = R·I + V_D', Math.abs(1000 * s9.i + s9.vd - 9) < 1e-6 && s9.vd > 0.65 && s9.vd < 0.76, `I = ${(s9.i * 1e3).toFixed(2)} mA`);
  const sr = solveSeries(d4148, -9, 1000);
  check('Inverse : seul le courant de fuite circule', Math.abs(sr.i) < 1e-7 && Math.abs(sr.vd + 9) < 1e-3);
  check('Schottky < Si à 1 A', diodeVoltage(DIODES['1N5819'], 1) < diodeVoltage(DIODES['1N4007'], 1));
  check('LED bleue > LED rouge à 20 mA', diodeVoltage(DIODES['LED-blue'], 0.02) > diodeVoltage(DIODES['LED-red'], 0.02) + 1);
  const hw = simulateRectifier('half', 12, 50, 1000, 0);
  check('Simple alternance : V_moy ≈ V̂_out/π', Math.abs(hw.vdc - hw.vpk / Math.PI) / hw.vdc < 0.06, `${hw.vdc.toFixed(2)} V`);
  check('Simple alternance sans C : PIV = V̂_s', Math.abs(hw.piv - 12) < 0.2);
  const hwc = simulateRectifier('half', 12, 50, 1000, 470e-6);
  check('Simple alternance + C : PIV ≈ 2V̂_s', hwc.piv > 21 && hwc.piv < 24, `${hwc.piv.toFixed(1)} V`);
  const br = simulateRectifier('bridge', 12, 50, 1000, 0);
  check('Pont : V_moy légèrement sous 2V̂_out/π (zone morte 2V_F)', br.vdc < (2 * br.vpk) / Math.PI && br.vdc > 0.9 * (2 * br.vpk) / Math.PI, `${br.vdc.toFixed(2)} V`);
  check('Pont : PIV ≈ V̂_s', br.piv > 10.5 && br.piv < 12.2, `${br.piv.toFixed(1)} V`);
  const ct = simulateRectifier('center', 12, 50, 1000, 0);
  check('Point milieu : PIV ≈ 2V̂_s', ct.piv > 22 && ct.piv < 24.5, `${ct.piv.toFixed(1)} V`);
  const sm = simulateRectifier('bridge', 12, 50, 100, 1000e-6);
  const approx = sm.iload / (100 * 1000e-6);
  check('Filtrage : ondulation ≤ I/(2fC)', sm.ripple <= approx && sm.ripple > 0.6 * approx, `${sm.ripple.toFixed(2)} ≤ ${approx.toFixed(2)} V`);
  const fn = simulateFlyback(12, 0.5, 240, 'none');
  const fd = simulateFlyback(12, 0.5, 240, 'diode');
  const fz = simulateFlyback(12, 0.5, 240, 'zener');
  check('Roue libre : énergie ½LI₀² = 0,625 mJ', Math.abs(fd.energy - 0.625e-3) < 1e-9);
  check('Sans diode : avalanche ≈ 60 V', Math.abs(fn.vPeak - 60) < 1);
  check('Avec diode : v_CE ≈ V_s + V_F', fd.vPeak > 12.5 && fd.vPeak < 13.2, `${fd.vPeak.toFixed(2)} V`);
  check('Diode + Zener : plus rapide que la diode seule', fz.tRelease < fd.tRelease / 4 && fz.vPeak < 60, `${(fz.tRelease * 1e3).toFixed(2)} vs ${(fd.tRelease * 1e3).toFixed(2)} ms`);
  check('E12 : 352 Ω → 390 Ω', nextE12(352) === 390);

  let bad = 0;
  const all = [
    createDefaultDiodeParams(),
    ...DIODE_CHAPTERS.flatMap((c) => c.examples.map((e) => buildDiodeParams(c.id, e.id))),
    ...DIODE_CATALOG.map((c) => buildDiodeCatalogParams(c.id)),
  ];
  for (const q of all) {
    for (const plotMode of ['default', 'alt'] as const) {
      const s = computeDiodeSimulation({ ...q, plotMode });
      const finite = s.plot.traces.every((t) => t.points.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
      if (!finite || s.cards.some((c) => /NaN|undefined|Infinity/.test(c.value)) || Object.values(s.v).some((x) => !Number.isFinite(x))) bad++;
    }
  }
  check(`Diodes : ${all.length} préréglages × 2 graphes sans NaN`, bad === 0, bad ? `${bad} échec(s)` : '');
  const ids = DIODE_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Diodes : 9 chapitres, 19 exemples uniques, 13 montages', DIODE_CHAPTERS.length === 9 && new Set(ids).size === 19 && DIODE_CATALOG.length === 13);

  // Chapitre 9 : valeurs annoncées dans le texte de la leçon
  const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
  const sch = solveSeries(DIODES['1N5819'], 5, 4.7);
  const si7 = solveSeries(DIODES['1N4007'], 5, 4.7);
  check('Ch. 9 : 5 V / 4,7 Ω : 1N5819 ≈ 0,45 V · 0,43 W', near(sch.vd, 0.45, 0.01) && near(sch.vd * sch.i, 0.43, 0.01), `${sch.vd.toFixed(3)} V, ${(sch.vd * sch.i).toFixed(3)} W`);
  check('Ch. 9 : 5 V / 4,7 Ω : 1N4007 ≈ 0,92 V · 0,80 W', near(si7.vd, 0.92, 0.01) && near(si7.vd * si7.i, 0.8, 0.01), `${si7.vd.toFixed(3)} V, ${(si7.vd * si7.i).toFixed(3)} W`);
  const leak = (t: number) => Math.abs(solveSeries(DIODES['1N5819'], -30, 1000, t).i);
  check('Ch. 9 : fuite ×2 tous les 10 K (25 → 35 °C)', near(leak(35) / leak(25), 2, 1e-9));
  check('Ch. 9 : −30 V / 1 kΩ à 100 °C ≈ 1,8 mA · 51 mW', near(leak(100), 1.81e-3, 0.02e-3) && near(leak(100) * (30 - 1000 * leak(100)), 0.051, 0.002), `${(leak(100) * 1e3).toFixed(2)} mA`);
  check('Ch. 9 : leakAt(25 °C) = I_R de la fiche', leakAt(DIODES['1N5819'], 25) === DIODES['1N5819'].ir);
  const bSch = simulateRectifier('bridge', 6, 50, 22, 1000e-6, '1N5819');
  const bSi = simulateRectifier('bridge', 6, 50, 22, 1000e-6, '1N4007');
  check('Ch. 9 : pont 6 V crête : Schottky ≈ 4,4 V vs silicium ≈ 3,5 V', near(bSch.vdc, 4.37, 0.05) && near(bSi.vdc, 3.52, 0.05), `${bSch.vdc.toFixed(2)} V vs ${bSi.vdc.toFixed(2)} V`);
}

// Filière Résistances : valeurs annoncées dans les chapitres
{
  const rv = (ch: number, ex: string) => computeResistorSimulation(buildResistorParams(ch, ex)).v;
  const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
  const ohm = rv(1, 'ohm-basic');
  check('Ohm : 9 V / 1 kΩ = 9 mA', near(ohm.I, 9e-3, 1e-9), `${(ohm.I * 1e3).toFixed(3)} mA`);
  const pw = rv(4, 'power-ok');
  check('Puissance : 5 V / 220 Ω ≈ 114 mW, ≈ 64 °C', near(pw.P, 0.1136, 1e-3) && near(pw.tHot, 64, 1), `${(pw.P * 1e3).toFixed(1)} mW, ${pw.tHot.toFixed(1)} °C`);
  const po = rv(4, 'power-overload');
  check('Surcharge : 12 V / 100 Ω = 1,44 W → 3 W', near(po.P, 1.44, 1e-6) && po.advise === 3, `conseil ${po.advise} W`);
  const tl = rv(5, 'code-4band');
  check('Diviseur 2 × 4,7 kΩ ±5 % sous 10 V : 4,75…5,25 V', near(tl.lo, 4.75, 1e-3) && near(tl.hi, 5.25, 1e-3), `${tl.lo.toFixed(3)}…${tl.hi.toFixed(3)} V`);
  const tc = rv(6, 'tempco-carbon');
  check('Carbone 10 kΩ à 85 °C ≈ 9,82 kΩ', near(tc.rT, 9820, 1), `${tc.rT.toFixed(0)} Ω`);
  const cu = rv(6, 'tempco-copper');
  check('Cuivre 100 Ω à 85 °C ≈ 123,6 Ω', near(cu.rT, 123.6, 0.1), `${cu.rT.toFixed(1)} Ω`);
  const pd = rv(7, 'pot-divider');
  check('Pot 10 k à mi-course chargé 10 k → 2,0 V', near(pd.vo, 2.0, 1e-6), `${pd.vo.toFixed(3)} V`);
  const ntc = computeResistorSimulation(buildResistorParams(8, 'ntc-divider'));
  check('CTN 10 k / 10 k à 25 °C → 2,5 V', near(ntc.v.vo, 2.5, 0.01), `${ntc.v.vo.toFixed(3)} V`);
  const ntc50 = computeResistorSimulation({ ...buildResistorParams(8, 'ntc-divider'), tempC: 50 });
  check('CTN à 50 °C → ≈ 3,68 V', near(ntc50.v.vo, 3.68, 0.02), `${ntc50.v.vo.toFixed(3)} V`);
  check('Pt1000 à 100 °C ≈ 1385 Ω', near(pt1000R(100), 1385.1, 0.1));
  check('Code couleur 4,7 kΩ ±5 % : jaune violet rouge or', colorBands(4700, 5).bands.map((b) => b.name.en).join(' ') === 'yellow violet red gold', colorBands(4700, 5).bands.map((b) => b.name.en).join(' '));
  check('E24 : 5 kΩ → 5,1 kΩ', near(nearestE(5000, 'E24'), 5100, 1e-6));

  let bad = 0;
  const all = [
    createDefaultResistorParams(),
    ...RESISTOR_CHAPTERS.flatMap((c) => c.examples.map((e) => buildResistorParams(c.id, e.id))),
    ...RESISTOR_CATALOG.map((c) => buildResistorCatalogParams(c.id)),
  ];
  for (const q of all) {
    for (const plotMode of ['default', 'alt'] as const) {
      const s = computeResistorSimulation({ ...q, plotMode });
      const finite = s.plot.traces.every((t) => t.points.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
      if (!finite || s.cards.some((c) => /NaN|undefined|Infinity/.test(c.value)) || Object.values(s.v).some((x) => !Number.isFinite(x))) bad++;
    }
  }
  check(`Résistances : ${all.length} préréglages × 2 graphes sans NaN`, bad === 0, bad ? `${bad} échec(s)` : '');
  const ids = RESISTOR_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Résistances : 8 chapitres, 18 exemples uniques, 12 montages', RESISTOR_CHAPTERS.length === 8 && ids.length === 18 && new Set(ids).size === 18 && RESISTOR_CATALOG.length === 12);
}

// Filière Thyristors : valeurs annoncées dans les chapitres
{
  const tv = (ch: number, ex: string, o = {}) => computeThyristorSimulation({ ...buildThyristorParams(ch, ex), ...o }).v;
  const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
  const latch = tv(1, 'scr-latch', { latched: true });
  check('SCR 12 V / 60 Ω accroché : I_A = 183 mA', near(latch.ia, 0.1833, 5e-4) && latch.on === 1, `${(latch.ia * 1e3).toFixed(1)} mA`);
  check('SCR 1,5 kΩ : impulsion sans accrochage (7,3 mA < I_L)', !scrCanLatch(buildThyristorParams(1, 'scr-holding')) && scrCanLatch({ ...buildThyristorParams(1, 'scr-holding'), loadOhm: 1000 }));
  check('SCR accroché à 1,8 kΩ : blocage (< I_H)', tv(1, 'scr-latch', { latched: true, loadOhm: 1800 }).on === 0);
  check('Caractéristique SCR : I_G = 1 mA → V_BO ≈ 350 V', near(tv(2, 'iv-scr-gate').vbo, 350, 1));
  const ac90 = tv(3, 'scr-ac-90');
  check('SCR secteur α = 90° : V_moy 51,8 V, P 250 W', near(ac90.vAvg, 51.77, 0.05) && near(ac90.P, 250, 1), `${ac90.vAvg.toFixed(2)} V · ${ac90.P.toFixed(1)} W`);
  check('SCR secteur α = 0 : 500 W', near(tv(3, 'scr-ac-0').P, 500, 1));
  const di = tv(4, 'diac-relax');
  check('DB3 60 V / 100 k / 100 n : T 1,64 ms, W 14,8 µJ', near(di.T, 1.643e-3, 5e-6) && near(di.W, 14.75e-6, 0.1e-6), `${(di.T * 1e3).toFixed(3)} ms`);
  const si = tv(4, 'sidac-relax');
  check('K1200 200 V / 100 k / 1 µ : T 90,6 ms, W 7,2 mJ', near(si.T, 90.6e-3, 0.3e-3) && near(si.W, 7.2e-3, 0.05e-3), `${(si.T * 1e3).toFixed(1)} ms`);
  check('TRIAC Q1 10 mA amorcé, Q4 10 mA non', tv(5, 'triac-q1').fires === 1 && tv(5, 'triac-q4').fires === 0 && tv(5, 'triac-q4', { ig: 30e-3 }).fires === 1);
  const dm = tv(6, 'dimmer-mid');
  check('Variateur 100 k / 100 n : α ≈ 91,3°, P ≈ 29 W', near(dm.alpha, 91.27, 0.1) && near(dm.P, 29.15, 0.2), `${dm.alpha.toFixed(2)}° · ${dm.P.toFixed(2)} W`);
  check('Variateur 220 k : α ≈ 125°, 9,3 W', near(tv(6, 'dimmer-low').alpha, 125.2, 0.2) && near(tv(6, 'dimmer-low').P, 9.29, 0.1));
  check('Variateur 330 k : jamais amorcé', dimmerAlpha(330e3, 100e-9, 230).alpha === null && dimmerAlpha(10e3, 100e-9, 230).alpha !== null);
  const ph = tv(7, 'phase-half');
  check('Gradateur 2 kW α = 90° : 1000 W, FP 0,707, 6,15 A', near(ph.P, 1000, 2) && near(ph.pf, 0.707, 0.002) && near(ph.iRms, 6.15, 0.01));
  check('Gradateur α = 60° : 80,4 %', near(phaseFrac(Math.PI / 3), 0.8045, 1e-3) && near(tv(7, 'phase-60').P, 1609, 3));
  const mn = tv(8, 'motor-nosnub');
  const ms = tv(8, 'motor-snub');
  check('Moteur 20 Ω / 0,1 H α 90° : φ 57,5°, β 231°, V_s 253 V', near(mn.phi, 57.5, 0.1) && near(mn.beta, 231.1, 0.3) && near(mn.vStep, 253, 1.5));
  check('Commutation : 113 V/µs sans snubber, 2,3 V/µs avec', near(mn.dv / 1e6, 113, 3) && near(ms.dv / 1e6, 2.32, 0.1) && mn.ok === 0 && ms.ok === 1, `${(mn.dv / 1e6).toFixed(1)} / ${(ms.dv / 1e6).toFixed(2)} V/µs`);
  check('Snubber 100 nF : fuite ≈ 7,2 mA', near(ms.leak, 7.2e-3, 0.1e-3));
  check('α = 30° < φ : pleine onde', tv(8, 'motor-snub', { alphaDeg: 30 }).full === 1);
  const bu = tv(9, 'burst-heater');
  check('Train d’ondes 3/10 sur 2 kW : 600 W, I_F 11,5 mA', near(bu.P, 600, 1) && near(bu.iF, 11.5e-3, 0.1e-3) && bu.ledOk === 1);
  const o3 = tv(9, 'opto-3v3');
  check('3,3 V / 330 Ω : 6,4 mA, MOC3052 non amorcé, 180 Ω OK', near(o3.iF, 6.36e-3, 0.05e-3) && o3.ledOk === 0 && tv(9, 'opto-3v3', { rLed: 180 }).ledOk === 1);
  const tl = tv(10, 'therm-lamp');
  check('Lampe 60 W sur BT136 : P_T 0,22 W, T_j 38 °C', near(tl.pT, 0.218, 0.005) && near(tl.tj, 38.1, 0.5));
  const th = tv(10, 'therm-heater');
  check('BTA16 2 kW à 40 °C + 5 K/W : P_T 8,54 W, T_j 97 °C, R_sa max 8,25', near(th.pT, 8.54, 0.03) && near(th.tj, 97.2, 0.5) && near(th.rsaMax, 8.25, 0.05), `${th.pT.toFixed(2)} W · ${th.tj.toFixed(1)} °C`);
  check('BT136 sur 2 kW : surcharge', tv(10, 'therm-heater', { part: 'bt136' }).over === 1);

  // ch. 11 : redresseurs commandés (intégration temporelle vs formules de conduction continue)
  const rx = (ex: string, o: Partial<ReturnType<typeof createDefaultThyristorParams>> = {}) => computeThyristorSimulation({ ...buildThyristorParams(11, ex), ...o });
  const h0 = rx('rect-half-rl').v;
  const h1 = rx('rect-half-rl', { freewheel: true }).v;
  check('Simple alternance R-L α 60° : β ≈ 256°, V_d ≈ 38,4 V ; roue libre → 77,7 V continu', near(h0.beta, 256, 1.5) && near(h0.vd, 38.4, 0.5) && h0.cont === 0 && near(h1.vd, 77.66, 0.3) && h1.cont === 1, `β ${h0.beta.toFixed(1)}° · ${h0.vd.toFixed(1)} / ${h1.vd.toFixed(1)} V`);
  const mx = rx('rect-mixed').v;
  check('Pont mixte α 60° : V_d = V̂/π(1+cos α) = 155,3 V, FP ≈ 0,82', near(mx.vd, 155.3, 0.5) && near(mx.vd, mx.vdTh, 0.5) && near(mx.pf, 0.82, 0.02), `${mx.vd.toFixed(1)} V · FP ${mx.pf.toFixed(3)}`);
  const fb = rx('rect-full').v;
  check('Pont complet α 45° : V_d = 2V̂/π cos α = 146,4 V, I_d 14,6 A, FP ≈ 0,9 cos α', near(fb.vd, 146.4, 0.5) && near(fb.iAvg, 14.64, 0.1) && near(fb.pf, 0.9 * Math.cos(Math.PI / 4), 0.02), `${fb.vd.toFixed(1)} V · ${fb.iAvg.toFixed(2)} A · FP ${fb.pf.toFixed(3)}`);
  const iv = rx('rect-inverter');
  check('Onduleur α 120°, E −150 V : V_d −103,5 V, I_d 4,65 A, ≈ 480 W au réseau', near(iv.v.vd, -103.5, 0.5) && near(iv.v.iAvg, 4.65, 0.05) && near(iv.v.pGrid, -478, 10) && iv.v.inverter === 1 && !iv.warning, `${iv.v.vd.toFixed(1)} V · ${iv.v.iAvg.toFixed(2)} A · ${iv.v.pGrid.toFixed(0)} W`);
  check('Onduleur α 160° : avertissement d’échec de commutation', !!rx('rect-inverter', { alphaDeg: 160, emfV: -250 }).warning);
  check('Pont complet L = 0,02 H : conduction discontinue', rx('rect-full', { loadL: 0.02 }).v.cont === 0);
  check('Redresseurs : bilan P_réseau = R·I² + E·I_d (±1 %)', ['rect-half-rl', 'rect-mixed', 'rect-full', 'rect-inverter'].every((e) => {
    const w = rx(e).v;
    return Math.abs(w.pGrid - (w.pR + w.pE)) <= 0.01 * Math.abs(w.pGrid) + 1;
  }));

  let bad = 0;
  const all = [
    createDefaultThyristorParams(),
    ...THYRISTOR_CHAPTERS.flatMap((c) => c.examples.map((e) => buildThyristorParams(c.id, e.id))),
    ...THYRISTOR_CATALOG.map((c) => buildThyristorCatalogParams(c.id)),
  ];
  const variants = (q: ReturnType<typeof createDefaultThyristorParams>) =>
    q.topology === 'iv' ? (['scr', 'triac', 'diac', 'sidac'] as const).map((device) => ({ ...q, device })) : q.topology === 'scr-dc'
      ? [q, { ...q, latched: true }]
      : q.topology === 'rectifier'
      ? (['half', 'mixed', 'full'] as const).flatMap((rectKind) => [false, true].map((freewheel) => ({ ...q, rectKind, freewheel })))
      : [q];
  for (const q0 of all) {
    for (const q of variants(q0)) {
      for (const plotMode of ['default', 'alt'] as const) {
        const s = computeThyristorSimulation({ ...q, plotMode });
        const finite = s.plot.traces.every((t) => t.points.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
        if (!finite || s.cards.some((c) => /NaN|undefined|Infinity/.test(c.value)) || Object.values(s.v).some((x) => Number.isNaN(x))) {
          bad++;
          console.log('   ', q.topology, q.exampleId, plotMode);
        }
      }
    }
  }
  check(`Thyristors : ${all.length} préréglages × variantes × 2 graphes sans NaN`, bad === 0, bad ? `${bad} échec(s)` : '');
  const ids = THYRISTOR_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Thyristors : 11 chapitres, 24 exemples uniques, 12 montages', THYRISTOR_CHAPTERS.length === 11 && ids.length === 24 && new Set(ids).size === 24 && THYRISTOR_CATALOG.length === 12);
  check('Thyristors : tous les montages du catalogue ont un préréglage', THYRISTOR_CATALOG.every((c) => buildThyristorCatalogParams(c.id).exampleId !== ''));
}

// Cas pratique SMPS (flyback RCC) : valeurs annoncées dans les chapitres et robustesse
{
  const sv = (ch: number, ex: string, o: Partial<ReturnType<typeof createDefaultSmpsParams>> = {}) => computeSmpsSimulation({ ...buildSmpsParams(ch, ex), ...o });
  const n = sv(1, 'ov-nominal');
  check('SMPS : nominal 230 V régulé, OUT_2 = 4,99 V, η ≈ 79 %', n.mode === 'regulated' && Math.abs(n.v.v2 - 4.99) < 0.01 && Math.abs(n.v.eta - 0.79) < 0.015, `η = ${(n.v.eta * 100).toFixed(1)} %`);
  check('SMPS : f ≈ 61 kHz, D ≈ 20 %, I_p ≈ 0,255 A, V_CE ≈ 505 V', Math.abs(n.v.f - 61e3) < 1.5e3 && Math.abs(n.v.duty - 0.2) < 0.01 && Math.abs(n.v.ip - 0.255) < 0.005 && Math.abs(n.v.vcePk - 505) < 8);
  check('SMPS : bilan BCM P_in = ½·L_p·I_p²·f', Math.abs(0.5 * SMPS.lp * n.v.ip ** 2 * n.v.f - n.v.pin) / n.v.pin < 1e-6);
  check('SMPS : ripple C2 ≈ I/(2fC) ≈ 11 V', Math.abs(n.v.ripBus - busRipple(n.v.pin / n.v.vbus, 22e-6)) < 0.3 && Math.abs(n.v.ripBus - 11.4) < 0.5);
  check('SMPS : consigne TL431 2,495·(1 + R9/R8)', Math.abs(vOutSet(10e3) - 4.99) < 1e-9 && Math.abs(vOutSet(6.8e3) - 6.164) < 0.01);
  const u = sv(1, 'ov-universal');
  check('SMPS : 110 V → D ≈ 36 %, f ≈ 40 kHz, OUT_2 tenue', u.mode === 'regulated' && Math.abs(u.v.duty - 0.356) < 0.01 && Math.abs(u.v.f - 40e3) < 1.5e3 && Math.abs(u.v.v2 - 4.99) < 0.01);
  check('SMPS : 85 V + 2 A → surcharge, OUT_2 s’effondre', sv(1, 'ov-universal', { vac: 85, i2: 2, i1: 0 }).mode === 'overload');
  const dry = sv(2, 'bus-c2-dry');
  check('SMPS : C2 asséché → creux ≈ 126 V, ondulation ≈ 200 V', Math.abs(dry.v.vbusMin - 126) < 6 && Math.abs(dry.v.ripBus - 197) < 8);
  check('SMPS : R3 ouverte → arrêt, rail à la crête', sv(3, 'rcc-no-start').mode === 'off' && sv(3, 'rcc-no-start').v.v2 === 0);
  const ns = sv(3, 'rcc-no-snubber');
  check('SMPS : sans snubber à 230 V → T2 claque (> 700 V), survit à 110 V', ns.mode === 'broken' && ns.v.vcePk > 700 && sv(3, 'rcc-no-snubber', { vac: 110 }).mode === 'regulated');
  const x = sv(4, 'fly-cross');
  check('SMPS : régulation croisée OUT_1 12,3 V / 12,95 V', Math.abs(x.v.v1 - 12.28) < 0.05 && Math.abs(sv(4, 'fly-cross', { i2: 2, i1: 0 }).v.v1 - 12.95) < 0.05);
  check('SMPS : I_s,pk ≈ 2,6 A, ESR 1,5 Ω → ≈ 3,9 V', Math.abs(n.v.isPk2 - 2.62) < 0.05 && Math.abs(sv(4, 'fly-esr').v.ripOut - 3.94) < 0.1);
  check('SMPS : D8 court-circuit → hoquet', sv(4, 'fly-d8').mode === 'hiccup');
  const op = sv(5, 'fb-opto');
  check('SMPS : optocoupleur coupé → OUT_2 ≈ 16 V, OUT_1 ≈ 40 V, V_CE > 700 V', op.mode === 'runaway' && Math.abs(op.v.v2 - 16) < 0.2 && Math.abs(op.v.v1 - 40) < 1 && op.v.vcePk > 700);
  check('SMPS : R8 = 2,2 kΩ à 265 V → V_CE > 700 V, OUT_1 > 25 V', sv(5, 'fb-trim', { r8: 2.2e3, vac: 265 }).v.vcePk > 700 && sv(5, 'fb-trim', { r8: 2.2e3 }).v.v1 > 25);
  const ids = SMPS_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('SMPS : 5 chapitres, 15 exemples uniques, préréglages cohérents', SMPS_CHAPTERS.length === 5 && ids.length === 15 && new Set(ids).size === 15 && SMPS_CHAPTERS.every((c) => c.examples.every((e) => buildSmpsParams(c.id, e.id).exampleId === e.id)));
  let bad = 0;
  const probes = ['ac', 'rect', 'dc', 'sw', 'pri', 'sec', 'out', 'fb'] as const;
  const faults = ['none', 'r3-open', 'c2-dry', 'snubber-open', 'd8-short', 'c7-esr', 'opto-open', 'c5-open'] as const;
  for (const vac of [85, 230, 265])
    for (const i2 of [0.02, 1, 2.2])
      for (const r8 of [2.2e3, 10e3, 22e3])
        for (const fault of faults)
          for (const probe of probes) {
            const s = computeSmpsSimulation(createDefaultSmpsParams({ vac, i2, r8, fault, probe, i1: 0.2 }));
            const finite = s.plot.traces.every((t) => t.points.length > 1 && t.points.every(([a, b]) => Number.isFinite(a) && Number.isFinite(b)));
            if (!finite || s.cards.some((c) => /NaN|undefined|Infinity/.test(c.value)) || Object.values(s.v).some((q) => !Number.isFinite(q))) {
              bad++;
              if (bad < 5) console.log('   ', vac, i2, r8, fault, probe);
            }
          }
  check('SMPS : 1 944 combinaisons secteur × charge × R8 × panne × sonde sans NaN', bad === 0, bad ? `${bad} échec(s)` : '');
}

// Cas pratique SMPS, chapitres 6-10 : topologies isolées à fréquence fixe
{
  const tv = (ch: number, ex: string, o = {}) => computeTopoSimulation({ ...buildTopoParams(ch, ex), ...o });
  const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
  const fly = tv(6, 'fly6-nominal');
  check('Topo flyback : DCM, D ≈ 21 %, I_pk ≈ 1,16 A, V_DS = 525 V, η ≈ 89 %', fly.mode === 'dcm' && near(fly.v.d, 0.214, 0.003) && near(fly.v.ipk, 1.16, 0.01) && near(fly.v.vds, 525, 1) && near(fly.v.eta, 0.894, 0.01));
  check('Topo flyback : bilan DCM P_in = V_in²·D²/(2·L_m·f)', Math.abs((325 ** 2 * fly.v.d ** 2) / (2 * 600e-6 * 100e3) - fly.v.pin) / fly.v.pin < 1e-3);
  const flyL = tv(6, 'fly6-lowline');
  check('Topo flyback : 120 V → CCM D ≈ 45,5 %, 90 V → décrochage 10,75 V', flyL.mode === 'ccm' && near(flyL.v.d, 0.455, 0.003) && tv(6, 'fly6-lowline', { vin: 90 }).mode === 'dropout' && near(tv(6, 'fly6-lowline', { vin: 90 }).v.vout, 10.75, 0.02) && near(vinMinReg('flyback', 8), 100, 0.1));
  check('Topo flyback : sans clamp → 770 V claque à 3 A, survit à 1 A (628 V)', tv(6, 'fly6-clamp').mode === 'broken' && near(tv(6, 'fly6-clamp').v.vds, 770, 3) && tv(6, 'fly6-clamp', { iout: 1 }).mode === 'dcm' && near(tv(6, 'fly6-clamp', { iout: 1 }).v.vds, 628, 2));
  const fwd = tv(7, 'fwd-nominal');
  check('Topo forward : D = 34,6 %, V_DS = 702 V, I_pk ≈ 1,62 A, ΔI_L ≈ 2,5 A, η ≈ 92 %', fwd.mode === 'ccm' && near(fwd.v.d, 0.346, 0.002) && near(fwd.v.vds, 702, 1) && near(fwd.v.ipk, 1.624, 0.01) && near(fwd.v.dil, 2.48, 0.02) && near(fwd.v.eta, 0.919, 0.01));
  check('Topo forward : 200 V → décrochage 10,6 V (V_in,min 225 V), reset ouvert → claquage', tv(7, 'fwd-lowline').mode === 'dropout' && near(tv(7, 'fwd-lowline').v.vout, 10.61, 0.02) && near(vinMinReg('forward', 9), 225, 0.1) && tv(7, 'fwd-reset').mode === 'broken');
  const pp = tv(8, 'pp-nominal');
  check('Topo push-pull : D = 32,6 %, V_DS = 110 V, I_pk ≈ 4,8 A, I_m ≈ 0,39 A', pp.mode === 'ccm' && near(pp.v.d, 0.326, 0.002) && near(pp.v.vds, 110.4, 0.5) && near(pp.v.ipk, 4.83, 0.03) && near(pp.v.im, 0.391, 0.003));
  check('Topo push-pull : 36 V → D 43 %, 30 V → 10,3 V, 72 V → claquage, déséquilibre → I_pk ×3', near(tv(8, 'pp-range').v.d, 0.434, 0.003) && near(tv(8, 'pp-range', { vin: 30 }).v.vout, 10.3, 0.02) && tv(8, 'pp-range', { vin: 72 }).mode === 'broken' && tv(8, 'pp-imbalance').mode === 'saturation' && near(tv(8, 'pp-imbalance').v.ipk, 14.48, 0.05));
  const hb = tv(9, 'hb-nominal');
  check('Topo demi-pont : D = 34,6 %, V_DS = 341 V, ΔI_L ≈ 1,28 A, U ≈ 14,7 %', hb.mode === 'ccm' && near(hb.v.d, 0.346, 0.002) && near(hb.v.vds, 341, 1) && near(hb.v.dil, 1.28, 0.02) && near(hb.v.util, 0.147, 0.003));
  check('Topo demi-pont : 0,5 A → DCM D ≈ 30,6 %, η ≈ 77 % ; temps mort nul → claquage', tv(9, 'hb-light').mode === 'dcm' && near(tv(9, 'hb-light').v.d, 0.306, 0.003) && near(tv(9, 'hb-light').v.eta, 0.767, 0.01) && tv(9, 'hb-shoot').mode === 'broken');
  const fb = tv(10, 'fbr-nominal');
  check('Topo pont complet : 480 W, même I_pk que le demi-pont à 240 W', fb.mode === 'ccm' && near(fb.v.pout, 480, 0.1) && near(fb.v.ipk, hb.v.ipk, 0.01) && near(fb.v.eta, 0.922, 0.01));
  const f250 = tv(10, 'fbr-freq');
  check('Topo pont complet : 250 kHz → ondulation 14 mV, P_sw 22 W, η 89,9 % ; 50 kHz → 72 mV, 93 %', near(f250.v.ripple * 1e3, 14.4, 1) && near(f250.v.losses.sw, 22.4, 0.3) && near(f250.v.eta, 0.899, 0.005) && near(tv(10, 'fbr-freq', { f: 50e3 }).v.ripple * 1e3, 72, 2) && near(tv(10, 'fbr-freq', { f: 50e3 }).v.eta, 0.93, 0.005) && near(fb.v.losses.sw, 9.06, 0.1));
  check('Topo pont complet : diode ouverte → besoin 69 %, V_OUT 7,63 V', tv(10, 'fbr-diode').mode === 'dropout' && near(tv(10, 'fbr-diode').v.dNeed, 0.692, 0.003) && near(tv(10, 'fbr-diode').v.vout, 7.63, 0.02));
  check('Topo : utilisation flyback < forward < push-pull < demi-pont ≈ pont complet', TOPO_ORDER.map((t) => computeTopoSimulation(createDefaultTopoParams(t)).v.util).every((u, i, a) => i === 0 || u >= a[i - 1] - 0.002));
  const tids = TOPO_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Topo : 5 chapitres (6-10), 15 exemples uniques, préréglages cohérents', TOPO_CHAPTERS.length === 5 && TOPO_CHAPTERS.every((c, i) => c.id === 6 + i) && tids.length === 15 && new Set([...tids, ...SMPS_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id))]).size === 30 && TOPO_CHAPTERS.every((c) => c.examples.every((e) => buildTopoParams(c.id, e.id).exampleId === e.id)));
  let badT = 0;
  let nT = 0;
  for (const topo of TOPO_ORDER)
    for (const k of [0, 0.5, 1])
      for (const ki of [0, 0.3, 1])
        for (const f of [20e3, 100e3, 500e3])
          for (const kn of [0, 1])
            for (const fault of ['none', 'clamp-open', 'reset-open', 'imbalance', 'no-deadtime', 'diode-open'] as const)
              for (const probe of ['sw', 'pri', 'sec', 'out'] as const) {
                const d0 = createDefaultTopoParams(topo);
                nT++;
                const p = { ...d0, f, fault, probe };
                const sp = topoSpecs[topo];
                p.vin = sp.vinMin + k * (sp.vinMax - sp.vinMin);
                p.iout = sp.ioutMax * (ki === 0 ? 0.025 : ki);
                p.n = kn === 0 ? sp.nMin : sp.nMax;
                const r = computeTopoSimulation(p);
                const finite = r.plot.traces.every((t) => t.points.length > 1 && t.points.every(([a, b]) => Number.isFinite(a) && Number.isFinite(b)));
                if (!finite || r.cards.some((c) => /NaN|undefined|Infinity/.test(c.value)) || Object.values(r.v).some((q) => typeof q === 'number' && !Number.isFinite(q)) || r.v.vout < 0 || r.v.vout > 12.01) {
                  badT++;
                  if (badT < 5) console.log('   ', topo, p.vin, p.iout, f, p.n, fault, probe, r.mode, r.v.vout);
                }
              }
  check(`Topo : ${nT} combinaisons topologie × V_in × charge × f × n × panne × sonde sans NaN, V_OUT ≤ 12 V`, badT === 0, badT ? `${badT} échec(s)` : '');
}


// ---------------------------------------------------------------- Cas pratique : variateur moteur DC
{
  const hb = (o: Parameters<typeof createDefaultHbParams>[0] = {}) => computeHbSimulation(createDefaultHbParams(o));
  const nom = hb();
  check('Moteur : V_m = D·V_bus (60 % × 24 V = 14,4 V)', Math.abs(nom.v.vm - 14.4) < 1e-9, nom.v.vm.toFixed(3));
  check('Moteur : équilibre électrique V_m = R_t·I + k·ω', Math.abs(nom.v.vm - (hbRt * nom.v.i + hbK.k * nom.v.w)) < 1e-6);
  check('Moteur : équilibre mécanique k·I = T_L + T_f + B·ω', Math.abs(hbK.k * nom.v.i - (0.1 + hbK.tf + hbK.b * nom.v.w)) < 1e-9);
  const rev = hb({ cmd: -0.6 });
  check('Moteur : marche arrière symétrique (même |vitesse|, sens −1)', rev.dir === -1 && Math.abs(rev.v.rpm - nom.v.rpm) < 1e-9);
  check('Moteur : ΔI ∝ 1/f (2 kHz = 10 × 20 kHz)', Math.abs(hb({ f: 2e3 }).v.dil / nom.v.dil - 10) < 1e-9);
  check('Moteur : décroissance rapide à même V_m → ondulation plus forte, D = (1 + c)/2', hb({ decay: 'fast' }).v.dil > nom.v.dil && Math.abs(hb({ decay: 'fast' }).v.d - 0.8) < 1e-9);
  check('Moteur : rapide à D = 50 % ⇒ ondulation maximale', rippleOf('fast', 24, 0, 20e3) >= rippleOf('fast', 24, 0.3, 20e3));
  const st = hb({ load: 1.2, cmd: 0.8 });
  check('Moteur : rotor bloqué limité à 8 A, ω = 0', st.mode === 'limit' && st.v.i === hbK.iLim && st.v.w === 0);
  const nl = hb({ load: 1.2, cmd: 0.8, fault: 'limit-off' });
  check('Moteur : sans limitation, I = V_m / R_t et surchauffe', nl.mode === 'overheat' && Math.abs(nl.v.i - 19.2 / hbRt) < 1e-9);
  check('Moteur : temps mort supprimé ⇒ pont détruit', hb({ fault: 'no-deadtime' }).mode === 'broken');
  check('Moteur : grille Q4 ouverte ⇒ avant mort, arrière OK', hb({ fault: 'gate-open' }).mode === 'nodrive' && hb({ fault: 'gate-open', cmd: -0.6 }).mode === 'run');
  check('Moteur : courant négatif en rapide à vide (10 kHz, 30 %)', hb({ decay: 'fast', load: 0, cmd: 0.3, f: 10e3 }).v.regen && !hb({ load: 0, cmd: 0.3, f: 10e3 }).v.regen);
  check('Moteur : pertes de commutation ∝ f', Math.abs(hb({ f: 50e3 }).v.losses.sw / nom.v.losses.sw - 2.5) < 1e-9);
  const hids = HB_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Moteur : 5 chapitres, 15 exemples uniques, préréglages cohérents', HB_CHAPTERS.length === 5 && new Set(hids).size === 15 && HB_CHAPTERS.every((c) => c.examples.every((e) => buildHbParams(c.id, e.id).exampleId === e.id)));
  let nH = 0;
  let badH = 0;
  for (const vbus of [12, 24, 36])
    for (const cmd of [-1, -0.55, -0.05, 0, 0.003, 0.3, 0.95, 1])
      for (const f of [1e3, 20e3, 50e3])
        for (const load of [0, 0.3, 1.2])
          for (const decay of ['slow', 'fast'] as const)
            for (const fault of ['none', 'no-deadtime', 'limit-off', 'gate-open'] as const)
              for (const probe of ['motor', 'sw', 'shunt', 'gate'] as const) {
                nH++;
                const r = hb({ vbus, cmd, f, load, decay, fault, probe });
                const nums = [r.v.vm, r.v.i, r.v.dil, r.v.rpm, r.v.eta, r.v.tj, ...r.plot.traces.flatMap((t) => t.points.flat())];
                if (nums.some((x) => !Number.isFinite(x)) || r.v.vm > vbus + 1e-9 || r.v.eta > 1 || (fault !== 'limit-off' && r.v.i > hbK.iLim + 1e-9)) badH++;
              }
  check(`Moteur : ${nH} combinaisons sans NaN, V_m ≤ V_bus, η ≤ 1, I ≤ I_lim`, badH === 0, badH ? `${badH} échec(s)` : '');
}


// ---------------------------------------------------------------- Cas pratique : chargeur Li-ion USB
{
  const li = (o: Parameters<typeof createDefaultLiParams>[0] = {}) => computeLiSimulation(createDefaultLiParams(o));
  const lp = (o: Parameters<typeof createDefaultLiParams>[0] = {}) => createDefaultLiParams(o);
  const nom = li();
  check('Li-ion : I_CC = 1200 V / 1,2 kΩ = 1 A en phase CC', nom.st.mode === 'cc' && Math.abs(nom.st.i - 1) < 1e-12);
  check('Li-ion : P_U1 = (V_IN − V_BAT)·I', Math.abs(nom.st.pPass - (nom.st.vin - nom.st.vbat) * nom.st.i) < 1e-12);
  check('Li-ion : OCV monotone de 2,7 à 4,2 V', [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1].every((s, k, a) => k === 0 || ocvOf(s) > ocvOf(a[k - 1])) && ocvOf(0) === 2.7 && ocvOf(1) === 4.2);
  const cv = li({ soc: 0.97 });
  check('Li-ion : en CV, la broche BAT vaut 4,20 V', cv.st.mode === 'cv' && Math.abs(cv.st.vbat - 4.2) < 1e-9 && cv.st.i < cv.icc);
  check('Li-ion : précharge à I_CC/10 sous 2,9 V', li({ soc: 0 }).st.mode === 'pre' && Math.abs(li({ soc: 0 }).st.i - 0.1) < 1e-12);
  check('Li-ion : fin de charge sous C/10, LED STDBY', li({ soc: 0.995 }).st.mode === 'done' && nom.run.end === 'done');
  check('Li-ion : la charge se termine sous 4,20 V aux bornes et dure 1 h 30 à 1 h 45 depuis 30 %', nom.run.vcell.every((v) => v <= 4.2 + 1e-9) && nom.run.duration > 5400 && nom.run.duration < 6300);
  const th = li({ soc: 0.05, vusb: 5.5, tamb: 40 });
  check('Li-ion : régulation thermique à 120 °C', th.st.limit === 'thermal' && Math.abs(th.st.tj - liK.tReg) < 1e-6 && th.st.i < th.icc);
  check('Li-ion : T_j ≤ 120 °C sur toute la charge', [li({ soc: 0 }), th, li({ vusb: 5.5, soc: 0 })].every((r) => r.run.tj.every((x) => x <= liK.tReg + 1e-6)));
  check('Li-ion : charge suspendue hors 0–45 °C', li({ tamb: -5 }).st.i === 0 && li({ tamb: 48 }).st.i === 0 && li({ tamb: 0 }).st.i > 0);
  const cab = li({ fault: 'cable' });
  check('Li-ion : câble 1 Ω ⇒ chute de tension, courant < consigne', cab.st.limit === 'dropout' && cab.st.i < 1 && cab.st.vin < 4.2);
  const pr = li({ fault: 'path-r' });
  check('Li-ion : résistance série ⇒ CV précoce, charge incomplète', pr.st.mode === 'cv' && pr.st.vcell < 3.8 && pr.run.socEnd < 0.97);
  const ovp = li({ fault: 'cv-high', soc: 0.9 });
  check('Li-ion : CV à 4,35 V ⇒ coupure DW01A à 4,30 V', ovp.run.end === 'ovp' && ovp.run.vcell.every((v) => v <= liK.ovp + 1e-9));
  check('Li-ion : 2,4 kΩ ⇒ 500 mA, charge plus longue', Math.abs(li({ rprog: 2400 }).st.i - 0.5) < 1e-12 && li({ rprog: 2400 }).run.duration > nom.run.duration);
  const lids = LI_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Li-ion : 5 chapitres, 15 exemples uniques, préréglages cohérents', LI_CHAPTERS.length === 5 && new Set(lids).size === 15 && LI_CHAPTERS.every((c) => c.examples.every((e) => buildLiParams(c.id, e.id).exampleId === e.id)));
  let nL = 0;
  let badL = 0;
  for (const vusb of [4.5, 5, 5.5])
    for (const rprog of [1200, 2400, 12000])
      for (const cap of [300, 2000, 3500])
        for (const soc of [0, 0.01, 0.3, 0.92, 0.999, 1])
          for (const tamb of [-10, 0, 25, 45, 50])
            for (const fault of ['none', 'cable', 'path-r', 'cv-high'] as const) {
              nL++;
              const p = lp({ vusb, rprog, cap, soc, tamb, fault, probe: (['curve', 'pass', 'input', 'cell'] as const)[nL % 4] });
              const s = liState(p, soc);
              const r = computeLiSimulation(p);
              const nums = [s.i, s.vbat, s.vin, s.pPass, s.tj, r.run.duration, ...r.plot.traces.flatMap((t) => t.points.flat())];
              if (nums.some((x) => !Number.isFinite(x)) || s.i < 0 || s.i > 1200 / rprog + 1e-9 || s.vin < s.vbat - 1e-9 || s.tj > liK.tReg + 1e-6) badL++;
            }
  check(`Li-ion : ${nL} combinaisons sans NaN, 0 ≤ I ≤ I_CC, V_IN ≥ V_BAT, T_j ≤ 120 °C`, badL === 0, badL ? `${badL} échec(s)` : '');
}

{
  const ab = (o: Parameters<typeof createDefaultAbParams>[0] = {}) => computeAbSimulation(createDefaultAbParams(o));
  const nom = ab();
  check('Classe AB : gain en boucle fermée G = 23 (V_pk = 23 × 0,3 V à 0,5 % près)', nom.mode === 'ok' && Math.abs(nom.v.vpk / (23 * 0.3) - 1) < 0.005);
  check('Classe AB : P_out = V_pk² / 2R_L (sinusoïde non écrêtée)', Math.abs(nom.v.pout - nom.v.harm[0] ** 2 / 16) / nom.v.pout < 0.01);
  check('Classe AB : P_in = P_out + P_d, η < π/4 sans écrêtage', Math.abs(nom.v.pin - nom.v.pout - nom.v.pdis) < 1e-9 && ab({ vin: 0.74 }).v.eta < Math.PI / 4);
  check('Classe AB : V_bias(I_q) et I_q(V_bias) sont réciproques', [0.001, 0.02, 0.05, 0.15].every((i) => Math.abs(iqOf(vbiasFor(i), 0) / i - 1) < 1e-6));
  check('Classe AB : gain de boucle 30 à 1 kHz, 1,5 à 20 kHz, plafonné', loopGain(1000) === 30 && Math.abs(loopGain(20000) - 1.5) < 1e-12 && loopGain(20) === abK.tMax);
  const b1 = ab({ iq: 0.001, vin: 0.05 });
  check('Classe AB : sans polarisation à bas niveau ⇒ distorsion de croisement (THD > 0,1 %)', b1.mode === 'xover' && b1.v.thd > 0.001 && b1.v.thd > 20 * ab({ vin: 0.05 }).v.thd);
  check('Classe AB : la THD baisse quand I_q augmente', ab({ iq: 0.001 }).v.thd > ab({ iq: 0.02 }).v.thd && ab({ iq: 0.02 }).v.thd > nom.v.thd && nom.v.thd > ab({ iq: 0.15 }).v.thd);
  check('Classe AB : la dissipation de repos croît avec I_q', ab({ vin: 0, iq: 0.02 }).v.pdis < ab({ vin: 0 }).v.pdis && ab({ vin: 0 }).v.pdis < ab({ vin: 0, iq: 0.15 }).v.pdis);
  const cl = ab({ vin: 1.2 });
  check('Classe AB : écrêtage ⇒ V_pk = V_clip < V_CC, THD > 10 %, rangs pairs nuls', cl.mode === 'clip' && Math.abs(cl.v.vpk - cl.v.vclip) < 0.02 && cl.v.vclip < 20 && cl.v.thd > 0.1 && cl.v.harm[1] < 1e-6 * cl.v.harm[0]);
  check('Classe AB : 4 Ω ⇒ courant crête double et T_j plus haute qu’en 8 Ω', Math.abs(ab({ vin: 0.7, rl: 4 }).v.ipk / ab({ vin: 0.7 }).v.ipk - 2) < 0.01 && ab({ vin: 0.7, rl: 4 }).v.tj > ab({ vin: 0.7 }).v.tj);
  check('Classe AB : la boucle réduit la distorsion (classe B : 20 kHz ≫ 1 kHz ≫ 100 Hz)', ab({ iq: 0.001, f: 20000 }).v.thd > 5 * ab({ iq: 0.001 }).v.thd && ab({ iq: 0.001 }).v.thd > 5 * ab({ iq: 0.001, f: 100 }).v.thd);
  check('Classe AB : multiplicateur en court-circuit ⇒ V_bias = 0, I_q ≈ 0, croisement', ab({ fault: 'bias-short' }).v.vbias === 0 && ab({ fault: 'bias-short' }).v.iq < 1e-6 && ab({ fault: 'bias-short' }).mode === 'xover');
  check('Classe AB : multiplicateur hors radiateur ⇒ emballement thermique', ab({ fault: 'thermal' }).mode === 'runaway' && ab({ fault: 'thermal', iq: 0.1 }).mode === 'runaway' && nom.v.tj < abK.tjMax);
  const qs = ab({ fault: 'q-short' });
  check('Classe AB : Q1 claqué ⇒ V_CC·R_L/(R_L + R_E) continus sur le haut-parleur', qs.mode === 'dc' && Math.abs(qs.wave.vo[0] - (20 * 8) / 8.22) < 1e-9 && qs.wave.vo.every((x) => x === qs.wave.vo[0]));
  const aids = AB_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Classe AB : 5 chapitres, 15 exemples uniques, préréglages cohérents', AB_CHAPTERS.length === 5 && new Set(aids).size === 15 && AB_CHAPTERS.every((c) => c.examples.every((e) => buildAbParams(c.id, e.id).exampleId === e.id)));
  let nA = 0;
  let badA = 0;
  for (const vcc of [12, 20, 35])
    for (const vin of [0, 0.3, 1.5])
      for (const f of [20, 1000, 20000])
        for (const rl of [4, 16])
          for (const iq of [0.001, 0.05, 0.2])
            for (const fault of ['none', 'bias-short', 'thermal', 'q-short'] as const) {
              nA++;
              const r = computeAbSimulation(createDefaultAbParams({ vcc, vin, f, rl, iq, fault, probe: (['out', 'currents', 'error', 'spectrum'] as const)[nA % 4] }));
              const v = r.v;
              const nums = [v.vpk, v.pout, v.pin, v.pdis, v.thd, v.iq, v.tj, ...r.plot.traces.flatMap((t) => t.points.flat())];
              const okNum = r.mode === 'runaway' ? nums.every((x) => !Number.isNaN(x)) : nums.every((x) => Number.isFinite(x));
              const okPhys = r.mode === 'dc' || (v.vpk <= v.vclip + 1e-6 && v.vclip < vcc && v.pout <= v.pin + 1e-9 && v.eta < 1 && v.thd >= 0 && r.wave.ic1.every((x) => x >= 0) && r.wave.ic2.every((x) => x >= 0));
              if (!okNum || !okPhys) badA++;
            }
  check(`Classe AB : ${nA} combinaisons sans NaN, V_pk ≤ V_clip < V_CC, P_out ≤ P_in, courants ≥ 0`, badA === 0, badA ? `${badA} échec(s)` : '');
}

{
  const dm = (o: Parameters<typeof createDefaultDmParams>[0] = {}) => computeDmSimulation(createDefaultDmParams(o));
  const deg = (a: number | null) => (a === null ? NaN : (a * 180) / Math.PI);
  const frac = (a: number) => 1 - a / Math.PI + Math.sin(2 * a) / (2 * Math.PI);
  const half = dm({ pot: 0.5 });
  check('Gradateur : lampe, P/P_max = 1 − α/π + sin 2α/2π (à 2 % près)', half.mode === 'dim' && half.v.alpha !== null && Math.abs(half.v.p / half.v.pFull - frac(half.v.alpha)) < 0.02);
  check('Gradateur : alternances symétriques (|α+ − α−| < 1°)', half.v.alphaNeg !== null && Math.abs(deg(half.v.alpha) - deg(half.v.alphaNeg)) < 1);
  check('Gradateur : α croît avec le potentiomètre, 18° → 167° en RC double', [0, 0.25, 0.5, 0.75, 1].every((x, i, a) => i === 0 || deg(dm({ pot: x }).v.alpha) > deg(dm({ pot: a[i - 1] }).v.alpha)) && Math.abs(deg(dm({ pot: 0 }).v.alpha) - 18) < 2 && Math.abs(deg(dm({ pot: 1 }).v.alpha) - 167) < 2);
  check('Gradateur : RC simple limité (α max < 100°, P > 40 %)', deg(dm({ pot: 1, net: 'single' }).v.alpha) < 100 && dm({ pot: 1, net: 'single' }).v.p > 0.4 * 500);
  check('Gradateur : PF = P/(V·I) < 1 sur lampe découpée, ≈ 1 en pleine onde', half.v.pf < 0.75 && dm({ pot: 0 }).v.pf > 0.98);
  check('Gradateur : harmoniques impaires, H3 ≈ 53 % à α ≈ 90°', Math.abs(half.v.harm[1] / half.v.harm[0] - 0.53) < 0.04);
  const fan = dm({ load: 'fan', power: 60, pot: 0.4 });
  const rl = loadRL(createDefaultDmParams({ load: 'fan', power: 60 }));
  check('Gradateur : ventilateur cos φ 0,7 ⇒ φ = 45,6°, P_max = 60 W', Math.abs((rl.phi * 180) / Math.PI - 45.57) < 0.05 && Math.abs(fan.v.pFull - 60) < 1e-6);
  check('Gradateur : charge inductive ⇒ extinction β > 180°', fan.mode === 'dim' && fan.v.beta !== null && deg(fan.v.beta) > 180 && deg(fan.v.beta) < 180 + 46);
  check('Gradateur : snubber ⇒ dV/dt < (dV/dt)c ; sans snubber ⇒ réamorçage', fan.v.dvdt < dmK.dvdtCom && dm({ load: 'fan', power: 60, pot: 0.4, fault: 'snub-open' }).mode === 'refire');
  check('Gradateur : snubber coupé sans effet sur une lampe', Math.abs(dm({ pot: 0.4, fault: 'snub-open' }).v.p - dm({ pot: 0.4 }).v.p) < 1e-6);
  check('Gradateur : triac en court-circuit ⇒ pleine puissance quel que soit P1', dm({ pot: 1, fault: 'triac-short' }).mode === 'short' && Math.abs(dm({ pot: 1, fault: 'triac-short' }).v.p - 500) < 1);
  check('Gradateur : C1 desséché ⇒ α max réduit, lampe ≥ 60 %', deg(dm({ pot: 1, fault: 'c-dry' }).v.alpha) < 85 && dm({ pot: 1, fault: 'c-dry' }).v.p > 0.59 * 500);
  check('Gradateur : 1 kW pleine onde ⇒ P_T ≈ 3,7 W, T_j ≈ 53 °C', Math.abs(dm({ power: 1000, pot: 0 }).v.pTriac - 3.7) < 0.1 && Math.abs(dm({ power: 1000, pot: 0 }).v.tj - 53) < 1.5);
  const dids = DM_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Gradateur : 5 chapitres, 15 exemples uniques, préréglages cohérents', DM_CHAPTERS.length === 5 && new Set(dids).size === 15 && DM_CHAPTERS.every((c) => c.examples.every((e) => buildDmParams(c.id, e.id).exampleId === e.id)));
  let nD = 0;
  let badD = 0;
  for (const vrms of [110, 230])
    for (const pot of [0, 0.3, 0.7, 1])
      for (const load of ['lamp', 'fan'] as const)
        for (const power of [25, 300, 1000])
          for (const net of ['single', 'double'] as const)
            for (const fault of ['none', 'triac-short', 'c-dry', 'snub-open'] as const) {
              nD++;
              const r = computeDmSimulation(createDefaultDmParams({ vrms, pot, load, power, net, fault, probe: (['load', 'triac', 'trigger', 'spectrum'] as const)[nD % 4] }));
              const v = r.v;
              const nums = [v.p, v.iRms, v.vLoadRms, v.pf, v.pTriac, v.tj, v.thdI, ...r.plot.traces.flatMap((t) => t.points.flat())];
              if (nums.some((x) => !Number.isFinite(x)) || v.p < 0 || v.p > v.pFull * (load === 'fan' ? 1.15 : 1.0001) || v.pf > 1.0001 || v.vLoadRms > vrms * 1.0001) badD++;
            }
  check(`Gradateur : ${nD} combinaisons sans NaN, 0 ≤ P ≤ P_max (lampe ; +15 % transitoire R-L), PF ≤ 1, V_charge ≤ V_secteur`, badD === 0, badD ? `${badD} échec(s)` : '');
}

{
  const inv = (o: Parameters<typeof createDefaultInvParams>[0] = {}) => computeInvSimulation(createDefaultInvParams(o));
  const base = inv();
  const v0 = base.v;
  check('Onduleur : bus régulé à 360 V, D = 360 / (0,97·2n·V_bornes)', base.mode === 'ok' && Math.abs(v0.vBus - 360) < 1e-6 && Math.abs(v0.d - 360 / (0.97 * 2 * invK.nTr * v0.vbatEff)) < 1e-9);
  check('Onduleur : sortie 230 V efficaces, distorsion < 1 % à 20 kHz', Math.abs(v0.vOut - 230) < 0.5 && v0.thd < 0.01);
  const pTr = (v0.pOut + v0.pHb + invK.rL * v0.iOut ** 2) * (1 / invK.etaTr - 1);
  check('Onduleur : bilan V_bornes·I_bat = P_out + pertes (à 0,5 % près)', Math.abs(v0.vbatEff * v0.iIn - (v0.pOut + v0.pHb + invK.rL * v0.iOut ** 2 + pTr + invK.pAux + v0.pPp + v0.pClamp)) / (v0.vbatEff * v0.iIn) < 0.005);
  check('Onduleur : point fixe convergé (P_in = V_bat·I_bat)', Math.abs(v0.pIn - 12.6 * v0.iIn) / v0.pIn < 1e-3);
  check('Onduleur : rendement 86…92 % entre 100 et 400 W', [100, 200, 300, 400].every((w) => inv({ pload: w }).v.eta > 0.86 && inv({ pload: w }).v.eta < 0.92));
  check('Onduleur : le résidu de découpage baisse quand f_sw monte', inv({ fsw: 10e3 }).v.ripple > 2 * v0.ripple && inv({ fsw: 10e3 }).v.thd > v0.thd);
  const sA = (r: ReturnType<typeof inv>) => r.v.fets.filter((f) => f.side === 'A');
  const two = inv({ pload: 300 });
  const [fa, fb] = sA(two);
  check('Onduleur : partage selon les conductances (I_1/I_2 = R_2/R_1, Σ = 100 %)', Math.abs(fa.iOn / fb.iOn - fb.rds / fa.rds) < 1e-9 && Math.abs(fa.share + fb.share - 1) < 1e-12 && fa.iOn > fb.iOn);
  const one = inv({ pload: 300, npar: 1 });
  const three = inv({ pload: 300, npar: 3 });
  check('Onduleur : pertes push-pull 1 > 2 > 3 MOSFET, gain décroissant', one.v.pPp > two.v.pPp && two.v.pPp > three.v.pPp && one.v.pPp - two.v.pPp > 2 * (two.v.pPp - three.v.pPp));
  check('Onduleur : R_DS(on) croît avec T_j (contre-réaction thermique)', sA(one)[0].rds > invK.rds25Pp[0] && sA(inv({ pload: 450, npar: 1 }))[0].rds > sA(one)[0].rds);
  const go = inv({ pload: 300, fault: 'fet-open' });
  check('Onduleur : grille coupée ⇒ Q1A porte tout I_on, pertes ×3 au moins, sortie intacte', go.mode === 'ok' && sA(go)[1].iOn === 0 && Math.abs(sA(go)[0].iOn - go.v.iOn) < 1e-9 && sA(go)[0].p > 3 * fa.p && Math.abs(go.v.vOut - 230) < 0.5);
  check('Onduleur : grille coupée avec 1 seul MOSFET ⇒ arrêt', inv({ pload: 300, npar: 1, fault: 'fet-open' }).mode === 'overload');
  const nc = inv({ pload: 300, fault: 'no-clamp' });
  check('Onduleur : sans pince ⇒ V_DS = 69 V > 55 V, avalanche dans les MOSFET, P_clamp = 0', nc.v.vdsPk === invK.vBr && nc.v.vdsPk > 55 && nc.v.pClamp === 0 && nc.v.fets.every((f) => f.pAval > 0) && two.v.vdsPk === invK.vClamp);
  const st0 = inv({ pload: 100, fault: 'shoot-through' });
  check('Onduleur : temps mort nul ⇒ P_st = ½·V_bus·I_pk·t_st·4f_sw indépendant de la charge, coupure thermique', Math.abs(st0.v.pSt - 0.5 * 360 * invK.iSt * invK.tSt * 4 * 20e3) < 1e-9 && Math.abs(inv({ pload: 300, fault: 'shoot-through' }).v.pSt - st0.v.pSt) < 1e-9 && st0.mode === 'overheat');
  check('Onduleur : LVC à 11,2 V / 300 W, surcharge au-delà de 45 A, 0,5 A à vide', inv({ vbat: 11.2, pload: 300 }).mode === 'lvc' && inv({ pload: 450 }).mode === 'overload' && inv({ pload: 440 }).mode === 'ok' && inv({ pload: 0 }).mode === 'idle' && inv({ pload: 0 }).v.iIn < 0.6);
  const iids = INV_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Onduleur : 5 chapitres, 15 exemples uniques, préréglages cohérents', INV_CHAPTERS.length === 5 && new Set(iids).size === 15 && INV_CHAPTERS.every((c) => c.examples.every((e) => buildInvParams(c.id, e.id).exampleId === e.id)));
  let nI = 0;
  let badI = 0;
  for (const vbat of [10, 11.5, 12.6, 15])
    for (const pload of [0, 100, 300, 500])
      for (const fsw of [10e3, 40e3])
        for (const npar of [1, 2, 3])
          for (const fault of ['none', 'fet-open', 'no-clamp', 'shoot-through'] as const) {
            nI++;
            const r = inv({ vbat, pload, fsw, npar, fault, probe: (['output', 'spwm', 'pushpull', 'share'] as const)[nI % 4] });
            const v = r.v;
            const nums = [v.vOut, v.pOut, v.iIn, v.pIn, v.eta, v.thd, v.tjHb, ...v.fets.flatMap((f) => [f.iOn, f.p, f.tj, f.share]), ...r.plot.traces.flatMap((t) => t.points.flat())];
            const sh = (['A', 'B'] as const).map((s) => v.fets.filter((f) => f.side === s && f.on).reduce((a, f) => a + f.share, 0));
            const okPhys = v.pOut <= v.vbatEff * v.iIn + 1e-9 && v.eta < 1 && v.fets.every((f) => f.tj >= invK.tAmb - 1e-9) && sh.every((x) => x === 0 || Math.abs(x - 1) < 1e-9);
            if (!nums.every((x) => Number.isFinite(x)) || !okPhys) badI++;
          }
  check(`Onduleur : ${nI} combinaisons sans NaN, P_out ≤ P_in, partage = 100 %, T_j ≥ T_amb`, badI === 0, badI ? `${badI} échec(s)` : '');
}

// ------------------------------------------------------------------ cas pratique : variateur BLDC
{
  const bl = (o: Parameters<typeof createDefaultBlParams>[0] = {}) => computeBlSimulation(createDefaultBlParams(o));
  const codes = Array.from({ length: 6 }, (_, k) => hallCode(hallOf(60 + 60 * k)));
  const gray = codes.every((c, k) => { const x = c ^ codes[(k + 1) % 6]; return x === 1 || x === 2 || x === 4; });
  check('BLDC : six codes Hall distincts (ni 000 ni 111), code de Gray, six pas distincts', new Set(codes).size === 6 && !codes.includes(0) && !codes.includes(7) && gray && new Set(BL_STEPS.map((x) => x.join())).size === 6);
  const nl = bl({ duty: 1, load: 0 });
  const w0 = 24 / blK.ke;
  check('BLDC : à vide D = 1, ω < V/K_e et I ≈ frottement/K_t', nl.mode === 'run' && nl.v.omega < w0 && nl.v.omega > 0.95 * w0 && Math.abs(nl.v.iPh - (blK.tf0 + blK.bVisc * nl.v.omega) / blK.ke) / nl.v.iPh < 0.1, `${nl.v.rpm.toFixed(0)} tr/min, ${nl.v.iPh.toFixed(2)} A`);
  const b0 = bl();
  const tl = 0.3 + blK.tf0 + blK.bVisc * b0.v.omega;
  check('BLDC : couple moyen = charge + frottements (±2 %), I ≈ T/K_t (±5 %)', Math.abs(b0.v.torque - tl) / tl < 0.02 && Math.abs(b0.v.iPh - tl / blK.ke) / b0.v.iPh < 0.05, `${b0.v.torque.toFixed(3)} / ${tl.toFixed(3)} N·m`);
  const sp = [0.3, 0.5, 0.8, 1].map((d) => bl({ duty: d }).v.omega);
  const dcModel = (b0.v.dEff * 24 - 2 * (blK.rPh + blK.rds) * b0.v.iPh) / blK.ke;
  check('BLDC : vitesse croissante avec D, sous le modèle continu', sp.every((x, j) => j === 0 || x > sp[j - 1]) && b0.v.omega < dcModel);
  const rip = [8e3, 20e3, 32e3].map((f) => { const r = bl({ fsw: f }); return r.v.dI / ((24 * 0.8 * 0.2) / (2 * blK.lPh * f)); });
  check('BLDC : ΔI = V·D(1−D)/(2L·f_sw) à ±10 % (8, 20, 32 kHz)', rip.every((x) => Math.abs(x - 1) < 0.1), rip.map((x) => x.toFixed(3)).join(' / '));
  check('BLDC : I_C = I·√(D(1−D)), P_C = I_C²·ESR', Math.abs(b0.v.iCapRms - b0.v.iPh * 0.4) < 1e-9 && Math.abs(b0.v.pCap - b0.v.iCapRms ** 2 * blK.esrOk) < 1e-12);
  const st = bl({ duty: 1, load: 1.4 });
  check('BLDC : rotor bloqué ⇒ limitation à 20 A, T = K_t·I_lim, P_Cu ≈ 2R·I²', st.mode === 'stall' && Math.abs(st.v.iPh - blK.iLim) < 0.1 && Math.abs(st.v.torque - blK.ke * blK.iLim) < 0.01 && Math.abs(st.v.pCu - 2 * blK.rPh * st.v.iPh ** 2) < 1, `D = ${st.v.dEff.toFixed(3)}`);
  const hf = bl({ fault: 'hall-fail' });
  const es = bl({ fault: 'cap-esr' });
  check('BLDC : pannes : Hall ⇒ ondulation > 200 % et rendement en baisse ; court-circuit ⇒ déclenchement ; ESR ⇒ ΔV_bus ×10 et > 105 °C', hf.v.ripple > 2 && hf.v.eta < b0.v.eta - 0.1 && hf.v.iPhPk > b0.v.iPhPk * 2 && bl({ fault: 'fet-short' }).mode === 'trip' && es.v.dVbus > 10 * b0.v.dVbus && es.v.tCap > blK.capMax && bl({ duty: 0 }).mode === 'idle');
  const bids = BL_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('BLDC : 5 chapitres, 15 exemples uniques, préréglages cohérents', BL_CHAPTERS.length === 5 && new Set(bids).size === 15 && BL_CHAPTERS.every((c) => c.examples.every((e) => buildBlParams(c.id, e.id).exampleId === e.id)));
  let nB = 0;
  let badB = 0;
  for (const vbat of [18, 24, 30])
    for (const duty of [0, 0.3, 0.7, 1])
      for (const load of [0, 0.6, 1.5])
        for (const fault of ['none', 'hall-fail', 'fet-short', 'cap-esr'] as const) {
          nB++;
          const r = bl({ vbat, duty, load, fault, fsw: nB % 2 ? 8e3 : 32e3, probe: (['currents', 'emf', 'hall', 'pwm'] as const)[nB % 4] });
          const v = r.v;
          const nums = [...Object.values(v), ...r.plot.traces.flatMap((t) => t.points.flat())];
          const okPhys = v.pIn + 1e-9 >= v.omega * load && v.eta < 1 && v.tj >= blK.tAmb - 1e-9 && v.iPh <= blK.iLim + 0.2;
          if (!nums.every((x) => Number.isFinite(x)) || !okPhys) badB++;
        }
  check(`BLDC : ${nB} combinaisons sans NaN, P_in ≥ P_utile, I ≤ I_lim`, badB === 0, badB ? `${badB} échec(s)` : '');
}

// ------------------------------------------------------------------ cas pratique : chargeur solaire MPPT
{
  const mp = (o: Partial<Parameters<typeof createDefaultMpParams>[0]> = {}) => computeMpSimulation(createDefaultMpParams(o));
  const b = mp();
  const pk = Math.max(...b.wave.curve.map((q) => q.p));
  check('MPPT : MPP 200 W à 1000 W/m² (P_mp = V_mp·I_mp, maximum de la courbe), V_oc 44 V', Math.abs(b.v.pmp - b.v.vmp * b.v.imp) < 0.5 && Math.abs(b.v.pmp - pk) / pk < 0.01 && Math.abs(b.v.voc - 44) < 0.5 && b.v.pmp > 190 && b.v.pmp < 200, `${b.v.pmp.toFixed(1)} W à ${b.v.vmp.toFixed(1)} V`);
  check('MPPT : P&O suit à > 99 %, η convertisseur 95–98 %, bilan P_pv = P_out + pertes', b.mode === 'mppt' && b.v.track > 0.99 && b.v.eta > 0.95 && b.v.eta < 0.98 && Math.abs(b.v.ppv - b.v.pOut - b.v.pLoss) < 0.05, `η ${(b.v.eta * 100).toFixed(1)} %`);
  check('MPPT : D ≈ V_bat/V_pv et ΔI = V_bat(1−D)/(L·f)', Math.abs(b.v.d - b.v.vTerm / b.v.vpv) < 0.02 && Math.abs(b.v.dI - (b.v.vTerm * (1 - b.v.d)) / (mpK.L * mpK.fsw)) < 1e-9, `D ${b.v.d.toFixed(3)}`);
  const pw = mp({ algo: 'pwm' });
  check('MPPT : régulateur PWM ⇒ V_pv ≈ V_bat, gain MPPT > 2×', pw.v.vpv < 14 && b.v.pOut > 2 * pw.v.pOut, `${pw.v.pOut.toFixed(1)} vs ${b.v.pOut.toFixed(1)} W`);
  const hot = mp({ tc: 60 });
  const cold = mp({ tc: 0 });
  check('MPPT : V_oc −0,33 %/°C (chaud < 25 °C < froid)', hot.v.voc < b.v.voc && cold.v.voc > b.v.voc && Math.abs(hot.v.voc - 44 * (1 + mpK.kVoc * 35)) < 0.3, `${hot.v.voc.toFixed(2)} / ${cold.v.voc.toFixed(2)} V`);
  const cl = mp({ g: 200 });
  check('MPPT : 200 W/m² ⇒ I_mp ≈ I_mp/5, V_mp à −10 % près', Math.abs(cl.v.imp / b.v.imp - 0.2) < 0.01 && Math.abs(cl.v.vmp / b.v.vmp - 1) < 0.1, `${cl.v.pmp.toFixed(1)} W`);
  const big = mp({ step: 1 });
  const small = mp({ step: 0.05 });
  check('MPPT : grand pas ⇒ convergence rapide ; petit pas ⇒ lent', big.v.tSettle < b.v.tSettle && small.v.track < 0.9, `${big.v.tSettle.toFixed(1)} s / ${(small.v.track * 100).toFixed(1)} %`);
  const lim = mp({ vbat: 14.1 });
  check('MPPT : batterie pleine ⇒ limitation à 14,4 V, panneau déplacé vers V_oc', lim.mode === 'limit' && Math.abs(lim.v.vTerm - mpK.vAbs) < 0.02 && lim.v.vpv > b.v.vpv && lim.v.ppv < b.v.ppv, `${lim.v.vpv.toFixed(1)} V`);
  const sh = mp({ fault: 'shade' });
  const sc = mp({ fault: 'shade', algo: 'scan' });
  check('MPPT : ombrage ⇒ P&O bloqué sur la bosse locale, balayage trouve le global', sh.v.track < 0.5 && sc.v.track > 0.97 && sc.v.ppv > 2 * sh.v.ppv, `${sh.v.ppv.toFixed(1)} → ${sc.v.ppv.toFixed(1)} W`);
  const es = mp({ fault: 'cap-esr' });
  check('MPPT : ESR ×25 ⇒ ΔV_pv > 10× et P_C = I_C²·ESR', es.v.dVin > 10 * b.v.dVin && Math.abs(es.v.pCap - es.v.iCin ** 2 * mpK.esrBad) < 1e-9 && es.v.track < b.v.track);
  const fs = mp({ fault: 'fet-short', vbat: 14.3 });
  check('MPPT : Q1 en court-circuit ⇒ panneau collé à la batterie, surcharge > 14,4 V', fs.mode === 'overcharge' && fs.v.vTerm > mpK.vAbs && Math.abs(fs.v.vpv - fs.v.vTerm) < 0.2, `${fs.v.vTerm.toFixed(2)} V`);
  check('MPPT : nuit ⇒ veille', mp({ g: 0 }).mode === 'sleep');
  const mids = MP_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('MPPT : 5 chapitres, 15 exemples uniques, préréglages cohérents', MP_CHAPTERS.length === 5 && new Set(mids).size === 15 && MP_CHAPTERS.every((c) => c.examples.every((e) => buildMpParams(c.id, e.id).exampleId === e.id)));
  let nM = 0;
  let badM = 0;
  for (const g of [0, 20, 300, 1000])
    for (const tc of [0, 40, 75])
      for (const vbat of [11.8, 13, 14.3])
        for (const fault of ['none', 'shade', 'cap-esr', 'fet-short'] as const) {
          nM++;
          const r = mp({ g, tc, vbat, fault, algo: (['po', 'scan', 'pwm'] as const)[nM % 3], step: nM % 2 ? 0.05 : 1, probe: (['pv', 'iv', 'track', 'buck'] as const)[nM % 4] });
          const v = r.v;
          const nums = [...Object.values(v), ...r.plot.traces.flatMap((t) => t.points.flat())];
          const okPhys = v.ppv <= v.pmp * 1.001 + 1e-9 && v.pOut <= v.ppv + 1e-9 && v.eta <= 1 && v.tj >= mpK.tAmb - 1e-9 && v.iBat >= 0;
          if (!nums.every((x) => typeof x !== 'number' || Number.isFinite(x)) || !okPhys) badM++;
        }
  check(`MPPT : balayage ${nM} combinaisons sans NaN ni bilan impossible`, badM === 0, `${badM} échecs`);
}


// ------------------------------------------------------------------ cas pratique : driver LED
{
  const ld = (o: Partial<Parameters<typeof createDefaultLdParams>[0]> = {}) => computeLdSimulation(createDefaultLdParams(o));
  check('LED : V_F = 3,15 V à 1 A / 25 °C, 2,67 V à 10 mA, −2 mV/K', Math.abs(ledV(1, 25) - 3.15) < 0.01 && Math.abs(ledV(0.01, 25) - 2.67) < 0.01 && Math.abs(ledV(1, 85) - ledV(1, 25) + 0.12) < 1e-9);
  const b = ld();
  check('LED : régulation 1 A ±2 % (100 mV/R_S), crête/creux = seuils ± pente·retard', b.mode === 'reg' && Math.abs(b.v.iOn - 1) < 0.02 && b.v.iPk > b.v.iHi && b.v.iPk < b.v.iHi + 0.06 && b.v.iVal < b.v.iLo && b.v.iVal > b.v.iLo - 0.05, `${b.v.iOn.toFixed(3)} A, ${b.v.iVal.toFixed(3)}…${b.v.iPk.toFixed(3)}`);
  const su = (24 - b.v.vLed - b.v.iOn * (ldK.rs + ldK.rds + ldK.dcr)) / 68e-6;
  const sd = (b.v.vLed + ldK.vd + b.v.iOn * (ldK.rdD + ldK.rs + ldK.dcr)) / 68e-6;
  const fTh = 1 / (b.v.dI / su + b.v.dI / sd);
  check('LED : f = 1/(ΔI/s_on + ΔI/s_off) à ±5 %, D ≈ t_on/T', Math.abs(b.v.f / fTh - 1) < 0.05 && Math.abs(b.v.d - (b.v.dI / su) * b.v.f) < 0.03, `${(b.v.f / 1e3).toFixed(0)} / ${(fTh / 1e3).toFixed(0)} kHz`);
  check('LED : bilan P_in = P_LED + pertes, η 89–93 %', Math.abs(b.v.pIn - b.v.pLed - b.v.pLoss) < 1e-9 && b.v.eta > 0.89 && b.v.eta < 0.93, `${(b.v.eta * 100).toFixed(1)} %`);
  const fs = [12, 18, 24, 30].map((vin) => ld({ vin }));
  check('LED : courant à ±2 % de 12 à 30 V, fréquence croissante avec V_IN', fs.every((r) => r.mode === 'reg' && Math.abs(r.v.iOn - 1) < 0.02) && fs.every((r, j) => j === 0 || r.v.f > fs[j - 1].v.f), fs.map((r) => (r.v.f / 1e3).toFixed(0)).join(' / ') + ' kHz');
  const dr = ld({ vin: 9.5 });
  check('LED : 9,5 V ⇒ décrochage, V_IN = V_LED + I·ΣR', dr.mode === 'dropout' && dr.v.iOn < 0.8 && Math.abs(9.5 - dr.v.vLed - dr.v.iOn * (ldK.rs + ldK.rds + ldK.dcr)) < 0.01, `${dr.v.iOn.toFixed(3)} A`);
  const l22 = ld({ l: 22e-6 });
  const l220 = ld({ l: 220e-6 });
  check('LED : f ∝ 1/L environ, petite L ⇒ moins précis et moins efficace', l22.v.f > 2 * b.v.f && l220.v.f < b.v.f / 2.5 && Math.abs(l22.v.err) > Math.abs(l220.v.err) && l22.v.eta < b.v.eta && l220.v.eta > b.v.eta);
  const pw = ld({ dim: 0.3 });
  const an = ld({ dim: 0.3, dimMode: 'analog' });
  const an5 = ld({ dim: 0.05, dimMode: 'analog' });
  const pw5 = ld({ dim: 0.05 });
  check('LED : PWM 30 % ⇒ I_moy = 0,3·I à ±1 %, I_on inchangé', Math.abs(pw.v.iAvg / (0.3 * pw.v.iOn) - 1) < 0.01 && Math.abs(pw.v.iOn - b.v.iOn) < 0.01);
  check('LED : analogique ⇒ plus de lumens à même consigne, mais +15 % d’erreur à 5 % (PWM < 3 %)', an.v.flux > pw.v.flux && an5.v.err > 0.15 && Math.abs(pw5.v.iAvg / 0.05 - 1) < 0.03, `${an.v.flux.toFixed(0)} vs ${pw.v.flux.toFixed(0)} lm, ${(an5.v.err * 100).toFixed(0)} %`);
  const h3 = ld({ rth: 3 });
  const h20 = ld({ rth: 20 });
  check('LED : T_j = T_a + P_th(R_rad + R_j/3), flux décroissant avec T_j', Math.abs(b.v.tj - (ldK.tAmb + (b.v.pLed * (1 - ldK.lightFrac)) * (6 + ldK.rthJ / 3))) < 0.2 && h3.v.flux > b.v.flux && h20.v.flux < b.v.flux && h20.v.tj > ldK.tjMax && !!h20.warning, `${h3.v.tj.toFixed(0)} / ${b.v.tj.toFixed(0)} / ${h20.v.tj.toFixed(0)} °C`);
  const sh = ld({ fault: 'led-short' });
  const rl = ld({ fault: 'rs-low' });
  const ls = ld({ fault: 'l-sat' });
  check('LED : pannes : court-circuit ⇒ I inchangé, V −1/3 ; R068 ⇒ ×1,47 ; saturation ⇒ crête et fréquence en hausse', Math.abs(sh.v.iOn - b.v.iOn) < 0.02 && Math.abs(sh.v.vLed / b.v.vLed - 2 / 3) < 0.03 && Math.abs(rl.v.iOn / b.v.iOn - 0.1 / 0.068) < 0.03 && ls.wave.sat && ls.v.iPk > b.v.iPk + 0.05 && ls.v.f > 1.5 * b.v.f && !b.wave.sat);
  check('LED : arrêts (DIM 0, V_IN < 6 V)', ld({ dim: 0 }).mode === 'off' && ld({ vin: 5 }).mode === 'off' && ld({ vin: 5 }).v.pIn === 0);
  const lids = LD_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('LED : 5 chapitres, 15 exemples uniques, préréglages cohérents', LD_CHAPTERS.length === 5 && new Set(lids).size === 15 && LD_CHAPTERS.every((c) => c.examples.every((e) => buildLdParams(c.id, e.id).exampleId === e.id)));
  let nL = 0;
  let badL = 0;
  for (const vin of [5, 9, 12, 24, 30])
    for (const dim of [0, 0.05, 0.5, 1])
      for (const l of [22e-6, 220e-6])
        for (const fault of ['none', 'led-short', 'rs-low', 'l-sat'] as const) {
          nL++;
          const r = ld({ vin, dim, l, fault, dimMode: nL % 2 ? 'pwm' : 'analog', rth: nL % 3 ? 4 : 18, probe: (['il', 'dim', 'iv', 'temp'] as const)[nL % 4] });
          const v = r.v;
          const nums = [...Object.values(v), ...r.plot.traces.flatMap((t) => t.points.flat())];
          const okPhys = v.pLed <= v.pIn + 1e-9 && v.eta <= 1 && v.tj >= ldK.tAmb - 1e-9 && v.iAvg <= v.iOn + 1e-9 && v.iOn < 2.5;
          if (!nums.every((x) => Number.isFinite(x)) || !okPhys) badL++;
        }
  check(`LED : balayage ${nL} combinaisons sans NaN ni bilan impossible`, badL === 0, `${badL} échecs`);
}


{
  const th = (o: Parameters<typeof createDefaultThParams>[0] = {}) => computeThSimulation(createDefaultThParams(o));
  check('Thermostat : CTN R(25) = 10 k, R(37) ≈ 5,99 k, pont 7,5 V', Math.abs(ntcR(25) - 10e3) < 1 && Math.abs(ntcR(37) - 5990) < 30 && Math.abs(bridgeV(37) - 7.505) < 0.02, `${ntcR(37).toFixed(0)} Ω, ${bridgeV(37).toFixed(3)} V`);
  const b = th();
  const dv = b.v.vOn - b.v.vOff;
  check('Thermostat : ΔV = V_OH·R_in/(R_in+R_f) à ±10 %, ΔT ≈ ΔV/pente', Math.abs(Math.abs(dv) / ((b.v.vOh * thK.rin) / (thK.rin + 470e3)) - 1) < 0.1 && Math.abs(b.v.hystK - Math.abs(dv) / b.v.slope) / b.v.hystK < 0.1, `${(Math.abs(dv) * 1e3).toFixed(0)} mV, ${b.v.hystK.toFixed(2)} K`);
  check('Thermostat : régulation autour de 37 °C, rapport cyclique ≈ (T−Ta)/(R_th·P) ±5 %', b.mode === 'regulate' && Math.abs(b.v.tMean - 37) < 0.6 && Math.abs(b.v.duty - (37 - 20) / (thK.rth * 100)) < 0.05 && Math.abs(b.v.tEq - 70) < 0.01, `${b.v.tMean.toFixed(2)} °C, ${(b.v.duty * 100).toFixed(0)} %`);
  const w = th({ rf: 100e3 }), n = th({ rf: 2.2e6 });
  check('Thermostat : R_f plus petit ⇒ plus d’hystérésis, moins de cycles', w.v.hystK > b.v.hystK && b.v.hystK > n.v.hystK && w.v.cyclesH < b.v.cyclesH && b.v.cyclesH < n.v.cyclesH, `${w.v.cyclesH.toFixed(0)}/${b.v.cyclesH.toFixed(0)}/${n.v.cyclesH.toFixed(0)} par h`);
  check('Thermostat : R_f 10 MΩ ⇒ battement du relais', th({ rf: 10e6 }).mode === 'chatter');
  check('Thermostat : 30 W ⇒ chauffage insuffisant, 200 W ⇒ montée plus rapide', th({ pHeat: 30 }).mode === 'weak' && th({ pHeat: 200 }).v.tFirst < b.v.tFirst);
  check('Thermostat : consigne sous l’ambiante ⇒ repos', th({ tSet: 15 }).mode === 'idle');
  const nd = th({ fault: 'no-diode' });
  const eL = 0.5 * thK.lCoil * b.v.iCoil ** 2;
  check('Thermostat : sans diode ⇒ 50 V, ½LI² < E < ½LI²·V_av/(V_av−V_cc)', b.v.vSpike < 13.5 && nd.v.vSpike >= thK.vAval - 0.5 && nd.v.eAval > eL && nd.v.eAval <= (eL * thK.vAval) / (thK.vAval - thK.vcc), `${b.v.vSpike.toFixed(1)} / ${nd.v.vSpike.toFixed(1)} V, ${(nd.v.eAval * 1e3).toFixed(3)} mJ`);
  check('Thermostat : CTN coupée ou contacts soudés ⇒ emballement', th({ fault: 'ntc-open' }).mode === 'runaway' && th({ fault: 'contact-weld' }).mode === 'runaway');
  const tids = TH_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Thermostat : 5 chapitres, 15 exemples uniques, préréglages cohérents', TH_CHAPTERS.length === 5 && new Set(tids).size === 15 && TH_CHAPTERS.every((c) => c.examples.every((e) => buildThParams(c.id, e.id).exampleId === e.id)));
  let badT = 0, nT = 0;
  for (const tSet of [15, 30, 37, 50, 60]) for (const rf of [100e3, 470e3, 2.2e6, 10e6]) for (const tAmb of [0, 20, 35]) for (const pHeat of [20, 100, 200]) for (const fault of ['none', 'no-diode', 'ntc-open', 'contact-weld'] as const) {
    nT++;
    const r = th({ tSet, rf, tAmb, pHeat, fault });
    const vals = Object.values(r.v) as number[];
    if (vals.some((x) => typeof x === 'number' && Number.isNaN(x)) || r.v.duty < 0 || r.v.duty > 1) badT++;
  }
  check(`Thermostat : balayage ${nT} combinaisons sans NaN`, badT === 0, `${badT} échecs`);
}

// ------------------------------------------------------------------ cas pratique : onduleur 600 W basse fréquence
{
  const lf = (o: Parameters<typeof createDefaultLfParams>[0] = {}) => computeLfSimulation(createDefaultLfParams(o));
  const b = lf();
  check('Onduleur 600 W : J0(0) = 1, J0(2,405) ≈ 0 ; i_m linéaire = ψ/L_m', Math.abs(besselJ0(0) - 1) < 1e-12 && Math.abs(besselJ0(2.405)) < 1e-3 && Math.abs(magI(0.05) - 0.05 / lfK.lm) < 1e-9);
  check('Onduleur 600 W : 230 V, I_p ≈ n·P/230 (+ réactif) à ±5 %, crête = √2·eff', b.mode === 'run' && Math.abs(b.v.vOut - 230) < 0.5 && Math.abs(b.v.iPrms / ((lfK.n * 600) / 230) - 1) < 0.05 && Math.abs(b.v.iPpk / (Math.SQRT2 * b.v.iPrms) - 1) < 0.02, `${b.v.iPrms.toFixed(1)} A`);
  const sumL = b.v.pCond + b.v.pSw + b.v.pCu + b.v.pCore + b.v.pCable + b.v.pEsr + lfK.pAux;
  check('Onduleur 600 W : bilan P_bat = P_out + Σ pertes à 0,5 W, η 87–91 %', Math.abs(b.v.pIn - b.v.pOut - sumL) < 0.5 && b.v.eta > 0.87 && b.v.eta < 0.91, `${(b.v.eta * 100).toFixed(1)} %, Σ ${sumL.toFixed(1)} W`);
  check('Onduleur 600 W : I_bat = P_bat/V_bus, crête ≈ 2× moyenne (cos φ = 1), h > 0,95', Math.abs(b.v.iBatAvg * b.v.vBusAvg - (b.v.pIn - b.v.pCable)) < 0.5 && Math.abs(b.v.iBatPk / b.v.iBatAvg - 2) < 0.1 && b.v.hb > 0.95, `${b.v.iBatAvg.toFixed(1)} / ${b.v.iBatPk.toFixed(1)} A`);
  check('Onduleur 600 W : f₀ = 1/2π√(L·n²C) ≈ 1,41 kHz ; THD ∝ 1/f² (×4 de 20 à 10 kHz ±15 %)', Math.abs(b.v.f0 - 1413) < 10 && Math.abs(lf({ fSw: 10e3 }).v.thd / b.v.thd / 4 - 1) < 0.15 && lf({ fSw: 5e3 }).v.thd > 0.03);
  const ns = [1, 2, 3, 4].map((n) => lf({ nPar: n }));
  check('Onduleur 600 W : conduction ↓ et commutation ∝ n ; n = 1 ⇒ sécurité thermique', ns.every((r, j) => j === 0 || (r.v.pCond < ns[j - 1].v.pCond && Math.abs(r.v.pSw / ns[0].v.pSw - (j + 1)) < 0.4)) && ns[0].mode === 'hot' && ns[2].mode === 'run', ns.map((r) => r.v.pCond.toFixed(1)).join(' / ') + ' W');
  check('Onduleur 600 W : partage ∝ 1/R_DS, Σ = 100 %, n 3 → 2 ⇒ conduction ×1,4–1,7', Math.abs(b.v.shares.reduce((a, x) => a + x, 0) - 1) < 1e-9 && b.v.shares[0] > b.v.shares[2] && ns[1].v.pCond / ns[2].v.pCond > 1.4 && ns[1].v.pCond / ns[2].v.pCond < 1.7);
  const pf = lf({ pf: 0.7 });
  check('Onduleur 600 W : cos φ 0,7 ⇒ I_p ×1,3–1,45, rendement plus bas', pf.v.iPrms / b.v.iPrms > 1.3 && pf.v.iPrms / b.v.iPrms < 1.45 && pf.v.eta < b.v.eta);
  check('Onduleur 600 W : 22 V ⇒ m en butée, sortie < 225 V ; 21,5 V ⇒ coupure ; 750 W ⇒ surcharge ; 32 V ⇒ surtension', lf({ vBat: 22 }).mode === 'sag' && lf({ vBat: 22 }).v.vOut < 225 && Math.abs(lf({ vBat: 22 }).v.m - lfK.mMax) < 1e-3 && lf({ vBat: 21.5 }).mode === 'lowbat' && lf({ pLoad: 750 }).mode === 'overload' && lf({ vBat: 32 }).mode === 'ovp');
  const go = lf({ fault: 'gate-open' });
  check('Onduleur 600 W : grille coupée ⇒ Q1 à 0 A et le plus froid, conduction +50 %', go.v.shares[0] === 0 && go.v.tj[0] < Math.min(go.v.tj[1], go.v.tj[2]) && go.v.pCond > 1.5 * b.v.pCond && lf({ fault: 'gate-open', nPar: 1 }).mode === 'ocp');
  const dc = lf({ fault: 'dc-bias' });
  const mean = dc.wave.iP.slice(0, -1).reduce((a, x) => a + x, 0) / (dc.wave.iP.length - 1);
  check('Onduleur 600 W : composante continue ⇒ I_DC = ε·V_bus/R, moyenne de i_prim ≈ I_DC, pics > 1,25×', Math.abs(mean / dc.v.idc - 1) < 0.05 && dc.v.iPpk > 1.25 * b.v.iPpk && dc.v.imPk > 20, `${dc.v.idc.toFixed(1)} A, moy ${mean.toFixed(1)} A`);
  const cd = lf({ fault: 'cap-dry' });
  check('Onduleur 600 W : ESR ×16 ⇒ P_ESR ×≈16, ondulation de bus > 10×', Math.abs(cd.v.pEsr / b.v.pEsr - 16) < 1.5 && cd.v.ripBus > 10 * b.v.ripBus, `${cd.v.pEsr.toFixed(1)} W`);
  const lids2 = LF_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Onduleur 600 W : 5 chapitres, 15 exemples uniques, préréglages cohérents', LF_CHAPTERS.length === 5 && new Set(lids2).size === 15 && LF_CHAPTERS.every((c) => c.examples.every((e) => buildLfParams(c.id, e.id).exampleId === e.id)));
  let badF = 0, nF = 0;
  for (const vBat of [20, 22, 25, 29]) for (const pLoad of [0, 150, 600, 900]) for (const pfv of [0.5, 0.8, 1]) for (const nPar of [1, 3, 4]) for (const fSw of [5e3, 20e3]) for (const fault of ['none', 'gate-open', 'dc-bias', 'cap-dry'] as const) {
    nF++;
    const r = lf({ vBat, pLoad, pf: pfv, nPar, fSw, fault });
    const vals = [...(Object.values(r.v).filter((x) => typeof x === 'number') as number[]), ...r.v.tj, ...r.wave.iP];
    if (vals.some((x) => !Number.isFinite(x)) || (r.running && (r.v.eta <= 0 || r.v.eta >= 1) && pLoad > 0) || r.v.m > lfK.mMax + 1e-9) badF++;
  }
  check(`Onduleur 600 W : balayage ${nF} combinaisons sans NaN ni rendement impossible`, badF === 0, `${badF} échecs`);
}

// ---------------------------------------------------------------- Cas pratique : BMS 3S / 4S
{
  const bm = (o: Partial<BmSimParams>) => computeBmSimulation(createDefaultBmParams(o));
  const okOcv = [[0, 2.75], [0.2, 3.55], [0.5, 3.74], [0.8, 3.99], [1, 4.2]].every(([s0, v0]) => Math.abs(bmOcv(s0) - v0) < 1e-9);
  check('BMS : courbe OCV NMC (0 / 20 / 50 / 80 / 100 %)', okOcv);
  const full = { op: 'discharge' as const, soc0: 1, dSoc: 0 };
  const c3 = bm({ dSoc: 0 });
  const c4 = bm({ nS: 4, dSoc: 0 });
  check('BMS : charge CC-CV complète à n × 4,2 V (3S et 4S)', c3.mode === 'full' && c4.mode === 'full' && Math.abs(c3.v.vPackEnd - 12.6) < 0.01 && Math.abs(c4.v.vPackEnd - 16.8) < 0.01 && c3.v.vEnd.every((x) => x < bmK.ov), `3S ${c3.v.vPackEnd.toFixed(3)} V, 4S ${c4.v.vPackEnd.toFixed(3)} V`);
  const ov = bm({ balance: false });
  const bal = bm({});
  check('BMS : sans équilibrage, OV sur la cellule en avance ; avec, charge complète et plus d’Ah', ov.mode === 'ov' && ov.v.tripCell === 0 && bal.mode === 'full' && bal.v.ah > ov.v.ah && bal.v.ahBal > 0.05, `OV ${ov.v.ah.toFixed(3)} Ah, équilibré ${bal.v.ah.toFixed(3)} Ah, ${(bal.v.ahBal * 1e3).toFixed(0)} mAh dissipés`);
  const ib0 = 4.1 / bmK.rBal;
  check('BMS : courant d’équilibrage ≈ V/39 Ω (≈ 105 mA)', Math.abs(bal.v.iBalMax - 4.24 / bmK.rBal) < 0.003 && Math.abs(ib0 - 0.105) < 0.001, `${(bal.v.iBalMax * 1e3).toFixed(1)} mA max`);
  const uv5 = bm({ ...full, iLoad: 5 });
  const uv2 = bm({ ...full, iLoad: 2 });
  const uv10 = bm({ ...full, iLoad: 10 });
  check('BMS : UV en fin de décharge, capacité utile 95–98 %', uv5.mode === 'uv' && uv5.v.use > 0.95 && uv5.v.use < 0.98 && Math.min(...uv5.v.vEnd) < bmK.uv, `${uv5.v.ah.toFixed(3)} Ah, ${uv5.v.wh.toFixed(1)} Wh`);
  check('BMS : énergie décroissante avec le courant (2 → 5 → 10 A)', uv2.v.wh > uv5.v.wh && uv5.v.wh > uv10.v.wh && uv10.v.wh / uv2.v.wh > 0.85, `${uv2.v.wh.toFixed(1)} / ${uv5.v.wh.toFixed(1)} / ${uv10.v.wh.toFixed(1)} Wh`);
  const e4 = bm({ ...full, iLoad: 5, nS: 4 });
  check('BMS : 4S ≈ 4/3 de l’énergie du 3S, mêmes Ah', Math.abs(e4.v.wh / uv5.v.wh - 4 / 3) < 0.01 && Math.abs(e4.v.ah - uv5.v.ah) < 0.01, `${e4.v.wh.toFixed(2)} / ${uv5.v.wh.toFixed(2)} Wh`);
  const ocd = bm({ ...full, iLoad: 18 });
  const scd = bm({ ...full, iLoad: 80 });
  const okI = bm({ ...full, iLoad: 14 });
  check('BMS : OCD à 15 A (15 mV sur 1 mΩ), SCD à 60 A', ocd.mode === 'ocd' && scd.mode === 'scd' && okI.mode === 'uv' && Math.abs(bmK.ocd * bmK.rShunt - 0.015) < 1e-12);
  const weak = bm({ ...full, iLoad: 5, fault: 'cell-weak' });
  check('BMS : cellule vieillie → UV précoce sur la cellule 2, ≈ 2/3 de capacité', weak.mode === 'uv' && weak.v.tripCell === 1 && weak.v.use > 0.6 && weak.v.use < 0.7, `${(weak.v.use * 100).toFixed(0)} %`);
  const fet = bm({ fault: 'chg-fet-short', balance: false, dSoc: 0.2 });
  check('BMS : MOSFET CHG court-circuité → dépassement OV puis fusible à 4,35 V', fet.mode === 'fuse' && Math.max(...fet.v.vEnd) >= bmK.fuseV - 1e-3 && !!fet.warning, `${Math.max(...fet.v.vEnd).toFixed(3)} V`);
  const stuck = bm({ ...full, iLoad: 2, fault: 'bal-stuck' });
  check('BMS : équilibrage bloqué → la cellule 3 coupe la première', stuck.mode === 'uv' && stuck.v.tripCell === bmK.stuckCell && stuck.v.ah < uv2.v.ah, `${stuck.v.ah.toFixed(3)} Ah, vide en ${stuck.v.hStuck.toFixed(1)} h au repos`);
  const bids = BM_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('BMS : 5 chapitres, 15 exemples uniques, préréglages cohérents', BM_CHAPTERS.length === 5 && new Set(bids).size === 15 && BM_CHAPTERS.every((c) => c.examples.every((e) => buildBmParams(c.id, e.id).exampleId === e.id)));
  let badB = 0, nB = 0;
  for (const nS of [3, 4]) for (const op of ['charge', 'discharge'] as const) for (const soc0 of [0.05, 0.5, 1]) for (const dSoc of [0, 0.15, 0.3]) for (const iv of [0.5, 3, 12, 70]) for (const balance of [true, false]) for (const fault of ['none', 'cell-weak', 'chg-fet-short', 'bal-stuck'] as const) {
    nB++;
    const r = bm({ nS, op, soc0, dSoc, iChg: Math.min(4, iv), iLoad: Math.max(1, iv), balance, fault });
    const vals = [...(Object.values(r.v).filter((x) => typeof x === 'number') as number[]), ...r.v.vEnd, ...r.wave.vp, ...r.wave.ip, ...r.wave.v.flat()];
    if (vals.some((x) => !Number.isFinite(x)) || r.v.ah < -1e-9 || r.v.use > 1.0001 || r.wave.t.length < 1) badB++;
  }
  check(`BMS : balayage ${nB} combinaisons sans NaN ni capacité impossible`, badB === 0, `${badB} échecs`);
}

// ---------------------------------------------------------------- Cas pratique : plaque à induction
{
  const ind = (o: Partial<InSimParams> = {}) => computeInSimulation(createDefaultInParams(o));
  const d = ind();
  check('Induction : 2 kW demandés → 2 kW dans la casserole, f entre 18 et 35 kHz', d.mode === 'run' && Math.abs(d.v.pPan - 2000) < 20 && d.v.fSw > 18e3 && d.v.fSw < 35e3, `${d.v.pPan.toFixed(0)} W, ${(d.v.fSw / 1e3).toFixed(1)} kHz`);
  check('Induction : ZVS en régime nominal (inox) et V_CE ≤ limite', d.v.hard < 5 && d.v.vcePk <= inK.vceLim + 1, `hard ${d.v.hard.toFixed(1)} V, V_CE ${d.v.vcePk.toFixed(0)} V`);
  const z0 = Math.sqrt(d.v.l / d.v.cr);
  const f0 = 1 / (2 * Math.PI * Math.sqrt(d.v.l * d.v.cr));
  check('Induction : Z0 et f0 conformes à √(L/C) et 1/2π√(LC)', Math.abs(d.v.z0 - z0) < 1e-6 && Math.abs(d.v.f0 - f0) < 1e-3, `${z0.toFixed(1)} Ω, ${(f0 / 1e3).toFixed(1)} kHz`);
  check('Induction : rendement 90–98 %, facteur de puissance > 0,98', d.v.eta > 0.9 && d.v.eta < 0.98 && d.v.pf > 0.98, `η ${(d.v.eta * 100).toFixed(1)} %, PF ${d.v.pf.toFixed(3)}`);
  const lo = ind({ pSet: 1200 });
  check('Induction : moins de puissance → T_on plus court, fréquence plus haute', lo.v.ton < d.v.ton && lo.v.fSw > d.v.fSw && lo.v.vcePk < d.v.vcePk, `${(lo.v.ton * 1e6).toFixed(1)} µs, ${(lo.v.fSw / 1e3).toFixed(1)} kHz`);
  const bu = ind({ pSet: 500 });
  check('Induction : 500 W → mode intermittent, moyenne = consigne', bu.mode === 'burst' && Math.abs(bu.v.pPan - 500) < 10 && bu.v.burstDuty > 0.4 && bu.v.burstDuty < 0.7, `rapport ${(bu.v.burstDuty * 100).toFixed(0)} %`);
  const c33 = ind({ cr: 0.33e-6 });
  check('Induction : C_r plus grand → V_CE plus basse, P_max plus haute', c33.v.vcePk < d.v.vcePk && c33.v.pMax > d.v.pMax);
  const hv = ind({ vMains: 250 });
  check('Induction : secteur 250 V → T_on plus court, V_CE plus haute, P_max plus basse', hv.v.ton < d.v.ton && hv.v.vcePk > d.v.vcePk && hv.v.pMax < d.v.pMax);
  const al = ind({ pan: 'alu' });
  const no = ind({ pan: 'none' });
  const fe = ind({ pan: 'iron' });
  check('Induction : alu et foyer vide refusés (N > 12), fonte/inox acceptés', al.mode === 'nopan' && no.mode === 'nopan' && fe.mode === 'run' && al.v.nRing > 12 && no.v.nRing > al.v.nRing && fe.v.nRing < d.v.nRing, `N fonte ${fe.v.nRing.toFixed(1)} / inox ${d.v.nRing.toFixed(1)} / alu ${al.v.nRing.toFixed(1)} / vide ${no.v.nRing.toFixed(0)}`);
  const cw = ind({ fault: 'cap-weak' });
  check('Induction : C_r fatigué → limité par V_CE, puissance réduite', cw.mode === 'vlimit' && cw.v.pPan < 1500 && Math.abs(cw.v.vcePk - inK.vceLim) < 15 && cw.v.f0 > d.v.f0, `${cw.v.pPan.toFixed(0)} W`);
  const sh = ind({ fault: 'igbt-short' });
  const nt = ind({ fault: 'ntc-open' });
  check('Induction : IGBT en court-circuit → fusible ; CTN coupée → erreur capteur', sh.mode === 'fuse' && nt.mode === 'sensor' && sh.v.pPan === 0 && nt.v.pPan === 0);
  const iids = IN_CHAPTERS.flatMap((c) => c.examples.map((e) => e.id));
  check('Induction : 5 chapitres, 15 exemples uniques, préréglages cohérents', IN_CHAPTERS.length === 5 && new Set(iids).size === 15 && IN_CHAPTERS.every((c) => c.examples.every((e) => buildInParams(c.id, e.id).exampleId === e.id)));
  let badI = 0, nI = 0;
  for (const pSet of [200, 800, 1500, 2500]) for (const vMains of [200, 230, 250]) for (const cr of [0.18e-6, 0.27e-6, 0.36e-6]) for (const pan of ['iron', 'steel', 'alu', 'none'] as const) for (const fault of ['none', 'igbt-short', 'cap-weak', 'ntc-open'] as const) {
    nI++;
    const r = ind({ pSet, vMains, cr, pan, fault });
    const vals = [...(Object.values(r.v) as number[]), ...r.wave.vc, ...r.wave.ic, ...r.wave.vm, ...r.wave.im, ...r.wave.pTon, ...r.wave.ip];
    if (vals.some((x) => !Number.isFinite(x)) || r.v.vcePk > inK.vceMax + 1 || r.v.pPan > pSet + 20 || (r.v.pPan > 0 && r.v.eta > 1)) badI++;
  }
  check(`Induction : balayage ${nI} combinaisons sans NaN ni dépassement`, badI === 0, `${badI} échecs`);
}

void VS_9V;
process.exit(failures ? 1 : 0);
