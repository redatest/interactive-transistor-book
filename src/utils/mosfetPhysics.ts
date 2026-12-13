export type MosfetModelId = '2n7000' | 'irf540n' | 'irlz44n' | 'irf9540';

export interface MosfetSimParams {
  chapterId: number;
  exampleId: string;
  catalogId?: string;
  // Ch 1: Floating Gate & Oxide Field
  vgs: number; // 0..12 V
  vdd: number; // 5..12 V
  gateLatched: boolean; // floating C_iss charge memory
  pullDown1M: boolean;
  fingerTouchGate: boolean;
  // Ch 2: Threshold & R_DS(on)
  fetModel: MosfetModelId;
  loadCurrentA: number; // 0.5..12 A
  // Ch 3: N-MOS vs P-MOS & Reverse Polarity
  fetPolarity: 'NMOS' | 'PMOS';
  batteryReversed: boolean;
  highSideSwitchOn: boolean;
  // Ch 4: CMOS Inverter & Shoot-Through
  cmosVin: number; // 0..5 V
  deadTimeEnabled: boolean;
  // Ch 5: Gate Charge, R_G & PWM
  rgOhms: number; // 10..4700
  pwmFreqKHz: number; // 1..100
  pwmDuty: number; // 0..100
  luxLevel: number; // 0..100 (LDR night switch)
  // Ch 6: Flyback & Body Diode
  flybackInstalled: boolean;
  reverseBodyTest: boolean;
  // Ch 7: DC-DC Boost
  boostVin: number; // 3.7..6.0 V
  boostDuty: number; // 0..75 %
  // Ch 8: H-Bridge & Linear Load
  hbridgeState: 'FWD' | 'REV' | 'BRAKE' | 'COAST';
  targetCurrentA: number; // 0.2..4.0 A
  // Tester catalog/tool
  testerType: 'nmos_gds' | 'pmos_gds' | 'shorted_gate';
  testerGateCharged: boolean;
  blackPin: 1 | 2 | 3;
  redPin: 1 | 2 | 3;
  bodyCheck: boolean;
  oscPhase: number;
  // Étages de puissance (ch. 3, 4, 8)
  hsDrive: 'direct' | 'bootstrap';
  deadTimeNs: number; // 0..1000 ns
  syncRect: boolean;
  bridgeTech: 'PN' | 'NN';
  // ch. 9 : convertisseur abaisseur (buck)
  buckVout: number; // V
  buckLuH: number; // µH
  buckCuF: number; // µF
  // ch. 10 : parallèle, SOA, dissipateur
  nPar: number; // 1..4
  mismatchPct: number; // écart de R_DS(on) de Q1 (%)
  rthSa: number; // K/W
  heatsink: boolean;
  linVds: number; // V
}

export interface MosfetSimReadout {
  vgs: number;
  vth: number;
  vds: number;
  vout: number;
  igNA: number; // steady-state gate current in nA (~0.1 nA!)
  igPeakMA: number; // transient charging spike mA
  idA: number; // drain current in Amps
  rdsOhms: number; // effective channel resistance
  powerW: number; // heat dissipation I^2 * R_DS(on) or linear Vds*Id
  tempC: number; // junction temperature estimate
  efficiencyPct: number;
  spikeV: number; // inductive or shoot-through spike
  meterDeflection: number; // 0..1 for multimeter tester
  conducting: boolean;
  bodyDiodeActive: boolean;
  shootThrough: boolean;
  region: 'cutoff' | 'ohmic' | 'saturation' | 'breakdown'; // ohmic = triode (canal ouvert), saturation = canal pincé (mode actif)
  /** Junction above its rated maximum: thermal overload, not an electrical breakdown. */
  overheated?: boolean;
  statusFr: string;
  statusAr: string;
  statusEn: string;
  warningFr?: string;
  warningAr?: string;
  warningEn?: string;
  /** Détail des étages de puissance (bootstrap, demi-pont, pont en H). */
  stage?: MosStageDetail;
}

export const FET_SPECS: Record<
  MosfetModelId,
  { name: string; vth: number; fullVgs: number; rdsMin: number; polarity: 'NMOS' | 'PMOS'; cissPF: number; rthJA: number }
> = {
  '2n7000': { name: '2N7000 (TO-92)', vth: 2.1, fullVgs: 4.5, rdsMin: 1.8, polarity: 'NMOS', cissPF: 50, rthJA: 300 }, // TO-92 : ordre de grandeur, à vérifier (datasheet)
  irf540n: { name: 'IRF540N (Standard 10 V)', vth: 3.8, fullVgs: 10.0, rdsMin: 0.044, polarity: 'NMOS', cissPF: 1960, rthJA: 62 }, // TO-220 sans dissipateur
  irlz44n: { name: 'IRLZ44N (Logic-Level 5 V)', vth: 1.6, fullVgs: 4.5, rdsMin: 0.022, polarity: 'NMOS', cissPF: 1700, rthJA: 62 },
  irf9540: { name: 'IRF9540 (P-Channel)', vth: 3.6, fullVgs: 10.0, rdsMin: 0.117, polarity: 'PMOS', cissPF: 1300, rthJA: 62 },
};

export function createDefaultMosfetParams(
  overrides: Partial<MosfetSimParams> = {}
): MosfetSimParams {
  return {
    chapterId: 1,
    exampleId: 'gate-oxide-field',
    vgs: 5.0,
    vdd: 12.0,
    gateLatched: false,
    pullDown1M: true,
    fingerTouchGate: false,
    fetModel: 'irlz44n',
    loadCurrentA: 4.0,
    fetPolarity: 'NMOS',
    batteryReversed: false,
    highSideSwitchOn: true,
    cmosVin: 0.0,
    deadTimeEnabled: true,
    rgOhms: 100,
    pwmFreqKHz: 20,
    pwmDuty: 65,
    luxLevel: 25,
    flybackInstalled: true,
    reverseBodyTest: false,
    boostVin: 5.0,
    boostDuty: 58,
    hbridgeState: 'FWD',
    targetCurrentA: 1.5,
    testerType: 'nmos_gds',
    testerGateCharged: false,
    blackPin: 2,
    redPin: 3,
    bodyCheck: false,
    oscPhase: 0,
    hsDrive: 'direct',
    deadTimeNs: 200,
    syncRect: true,
    bridgeTech: 'NN',
    buckVout: 5,
    buckLuH: 22,
    buckCuF: 100,
    nPar: 2,
    mismatchPct: 20,
    rthSa: 2,
    heatsink: true,
    linVds: 12,
    ...overrides,
  };
}

const T_AMB = 25;
/** Dérive de R_DS(on) avec la température (/°C) : ordre de grandeur ≈ ×1,9 entre 25 et 150 °C, à valider avec la datasheet. */
const RDS_TEMPCO = 0.007;

export type FetSpec = (typeof FET_SPECS)['irlz44n'];

/** Paramètre de transconductance K (A/V²), calé pour que R_DS = rdsMin à V_GS = fullVgs (25 °C, V_DS faible). */
function fetK(spec: FetSpec, tempC: number): number {
  const fullOverdrive = Math.max(0.5, spec.fullVgs - spec.vth);
  const k25 = 1 / (spec.rdsMin * fullOverdrive);
  return k25 / (1 + RDS_TEMPCO * (tempC - T_AMB));
}

interface FetDcPoint {
  idA: number;
  vds: number;
  region: 'cutoff' | 'ohmic' | 'saturation';
}

/**
 * Point de fonctionnement d'un MOSFET niveau 1 (Shichman-Hodges, sans modulation de longueur de canal)
 * sur une charge résistive : droite de charge I = (V_dd − V_DS)/R_L résolue analytiquement.
 *  - saturation : I = K/2 · V_ov²   (valide si V_DS ≥ V_ov)
 *  - triode     : I = K · (V_ov · V_DS − V_DS²/2), racine du second degré
 */
export function solveFetDc(spec: FetSpec, vgsMag: number, vdd: number, rLoad: number, tempC: number): FetDcPoint {
  const vov = vgsMag - spec.vth;
  if (vov <= 0 || vdd <= 0) return { idA: 0, vds: Math.max(0, vdd), region: 'cutoff' };
  const rl = Math.max(1e-3, rLoad);
  const k = fetK(spec, tempC);
  const idSat = 0.5 * k * vov * vov;
  const vdsSat = vdd - idSat * rl;
  if (vdsSat >= vov) return { idA: idSat, vds: vdsSat, region: 'saturation' };
  const b = k * vov + 1 / rl;
  const disc = Math.max(0, b * b - (2 * k * vdd) / rl);
  const vds = (2 * vdd) / rl / (b + Math.sqrt(disc)); // forme stable de (b − √disc)/k
  return { idA: (vdd - vds) / rl, vds, region: 'ohmic' };
}

interface FetThermalPoint extends FetDcPoint {
  powerW: number;
  tempC: number;
  rdsOhms: number; // V_DS / I_D (résistance effective vue entre D et S)
}

/** Couple point de fonctionnement et température de jonction (T = T_amb + P·R_thJA), par itérations amorties. */
function solveFetThermal(spec: FetSpec, vgsMag: number, vdd: number, rLoad: number): FetThermalPoint {
  let t = T_AMB;
  for (let i = 0; i < 30; i++) {
    const op = solveFetDc(spec, vgsMag, vdd, rLoad, t);
    const tNew = Math.min(250, T_AMB + op.vds * op.idA * spec.rthJA);
    t = 0.5 * t + 0.5 * tNew;
  }
  const op = solveFetDc(spec, vgsMag, vdd, rLoad, t);
  const powerW = op.vds * op.idA;
  return {
    ...op,
    powerW,
    tempC: Math.min(250, T_AMB + powerW * spec.rthJA),
    rdsOhms: op.idA > 0 ? op.vds / op.idA : 1e7,
  };
}

export function computeMosfetSimulation(p: MosfetSimParams): MosfetSimReadout {
  // Route catalogId onto unified chapter/specialized physics
  if (p.catalogId) {
    return computeMosfetCatalog(p);
  }

  // CHAPTER 1: Insulated Gate & Floating Memory
  if (p.chapterId === 1) {
    const isFloatingMem = p.exampleId === 'gate-cap-memory' || p.exampleId === 'floating-gate-memory';
    const effectiveVgs = isFloatingMem
      ? p.fingerTouchGate
        ? 4.8
        : p.gateLatched && !p.pullDown1M
        ? 4.4
        : 0
      : p.vgs;

    const spec = FET_SPECS['2n7000'];
    const conducting = effectiveVgs >= spec.vth;
    // Charge : LED (≈ 2,1 V) en série avec 22 Ω
    const fet = solveFetThermal(spec, effectiveVgs, Math.max(0, p.vdd - 2.1), 22);
    const { rdsOhms: rds, region, idA, powerW } = fet;
    const vds = conducting ? fet.vds : p.vdd;

    return {
      vgs: effectiveVgs,
      vth: spec.vth,
      vds,
      vout: conducting ? p.vdd - vds : 0,
      igNA: 0.1,
      igPeakMA: 0,
      idA,
      rdsOhms: rds,
      powerW,
      tempC: fet.tempC,
      efficiencyPct: conducting ? 95 : 100,
      spikeV: 0,
      meterDeflection: 0,
      conducting,
      bodyDiodeActive: false,
      shootThrough: false,
      region,
      statusFr: conducting
        ? isFloatingMem && !p.pullDown1M && p.gateLatched
          ? 'Grille flottante mémorisée (C_iss garde la charge → LED verrouillée ON)'
          : 'Champ électrique actif à travers SiO₂ (I_G ≈ 0,1 nA)'
        : 'Grille déchargée : isolant SiO₂ intact, canal fermé',
      statusAr: conducting
        ? isFloatingMem && !p.pullDown1M && p.gateLatched
          ? 'البوابة العائمة محتفظة بالشحنة في C_iss ← المصباح يبقى مضيئاً!'
          : 'المجال الكهربائي يفتح القناة عبر عازل SiO₂ (تيار البوابة ≈ 0.1 nA)'
        : 'البوابة مفرّغة: القناة مقطوعة تماماً',
      statusEn: conducting
        ? isFloatingMem && !p.pullDown1M && p.gateLatched
          ? 'Floating gate latched (C_iss holds charge → LED stays ON)'
          : 'Electric field open across SiO₂ oxide (I_G ≈ 0.1 nA)'
        : 'Gate discharged: oxide field off, channel pinched',
      warningFr:
        isFloatingMem && !p.pullDown1M
          ? 'Sans résistance pull-down 1 MΩ, la grille flotte comme une antenne !'
          : undefined,
      warningAr:
        isFloatingMem && !p.pullDown1M
          ? 'بدون مقاومة سحب للأسفل 1 MΩ، تبقى البوابة عائمة وتحتفظ بالكهرباء!'
          : undefined,
      warningEn:
        isFloatingMem && !p.pullDown1M
          ? 'Without a 1 MΩ pull-down resistor, the floating gate latches randomly!'
          : undefined,
    };
  }

  // CHAPTER 2: V_GS(th) vs Logic-Level R_DS(on) Heating
  if (p.chapterId === 2) {
    const model = p.fetModel === 'irf9540' ? 'irf540n' : p.fetModel;
    const spec = FET_SPECS[model];
    const conducting = p.vgs >= spec.vth;
    const rLoad = Math.max(0.5, 12 / Math.max(0.5, p.loadCurrentA));
    // Modèle niveau 1 + boucle thermique (R_thJA réel du boîtier, plus de facteur « lab feel »)
    const fet = solveFetThermal(spec, p.vgs, 12, rLoad);
    const { rdsOhms: rds, region, idA, vds, powerW } = fet;
    const tempC = Math.min(210, fet.tempC);
    const eff = conducting ? (1 - vds / 12) * 100 : 100;

    return {
      vgs: p.vgs,
      vth: spec.vth,
      vds,
      vout: conducting ? 12 - vds : 0,
      igNA: 0.1,
      igPeakMA: 0,
      idA,
      rdsOhms: rds,
      powerW,
      tempC,
      efficiencyPct: eff,
      spikeV: 0,
      meterDeflection: 0,
      conducting,
      bodyDiodeActive: false,
      shootThrough: false,
      region,
      overheated: tempC > 150,
      statusFr: !conducting
        ? `Bloqué : V_GS (${p.vgs.toFixed(1)} V) < V_th (${spec.vth.toFixed(1)} V)`
        : region === 'saturation'
        ? `MODE SATURATION (piège) : V_DS = ${vds.toFixed(1)} V × I_D = ${idA.toFixed(1)} A → chauffe (${powerW.toFixed(1)} W)`
        : `Régime ohmique (triode) sain : R_DS = ${(rds * 1000).toFixed(0)} mΩ`,
      statusAr: !conducting
        ? `مقطوع: جهد البوابة (${p.vgs.toFixed(1)}V) أقل من العتبة (${spec.vth.toFixed(1)}V)`
        : region === 'saturation'
        ? `فخ منطقة الإشباع! V_DS = ${vds.toFixed(1)}V × I_D = ${idA.toFixed(1)}A ← سخونة مفرطة (${powerW.toFixed(1)} W)`
        : `منطقة أومية (تريود) سليمة: R_DS = ${(rds * 1000).toFixed(0)} mΩ`,
      statusEn: !conducting
        ? `Cut off: V_GS (${p.vgs.toFixed(1)} V) < V_th (${spec.vth.toFixed(1)} V)`
        : region === 'saturation'
        ? `SATURATION TRAP! V_DS = ${vds.toFixed(1)} V × I_D = ${idA.toFixed(1)} A → overheating (${powerW.toFixed(1)} W)`
        : `Healthy ohmic (triode) region: R_DS = ${(rds * 1000).toFixed(0)} mΩ`,
      warningFr:
        tempC > 95
          ? `Surchauffe (${Math.round(tempC)} °C) ! Un IRF540N à 5 V reste semi-ouvert ; choisissez un Logic-Level IRLZ44N ou montez V_GS à 10 V.`
          : undefined,
      warningAr:
        tempC > 95
          ? `سخونة خطيرة (${Math.round(tempC)}°C)! الترانزستور IRF540N لا ينفتح كلياً عند 5V؛ استعمل IRLZ44N المنطقي.`
          : undefined,
      warningEn:
        tempC > 95
          ? `Overheating (${Math.round(tempC)} °C)! Standard IRF540N is choked at 5 V — switch to logic-level IRLZ44N or raise V_GS to 10 V.`
          : undefined,
    };
  }

  // CHAPTER 3: N-MOS Low-Side vs P-MOS High-Side & Reverse Polarity Guard
  if (p.chapterId === 3 && p.exampleId === 'nmos-highside-bootstrap') return bootstrapStage(p);
  if (p.chapterId === 4 && p.exampleId === 'sync-half-bridge') return halfBridgeStage(p);
  if (p.chapterId === 8 && p.exampleId === 'nmos-hbridge-driver') return bridgeStage(p);
  if (p.chapterId === 9) return buckStage(p);
  if (p.chapterId === 10) return p.exampleId === 'linear-soa' ? soaStage(p) : parallelStage(p);

  if (p.chapterId === 3) {
    if (p.exampleId === 'pmos-reverse-polarity' || p.exampleId === 'reverse-polarity-pmos') {
      const safe = !p.batteryReversed;
      const spec = FET_SPECS.irf9540;
      const vgsMag = safe ? p.vdd : 0;
      const rds = safe ? spec.rdsMin : 1e7;
      const idA = safe ? p.loadCurrentA : 0;
      const powerW = idA * idA * rds;
      return {
        vgs: safe ? -vgsMag : 0,
        vth: spec.vth,
        vds: safe ? idA * rds : p.vdd,
        vout: safe ? p.vdd - idA * rds : 0,
        igNA: 0.1,
        igPeakMA: 0,
        idA,
        rdsOhms: rds,
        powerW,
        tempC: 25 + powerW * 12,
        efficiencyPct: safe ? 99 : 100,
        spikeV: 0,
        meterDeflection: 0,
        conducting: safe,
        bodyDiodeActive: false,
        shootThrough: false,
        region: safe ? 'ohmic' : 'cutoff',
        statusFr: safe
          ? `Polarité correcte (+12 V) : P-MOS ouvert (chute = ${(idA * rds * 1000).toFixed(0)} mV vs 700 mV diode)`
          : 'BATTERIE INVERSÉE (−12 V) : V_GS = 0 V → P-MOS bloqué net, 0 mA vers le circuit !',
        statusAr: safe
          ? `قطبية صحيحة (+12V): P-MOS مفتوح بهبوط ضئيل جداً (${(idA * rds * 1000).toFixed(0)} mV)`
          : 'البطارية معكوسة (−12V): V_GS = 0V ← P-MOS يمنع التيار تماماً ويحمي الدارة!',
        statusEn: safe
          ? `Correct polarity (+12 V): P-MOS ON (drop = ${(idA * rds * 1000).toFixed(0)} mV vs 700 mV diode)`
          : 'REVERSED BATTERY (−12 V): V_GS = 0 V → P-MOS blocked completely, 0 mA!',
        warningFr: p.batteryReversed
          ? 'Protection active : la diode interne du P-MOS pointe en blocage quand l’alimentation est inversée.'
          : undefined,
        warningAr: p.batteryReversed
          ? 'الحماية نشطة: الدايود الداخلي للترانزستور P-MOS يكون منحازاً عكسياً عند عكس البطارية.'
          : undefined,
        warningEn: p.batteryReversed
          ? 'Guard active: the P-MOS body diode reverse-blocks when the battery leads are swapped.'
          : undefined,
      };
    }

    // N-MOS vs P-MOS high/low-side switch
    const isPMOS = p.fetPolarity === 'PMOS';
    const spec = isPMOS ? FET_SPECS.irf9540 : FET_SPECS.irlz44n;
    const conducting = p.highSideSwitchOn;
    const vgsEff = isPMOS ? (conducting ? -p.vdd : 0) : conducting ? 5.0 : 0;
    const rds = conducting ? spec.rdsMin : 1e7;
    const idA = conducting ? p.loadCurrentA : 0;
    const vout = conducting ? p.vdd - idA * rds : 0;

    return {
      vgs: vgsEff,
      vth: spec.vth,
      vds: conducting ? idA * rds : p.vdd,
      vout,
      igNA: 0.1,
      igPeakMA: 0,
      idA,
      rdsOhms: rds,
      powerW: idA * idA * rds,
      tempC: 25 + idA * idA * rds * 14,
      efficiencyPct: conducting ? 98 : 100,
      spikeV: 0,
      meterDeflection: 0,
      conducting,
      bodyDiodeActive: false,
      shootThrough: false,
      region: conducting ? 'ohmic' : 'cutoff',
      statusFr: isPMOS
        ? conducting
          ? 'P-MOS High-Side (Grille tirée à 0 V → V_GS = −12 V) : Charge alimentée côté +'
          : 'P-MOS High-Side bloqué (Grille remontée à +12 V → V_GS = 0 V)'
        : conducting
        ? 'N-MOS Low-Side (Grille à +5 V) : Charge reliée à la masse GND'
        : 'N-MOS Low-Side bloqué (Grille à 0 V)',
      statusAr: isPMOS
        ? conducting
          ? 'P-MOS بالطرف الموجب High-Side (البوابة عند 0V ← V_GS = −12V)'
          : 'P-MOS بالطرف الموجب مقطوع (البوابة عند +12V ← V_GS = 0V)'
        : conducting
        ? 'N-MOS بالطرف السالب Low-Side (البوابة +5V ← يوصل الحمل بالأرضي)'
        : 'N-MOS بالطرف السالب مقطوع (البوابة 0V)',
      statusEn: isPMOS
        ? conducting
          ? 'P-MOS High-Side ON (Gate pulled to 0 V → V_GS = −12 V)'
          : 'P-MOS High-Side OFF (Gate pulled up to +12 V → V_GS = 0 V)'
        : conducting
        ? 'N-MOS Low-Side ON (Gate at +5 V → sinks load to GND)'
        : 'N-MOS Low-Side OFF (Gate at 0 V)',
    };
  }

  // CHAPTER 4: CMOS Push-Pull & Shoot-Through
  if (p.chapterId === 4) {
    const inTransition = p.cmosVin > 1.3 && p.cmosVin < 3.7;
    const shootThrough = inTransition && !p.deadTimeEnabled;
    const vout = p.cmosVin <= 1.5 ? 5.0 : p.cmosVin >= 3.5 ? 0.0 : 5.0 * (1 - (p.cmosVin - 1.3) / 2.4);
    const idA = shootThrough ? 3.8 : 0.015;
    const powerW = shootThrough ? idA * 5.0 : 0.002;
    const tempC = shootThrough ? 115 : 26;

    return {
      vgs: p.cmosVin,
      vth: 1.6,
      vds: vout,
      vout,
      igNA: 0.2,
      igPeakMA: 18,
      idA,
      rdsOhms: shootThrough ? 1.3 : 0.05,
      powerW,
      tempC,
      efficiencyPct: shootThrough ? 18 : 99.8,
      spikeV: shootThrough ? 5.0 : 0,
      meterDeflection: 0,
      conducting: p.cmosVin >= 3.5 || p.cmosVin <= 1.5,
      bodyDiodeActive: false,
      shootThrough,
      region: shootThrough ? 'breakdown' : 'ohmic',
      statusFr: shootThrough
        ? 'SHOOT-THROUGH ! Q1 (P-MOS) et Q2 (N-MOS) conduisent ensemble → court-circuit 3,8 A !'
        : p.cmosVin < 2.5
        ? 'Entrée BASSE → P-MOS ON, N-MOS OFF → Sortie HAUTE (5,0 V) · 0 mA statique'
        : 'Entrée HAUTE → P-MOS OFF, N-MOS ON → Sortie BASSE (0,0 V) · 0 mA statique',
      statusAr: shootThrough
        ? 'تقاطع توصيل خطير (Shoot-Through)! Q1 و Q2 مفتوحان معاً ← قصر 3.8 A!'
        : p.cmosVin < 2.5
        ? 'الدخل منخفض ← P-MOS مفتوح، N-MOS مقطوع ← الخرج 5.0V (استهلاك صفري)'
        : 'الدخل مرتفع ← P-MOS مقطوع، N-MOS مفتوح ← الخرج 0.0V (استهلاك صفري)',
      statusEn: shootThrough
        ? 'SHOOT-THROUGH! Both P-MOS and N-MOS conduct at once → 3.8 A dead short!'
        : p.cmosVin < 2.5
        ? 'Input LOW → P-MOS ON, N-MOS OFF → Output HIGH (5.0 V) · zero static draw'
        : 'Input HIGH → P-MOS OFF, N-MOS ON → Output LOW (0.0 V) · zero static draw',
      warningFr: shootThrough
        ? 'Activez le temps mort (Dead-Time) ou franchissez rapidement la zone 1,3–3,7 V.'
        : undefined,
      warningAr: shootThrough
        ? 'فعّل زمن الموت (Dead-Time) لفصل الترانزستور الأول قبل تشغيل الثاني.'
        : undefined,
      warningEn: shootThrough
        ? 'Enable Dead-Time blanking so Q1 turns off completely before Q2 turns on.'
        : undefined,
    };
  }

  // CHAPTER 5: Gate Charge C_iss, R_G, Miller Plateau & PWM
  if (p.chapterId === 5) {
    const spec = FET_SPECS.irlz44n;
    const cissNF = 1.7; // nF
    const tauNs = p.rgOhms * cissNF; // R * C in ns
    const swTimeUs = (tauNs * 3.8) / 1000; // switching transition ~ µs
    const igPeakMA = (5.0 / Math.max(10, p.rgOhms)) * 1000;
    const periodUs = 1000 / Math.max(1, p.pwmFreqKHz);
    const swLossRatio = Math.min(0.65, (2 * swTimeUs) / periodUs);
    const idAvg = (p.pwmDuty / 100) * 6.0;
    const condLossW = (p.pwmDuty / 100) * 36 * spec.rdsMin;
    const swLossW = swLossRatio * 12 * 6 * 0.45;
    const powerW = condLossW + swLossW;
    const tempC = Math.min(185, 27 + powerW * 12);
    const eff = Math.max(35, 99 - (powerW / Math.max(1, idAvg * 12)) * 100);

    return {
      vgs: 5.0,
      vth: spec.vth,
      vds: 12 * (1 - p.pwmDuty / 100),
      vout: 12 * (p.pwmDuty / 100),
      igNA: 0.1,
      igPeakMA,
      idA: idAvg,
      rdsOhms: spec.rdsMin,
      powerW,
      tempC,
      efficiencyPct: eff,
      spikeV: p.rgOhms < 18 ? 3.4 : 0.4,
      meterDeflection: 0,
      conducting: p.pwmDuty > 5,
      bodyDiodeActive: false,
      shootThrough: false,
      region: 'ohmic',
      statusFr: `t_commut ≈ ${swTimeUs.toFixed(2)} µs · Pic I_G = ${igPeakMA.toFixed(0)} mA · Pertes = ${powerW.toFixed(2)} W`,
      statusAr: `زمن التبديل ≈ ${swTimeUs.toFixed(2)} µs · نبضة البوابة = ${igPeakMA.toFixed(0)} mA · الفقد = ${powerW.toFixed(2)} W`,
      statusEn: `Switching time ≈ ${swTimeUs.toFixed(2)} µs · Peak I_G = ${igPeakMA.toFixed(0)} mA · Loss = ${powerW.toFixed(2)} W`,
      warningFr:
        swLossW > 2.5
          ? 'R_G trop élevée pour cette fréquence PWM ! Le MOSFET traîne sur le plateau de Miller et chauffe.'
          : p.rgOhms < 22
          ? 'R_G très faible : fort pic de courant sur la broche du microcontrôleur (utilisez un Gate Driver).'
          : undefined,
      warningAr:
        swLossW > 2.5
          ? 'مقاومة البوابة R_G كبيرة على هذا التردد! يبقى الترانزستور في منطقة ميلر ويسخن.'
          : p.rgOhms < 22
          ? 'مقاومة R_G صغيرة جداً: نبضة تيار قوية على الميكروكونترولر (استعمل Gate Driver).'
          : undefined,
      warningEn:
        swLossW > 2.5
          ? 'R_G is too high for this PWM frequency! MOSFET lingers on the Miller plateau and overheats.'
          : p.rgOhms < 22
          ? 'Very low R_G draws sharp current spikes from MCU pins — add a dedicated Gate Driver.'
          : undefined,
    };
  }

  // CHAPTER 6: Inductive Flyback & Body Diode
  if (p.chapterId === 6) {
    if (p.exampleId === 'body-diode-conduction' || p.exampleId === 'body-diode-behavior' || p.reverseBodyTest) {
      return {
        vgs: 0,
        vth: 1.6,
        vds: -0.72,
        vout: 11.28,
        igNA: 0,
        igPeakMA: 0,
        idA: -2.4,
        rdsOhms: 0.3,
        powerW: 2.4 * 0.72,
        tempC: 48,
        efficiencyPct: 94,
        spikeV: 0,
        meterDeflection: 0.72,
        conducting: true,
        bodyDiodeActive: true,
        shootThrough: false,
        region: 'cutoff', // canal bloqué, le courant passe par la diode de corps
        statusFr: 'V_GS = 0 V MAIS la Source est à +12 V → La Diode de Corps S→D conduit (V_F ≈ 0,72 V) !',
        statusAr: 'البوابة مطفأة (V_GS = 0V) لكن الدايود الداخلي بين S و D يمرّر التيار عكسياً (0.72V)!',
        statusEn: 'V_GS = 0 V YET Source > Drain → Intrinsic S→D Body Diode conducts (V_F ≈ 0.72 V)!',
        warningFr: 'Un MOSFET ne bloque le courant que dans un sens (D→S) ; jamais en sens inverse !',
        warningAr: 'الموسفيت يقطع التيار في اتجاه واحد فقط (D→S)؛ في الاتجاه المعاكس يمرّ عبر الدايود الداخلي!',
        warningEn: 'A single MOSFET only blocks current D→S; current always flows freely S→D through its body diode!',
      };
    }

    const spikeV = p.flybackInstalled ? 12.7 : 96.0;
    const danger = !p.flybackInstalled;
    return {
      vgs: 0,
      vth: 1.6,
      vds: spikeV,
      vout: 0,
      igNA: 0.1,
      igPeakMA: 0,
      idA: danger ? 0.8 : 0,
      rdsOhms: danger ? 120 : 1e7,
      powerW: danger ? 7.5 : 0.01,
      tempC: danger ? 165 : 30,
      efficiencyPct: 96,
      spikeV,
      meterDeflection: 0,
      conducting: false,
      bodyDiodeActive: false,
      shootThrough: false,
      region: danger ? 'breakdown' : 'cutoff',
      statusFr: danger
        ? 'SURTENSION −L·dI/dt = +96 V à la coupure ! Claquage par avalanche du MOSFET !'
        : 'Diode roue libre 1N5819 active : pic écrêté à 12,7 V, MOSFET 100 % protégé.',
      statusAr: danger
        ? 'ارتفاع جهد حثّي قاتل +96V عند الفصل! انهيار الانهياري للموسفيت!'
        : 'دايود الحماية يمتص الطاقة الحثية: الجهد محصور عند 12.7V والموسفيت آمن.',
      statusEn: danger
        ? 'INDUCTIVE FLYBACK SPIKE +96 V at turn-off! Avalanche breakdown stresses the MOSFET!'
        : 'Flyback Schottky diode clamps kickback safely to 12.7 V — MOSFET protected.',
      warningFr: danger
        ? 'Posez impérativement une diode roue libre en parallèle inverse avec la bobine !'
        : undefined,
      warningAr: danger
        ? 'اربط دايود حماية بالتوازي المعكوس مع الملف أو المحرك فوراً!'
        : undefined,
      warningEn: danger
        ? 'Always connect a reverse flyback diode directly across any motor, solenoid, or relay coil!'
        : undefined,
    };
  }

  // CHAPTER 7: DC-DC Boost Converter
  if (p.chapterId === 7) {
    const D = Math.min(0.78, Math.max(0.02, p.boostDuty / 100));
    const idealVout = p.boostVin / (1 - D);
    const vout = Math.min(28, idealVout - 0.35); // subtract Schottky drop
    const iout = vout / 47; // e.g. 47 Ohm load
    const iin = (iout / (1 - D)) * 1.07;
    const eff = Math.max(78, 95 - D * 12);

    return {
      vgs: 5.0,
      vth: 1.6,
      vds: vout,
      vout,
      igNA: 0.1,
      igPeakMA: 120,
      idA: iin,
      rdsOhms: 0.022,
      powerW: iin * iin * 0.022 + 0.35 * iout,
      tempC: 34 + D * 22,
      efficiencyPct: eff,
      spikeV: vout,
      meterDeflection: 0,
      conducting: D > 0.05,
      bodyDiodeActive: false,
      shootThrough: false,
      region: 'ohmic',
      statusFr: `V_in = ${p.boostVin.toFixed(1)} V · D = ${p.boostDuty}% → V_out = ${vout.toFixed(1)} V (Rendement ${eff.toFixed(0)} %)`,
      statusAr: `الدخل ${p.boostVin.toFixed(1)}V · النسبة ${p.boostDuty}% ← الخرج المرفوع ${vout.toFixed(1)}V (كفاءة ${eff.toFixed(0)}%)`,
      statusEn: `V_in = ${p.boostVin.toFixed(1)} V · D = ${p.boostDuty}% → V_out = ${vout.toFixed(1)} V (${eff.toFixed(0)}% eff.)`,
      warningFr:
        p.boostDuty > 70
          ? 'À rapport cyclique > 70 %, les pertes dans la bobine et le MOSFET augmentent vite.'
          : undefined,
      warningAr:
        p.boostDuty > 70
          ? 'عند نسبة نبضات أكبر من 70% يقلّ مردود الدارة وترتفع خسائر الملف.'
          : undefined,
      warningEn:
        p.boostDuty > 70
          ? 'Above 70% duty cycle, coil & switch losses rise rapidly and voltage gain saturates.'
          : undefined,
    };
  }

  // CHAPTER 8: H-Bridge & Linear Constant-Current Electronic Load
  if (p.chapterId === 8) {
    if (p.exampleId === 'electronic-dc-load' || p.exampleId === 'linear-electronic-load') {
      const idA = p.targetCurrentA;
      const vRshunt = idA * 0.1;
      const vds = Math.max(0.2, p.vdd - vRshunt);
      const powerW = vds * idA;
      const tempC = Math.min(200, 26 + powerW * 6.5);
      return {
        vgs: 2.3 + idA * 0.35,
        vth: 1.6,
        vds,
        vout: vRshunt,
        igNA: 0.1,
        igPeakMA: 0,
        idA,
        rdsOhms: vds / Math.max(0.05, idA),
        powerW,
        tempC,
        efficiencyPct: 100,
        spikeV: 0,
        meterDeflection: 0,
        conducting: idA > 0,
        bodyDiodeActive: false,
        shootThrough: false,
        region: 'saturation',
        overheated: tempC > 135,
        statusFr: `Charge linéaire réglée à ${idA.toFixed(2)} A · P_MOSFET = V_DS × I_D = ${powerW.toFixed(1)} W`,
        statusAr: `تيار مسحوب ثابت = ${idA.toFixed(2)} A · الحرارة المبدّدة = ${powerW.toFixed(1)} W`,
        statusEn: `Linear sink locked at ${idA.toFixed(2)} A · Heat P = V_DS × I_D = ${powerW.toFixed(1)} W`,
        warningFr:
          powerW > 18
            ? `Dissipation ${powerW.toFixed(1)} W en zone linéaire ! Gros radiateur + ventilateur obligatoires.`
            : undefined,
        warningAr:
          powerW > 18
            ? `حرارة عالية ${powerW.toFixed(1)} W! المشتت الحراري والمروحة ضروريان هنا.`
            : undefined,
        warningEn:
          powerW > 18
            ? `High linear heat (${powerW.toFixed(1)} W)! Large heatsink and cooling fan required.`
            : undefined,
      };
    }

    // 4-MOSFET H-Bridge
    const active = p.hbridgeState === 'FWD' || p.hbridgeState === 'REV';
    const brake = p.hbridgeState === 'BRAKE';
    const idA = active ? 2.4 : 0;
    const powerW = active ? idA * idA * 0.09 : 0;

    return {
      vgs: active || brake ? 12 : 0,
      vth: 1.6,
      vds: active ? idA * 0.09 : 0,
      vout: p.hbridgeState === 'FWD' ? 11.8 : p.hbridgeState === 'REV' ? -11.8 : 0,
      igNA: 0.2,
      igPeakMA: 0,
      idA,
      rdsOhms: 0.09,
      powerW,
      tempC: 27 + powerW * 12,
      efficiencyPct: 98,
      spikeV: 0,
      meterDeflection: 0,
      conducting: active || brake,
      bodyDiodeActive: false,
      shootThrough: false,
      region: active || brake ? 'ohmic' : 'cutoff',
      statusFr:
        p.hbridgeState === 'FWD'
          ? 'Pont en H AVANT : Q1 (P-MOS) + Q4 (N-MOS) conduisent → +12 V → Moteur → GND'
          : p.hbridgeState === 'REV'
          ? 'Pont en H ARRIÈRE : Q2 (P-MOS) + Q3 (N-MOS) conduisent → inversion de sens !'
          : p.hbridgeState === 'BRAKE'
          ? 'Freinage dynamique : Q3 + Q4 (côté bas) court-circuitent la FCEM du moteur'
          : 'Roue libre : les 4 MOSFETs coupés (0 A)',
      statusAr:
        p.hbridgeState === 'FWD'
          ? 'جسر H للأمام: Q1 و Q4 يوصلان ← يدور المحرك للأمام'
          : p.hbridgeState === 'REV'
          ? 'جسر H للخلف: Q2 و Q3 يوصلان ← ينعكس اتجاه المحرك!'
          : p.hbridgeState === 'BRAKE'
          ? 'كبح ديناميكي: Q3 و Q4 يقصران المحرك لإيقافه بسرعة'
          : 'دوران حر: جميع الترانزستورات الأربعة مفصولة',
      statusEn:
        p.hbridgeState === 'FWD'
          ? 'H-Bridge FORWARD: Q1 (P-MOS) + Q4 (N-MOS) ON → clockwise drive'
          : p.hbridgeState === 'REV'
          ? 'H-Bridge REVERSE: Q2 (P-MOS) + Q3 (N-MOS) ON → reversed polarity'
          : p.hbridgeState === 'BRAKE'
          ? 'Dynamic BRAKE: both low-side N-MOSFETs Q3 + Q4 clamp motor terminals'
          : 'COAST: all 4 MOSFETs OFF',
    };
  }

  // Fallback
  return computeMosfetSimulation({ ...p, chapterId: 1 });
}

function computeMosfetCatalog(p: MosfetSimParams): MosfetSimReadout {
  switch (p.catalogId) {
    case 'mos-floating-touch':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 1, exampleId: 'floating-gate-memory' });
    case 'mos-5v-trap':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 2, exampleId: 'rdson-trap' });
    case 'mos-pmos-highside':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 3, exampleId: 'pmos-high-side', fetPolarity: 'PMOS' });
    case 'mos-reverse-polarity':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 3, exampleId: 'reverse-polarity-pmos', fetPolarity: 'PMOS' });
    case 'mos-cmos-inverter':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 4, exampleId: 'cmos-inverter' });
    case 'mos-night-switch': {
      // Automatic solar garden light via 100k LDR divider -> V_GS
      const ldrKOhm = 1 + Math.pow(p.luxLevel / 100, 1.8) * 180;
      const vgs = p.luxLevel <= 40 ? 4.2 : 1.1;
      const spec = FET_SPECS.irlz44n;
      const conducting = p.luxLevel <= 40;
      const idA = conducting ? 0.35 : 0;
      return {
        vgs,
        vth: spec.vth,
        vds: conducting ? 0.01 : 5.0,
        vout: conducting ? 4.99 : 0,
        igNA: 0.05,
        igPeakMA: 0,
        idA,
        rdsOhms: conducting ? spec.rdsMin : 1e7,
        powerW: conducting ? 0.003 : 0,
        tempC: 25,
        efficiencyPct: 99.9,
        spikeV: 0,
        meterDeflection: 0,
        conducting,
        bodyDiodeActive: false,
        shootThrough: false,
        region: conducting ? 'ohmic' : 'cutoff',
        statusFr: conducting
          ? `Nuit (${p.luxLevel}% lux, LDR ≈ ${Math.round(ldrKOhm)} kΩ) → V_GS = 4,2 V · Strip LED ON`
          : `Jour (${p.luxLevel}% lux) → V_GS = 1,1 V < V_th · 0 µA consommé`,
        statusAr: conducting
          ? `ليل (${p.luxLevel}%) ← V_GS = 4.2V ← شريط الإضاءة يعمل`
          : `نهار (${p.luxLevel}%) ← V_GS = 1.1V ← الاستهلاك صفر تقريباً`,
        statusEn: conducting
          ? `Dark (${p.luxLevel}% light) → V_GS = 4.2 V · LED Strip ON`
          : `Daylight (${p.luxLevel}% light) → V_GS = 1.1 V < V_th · Zero drain`,
      };
    }
    case 'mos-audio-pwm':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 5, exampleId: 'pwm-switching-loss' });
    case 'mos-flyback-clamp':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 6, exampleId: 'inductive-flyback' });
    case 'mos-boost-12v':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 7, exampleId: 'boost-converter' });
    case 'mos-hbridge-drive':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 8, exampleId: 'hbridge-motor' });
    case 'mos-dc-load':
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 8, exampleId: 'linear-electronic-load' });
    case 'mos-multimeter-tester': {
      // Pinout: 1 = Gate, 2 = Drain, 3 = Source
      let deflection = 0.02;
      let conducting = p.testerGateCharged;
      let bodyActive = false;

      if (p.testerType === 'shorted_gate') {
        deflection = 0.96;
        conducting = true;
      } else if (p.blackPin === p.redPin) {
        deflection = 1.0;
      } else if (p.testerType === 'nmos_gds') {
        // N-MOSFET pinout 1=G, 2=D, 3=S
        const dToS = p.blackPin === 2 && p.redPin === 3;
        const sToD = p.blackPin === 3 && p.redPin === 2;
        if (sToD) {
          // Body diode S -> D conducts in Diode/x10 mode!
          deflection = 0.72;
          bodyActive = true;
        } else if (dToS && p.testerGateCharged) {
          // Latched gate holds D->S open!
          deflection = 0.95;
          conducting = true;
        }
      } else {
        // P-MOSFET pinout 1=G, 2=D, 3=S
        const sToD = p.blackPin === 3 && p.redPin === 2;
        const dToS = p.blackPin === 2 && p.redPin === 3;
        if (dToS) {
          deflection = 0.72;
          bodyActive = true;
        } else if (sToD && p.testerGateCharged) {
          deflection = 0.95;
          conducting = true;
        }
      }

      return {
        vgs: p.testerGateCharged ? (p.testerType === 'pmos_gds' ? -3.2 : 3.2) : 0,
        vth: 2.0,
        vds: deflection > 0.7 ? 0.2 : 3.0,
        vout: 0,
        igNA: 0,
        igPeakMA: 0,
        idA: deflection > 0.7 ? 0.05 : 0,
        rdsOhms: deflection > 0.85 ? 0.05 : bodyActive ? 14 : 1e7,
        powerW: 0,
        tempC: 25,
        efficiencyPct: 100,
        spikeV: 0,
        meterDeflection: deflection,
        conducting,
        bodyDiodeActive: bodyActive,
        shootThrough: false,
        region: p.testerType === 'shorted_gate' ? 'breakdown' : conducting ? 'ohmic' : 'cutoff',
        statusFr:
          p.testerType === 'shorted_gate'
            ? 'MOSET HS ! Oxyde percé (court-circuit entre broches)'
            : bodyActive
            ? 'Diode de corps détectée (~0,55 V) : confirme D vs S !'
            : deflection > 0.85
            ? 'VERROUILLAGE GATE ACTIF : D–S proche de 0 Ω même sans toucher la grille !'
            : 'D–S isolé (∞ / OL) — chargez la grille G pour tester la mémoire',
        statusAr:
          p.testerType === 'shorted_gate'
            ? 'موسفيت تالف! قصر داخلي في الأقطاب'
            : bodyActive
            ? 'تم كشف الدايود الداخلي (~0.55V) بين S و D!'
            : deflection > 0.85
            ? 'البوابة مشحونة ومقفلة: المقاومة بين D و S قريبة من 0 Ω!'
            : 'معزول (OL / ∞) — المس البوابة G لشحنها وملاحظة بقاء التوصيل',
        statusEn:
          p.testerType === 'shorted_gate'
            ? 'BLOWN MOSFET! Shorted oxide across pins!'
            : bodyActive
            ? 'Body diode detected (~0.55 V) — confirms Source vs Drain!'
            : deflection > 0.85
            ? 'GATE LATCHED ON: D–S reads near 0 Ω even after moving probe off Gate!'
            : 'D–S Open (∞ / OL) — tap Gate to charge C_iss and test memory',
      };
    }
    default:
      return computeMosfetSimulation({ ...p, catalogId: undefined, chapterId: 1 });
  }
}

// ---------------------------------------------------------------------------
// Étages de puissance : N-MOS côté haut + bootstrap (ch. 3), demi-pont synchrone
// et temps mort (ch. 4), pont en H tout N-MOS contre P/N (ch. 8).
// ---------------------------------------------------------------------------
/** Durée d'un front de commutation (montée ou descente), ordre de grandeur pour un TO-220 piloté par un driver. */
export const T_EDGE = 50e-9;
/** Chute de la diode interne (body diode) d'un MOSFET de puissance. */
export const VF_BODY = 0.8;
/** Chute d'une diode Schottky de roue libre (SS34/SS54) à quelques ampères. */
export const VF_SCHOTTKY = 0.45;
/** Condensateur de bootstrap. */
export const C_BOOT = 100e-9;
/** Courant de repos de la partie flottante d'un driver (I_QBS), ordre de grandeur. */
export const I_QBS = 100e-6;
/** Charge de grille totale de l'IRLZ44N (datasheet : 48 nC max). */
export const QG_IRLZ44N = 48e-9;
/** Chute de la diode de bootstrap. */
export const VF_BOOT = 0.7;

export interface StageLoss {
  fr: string;
  ar: string;
  en: string;
  w: number;
}

export interface BuckDetail {
  d: number;
  dcm: boolean;
  /** Courant de bobine négatif en fin de période (synchrone en charge légère). */
  negI: boolean;
  dI: number;
  iPk: number;
  iVal: number;
  /** Fraction de période où la roue libre conduit (DCM : D2 < 1 − D). */
  d2: number;
  vRipple: number;
  lFor30: number;
  pin: number;
  /** Formes d'onde sur 2 périodes : t (0..2, en périodes), v_SW, i_L, Δv_out. */
  wave: { t: number; vsw: number; il: number; dv: number }[];
}

export interface ParDetail {
  n: number;
  i: number[];
  iCold: number[];
  r: number[];
  tj: number[];
  ts: number;
  pTot: number;
  runaway: boolean;
}

export interface SoaDetail {
  p: number;
  rth: number;
  tj: number;
  pMaxHere: number;
  rsaMax125: number;
  inSoa: boolean;
  limit: 'ok' | 'id' | 'vds' | 'pd' | 'thermal';
}

export interface MosStageDetail {
  kind: 'bootstrap' | 'half' | 'bridge' | 'buck' | 'parallel' | 'soa';
  buck?: BuckDetail;
  par?: ParDetail;
  soa?: SoaDetail;
  /** Potentiels de grille et de source du transistor du haut (par rapport à la masse). */
  vg: number;
  vs: number;
  /** Ondulation de la tension du condensateur de bootstrap sur une période (V). */
  droopV?: number;
  /** Puissance utile fournie à la charge (W). */
  pout: number;
  losses: StageLoss[];
  /** Résistance totale du chemin du courant (pont en H). */
  rPath?: number;
}

const fmtMw = (w: number) => (Math.abs(w) < 1 ? `${(w * 1000).toFixed(0)} mW` : `${w.toFixed(2)} W`);

/** N-MOS côté haut : source suiveur (grille à +U) ou driver bootstrap (grille à U + ≈ 11 V). */
export function bootstrapStage(p: MosfetSimParams): MosfetSimReadout & { stage: MosStageDetail } {
  const spec = FET_SPECS.irlz44n;
  const v = p.vdd;
  const rl = v / Math.max(0.1, p.loadCurrentA);
  const d = Math.min(1, Math.max(0, p.pwmDuty / 100));
  const f = p.pwmFreqKHz * 1e3;
  const k = fetK(spec, T_AMB);
  const off = (why: { fr: string; ar: string; en: string }, vgs: number, warn?: { fr: string; ar: string; en: string }) => ({
    vgs,
    vth: spec.vth,
    vds: v,
    vout: 0,
    igNA: 0.1,
    igPeakMA: 0,
    idA: 0,
    rdsOhms: 1e7,
    powerW: 0,
    tempC: T_AMB,
    efficiencyPct: 0,
    spikeV: 0,
    meterDeflection: 0,
    conducting: false,
    bodyDiodeActive: false,
    shootThrough: false,
    region: 'cutoff' as const,
    statusFr: why.fr,
    statusAr: why.ar,
    statusEn: why.en,
    warningFr: warn?.fr,
    warningAr: warn?.ar,
    warningEn: warn?.en,
    stage: { kind: 'bootstrap' as const, vg: vgs, vs: 0, pout: 0, losses: [] },
  });
  if (!p.highSideSwitchOn) {
    return off({ fr: 'Commande à 0 : Q1 bloqué, la charge est à 0 V', ar: 'الأمر 0: Q1 مقطوع، والحمل عند 0 V', en: 'Drive at 0: Q1 off, the load sits at 0 V' }, 0);
  }

  if (p.hsDrive === 'direct') {
    // Source suiveur : V_S = V_G − V_GS avec I_D = (V_G − V_GS)/R_L = K/2·(V_GS − V_th)²
    const vgate = v;
    let lo = spec.vth;
    let hi = vgate;
    for (let i = 0; i < 80; i++) {
      const mid = 0.5 * (lo + hi);
      const iSat = 0.5 * k * (mid - spec.vth) ** 2;
      const iLoad = (vgate - mid) / rl;
      if (iSat > iLoad) hi = mid;
      else lo = mid;
    }
    const vgs = 0.5 * (lo + hi);
    const id = (vgate - vgs) / rl;
    const vs = vgate - vgs;
    const pOn = vgs * id;
    const powerW = d * pOn;
    const pout = d * vs * id;
    const tempC = Math.min(250, T_AMB + powerW * spec.rthJA);
    return {
      vgs,
      vth: spec.vth,
      vds: vgs,
      vout: vs,
      igNA: 0.1,
      igPeakMA: 0,
      idA: id,
      rdsOhms: vgs / id,
      powerW,
      tempC,
      efficiencyPct: (100 * pout) / (pout + powerW),
      spikeV: 0,
      meterDeflection: 0,
      conducting: true,
      bodyDiodeActive: false,
      shootThrough: false,
      region: 'saturation',
      statusFr: `Grille à +${v.toFixed(0)} V : la source « suit » la grille. V_S = ${vs.toFixed(2)} V, V_GS = ${vgs.toFixed(2)} V à peine au-dessus de V_th : canal pincé, ${fmtMw(powerW)} dans Q1`,
      statusAr: `البوابة عند +${v.toFixed(0)} V: المصدر «يتبع» البوابة. V_S = ${vs.toFixed(2)} V وV_GS = ${vgs.toFixed(2)} V بالكاد فوق V_th: قناة مختنقة، و${fmtMw(powerW)} في Q1`,
      statusEn: `Gate at +${v.toFixed(0)} V: the source “follows” the gate. V_S = ${vs.toFixed(2)} V, V_GS = ${vgs.toFixed(2)} V barely above V_th: pinched channel, ${fmtMw(powerW)} in Q1`,
      warningFr: `Piège du N-MOS côté haut : la charge perd ${vgs.toFixed(1)} V et Q1 chauffe (≈ ${tempC.toFixed(0)} °C sans radiateur). Il faut une grille AU-DESSUS de +U : driver bootstrap.`,
      warningAr: `فخّ N-MOS في الجهة العليا: يفقد الحمل ${vgs.toFixed(1)} V ويسخن Q1 (≈ ${tempC.toFixed(0)} °C دون مشتّت). يلزم جهد بوابة أعلى من +U: مشغّل bootstrap.`,
      warningEn: `High-side N-MOS trap: the load loses ${vgs.toFixed(1)} V and Q1 heats up (≈ ${tempC.toFixed(0)} °C without heatsink). The gate must go ABOVE +U: bootstrap driver.`,
      stage: { kind: 'bootstrap', vg: vgate, vs, pout, losses: [{ fr: 'Q1 en régime linéaire', ar: 'Q1 في النظام الخطي', en: 'Q1 in linear mode', w: powerW }] },
    };
  }

  const vBoot = v - VF_BOOT; // tension initiale de C_boot (driver alimenté sous V_CC = U)
  if (d >= 1) {
    const tMs = 10;
    const vgsLeft = vBoot - (I_QBS / C_BOOT) * tMs * 1e-3;
    return off(
      {
        fr: `Rapport cyclique 100 % : C_boot n’est jamais rechargé. Après ${tMs} ms, V_GS = ${vgsLeft.toFixed(1)} V < V_th : Q1 se bloque`,
        ar: `نسبة 100 %: لا يُعاد شحن C_boot أبداً. بعد ${tMs} ms يصبح V_GS = ${vgsLeft.toFixed(1)} V < V_th: ينقطع Q1`,
        en: `100 % duty: C_boot is never recharged. After ${tMs} ms, V_GS = ${vgsLeft.toFixed(1)} V < V_th: Q1 turns off`,
      },
      Math.max(0, vgsLeft),
      {
        fr: `Le bootstrap a besoin d’un temps bas à chaque période pour recharger C_boot (I_QBS ≈ 100 µA vide 100 nF à 1 V/ms). Pour un 100 % permanent : pompe de charge ou P-MOS.`,
        ar: `يحتاج bootstrap إلى زمن منخفض في كل دورة لإعادة شحن C_boot (I_QBS ≈ 100 µA يفرّغ 100 nF بمعدّل 1 V/ms). للتشغيل الدائم 100 %: مضخّة شحن أو P-MOS.`,
        en: `Bootstrap needs a low time every period to recharge C_boot (I_QBS ≈ 100 µA drains 100 nF at 1 V/ms). For a permanent 100 %: charge pump or P-MOS.`,
      },
    );
  }
  const droop = (QG_IRLZ44N + (I_QBS * d) / f) / C_BOOT;
  const vgs = vBoot - droop / 2;
  const rds = Math.max(spec.rdsMin, 1 / (k * (vgs - spec.vth)));
  const id = v / (rl + rds);
  const vds = id * rds;
  const vs = v - vds;
  const pCond = d * id * id * rds;
  const pSw = v * id * T_EDGE * f;
  const powerW = pCond + pSw;
  const pout = d * vs * id;
  return {
    vgs,
    vth: spec.vth,
    vds,
    vout: vs,
    igNA: 0.1,
    igPeakMA: 0,
    idA: id,
    rdsOhms: rds,
    powerW,
    tempC: T_AMB + powerW * spec.rthJA,
    efficiencyPct: (100 * pout) / (pout + powerW),
    spikeV: 0,
    meterDeflection: 0,
    conducting: true,
    bodyDiodeActive: false,
    shootThrough: false,
    region: 'ohmic',
    statusFr: `Bootstrap : C_boot (chargé à ${vBoot.toFixed(1)} V) monte avec la source. V_G = ${(vs + vgs).toFixed(1)} V, V_GS = ${vgs.toFixed(1)} V : canal grand ouvert, ${fmtMw(powerW)} dans Q1`,
    statusAr: `Bootstrap: يرتفع C_boot (مشحون إلى ${vBoot.toFixed(1)} V) مع المصدر. V_G = ${(vs + vgs).toFixed(1)} V وV_GS = ${vgs.toFixed(1)} V: قناة مفتوحة تماماً، و${fmtMw(powerW)} في Q1`,
    statusEn: `Bootstrap: C_boot (charged to ${vBoot.toFixed(1)} V) rides up with the source. V_G = ${(vs + vgs).toFixed(1)} V, V_GS = ${vgs.toFixed(1)} V: channel wide open, ${fmtMw(powerW)} in Q1`,
    stage: {
      kind: 'bootstrap',
      vg: vs + vgs,
      vs,
      droopV: droop,
      pout,
      losses: [
        { fr: 'Conduction α·I²·R_DS', ar: 'التوصيل α·I²·R_DS', en: 'Conduction α·I²·R_DS', w: pCond },
        { fr: 'Commutation', ar: 'التبديل', en: 'Switching', w: pSw },
      ],
    },
  };
}

/** Demi-pont (buck) : Q1 en haut, Q2 en bas (synchrone) ou diode Schottky, courant de charge I constant. */
export function halfBridgeStage(p: MosfetSimParams): MosfetSimReadout & { stage: MosStageDetail } {
  const spec = FET_SPECS.irlz44n;
  const v = p.vdd;
  const i = p.loadCurrentA;
  const r = spec.rdsMin;
  const d = Math.min(0.95, Math.max(0.05, p.pwmDuty / 100));
  const f = p.pwmFreqKHz * 1e3;
  const td = p.deadTimeNs * 1e-9;
  const sync = p.syncRect;
  const fdt = Math.min(1 - d, 2 * td * f);
  const pCondH = d * i * i * r;
  const pSwH = v * i * T_EDGE * f;
  const losses: StageLoss[] = [
    { fr: 'Q1 conduction', ar: 'توصيل Q1', en: 'Q1 conduction', w: pCondH },
    { fr: 'Q1 commutation', ar: 'تبديل Q1', en: 'Q1 switching', w: pSwH },
  ];
  let vout: number;
  let shoot = false;
  let pShoot = 0;
  const iShort = v / (2 * r);
  if (sync) {
    const pCondL = Math.max(0, 1 - d - fdt) * i * i * r;
    const pDt = fdt * VF_BODY * i;
    losses.push({ fr: 'Q2 conduction', ar: 'توصيل Q2', en: 'Q2 conduction', w: pCondL }, { fr: 'Diode interne (temps mort)', ar: 'الثنائي الداخلي (الزمن الميت)', en: 'Body diode (dead time)', w: pDt });
    shoot = p.deadTimeNs < T_EDGE * 1e9;
    if (shoot) {
      const tOv = T_EDGE - td;
      pShoot = v * iShort * tOv * f;
      losses.push({ fr: 'Conduction croisée', ar: 'التوصيل المتقاطع', en: 'Shoot-through', w: pShoot });
    }
    vout = d * v - i * r - fdt * VF_BODY;
  } else {
    const pD = (1 - d) * VF_SCHOTTKY * i;
    losses.push({ fr: 'Diode Schottky D2', ar: 'ثنائي شوتكي D2', en: 'Schottky diode D2', w: pD });
    vout = d * (v - i * r) - (1 - d) * VF_SCHOTTKY;
  }
  const powerW = losses.reduce((a, l) => a + l.w, 0);
  const pout = Math.max(0, vout * i);
  const hottest = Math.max(pCondH + pSwH + pShoot / 2, powerW - pCondH - pSwH - pShoot / 2);
  const tempC = Math.min(250, T_AMB + hottest * spec.rthJA);
  const tdTxt = `${p.deadTimeNs} ns`;
  return {
    vgs: 10,
    vth: spec.vth,
    vds: i * r,
    vout,
    igNA: 0.2,
    igPeakMA: 0,
    idA: i,
    rdsOhms: r,
    powerW,
    tempC,
    efficiencyPct: (100 * pout) / (pout + powerW),
    spikeV: shoot ? v : 0,
    meterDeflection: 0,
    conducting: true,
    bodyDiodeActive: sync ? fdt > 0 : false,
    shootThrough: shoot,
    region: shoot ? 'breakdown' : 'ohmic',
    statusFr: sync
      ? shoot
        ? `Temps mort ${tdTxt} < front de 50 ns : Q1 et Q2 conduisent ensemble à chaque commutation (≈ ${iShort.toFixed(0)} A crête), ${fmtMw(pShoot)} perdus`
        : `Demi-pont synchrone : Q2 remplace la diode. Temps mort ${tdTxt} → la diode interne ne conduit que ${(fdt * 100).toFixed(2)} % du temps. Pertes ${fmtMw(powerW)}`
      : `Demi-pont non synchrone : la Schottky D2 conduit ${((1 - d) * 100).toFixed(0)} % du temps sous ${VF_SCHOTTKY} V. Pertes ${fmtMw(powerW)}`,
    statusAr: sync
      ? shoot
        ? `الزمن الميت ${tdTxt} < جبهة 50 ns: يوصل Q1 وQ2 معاً عند كل تبديل (≈ ${iShort.toFixed(0)} A ذروة)، ضياع ${fmtMw(pShoot)}`
        : `نصف جسر متزامن: يحلّ Q2 محلّ الثنائي. الزمن الميت ${tdTxt} ← لا يوصل الثنائي الداخلي إلا ${(fdt * 100).toFixed(2)} % من الوقت. الضياع ${fmtMw(powerW)}`
      : `نصف جسر غير متزامن: يوصل شوتكي D2 خلال ${((1 - d) * 100).toFixed(0)} % من الوقت تحت ${VF_SCHOTTKY} V. الضياع ${fmtMw(powerW)}`,
    statusEn: sync
      ? shoot
        ? `Dead time ${tdTxt} < 50 ns edge: Q1 and Q2 conduct together at every edge (≈ ${iShort.toFixed(0)} A peak), ${fmtMw(pShoot)} lost`
        : `Synchronous half bridge: Q2 replaces the diode. Dead time ${tdTxt} → the body diode only conducts ${(fdt * 100).toFixed(2)} % of the time. Losses ${fmtMw(powerW)}`
      : `Non-synchronous half bridge: Schottky D2 conducts ${((1 - d) * 100).toFixed(0)} % of the time at ${VF_SCHOTTKY} V. Losses ${fmtMw(powerW)}`,
    warningFr: shoot ? `Conduction croisée (shoot-through) : allongez le temps mort au-delà de la durée d’un front (≈ 50 ns).` : fdt > 0.05 ? `Temps mort trop long : la diode interne (0,8 V) conduit ${(fdt * 100).toFixed(1)} % du temps et ⟨u⟩ chute.` : undefined,
    warningAr: shoot ? `توصيل متقاطع (shoot-through): أطِل الزمن الميت ليتجاوز مدّة الجبهة (≈ 50 ns).` : fdt > 0.05 ? `الزمن الميت طويل جداً: يوصل الثنائي الداخلي (0.8 V) ${(fdt * 100).toFixed(1)} % من الوقت وينخفض ⟨u⟩.` : undefined,
    warningEn: shoot ? `Shoot-through: lengthen the dead time beyond one switching edge (≈ 50 ns).` : fdt > 0.05 ? `Dead time too long: the body diode (0.8 V) conducts ${(fdt * 100).toFixed(1)} % of the time and ⟨u⟩ drops.` : undefined,
    stage: { kind: 'half', vg: v + 10, vs: vout, pout, losses },
  };
}

/** Pont en H : P-MOS en haut / N-MOS en bas (PN) ou 4 N-MOS avec drivers bootstrap (NN). */
export function bridgeStage(p: MosfetSimParams): MosfetSimReadout & { stage: MosStageDetail } {
  const nn = p.bridgeTech === 'NN';
  const rHigh = nn ? FET_SPECS.irf540n.rdsMin : FET_SPECS.irf9540.rdsMin;
  const rLow = FET_SPECS.irf540n.rdsMin;
  const st = p.hbridgeState;
  const drive = st === 'FWD' || st === 'REV';
  const i = drive ? 2.4 : 0;
  const rPath = rHigh + rLow;
  const pHigh = i * i * rHigh;
  const pLow = i * i * rLow;
  const powerW = pHigh + pLow;
  const um = drive ? (p.vdd - i * rPath) * (st === 'REV' ? -1 : 1) : 0;
  const pout = Math.abs(um) * i;
  const vgsHigh = nn ? 10 : -p.vdd;
  const pair = st === 'FWD' ? 'Q1 + Q4' : st === 'REV' ? 'Q2 + Q3' : st === 'BRAKE' ? 'Q3 + Q4' : '—';
  const tech = nn ? { fr: '4 N-MOS IRF540N + 2 drivers IR2104', ar: '4 N-MOS IRF540N + مشغّلان IR2104', en: '4 N-MOS IRF540N + 2 IR2104 drivers' } : { fr: 'P-MOS IRF9540 en haut, N-MOS IRF540N en bas', ar: 'P-MOS IRF9540 في الأعلى وN-MOS IRF540N في الأسفل', en: 'P-MOS IRF9540 on top, N-MOS IRF540N below' };
  const gateTxt = nn ? `V_G(haut) = ${(p.vdd + 10).toFixed(0)} V` : `V_G(haut) = 0 V → V_GS = −${p.vdd.toFixed(0)} V`;
  return {
    vgs: drive ? vgsHigh : 0,
    vth: nn ? FET_SPECS.irf540n.vth : -FET_SPECS.irf9540.vth,
    vds: i * rHigh,
    vout: um,
    igNA: 0.2,
    igPeakMA: 0,
    idA: i,
    rdsOhms: rHigh,
    powerW,
    tempC: T_AMB + pHigh * FET_SPECS.irf540n.rthJA,
    efficiencyPct: drive ? (100 * pout) / (pout + powerW) : 0,
    spikeV: 0,
    meterDeflection: 0,
    conducting: drive || st === 'BRAKE',
    bodyDiodeActive: false,
    shootThrough: false,
    region: drive || st === 'BRAKE' ? 'ohmic' : 'cutoff',
    statusFr: drive
      ? `${tech.fr} · ${pair} conduisent · R du chemin = ${(rPath * 1000).toFixed(0)} mΩ → ${fmtMw(powerW)} perdus, U_M = ${um.toFixed(2)} V · ${gateTxt}`
      : st === 'BRAKE'
        ? `${tech.fr} · Freinage : ${pair} (bas) court-circuitent le moteur`
        : `${tech.fr} · Roue libre : les 4 transistors bloqués`,
    statusAr: drive
      ? `${tech.ar} · يوصل ${pair} · مقاومة المسار = ${(rPath * 1000).toFixed(0)} mΩ ← ضياع ${fmtMw(powerW)} وU_M = ${um.toFixed(2)} V`
      : st === 'BRAKE'
        ? `${tech.ar} · كبح: ${pair} (السفليان) يقصران المحرك`
        : `${tech.ar} · دوران حرّ: الترانزستورات الأربعة مقطوعة`,
    statusEn: drive
      ? `${tech.en} · ${pair} conduct · path R = ${(rPath * 1000).toFixed(0)} mΩ → ${fmtMw(powerW)} lost, U_M = ${um.toFixed(2)} V · ${gateTxt}`
      : st === 'BRAKE'
        ? `${tech.en} · Brake: ${pair} (low side) short the motor`
        : `${tech.en} · Coast: all 4 transistors off`,
    stage: {
      kind: 'bridge',
      vg: nn ? p.vdd + 10 : 0,
      vs: p.vdd,
      pout,
      rPath,
      losses: [
        { fr: nn ? 'Transistor haut (N)' : 'Transistor haut (P)', ar: nn ? 'الترانزستور العلوي (N)' : 'الترانزستور العلوي (P)', en: nn ? 'High-side (N)' : 'High-side (P)', w: pHigh },
        { fr: 'Transistor bas (N)', ar: 'الترانزستور السفلي (N)', en: 'Low-side (N)', w: pLow },
      ],
    },
  };
}

// ---------------------------------------------------------------------------
// ch. 9 : convertisseur abaisseur (buck) synchrone — dimensionnement de L et C
// ---------------------------------------------------------------------------
/** Résistance série de la bobine (DCR), ordre de grandeur d'une self de puissance 22 µH / 5 A. */
export const BUCK_DCR = 0.025;
/** ESR du condensateur de sortie (polymère). */
export const BUCK_ESR = 0.02;
/** Tension de commande de grille fournie par le driver. */
export const V_DRV = 10;

const stageBase = (o: Partial<MosfetSimReadout>): MosfetSimReadout => ({
  vgs: 10,
  vth: FET_SPECS.irlz44n.vth,
  vds: 0,
  vout: 0,
  igNA: 0.2,
  igPeakMA: 0,
  idA: 0,
  rdsOhms: FET_SPECS.irlz44n.rdsMin,
  powerW: 0,
  tempC: T_AMB,
  efficiencyPct: 0,
  spikeV: 0,
  meterDeflection: 0,
  conducting: true,
  bodyDiodeActive: false,
  shootThrough: false,
  region: 'ohmic',
  statusFr: '',
  statusAr: '',
  statusEn: '',
  ...o,
});

/** Régulation idéale de V_out : le rapport cyclique D s'ajuste pour tenir la consigne. */
export function buckDesign(p: MosfetSimParams): { detail: BuckDetail; losses: StageLoss[]; pout: number; ploss: number } {
  const vin = Math.max(1, p.vdd);
  const vo = Math.min(0.9 * vin, Math.max(0.5, p.buckVout));
  const io = Math.max(0.01, p.loadCurrentA);
  const f = Math.max(1, p.pwmFreqKHz) * 1e3;
  const L = Math.max(0.1, p.buckLuH) * 1e-6;
  const C = Math.max(1, p.buckCuF) * 1e-6;
  const r = FET_SPECS.irlz44n.rdsMin;
  const td = Math.max(0, p.deadTimeNs) * 1e-9;
  const sync = p.syncRect;
  const vf = VF_SCHOTTKY;
  let d = sync ? (vo + io * (r + BUCK_DCR)) / vin : (vo + vf + io * BUCK_DCR) / (vin - io * r + vf);
  d = Math.min(0.98, Math.max(0.01, d));
  let dI = ((vin - vo) * d) / (L * f);
  const losses: StageLoss[] = [];
  const pG = (sync ? 2 : 1) * QG_IRLZ44N * V_DRV * f;
  let dcm = false;
  let d2 = 1 - d;
  let iPk = io + dI / 2;
  let iVal = io - dI / 2;
  let vRipple: number;
  if (!sync && io < dI / 2) {
    // conduction discontinue : la Schottky se bloque quand i_L atteint 0
    dcm = true;
    const k = (vin - vo) * (1 + (vin - vo) / (vo + vf));
    d = Math.min(0.98, Math.sqrt((2 * io * L * f) / k));
    iPk = ((vin - vo) * d) / (L * f);
    d2 = (d * (vin - vo)) / (vo + vf);
    iVal = 0;
    dI = iPk;
    const irms2 = (iPk * iPk * (d + d2)) / 3;
    losses.push(
      { fr: 'Q1 conduction', ar: 'توصيل Q1', en: 'Q1 conduction', w: ((d * iPk * iPk) / 3) * r },
      { fr: 'Q1 commutation', ar: 'تبديل Q1', en: 'Q1 switching', w: 0.5 * vin * iPk * T_EDGE * f },
      { fr: 'Schottky D2', ar: 'شوتكي D2', en: 'Schottky D2', w: (vf * iPk * d2) / 2 },
      { fr: 'Bobine (DCR)', ar: 'الملف (DCR)', en: 'Inductor (DCR)', w: irms2 * BUCK_DCR },
      { fr: 'Commande de grille', ar: 'قيادة البوابة', en: 'Gate drive', w: pG },
    );
    const q = (0.5 * (iPk - io) ** 2 * (d + d2)) / (iPk * f);
    vRipple = q / C + iPk * BUCK_ESR;
  } else {
    const irms2 = io * io + (dI * dI) / 12;
    losses.push(
      { fr: 'Q1 conduction', ar: 'توصيل Q1', en: 'Q1 conduction', w: d * irms2 * r },
      { fr: 'Q1 commutation', ar: 'تبديل Q1', en: 'Q1 switching', w: 0.5 * vin * (Math.max(0, iVal) + Math.max(0, iPk)) * T_EDGE * f },
    );
    if (sync) {
      losses.push(
        { fr: 'Q2 conduction', ar: 'توصيل Q2', en: 'Q2 conduction', w: (1 - d) * irms2 * r },
        { fr: 'Diodes internes (temps mort)', ar: 'الثنائيات الداخلية (الزمن الميت)', en: 'Body diodes (dead time)', w: VF_BODY * td * f * (Math.abs(iPk) + Math.abs(iVal)) },
      );
    } else {
      losses.push({ fr: 'Schottky D2', ar: 'شوتكي D2', en: 'Schottky D2', w: (1 - d) * io * vf });
    }
    losses.push({ fr: 'Bobine (DCR)', ar: 'الملف (DCR)', en: 'Inductor (DCR)', w: irms2 * BUCK_DCR }, { fr: 'Commande de grille', ar: 'قيادة البوابة', en: 'Gate drive', w: pG });
    vRipple = dI / (8 * f * C) + dI * BUCK_ESR;
  }
  const pout = vo * io;
  const ploss = losses.reduce((a, l) => a + l.w, 0);
  // formes d'onde (2 périodes)
  const N = 400;
  const wave: BuckDetail['wave'] = [];
  const ilOf = (u: number) => {
    const x = u - Math.floor(u);
    if (dcm) return x < d ? (iPk * x) / d : x < d + d2 ? iPk * (1 - (x - d) / d2) : 0;
    return x < d ? iVal + (dI * x) / d : iPk - (dI * (x - d)) / (1 - d);
  };
  const vswOf = (u: number) => {
    const x = u - Math.floor(u);
    if (x < d) return vin;
    if (dcm) return x < d + d2 ? -vf : vo;
    return sync ? 0 : -vf;
  };
  let q = 0;
  const qs: number[] = [];
  for (let k = 0; k <= N; k++) {
    const u = (2 * k) / N;
    if (k > 0) q += ((ilOf(u) - io) * (2 / N)) / f;
    qs.push(q);
  }
  const mean = qs.reduce((a, b) => a + b, 0) / qs.length;
  for (let k = 0; k <= N; k++) {
    const u = (2 * k) / N;
    const il = ilOf(u);
    wave.push({ t: u, vsw: vswOf(u), il, dv: (qs[k] - mean) / C + (il - io) * BUCK_ESR });
  }
  return {
    detail: {
      d,
      dcm,
      negI: !dcm && iVal < 0,
      dI,
      iPk,
      iVal,
      d2,
      vRipple,
      lFor30: ((vin - vo) * (vo / vin)) / (0.3 * io * f),
      pin: pout + ploss,
      wave,
    },
    losses,
    pout,
    ploss,
  };
}

export function buckStage(p: MosfetSimParams): MosfetSimReadout & { stage: MosStageDetail } {
  const { detail: b, losses, pout, ploss } = buckDesign(p);
  const vo = Math.min(0.9 * p.vdd, Math.max(0.5, p.buckVout));
  const eff = (100 * pout) / (pout + ploss);
  const q1 = losses.filter((l) => l.fr.startsWith('Q1')).reduce((a, l) => a + l.w, 0);
  const ripplePct = (100 * b.dI) / Math.max(0.01, p.loadCurrentA);
  const mv = (v: number) => `${(v * 1000).toFixed(v < 0.1 ? 1 : 0)} mV`;
  const warn =
    ripplePct > 60 && !b.dcm
      ? {
          fr: `Ondulation ΔI_L = ${ripplePct.toFixed(0)} % de I_out : bobine trop petite pour cette fréquence. Visez 20 à 40 % → L ≈ ${(b.lFor30 * 1e6).toFixed(1)} µH pour 30 %.`,
          ar: `التموّج ΔI_L = ${ripplePct.toFixed(0)} % من I_out: الملف صغير جداً لهذا التردّد. استهدف 20 إلى 40 % ← L ≈ ${(b.lFor30 * 1e6).toFixed(1)} µH لـ 30 %.`,
          en: `Ripple ΔI_L = ${ripplePct.toFixed(0)} % of I_out: inductor too small for this frequency. Aim for 20 to 40 % → L ≈ ${(b.lFor30 * 1e6).toFixed(1)} µH for 30 %.`,
        }
      : b.negI
      ? {
          fr: `ΔI_L/2 > I_out : en synchrone, i_L devient négatif (${b.iVal.toFixed(2)} A) et l’énergie fait des allers-retours vers l’entrée. Les pertes fixes (grille, commutation) pèsent alors lourd ; beaucoup de contrôleurs passent en « émulation de diode » à faible charge.`,
          ar: `ΔI_L/2 > I_out: في الوضع المتزامن يصبح i_L سالباً (${b.iVal.toFixed(2)} A) وتتردّد الطاقة نحو الدخل. تصبح الضياعات الثابتة (البوابة، التبديل) ثقيلة؛ وتنتقل متحكّمات كثيرة إلى «محاكاة الثنائي» عند الحمل الخفيف.`,
          en: `ΔI_L/2 > I_out: in synchronous mode i_L goes negative (${b.iVal.toFixed(2)} A) and energy sloshes back to the input. Fixed losses (gate, switching) then weigh heavily; many controllers switch to diode emulation at light load.`,
        }
      : undefined;
  const mode = b.dcm
    ? { fr: 'conduction discontinue', ar: 'توصيل متقطّع', en: 'discontinuous conduction' }
    : { fr: 'conduction continue', ar: 'توصيل مستمرّ', en: 'continuous conduction' };
  return {
    ...stageBase({
      vds: p.loadCurrentA * FET_SPECS.irlz44n.rdsMin,
      vout: vo,
      idA: p.loadCurrentA,
      powerW: ploss,
      tempC: Math.min(250, T_AMB + q1 * FET_SPECS.irlz44n.rthJA),
      efficiencyPct: eff,
      bodyDiodeActive: p.syncRect,
      statusFr: `${p.vdd} V → ${vo.toFixed(1)} V · ${p.loadCurrentA} A : D = ${(b.d * 100).toFixed(1)} %, ${mode.fr}, ΔI_L = ${b.dI.toFixed(2)} A, Δv_out = ${mv(b.vRipple)}, η = ${eff.toFixed(1)} %`,
      statusAr: `${p.vdd} V ← ${vo.toFixed(1)} V · ${p.loadCurrentA} A: D = ${(b.d * 100).toFixed(1)} %، ${mode.ar}، ΔI_L = ${b.dI.toFixed(2)} A، Δv_out = ${mv(b.vRipple)}، η = ${eff.toFixed(1)} %`,
      statusEn: `${p.vdd} V → ${vo.toFixed(1)} V · ${p.loadCurrentA} A: D = ${(b.d * 100).toFixed(1)} %, ${mode.en}, ΔI_L = ${b.dI.toFixed(2)} A, Δv_out = ${mv(b.vRipple)}, η = ${eff.toFixed(1)} %`,
      warningFr: warn?.fr,
      warningAr: warn?.ar,
      warningEn: warn?.en,
    }),
    stage: { kind: 'buck', vg: p.vdd + V_DRV, vs: vo, pout, losses, buck: b },
  };
}

// ---------------------------------------------------------------------------
// ch. 10 : MOSFET en parallèle, aire de sécurité (SOA) et dissipateur — IRF540N (TO-220)
// ---------------------------------------------------------------------------
/** IRF540N (fiche Infineon/IR) : R_θJC 1,15 °C/W, R_θCS 0,50 °C/W (graissé), P_D 130 W à T_C = 25 °C, I_D 33 A, V_DSS 100 V, T_J max 175 °C. */
export const IRF540N_TH = { rjc: 1.15, rcs: 0.5, pd: 130, idMax: 33, vdss: 100, tjMax: 175, rja: 62 };

export function parallelStage(p: MosfetSimParams): MosfetSimReadout & { stage: MosStageDetail } {
  const n = Math.max(1, Math.min(4, Math.round(p.nPar)));
  const itot = Math.max(0.1, p.loadCurrentA);
  const r25 = FET_SPECS.irf540n.rdsMin;
  const r0 = Array.from({ length: n }, (_, k) => (k === 0 && n > 1 ? r25 * (1 - p.mismatchPct / 100) : r25));
  const share = (r: number[]) => {
    const g = r.map((x) => 1 / x);
    const gs = g.reduce((a, b) => a + b, 0);
    return g.map((x) => (itot * x) / gs);
  };
  const iCold = share(r0);
  const rjs = IRF540N_TH.rjc + IRF540N_TH.rcs;
  let tj = r0.map(() => T_AMB);
  let r = r0.slice();
  let i = iCold.slice();
  let ts = T_AMB;
  let runaway = false;
  for (let it = 0; it < 400; it++) {
    r = r0.map((x, k) => x * (1 + RDS_TEMPCO * (tj[k] - 25)));
    i = share(r);
    const pk = i.map((x, k) => x * x * r[k]);
    ts = T_AMB + pk.reduce((a, b) => a + b, 0) * p.rthSa;
    const nt = pk.map((x) => ts + x * rjs);
    if (nt.some((x) => x > 400)) {
      runaway = true;
      tj = nt;
      break;
    }
    tj = tj.map((x, k) => x + 0.5 * (nt[k] - x));
  }
  const pk = i.map((x, k) => x * x * r[k]);
  const pTot = pk.reduce((a, b) => a + b, 0);
  const tjMax = Math.max(...tj);
  const over = runaway || tjMax > IRF540N_TH.tjMax;
  const imb = (100 * (i[0] - itot / n)) / (itot / n);
  const imbCold = (100 * (iCold[0] - itot / n)) / (itot / n);
  const pout = 0;
  return {
    ...stageBase({
      vth: FET_SPECS.irf540n.vth,
      vds: i[0] * r[0],
      idA: itot,
      rdsOhms: 1 / r.reduce((a, b) => a + 1 / b, 0),
      powerW: pTot,
      tempC: Math.min(250, tjMax),
      efficiencyPct: 0,
      region: 'ohmic',
      overheated: over,
      statusFr: `${n} × IRF540N pour ${itot} A : ${i.map((x) => x.toFixed(1)).join(' / ')} A, pertes totales ${pTot.toFixed(1)} W, T_j max ${tjMax.toFixed(0)} °C${n > 1 ? ` · écart sur Q1 : ${imbCold.toFixed(0)} % à froid → ${imb.toFixed(0)} % à chaud` : ''}`,
      statusAr: `${n} × IRF540N لـ ${itot} A: ${i.map((x) => x.toFixed(1)).join(' / ')} A، ضياع كلّي ${pTot.toFixed(1)} W، أقصى T_j ${tjMax.toFixed(0)} °C${n > 1 ? ` · فرق Q1: ${imbCold.toFixed(0)} % بارداً ← ${imb.toFixed(0)} % ساخناً` : ''}`,
      statusEn: `${n} × IRF540N for ${itot} A: ${i.map((x) => x.toFixed(1)).join(' / ')} A, total losses ${pTot.toFixed(1)} W, max T_j ${tjMax.toFixed(0)} °C${n > 1 ? ` · Q1 imbalance: ${imbCold.toFixed(0)} % cold → ${imb.toFixed(0)} % hot` : ''}`,
      warningFr: over ? `T_j dépasse ${IRF540N_TH.tjMax} °C : R_DS(on) augmente avec la température, qui augmente les pertes… ajoutez un transistor ou un meilleur dissipateur.` : undefined,
      warningAr: over ? `T_j تتجاوز ${IRF540N_TH.tjMax} °C: يزداد R_DS(on) مع الحرارة فتزداد الضياعات… أضف ترانزستوراً أو مبدّداً أفضل.` : undefined,
      warningEn: over ? `T_j exceeds ${IRF540N_TH.tjMax} °C: R_DS(on) rises with temperature, which raises the losses… add a transistor or a better heatsink.` : undefined,
    }),
    stage: {
      kind: 'parallel',
      vg: 10,
      vs: 0,
      pout,
      losses: pk.map((w, k) => ({ fr: `Q${k + 1}`, ar: `Q${k + 1}`, en: `Q${k + 1}`, w })),
      par: { n, i, iCold, r, tj, ts, pTot, runaway },
    },
  };
}

export function soaStage(p: MosfetSimParams): MosfetSimReadout & { stage: MosStageDetail } {
  const th = IRF540N_TH;
  const vds = Math.max(0.1, p.linVds);
  const id = Math.max(0, p.loadCurrentA);
  const P = vds * id;
  const rth = p.heatsink ? th.rjc + th.rcs + p.rthSa : th.rja;
  const tj = T_AMB + P * rth;
  const pMaxHere = (th.tjMax - T_AMB) / rth;
  const rsaMax125 = (125 - T_AMB) / Math.max(1e-9, P) - th.rjc - th.rcs;
  const limit: SoaDetail['limit'] = id > th.idMax ? 'id' : vds > th.vdss ? 'vds' : P > th.pd ? 'pd' : tj > th.tjMax ? 'thermal' : 'ok';
  const inSoa = limit === 'ok';
  const why = {
    id: { fr: `I_D > ${th.idMax} A`, ar: `I_D > ${th.idMax} A`, en: `I_D > ${th.idMax} A` },
    vds: { fr: `V_DS > V_DSS = ${th.vdss} V`, ar: `V_DS > V_DSS = ${th.vdss} V`, en: `V_DS > V_DSS = ${th.vdss} V` },
    pd: { fr: `P > ${th.pd} W, même avec un boîtier maintenu à 25 °C`, ar: `P > ${th.pd} W حتى مع علبة عند 25 °C`, en: `P > ${th.pd} W, even with the case held at 25 °C` },
    thermal: { fr: `T_j = ${tj.toFixed(0)} °C > ${th.tjMax} °C avec ce refroidissement`, ar: `T_j = ${tj.toFixed(0)} °C > ${th.tjMax} °C مع هذا التبريد`, en: `T_j = ${tj.toFixed(0)} °C > ${th.tjMax} °C with this cooling` },
  };
  const w = limit === 'ok' ? (tj > 125 ? { fr: `T_j = ${tj.toFixed(0)} °C : dans la SOA, mais sans marge. Pour T_j ≤ 125 °C, il faut R_th(s-a) ≤ ${rsaMax125.toFixed(2)} K/W.`, ar: `T_j = ${tj.toFixed(0)} °C: داخل SOA لكن دون هامش. لـ T_j ≤ 125 °C يلزم R_th(s-a) ≤ ${rsaMax125.toFixed(2)} K/W.`, en: `T_j = ${tj.toFixed(0)} °C: inside the SOA, but with no margin. For T_j ≤ 125 °C you need R_th(s-a) ≤ ${rsaMax125.toFixed(2)} K/W.` } : undefined) : why[limit];
  return {
    ...stageBase({
      vgs: FET_SPECS.irf540n.vth + 1,
      vth: FET_SPECS.irf540n.vth,
      vds,
      vout: vds,
      idA: id,
      rdsOhms: id > 0 ? vds / id : 1e7,
      powerW: P,
      tempC: Math.min(999, tj),
      region: inSoa ? 'saturation' : 'breakdown',
      statusFr: `Régime linéaire : P = ${vds} V × ${id.toFixed(1)} A = ${P.toFixed(1)} W, R_th = ${rth.toFixed(2)} K/W → T_j = ${tj.toFixed(0)} °C (limite ${pMaxHere.toFixed(1)} W avec ce refroidissement)`,
      statusAr: `النظام الخطي: P = ${vds} V × ${id.toFixed(1)} A = ${P.toFixed(1)} W، R_th = ${rth.toFixed(2)} K/W ← T_j = ${tj.toFixed(0)} °C (الحدّ ${pMaxHere.toFixed(1)} W مع هذا التبريد)`,
      statusEn: `Linear mode: P = ${vds} V × ${id.toFixed(1)} A = ${P.toFixed(1)} W, R_th = ${rth.toFixed(2)} K/W → T_j = ${tj.toFixed(0)} °C (limit ${pMaxHere.toFixed(1)} W with this cooling)`,
      warningFr: w?.fr,
      warningAr: w?.ar,
      warningEn: w?.en,
    }),
    stage: { kind: 'soa', vg: 0, vs: 0, pout: 0, losses: [{ fr: 'Q1 (linéaire)', ar: 'Q1 (خطي)', en: 'Q1 (linear)', w: P }], soa: { p: P, rth, tj, pMaxHere, rsaMax125, inSoa, limit } },
  };
}
