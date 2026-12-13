import React, { useEffect, useMemo, useState } from 'react';
import {
  Cpu,
  Activity,
  Droplets,
  RotateCcw,
  Star,
} from 'lucide-react';
import { ChapterDef, Lang, tr } from '../types';
import { computeSimulation, fingerResistance, SimParams } from '../utils/physics';
import { InteractiveBoard3D } from './InteractiveBoard3D';
import { BjtPcbView } from './BjtPcbView';
import { LiveSchematicScope } from './LiveSchematicScope';
import { WaterValveAnalogy } from './WaterValveAnalogy';
import { playRelayClick, playTickSound } from '../utils/sound';
import { VoltageCalculationCard } from './VoltageCalculationCard';
import { computeBjtVoltageSteps } from '../utils/voltageCalculations';
import { LessonLayout } from './lesson/LessonLayout';
import { AmplifierAnalogy, AmplifierBoard, AmplifierScope } from './AmplifierViews';
import { AMP_DEFAULTS } from '../utils/amplifier';
import { BjtStageView } from './BjtStageView';

interface Props {
  chapters: ChapterDef[];
  activeChapterId: number;
  activeExampleId?: string;
  onSelectChapter: (id: number, exampleId?: string) => void;
  lang: Lang;
  teacherMode: boolean;
  muted: boolean;
  onToggleMute: () => void;
}

type StageView = 'board3d' | 'pcb' | 'schematic' | 'analogy';

export const ChapterWorkspace: React.FC<Props> = ({
  chapters,
  activeChapterId,
  activeExampleId,
  onSelectChapter,
  lang,
  teacherMode,
  muted,
  onToggleMute,
}) => {
  const chapter = useMemo(
    () => chapters.find((c) => c.id === activeChapterId) || chapters[0],
    [chapters, activeChapterId]
  );

  const [stageView, setStageView] = useState<StageView>('board3d');
  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    activeExampleId || chapter.examples[0].id
  );
  const [challengeStars, setChallengeStars] = useState<number | null>(null);

  const [params, setParams] = useState<SimParams>({
    chapterId: chapter.id,
    exampleId: selectedExampleId,
    pressure: 22,
    transistorType: 'NPN',
    batteryReversed: false,
    logicInput: 'FLOAT',
    capTriggered: false,
    capCharge: 0,
    capValueUF: 100,
    stages: 1,
    proximityCm: 6,
    latchedOn: false,
    luxLevel: 65,
    schmittState: false,
    clapActive: false,
    vinSwitch: 0.4,
    loadKind: 'motor',
    pwmDuty: 55,
    oscPhase: 0,
    oscSpeedR: 15,
    pumpPhase: 'A',
    cellVoltage: 1.5,
    battVoltage: 12.5,
    solarDiverted: false,
    dummyLoadEnabled: true,
    supplyV: 9.0,
    rSense: 22,
    rbSlider: 30,
    acSignalOn: true,
    stageLoadA: 1,
    lsDevice: 'single',
    lsBaseMA: 20,
    hsMode: 'follower',
    ppBias: 'B',
    ppVinPk: 2,
    hbTech: 'discrete',
    hbDir: 'fwd',
    regDevice: 'single',
    regVin: 12,
    regLimit: 'constant',
    regRl: 10,
    btIa: 3,
    btVbeMv: 20,
    btRe: 0,
    btRsa: 1.5,
    btVce: 40,
    btHeatsink: true,
  });

  // Sync chapter / example selection during render (not in an effect) so the
  // simulation never renders one frame with the previous chapter's params.
  const chapterKey = `${chapter.id}|${activeExampleId ?? ''}`;
  const [syncedChapterKey, setSyncedChapterKey] = useState(chapterKey);
  if (syncedChapterKey !== chapterKey) {
    setSyncedChapterKey(chapterKey);
    const nextEx =
      activeExampleId && chapter.examples.some((e) => e.id === activeExampleId)
        ? activeExampleId
        : chapter.examples[0].id;
    setSelectedExampleId(nextEx);
    setChallengeStars(null);
    setParams((prev) => ({
      ...prev,
      chapterId: chapter.id,
      exampleId: nextEx,
      capTriggered: false,
      capCharge: 0,
    }));
  }

  const exampleKey = `${chapter.id}|${selectedExampleId}`;
  const [syncedExampleKey, setSyncedExampleKey] = useState('');
  if (syncedExampleKey !== exampleKey) {
    setSyncedExampleKey(exampleKey);
    const d = AMP_DEFAULTS[selectedExampleId];
    setParams((prev) => ({
      ...prev,
      chapterId: chapter.id,
      exampleId: selectedExampleId,
      ...(chapter.id === 10 && d ? { ampIcUA: d.icUA, ampVinMV: d.vinMV, ampRe: d.re, ampRf: d.rf } : {}),
      ...(selectedExampleId === 'series-regulator' ? { regDevice: 'single' as const, regVin: 12, stageLoadA: 1 } : {}),
      ...(selectedExampleId === 'current-limit' ? { regLimit: 'constant' as const, regVin: 12, regRl: 10 } : {}),
      ...(selectedExampleId === 'bjt-parallel' ? { btIa: 3, btVbeMv: 20, btRe: 0, btRsa: 1.5 } : {}),
      ...(selectedExampleId === 'bjt-soa' ? { btVce: 40, btIa: 0.8, btHeatsink: true, btRsa: 1 } : {}),
    }));
  }

  // Ch 3 Capacitor charge animation loop
  useEffect(() => {
    if (params.chapterId !== 3 || !params.capTriggered || params.capCharge >= 1) return;
    const step = Math.max(0.012, 0.08 * (100 / params.capValueUF));
    const timer = window.setInterval(() => {
      setParams((prev) => {
        const next = Math.min(1, prev.capCharge + step);
        return { ...prev, capCharge: next };
      });
    }, 60);
    return () => window.clearInterval(timer);
  }, [params.chapterId, params.capTriggered, params.capCharge, params.capValueUF]);

  // Ch 6 Multivibrator / Chaser & Ch 7 Bike Flasher oscillation timer
  useEffect(() => {
    const isBikeFlasher = params.chapterId === 7 && params.exampleId === 'bike-flasher';
    if (params.chapterId !== 6 && !isBikeFlasher) return;
    const ms = isBikeFlasher ? 450 : Math.max(160, Math.min(1100, params.oscSpeedR * 28));
    const timer = window.setInterval(() => {
      setParams((prev) => {
        const nextPhase = (prev.oscPhase + 1) % 6;
        if (prev.chapterId === 6 && prev.exampleId === 'siren-tick') {
          const pitch = 380 + (nextPhase % 3) * 180;
          playTickSound(muted, pitch, 0.04);
        }
        return { ...prev, oscPhase: nextPhase };
      });
    }, ms);
    return () => window.clearInterval(timer);
  }, [params.chapterId, params.oscSpeedR, params.exampleId, muted]);

  // Ch 7 Charge Pump auto toggle
  useEffect(() => {
    if (params.chapterId !== 7 || params.exampleId !== 'charge-pump') return;
    const timer = window.setInterval(() => {
      setParams((prev) => ({ ...prev, pumpPhase: prev.pumpPhase === 'A' ? 'B' : 'A' }));
    }, 1100);
    return () => window.clearInterval(timer);
  }, [params.chapterId, params.exampleId]);

  const sim = useMemo(() => computeSimulation(params), [params]);

  const handleQuickAction = (action: string) => {
    if (action === 'latch-on') {
      setParams((p) => ({ ...p, latchedOn: true }));
    } else if (action === 'latch-off') {
      setParams((p) => ({ ...p, latchedOn: false }));
    }
  };


  const rbOhms = 100000 * Math.pow(100, params.rbSlider / 100);
  const rbLabel =
    rbOhms >= 1e6 ? `${(rbOhms / 1e6).toFixed(2)} MΩ` : `${(rbOhms / 1e3).toFixed(0)} kΩ`;


  // Chapitres 11 à 13 : une seule vue schéma (plus la carte PCB) — pas de platine 3D ni d'analogie animée.
  const isStage = chapter.id >= 11;
  const view: StageView = isStage && stageView !== 'pcb' ? 'schematic' : stageView;

  const benchEl = (
    <div className="flex flex-col gap-4">
      {/* Stage Visual Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-stone-200/80 dark:bg-stone-800 rounded-lg">
          {!isStage && <button
            type="button"
            onClick={() => setStageView('board3d')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              stageView === 'board3d'
                ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Platine 3D', 'اللوحة 3D', '3D Board')}</span>
          </button>}
          <button
            type="button"
            onClick={() => setStageView('pcb')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              stageView === 'pcb'
                ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Carte PCB', 'البطاقة الإلكترونية', 'PCB Board')}</span>
          </button>
          <button
            type="button"
            onClick={() => setStageView('schematic')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              view === 'schematic'
                ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Schéma & Oscillo', 'المخطط والراسم', 'Schematic & Scope')}</span>
          </button>
          {!isStage && <button
            type="button"
            onClick={() => setStageView('analogy')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              stageView === 'analogy'
                ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Analogie', 'تشبيه الصمّام', 'Analogy')}</span>
          </button>}
        </div>

        {teacherMode && (
          <div className="text-sm font-semibold text-stone-800 dark:text-stone-200">
            {chapter.title[lang]}
          </div>
        )}
      </div>

      {/* Visual Stage Content */}
      {stageView === 'pcb' && <BjtPcbView params={params} sim={sim} lang={lang} />}
      {view !== 'pcb' && isStage && <BjtStageView params={params} sim={sim} lang={lang} />}
      {stageView === 'board3d' && chapter.id === 10 && <AmplifierBoard params={params} lang={lang} />}
      {stageView === 'board3d' && chapter.id !== 10 && !isStage && (
        <InteractiveBoard3D
          params={params}
          sim={sim}
          lang={lang}
          onQuickAction={handleQuickAction}
        />
      )}
      {stageView === 'schematic' && chapter.id === 10 && <AmplifierScope params={params} lang={lang} />}
      {stageView === 'schematic' && chapter.id !== 10 && !isStage && (
        <LiveSchematicScope params={params} sim={sim} lang={lang} />
      )}
      {stageView === 'analogy' && chapter.id === 10 && (
        <AmplifierAnalogy
          params={params}
          lang={lang}
          analogyTitle={chapter.analogyTitle[lang]}
          analogyText={chapter.analogyText[lang]}
        />
      )}
      {stageView === 'analogy' && chapter.id !== 10 && !isStage && (
        <WaterValveAnalogy
          params={params}
          sim={sim}
          lang={lang}
          analogyTitle={chapter.analogyTitle[lang]}
          analogyText={chapter.analogyText[lang]}
        />
      )}

      {/* Parameter Controls Deck (Always clearly labeled with values & units) */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4 flex flex-col gap-4">
        {/* CH 1 Controls */}
        {chapter.id === 1 && (
          <label className="flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between font-medium">
              <span>
                {params.exampleId === 'plant'
                  ? tr(lang, 'Humidité du sol', 'رطوبة التربة', 'Soil moisture')
                  : tr(lang, 'Pression du doigt sur les fils', 'قوة الضغط بالإصبع', 'Finger pressure on leads')}
              </span>
              <span className="font-mono-num text-amber-700 dark:text-amber-400">
                {params.pressure}% · R ≈ {(fingerResistance(params.pressure) / 1000).toFixed(0)} kΩ
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={params.pressure}
              onChange={(e) => setParams((p) => ({ ...p, pressure: Number(e.target.value) }))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </label>
        )}

        {/* CH 2 Controls */}
        {chapter.id === 2 && (
          <div className="flex flex-col gap-3">
            {params.exampleId === 'logic-probe' ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-stone-500">
                  {tr(lang, 'Signal sur la pointe :', 'الإشارة على المجسّ:', 'Signal on probe tip:')}
                </span>
                {(['FLOAT', 'LOW', 'HIGH'] as const).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setParams((p) => ({ ...p, logicInput: lv }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                      params.logicInput === lv
                        ? 'bg-stone-900 text-white border-stone-900 dark:bg-amber-400 dark:text-stone-950'
                        : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {lv === 'FLOAT'
                      ? tr(lang, 'À vide (Flottant)', 'فراغ (بدون تلامس)', 'Open (Floating)')
                      : lv === 'LOW'
                      ? 'LOW (0 V)'
                      : 'HIGH (5 V)'}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  {(['NPN', 'PNP'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setParams((p) => ({ ...p, transistorType: t }))}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                        params.transistorType === t
                          ? 'bg-stone-900 text-white border-stone-900 dark:bg-amber-400 dark:text-stone-950'
                          : 'border-stone-300 dark:border-stone-700'
                      }`}
                    >
                      {t === 'NPN' ? 'NPN (BC547)' : 'PNP (BC557)'}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setParams((p) => ({ ...p, batteryReversed: !p.batteryReversed }))}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                      params.batteryReversed
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'border-stone-300 dark:border-stone-700'
                    }`}
                  >
                    {tr(lang, 'Inverser la batterie', 'اقلب البطارية', 'Reverse battery')}
                  </button>
                </div>
                <label className="flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between font-medium">
                    <span>{tr(lang, 'Pression de test', 'قوة الضغط', 'Test pressure')}</span>
                    <span className="font-mono-num">{params.pressure}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={params.pressure}
                    onChange={(e) => setParams((p) => ({ ...p, pressure: Number(e.target.value) }))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </label>
              </>
            )}
          </div>
        )}

        {/* CH 3 Controls (Capacitor Timing) */}
        {chapter.id === 3 && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setParams((p) => ({ ...p, capTriggered: true }))}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white cursor-pointer whitespace-nowrap"
              >
                {params.exampleId === 'courtesy-light'
                  ? tr(lang, 'Fermer la portière', 'إغلاق باب السيارة', 'Close car door')
                  : tr(lang, 'Toucher les fils (Charger C)', 'المس السلكين (شحن المكثف)', 'Touch leads (Charge C)')}
              </button>
              <button
                type="button"
                onClick={() => setParams((p) => ({ ...p, capTriggered: false, capCharge: 0 }))}
                className="px-4 py-2 rounded-lg text-xs font-semibold border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{tr(lang, 'Décharger le condensateur', 'تفريغ المكثف', 'Discharge capacitor')}</span>
              </button>
            </div>
            <label className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between font-medium">
                <span>{tr(lang, 'Capacité du condensateur C', 'سعة المكثف C', 'Capacitance C')}</span>
                <span className="font-mono-num text-sky-600 dark:text-sky-400">
                  {params.capValueUF} µF · {tr(lang, 'Charge', 'الشحن', 'Charge')} {Math.round(params.capCharge * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={470}
                step={10}
                value={params.capValueUF}
                onChange={(e) => setParams((p) => ({ ...p, capValueUF: Number(e.target.value) }))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </label>
          </div>
        )}

        {/* CH 4 Controls (Darlington, Second Simplest, 8M Static & Mains Hum 50Hz) */}
        {chapter.id === 4 && (
          <div className="flex flex-col gap-3">
            {params.exampleId === 'mains-hum' || params.exampleId === 'eight-million' ? (
              <label className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between font-medium">
                  <span>
                    {params.exampleId === 'eight-million'
                      ? tr(lang, 'Distance main / objet statique (cm)', 'بُعد اليد / الجسم المشحون (cm)', 'Hand / static object distance (cm)')
                      : tr(lang, 'Distance main / câble secteur (cm)', 'بُعد اليد / السلك عن الهوائي (cm)', 'Hand / mains wire distance (cm)')}
                  </span>
                  <span className="font-mono-num text-amber-700 dark:text-amber-400">{params.proximityCm} cm</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={params.proximityCm}
                  onChange={(e) => setParams((p) => ({ ...p, proximityCm: Number(e.target.value) }))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </label>
            ) : (
              <>
                {params.exampleId === 'second-simplest' ? (
                  <div className="text-xs font-mono-num px-3 py-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-500/30 text-amber-800 dark:text-amber-300">
                    {tr(
                      lang,
                      'Paire Darlington fixe : 2 transistors BC547 (Gain β = 200 × 200 = 40 000×)',
                      'ثنائي دارلنغتون ثابت: ترانزستوران BC547 (تضخيم ×40 000)',
                      'Fixed Darlington pair: 2 × BC547 transistors (Gain β = 200 × 200 = 40,000×)'
                    )}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {([1, 2, 3] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setParams((p) => ({ ...p, stages: n }))}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                          params.stages === n
                            ? 'bg-stone-900 text-white border-stone-900 dark:bg-amber-400 dark:text-stone-950'
                            : 'border-stone-300 dark:border-stone-700'
                        }`}
                      >
                        {n}{' '}
                        {tr(
                          lang,
                          n === 1 ? 'transistor (200×)' : `transistors (${Math.pow(200, n).toLocaleString('fr-FR')}×)`,
                          'ترانزستور',
                          n === 1 ? 'transistor (200×)' : `transistors (${Math.pow(200, n).toLocaleString('en-US')}×)`
                        )}
                      </button>
                    ))}
                  </div>
                )}
                <label className="flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between font-medium">
                    <span>{tr(lang, 'Effleurement d’entrée', 'قوة اللمس', 'Input touch pressure')}</span>
                    <span className="font-mono-num">{params.pressure}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={params.pressure}
                    onChange={(e) => setParams((p) => ({ ...p, pressure: Number(e.target.value) }))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </label>
              </>
            )}
          </div>
        )}

        {/* CH 5 Controls (Switches, Touch 4M7, LDR Schmitt, Clap, Motor/Relay) */}
        {chapter.id === 5 && (
          <div className="flex flex-col gap-3">
            {params.exampleId === 'touch-latch' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setParams((p) => ({ ...p, latchedOn: true }))}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    params.latchedOn ? 'bg-amber-500 text-stone-950' : 'bg-stone-200 dark:bg-stone-800'
                  }`}
                >
                  {tr(lang, 'Toucher pastille ON (Verrouiller)', 'لمس لوح ON (تثبيت)', 'Touch ON pad (Latch)')}
                </button>
                <button
                  type="button"
                  onClick={() => setParams((p) => ({ ...p, latchedOn: false }))}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    !params.latchedOn ? 'bg-rose-600 text-white' : 'bg-stone-200 dark:bg-stone-800'
                  }`}
                >
                  {tr(lang, 'Toucher pastille OFF (Couper)', 'لمس لوح OFF (إطفاء)', 'Touch OFF pad (Reset)')}
                </button>
              </div>
            )}

            {params.exampleId === 'dark-schmitt' && (
              <label className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between font-medium">
                  <span>{tr(lang, 'Luminosité ambiante sur la LDR', 'شدة الإضاءة على LDR', 'Ambient light on LDR')}</span>
                  <span className="font-mono-num">
                    {params.luxLevel}% · {params.schmittState ? 'ON (≤ 30%)' : 'OFF (≥ 55%)'}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={params.luxLevel}
                  onChange={(e) => {
                    const lux = Number(e.target.value);
                    setParams((p) => {
                      let next = p.schmittState;
                      if (lux <= 30) next = true;
                      else if (lux >= 55) next = false;
                      return { ...p, luxLevel: lux, schmittState: next };
                    });
                  }}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </label>
            )}

            {params.exampleId === 'clap-sound' && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playTickSound(muted, 1200, 0.06);
                    setParams((p) => ({ ...p, clapActive: true }));
                    window.setTimeout(() => {
                      setParams((p) => ({ ...p, clapActive: false }));
                    }, 2400);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white cursor-pointer whitespace-nowrap"
                >
                  {tr(lang, 'Clapper des mains ! (Impulsion 2,4 s)', 'صفّق بيديك! (إضاءة مؤقتة)', 'Clap hands! (2.4 s pulse)')}
                </button>
              </div>
            )}

            {params.exampleId === 'night-light' && (
              <label className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between font-medium">
                  <span>{tr(lang, 'Luminosité sur la LDR (Veilleuse 12 V)', 'شدة الإضاءة على LDR (مصباح ليلي 12V)', 'Light on LDR (12 V Night Light)')}</span>
                  <span className="font-mono-num">
                    {params.luxLevel}% · {params.luxLevel <= 40 ? tr(lang, 'Relais COLLÉ (ON)', 'المرحّل يعمل (ON)', 'Relay CLOSED (ON)') : tr(lang, 'Relais OUVERT (OFF)', 'المرحّل مفتوح (OFF)', 'Relay OPEN (OFF)')}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={params.luxLevel}
                  onChange={(e) => setParams((p) => ({ ...p, luxLevel: Number(e.target.value) }))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </label>
            )}

            {params.exampleId === 'motor-pwm' && (
              <label className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between font-medium">
                  <span>{tr(lang, 'Rapport cyclique PWM (Moteur 3 V)', 'نسبة نبضات PWM (محرك 3V)', 'PWM duty cycle (3 V Motor)')}</span>
                  <span className="font-mono-num text-amber-700 dark:text-amber-400">
                    {params.pwmDuty}% · {sim.icMA.toFixed(0)} mA
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={params.pwmDuty}
                  onChange={(e) => setParams((p) => ({ ...p, pwmDuty: Number(e.target.value) }))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </label>
            )}

            {params.exampleId === 'motor-relay' && (
              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  {(['motor', 'relay'] as const).map((lk) => (
                    <button
                      key={lk}
                      type="button"
                      onClick={() => setParams((p) => ({ ...p, loadKind: lk }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                        params.loadKind === lk
                          ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-stone-950'
                          : 'border-stone-300 dark:border-stone-700'
                      }`}
                    >
                      {lk === 'motor' ? tr(lang, 'Moteur DC', 'محرك', 'DC Motor') : tr(lang, 'Relais + Diode D1', 'مرحّل + دايود', 'Relay + Diode D1')}
                    </button>
                  ))}
                </div>
                <label className="flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between font-medium">
                    <span>{tr(lang, 'Tension d’entrée V_in (via 10 kΩ)', 'جهد الدخل V_in', 'Input voltage V_in (via 10 kΩ)')}</span>
                    <span className="font-mono-num">{params.vinSwitch.toFixed(1)} V</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={30}
                    value={Math.round(params.vinSwitch * 10)}
                    onChange={(e) => setParams((p) => ({ ...p, vinSwitch: Number(e.target.value) / 10 }))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </label>
              </div>
            )}
          </div>
        )}

        {/* CH 6 Controls (Oscillators & Sirens) */}
        {chapter.id === 6 && (
          <label className="flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between font-medium">
              <span>{tr(lang, 'Résistance de rythme R', 'مقاومة ضبط السرعة R', 'Timing resistor R')}</span>
              <span className="font-mono-num">{params.oscSpeedR.toFixed(1)} kΩ</span>
            </div>
            <input
              type="range"
              min={5}
              max={47}
              step={1}
              value={params.oscSpeedR}
              onChange={(e) => setParams((p) => ({ ...p, oscSpeedR: Number(e.target.value) }))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </label>
        )}

        {/* CH 7 Controls (1.5V Charge Pump & Joule Thief) */}
        {chapter.id === 7 && (
          <div className="flex flex-col gap-3">
            {params.exampleId === 'charge-pump' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setParams((p) => ({ ...p, pumpPhase: p.pumpPhase === 'A' ? 'B' : 'A' }))}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-stone-300 dark:border-stone-700 cursor-pointer whitespace-nowrap"
                >
                  {tr(lang, `Phase actuelle : ${params.pumpPhase} (Basculer)`, `الطور الحالي: ${params.pumpPhase}`, `Current phase: ${params.pumpPhase} (Toggle)`)}
                </button>
              </div>
            )}
            <label className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between font-medium">
                <span>{tr(lang, 'Tension de la pile (1,5 V neuf → 0,8 V usé)', 'جهد البطارية (1.5V إلى 0.8V)', 'Cell voltage (1.5 V fresh → 0.8 V flat)')}</span>
                <span className="font-mono-num">{params.cellVoltage.toFixed(2)} V</span>
              </div>
              <input
                type="range"
                min={80}
                max={150}
                value={Math.round(params.cellVoltage * 100)}
                onChange={(e) => setParams((p) => ({ ...p, cellVoltage: Number(e.target.value) / 100 }))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </label>
          </div>
        )}

        {/* CH 8 Controls (Solar Hysteresis & Constant Current) */}
        {chapter.id === 8 && (
          <div className="flex flex-col gap-3">
            {params.exampleId === 'constant-current' ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-stone-500">R_sense :</span>
                  {[120, 47, 22].map((rv) => (
                    <button
                      key={rv}
                      type="button"
                      onClick={() => setParams((p) => ({ ...p, rSense: rv }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono-num font-semibold border cursor-pointer ${
                        params.rSense === rv
                          ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-stone-950'
                          : 'border-stone-300 dark:border-stone-700'
                      }`}
                    >
                      {rv} Ω
                    </button>
                  ))}
                </div>
                <label className="flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between font-medium">
                    <span>{tr(lang, 'Tension d’alimentation variable', 'جهد المصدر المتغيّر', 'Variable supply voltage')}</span>
                    <span className="font-mono-num">{params.supplyV.toFixed(1)} V</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={150}
                    value={Math.round(params.supplyV * 10)}
                    onChange={(e) => setParams((p) => ({ ...p, supplyV: Number(e.target.value) / 10 }))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </label>
              </>
            ) : (
              <>
                <label className="flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between font-medium">
                    <span>{tr(lang, 'Tension batterie V_batt (Hystérésis 12,5–13,7 V)', 'جهد البطارية V_batt', 'Battery voltage V_batt (Hysteresis 12.5–13.7 V)')}</span>
                    <span className="font-mono-num">{params.battVoltage.toFixed(1)} V</span>
                  </div>
                  <input
                    type="range"
                    min={110}
                    max={145}
                    value={Math.round(params.battVoltage * 10)}
                    onChange={(e) => {
                      const v = Number(e.target.value) / 10;
                      setParams((p) => {
                        let div = p.solarDiverted;
                        if (v >= 13.7 && !div) {
                          div = true;
                          playRelayClick(muted, false);
                        } else if (v <= 12.5 && div) {
                          div = false;
                          playRelayClick(muted, true);
                        }
                        return { ...p, battVoltage: v, solarDiverted: div };
                      });
                    }}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setParams((p) => ({ ...p, dummyLoadEnabled: !p.dummyLoadEnabled }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                      params.dummyLoadEnabled
                        ? 'bg-orange-600 text-white border-orange-600'
                        : 'border-stone-300 dark:border-stone-700'
                    }`}
                  >
                    {params.dummyLoadEnabled
                      ? tr(lang, 'Avec charge factice 100 Ω (5 W)', 'مع الحِمل الوهمي 100Ω', 'With 100 Ω dummy load (5 W)')
                      : tr(lang, 'Sans charge factice', 'بدون الحِمل الوهمي', 'Without dummy load')}
                  </button>
                  <span className="text-xs font-mono-num text-stone-500">
                    {tr(lang, 'Coupure ≥ 13,7 V · Reprise ≤ 12,5 V', 'فصل ≥ 13.7V · عودة ≤ 12.5V', 'Cutout ≥ 13.7 V · Resume ≤ 12.5 V')}
                  </span>
                </div>
              </>
            )}
          </div>
        )}

        {/* CH 9 Controls (Half-Rail Challenge + AC Clipping) */}
        {chapter.id === 10 && (() => {
          const d = AMP_DEFAULTS[selectedExampleId] ?? AMP_DEFAULTS['ce-gain'];
          const vin = params.ampVinMV ?? d.vinMV;
          const icUA = params.ampIcUA ?? d.icUA;
          const re = params.ampRe ?? d.re;
          const rf = params.ampRf ?? d.rf;
          const vinMax = selectedExampleId === 'ce-gain' ? 40 : selectedExampleId === 'emitter-degeneration' ? 100 : 60;
          const chip = (active: boolean) =>
            `px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
              active
                ? 'border-amber-600 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30'
                : 'border-stone-300 dark:border-stone-700'
            }`;
          const rbMohm = (4.4 / (icUA * 1e-6 / 57)) / 1e6;
          return (
            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between font-medium">
                  <span>{tr(lang, 'Amplitude du signal d’entrée V_in (crête)', 'سعة إشارة الدخل V_in (قمة)', 'Input signal amplitude V_in (peak)')}</span>
                  <span className="font-mono-num text-sky-700 dark:text-sky-400">{vin.toFixed(1)} mV</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={vinMax}
                  step={0.5}
                  value={Math.min(vin, vinMax)}
                  onChange={(e) => setParams((p) => ({ ...p, ampVinMV: Number(e.target.value) }))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </label>

              {selectedExampleId === 'ce-gain' && (
                <label className="flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between font-medium">
                    <span>{tr(lang, 'Courant de repos I_C (via R_B)', 'تيار الراحة I_C (عبر R_B)', 'Quiescent current I_C (via R_B)')}</span>
                    <span className="font-mono-num text-amber-700 dark:text-amber-400">
                      {icUA.toFixed(0)} µA · R_B ≈ {rbMohm.toFixed(2)} MΩ · r_e ≈ {((25.85e-3 / (icUA * 1e-6))).toFixed(0)} Ω
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={190}
                    step={2}
                    value={icUA}
                    onChange={(e) => setParams((p) => ({ ...p, ampIcUA: Number(e.target.value) }))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </label>
              )}

              {(selectedExampleId === 'emitter-degeneration' || selectedExampleId === 'book-preamp') && (
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-medium">{tr(lang, 'Résistance d’émetteur R_E :', 'مقاومة الباعث R_E:', 'Emitter resistor R_E:')}</span>
                  {(selectedExampleId === 'book-preamp' ? [47, 100, 220] : [0, 47, 100, 220, 470]).map((v) => (
                    <button key={v} type="button" onClick={() => setParams((p) => ({ ...p, ampRe: v }))} className={chip(re === v)}>
                      {v === 0 ? tr(lang, 'aucune', 'بدون', 'none') : `${v} Ω`}
                    </button>
                  ))}
                </div>
              )}

              {selectedExampleId === 'book-preamp' && (
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-medium">{tr(lang, 'Contre-réaction R_F :', 'التغذية العكسية R_F:', 'Feedback R_F:')}</span>
                  {[1000, 4700, 10000, 22000, 47000].map((v) => (
                    <button key={v} type="button" onClick={() => setParams((p) => ({ ...p, ampRf: v }))} className={chip(rf === v)}>
                      {v >= 1000 ? `${v / 1000} kΩ` : `${v} Ω`}
                    </button>
                  ))}
                </div>
              )}

              <div className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {tr(
                  lang,
                  'Astuce : ouvrez l’onglet Oscillo pour comparer V_in et V_out, puis augmentez V_in : la sortie se déforme, puis s’écrête.',
                  'نصيحة: افتح تبويب الراسم لمقارنة V_in و V_out، ثم ارفع V_in حتى ترى الخرج يتشوّه ثم يُقصّ.',
                  'Tip: open the Scope tab to compare V_in and V_out, then raise V_in until the output distorts and then clips.'
                )}
              </div>
            </div>
          );
        })()}

        {chapter.id === 9 && (
          <div className="flex flex-col gap-3">
            <label className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between font-medium">
                <span>{tr(lang, 'Résistance de base R_B', 'مقاومة القاعدة R_B', 'Base resistor R_B')}</span>
                <span className="font-mono-num text-amber-700 dark:text-amber-400">
                  {rbLabel} → V_C = {sim.vc.toFixed(2)} V
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={params.rbSlider}
                onChange={(e) => {
                  setChallengeStars(null);
                  setParams((p) => ({ ...p, rbSlider: Number(e.target.value) }));
                }}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const d = Math.abs(sim.vc - 2.5);
                    setChallengeStars(d < 0.1 ? 3 : d < 0.3 ? 2 : d < 0.6 ? 1 : 0);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white cursor-pointer whitespace-nowrap"
                >
                  {tr(lang, 'Vérifier V_C = 2,50 V', 'تحقّق من نصف الجهد', 'Check V_C = 2.50 V')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStageView('schematic');
                    setParams((p) => ({ ...p, acSignalOn: !p.acSignalOn }));
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                    params.acSignalOn
                      ? 'border-sky-600 text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/30'
                      : 'border-stone-300 dark:border-stone-700'
                  }`}
                >
                  {params.acSignalOn
                    ? tr(lang, 'Signal AC injecté (Voir Oscillo)', 'إشارة AC مفعّلة', 'AC signal injected (See Scope)')
                    : tr(lang, 'Injecter un signal AC', 'حقن موجة AC', 'Inject AC signal')}
                </button>
              </div>

              {challengeStars !== null && (
                <div className="flex items-center gap-1 text-amber-500">
                  {[0, 1, 2].map((i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < challengeStars ? 'fill-amber-400 text-amber-500' : 'text-stone-300 dark:text-stone-700'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* CH 11 — étages de puissance */}
        {isStage && (() => {
          const chip = (active: boolean) =>
            `px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer whitespace-nowrap ${
              active
                ? 'border-amber-600 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30'
                : 'border-stone-300 dark:border-stone-700'
            }`;
          const set = (o: Partial<SimParams>) => setParams((p) => ({ ...p, ...o }));
          const seg = <T extends string>(label: string, value: T, opts: { v: T; l: string }[], key: keyof SimParams) => (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium">{label}</span>
              {opts.map((o) => (
                <button key={o.v} type="button" onClick={() => set({ [key]: o.v } as Partial<SimParams>)} className={chip(value === o.v)}>
                  {o.l}
                </button>
              ))}
            </div>
          );
          const slider = (label: string, valueTxt: string, value: number, min: number, max: number, step: number, key: keyof SimParams) => (
            <label className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between font-medium">
                <span>{label}</span>
                <span className="font-mono-num text-amber-700 dark:text-amber-400">{valueTxt}</span>
              </div>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => set({ [key]: Number(e.target.value) } as Partial<SimParams>)}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </label>
          );
          const ex = selectedExampleId;
          const iL = params.stageLoadA ?? 1;
          return (
            <div className="flex flex-col gap-3">
              {ex === 'bjt-lowside' && (
                <>
                  {seg(tr(lang, 'Transistor :', 'الترانزستور:', 'Transistor:'), params.lsDevice ?? 'single', [
                    { v: 'single', l: 'TIP31C (β ≈ 40)' },
                    { v: 'darlington', l: 'TIP120 Darlington (β ≥ 1000)' },
                  ], 'lsDevice')}
                  {slider(tr(lang, 'Courant de base I_B', 'تيار القاعدة I_B', 'Base current I_B'), `${params.lsBaseMA ?? 20} mA`, params.lsBaseMA ?? 20, 1, 120, 1, 'lsBaseMA')}
                </>
              )}
              {ex === 'bjt-highside' &&
                seg(tr(lang, 'Montage :', 'التركيب:', 'Circuit:'), params.hsMode ?? 'follower', [
                  { v: 'follower', l: tr(lang, 'NPN suiveur (piège)', 'NPN تابع (فخ)', 'NPN follower (trap)') },
                  { v: 'pnp', l: tr(lang, 'PNP saturé + BC547', 'PNP مشبع + BC547', 'Saturated PNP + BC547') },
                ], 'hsMode')}
              {(ex === 'bjt-lowside' || ex === 'bjt-highside' || ex === 'bjt-hbridge') &&
                slider(
                  ex === 'bjt-hbridge' ? tr(lang, 'Courant du moteur', 'تيار المحرك', 'Motor current') : tr(lang, 'Charge nominale (sous 12 V)', 'الحمل الاسمي (تحت 12 V)', 'Rated load (at 12 V)'),
                  ex === 'bjt-hbridge' ? `${iL.toFixed(1)} A` : `${iL.toFixed(2)} A · R_L = ${(12 / iL).toFixed(1)} Ω`,
                  iL,
                  ex === 'bjt-hbridge' ? 0.2 : 0.25,
                  ex === 'bjt-hbridge' ? 2 : 3,
                  ex === 'bjt-hbridge' ? 0.1 : 0.25,
                  'stageLoadA'
                )}
              {ex === 'push-pull' && (
                <>
                  {seg(tr(lang, 'Polarisation :', 'الاستقطاب:', 'Bias:'), params.ppBias ?? 'B', [
                    { v: 'B', l: tr(lang, 'Classe B (bases reliées)', 'الصنف B (قاعدتان موصولتان)', 'Class B (bases tied)') },
                    { v: 'AB', l: tr(lang, 'Classe AB (2 diodes)', 'الصنف AB (ثنائيان)', 'Class AB (2 diodes)') },
                  ], 'ppBias')}
                  {slider(tr(lang, 'Amplitude d’entrée V_in (crête)', 'سعة الدخل V_in (قمة)', 'Input amplitude V_in (peak)'), `${(params.ppVinPk ?? 2).toFixed(1)} V`, params.ppVinPk ?? 2, 0.2, 11.5, 0.1, 'ppVinPk')}
                </>
              )}
              {ex === 'series-regulator' && (
                <>
                  {seg(tr(lang, 'Ballast :', 'الموازن:', 'Pass transistor:'), params.regDevice ?? 'single', [
                    { v: 'single', l: 'TIP31C + Zener 5,6 V' },
                    { v: 'darlington', l: 'TIP120 + Zener 6,2 V' },
                  ], 'regDevice')}
                  {slider(tr(lang, 'Courant de charge visé (sous 5 V)', 'تيار الحمل المستهدف (تحت 5 V)', 'Target load current (at 5 V)'), `${iL.toFixed(2)} A · R_L = ${(5 / iL).toFixed(1)} Ω`, iL, 0.1, 2, 0.05, 'stageLoadA')}
                </>
              )}
              {ex === 'current-limit' && (
                <>
                  {seg(tr(lang, 'Protection :', 'الحماية:', 'Protection:'), params.regLimit ?? 'constant', [
                    { v: 'none', l: tr(lang, 'Aucune', 'بدون', 'None') },
                    { v: 'constant', l: tr(lang, 'Constante (R_S 0,47 Ω)', 'ثابتة (R_S 0.47 Ω)', 'Constant (R_S 0.47 Ω)') },
                    { v: 'foldback', l: tr(lang, 'Repliement (foldback)', 'بالانطواء (foldback)', 'Foldback') },
                  ], 'regLimit')}
                  {slider(tr(lang, 'Résistance de charge R_L', 'مقاومة الحمل R_L', 'Load resistance R_L'), (params.regRl ?? 10) === 0 ? tr(lang, '0 Ω (court-circuit)', '0 Ω (قصر)', '0 Ω (short)') : `${(params.regRl ?? 10).toFixed(1)} Ω`, params.regRl ?? 10, 0, 20, 0.5, 'regRl')}
                </>
              )}
              {(ex === 'series-regulator' || ex === 'current-limit') &&
                slider(tr(lang, 'Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in'), `${(params.regVin ?? 12).toFixed(1)} V`, params.regVin ?? 12, 6, 20, 0.5, 'regVin')}
              {ex === 'bjt-parallel' && (
                <>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-medium">{tr(lang, 'Ballast R_E :', 'موازنة R_E:', 'Ballast R_E:')}</span>
                    {[0, 0.1, 0.22, 0.47].map((v) => (
                      <button key={v} type="button" onClick={() => set({ btRe: v })} className={chip((params.btRe ?? 0) === v)}>
                        {`${v.toString().replace('.', lang === 'fr' ? ',' : '.')} Ω`}
                      </button>
                    ))}
                  </div>
                  {slider(tr(lang, 'Courant total', 'التيار الكلي', 'Total current'), `${(params.btIa ?? 3).toFixed(1)} A`, params.btIa ?? 3, 0.5, 5, 0.1, 'btIa')}
                  {slider(tr(lang, 'Écart de V_BE (Q1 plus bas)', 'فرق V_BE (Q1 أدنى)', 'V_BE mismatch (Q1 lower)'), `${params.btVbeMv ?? 20} mV`, params.btVbeMv ?? 20, 0, 40, 1, 'btVbeMv')}
                  {slider(tr(lang, 'Dissipateur commun R_θSA', 'المبدّد المشترك R_θSA', 'Shared heatsink R_θSA'), `${(params.btRsa ?? 1.5).toFixed(1)} K/W`, params.btRsa ?? 1.5, 0.3, 5, 0.1, 'btRsa')}
                </>
              )}
              {ex === 'bjt-soa' && (
                <>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-medium">{tr(lang, 'Montage :', 'التركيب:', 'Mounting:')}</span>
                    <button type="button" onClick={() => set({ btHeatsink: true })} className={chip(params.btHeatsink !== false)}>
                      {tr(lang, 'Sur dissipateur', 'على مبدّد', 'On heatsink')}
                    </button>
                    <button type="button" onClick={() => set({ btHeatsink: false })} className={chip(params.btHeatsink === false)}>
                      {tr(lang, 'Boîtier nu (62,5 K/W)', 'علبة عارية (62.5 K/W)', 'Bare package (62.5 K/W)')}
                    </button>
                  </div>
                  {slider('V_CE', `${params.btVce ?? 40} V`, params.btVce ?? 40, 1, 100, 1, 'btVce')}
                  {slider('I_C', `${(params.btIa ?? 0.8).toFixed(2)} A`, params.btIa ?? 0.8, 0.05, 6.5, 0.05, 'btIa')}
                  {params.btHeatsink !== false && slider(tr(lang, 'Dissipateur R_θSA', 'المبدّد R_θSA', 'Heatsink R_θSA'), `${(params.btRsa ?? 1).toFixed(1)} K/W`, params.btRsa ?? 1, 0.3, 10, 0.1, 'btRsa')}
                </>
              )}
              {ex === 'bjt-hbridge' && (
                <>
                  {seg(tr(lang, 'Pont :', 'الجسر:', 'Bridge:'), params.hbTech ?? 'discrete', [
                    { v: 'discrete', l: 'TIP42C / TIP41C' },
                    { v: 'darlington', l: 'TIP125 / TIP120' },
                    { v: 'l298', l: 'L298' },
                  ], 'hbTech')}
                  {seg(tr(lang, 'Commande :', 'الأمر:', 'Command:'), params.hbDir ?? 'fwd', [
                    { v: 'fwd', l: tr(lang, 'Avant Q1+Q4', 'أمام Q1+Q4', 'Forward Q1+Q4') },
                    { v: 'rev', l: tr(lang, 'Arrière Q2+Q3', 'خلف Q2+Q3', 'Reverse Q2+Q3') },
                    { v: 'brake', l: tr(lang, 'Freinage Q3+Q4', 'فرملة Q3+Q4', 'Brake Q3+Q4') },
                    { v: 'coast', l: tr(lang, 'Roue libre', 'دوران حر', 'Coast') },
                  ], 'hbDir')}
                </>
              )}
            </div>
          );
        })()}

        {/* Live Electrical Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs font-mono-num">
          <div>
            <div className="text-stone-500 dark:text-stone-400">I_B</div>
            <div className="text-sm font-semibold text-sky-600 dark:text-sky-400">
              {isStage ? `${(sim.ibUA / 1000).toFixed(sim.ibUA < 10000 ? 2 : 1)} mA` : `${sim.ibUA.toFixed(1)} µA`}
            </div>
          </div>
          <div>
            <div className="text-stone-500 dark:text-stone-400">I_C</div>
            <div className="text-sm font-semibold text-rose-600 dark:text-rose-400">
              {isStage ? `${(sim.icMA / 1000).toFixed(2)} A` : `${sim.icMA.toFixed(2)} mA`}
            </div>
          </div>
          <div>
            <div className="text-stone-500 dark:text-stone-400">V_CE / V_C</div>
            <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              {sim.vce.toFixed(2)} V
            </div>
          </div>
          <div>
            <div className="text-stone-500 dark:text-stone-400">
              {isStage ? tr(lang, 'P transistor(s)', 'P الترانزستور', 'P transistor(s)') : chapter.id === 10 ? tr(lang, 'β (gain en courant)', 'β (كسب التيار)', 'β (current gain)') : tr(lang, 'Gain actif', 'التضخيم', 'Active gain')}
            </div>
            <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {isStage
                ? `${(sim.powerW ?? 0) < 1 ? `${((sim.powerW ?? 0) * 1000).toFixed(0)} mW` : `${(sim.powerW ?? 0).toFixed(2)} W`}`
                : `×${sim.betaEff.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <LessonLayout
      chapters={chapters}
      activeChapterId={chapter.id}
      exampleId={selectedExampleId}
      onSelectChapter={onSelectChapter}
      onSelectExample={(id) => setSelectedExampleId(id)}
      lang={lang}
      teacherMode={teacherMode}
      muted={muted}
      trackKey="bjt"
      trackName={{ fr: 'Transistors BJT', ar: 'ترانزستورات BJT', en: 'BJT Transistors' }}
      accent="amber"
      analogyIcon={Droplets}
      report={<VoltageCalculationCard report={computeBjtVoltageSteps({ ...params, exampleId: selectedExampleId }, sim, lang)} lang={lang} accent="amber" />}
      bench={benchEl}
    />
  );
};
