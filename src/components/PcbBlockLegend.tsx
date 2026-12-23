import React from 'react';
import { Lang, tr } from '../types';
import { Zap, ShieldAlert, Cpu, CheckCircle2, MousePointerClick, X } from 'lucide-react';

export type PcbBlockState = 'on' | 'off' | 'fault' | 'live' | 'safe';

export interface PcbBlockDef {
  id: string;
  ref: string;
  color: string;
  title: { fr: string; ar: string; en: string };
  part: { fr: string; ar: string; en: string };
  signal: string;
  state: PcbBlockState;
  stateLabel?: { fr: string; ar: string; en: string };
  role: { fr: string; ar: string; en: string };
  checkTip: { fr: string; ar: string; en: string };
  icon?: 'power' | 'safety' | 'logic';
}

interface Props {
  lang: Lang;
  blocks: PcbBlockDef[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
  onHover?: (id: string | null) => void;
}

const STATE_BADGE: Record<PcbBlockState, string> = {
  on: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-600/40',
  live: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-600/40',
  safe: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-600/40',
  off: 'bg-[var(--bg-muted)] text-[var(--ink-2)] border-[var(--line)]',
  fault: 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-600/60',
};

const DEFAULT_STATE_LABEL: Record<PcbBlockState, { fr: string; ar: string; en: string }> = {
  on: { fr: 'ACTIF', ar: 'نشط', en: 'ON' },
  live: { fr: 'SOUS TENS.', ar: 'تحت التوتر', en: 'LIVE' },
  safe: { fr: 'SÉCURITÉ', ar: 'حماية', en: 'SAFE' },
  off: { fr: 'REPOS', ar: 'متوقف', en: 'OFF' },
  fault: { fr: 'PANNE', ar: 'عطل', en: 'FAULT' },
};

export const PcbBlockLegend: React.FC<Props> = ({ lang, blocks, activeId, onSelect, onHover }) => {
  const selected = activeId ? blocks.find((bl) => bl.id === activeId) ?? null : null;

  return (
    <div className="border-2 border-[var(--line)] bg-[var(--bg-surface)]">
      {/* Barre de titre */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--line)] bg-[var(--bg-muted)] px-3 py-2">
        <div className="flex items-center gap-2">
          <MousePointerClick className="w-3.5 h-3.5 text-[var(--riso-blue)] shrink-0" />
          <span className="font-mono text-[11px] font-black uppercase tracking-[0.14em] text-[var(--ink)]">
            {tr(
              lang,
              'Zones PCB & organes commandés',
              'مناطق اللوحة والأجزاء المُتحكَّم بها',
              'PCB zones & controlled parts'
            )}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-[var(--ink-2)]">
            {tr(
              lang,
              'Cliquez ou survolez un bloc pour l’isoler sur la carte',
              'انقر أو مرّر المؤشر لعزل المنطقة على اللوحة',
              'Click or hover a block to highlight it on the board'
            )}
          </span>
          {activeId && (
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="inline-flex items-center gap-1 border border-[var(--line)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--ink)] hover:border-[var(--riso-red)] hover:text-[var(--riso-red)] cursor-pointer"
            >
              <X className="w-3 h-3" />
              {tr(lang, 'Tout voir', 'إظهار الكل', 'Show all')}
            </button>
          )}
        </div>
      </div>

      {/* Grille des zones fonctionnelles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)]">
        {blocks.map((bl) => {
          const isActive = activeId === bl.id;
          const badgeCls = STATE_BADGE[bl.state];
          const badgeTxt = bl.stateLabel ?? DEFAULT_STATE_LABEL[bl.state];
          const Icon = bl.icon === 'safety' ? ShieldAlert : bl.icon === 'logic' ? Cpu : bl.state === 'on' ? CheckCircle2 : Zap;

          return (
            <button
              key={bl.id}
              type="button"
              onClick={() => onSelect(isActive ? null : bl.id)}
              onMouseEnter={() => onHover?.(bl.id)}
              onMouseLeave={() => onHover?.(null)}
              className={`group text-start p-2.5 transition-colors cursor-pointer bg-[var(--bg-surface)] hover:bg-[var(--bg-muted)] ${
                isActive ? 'ring-2 ring-inset ring-[var(--ink)] bg-[var(--bg-muted)]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="inline-block w-2.5 h-2.5 shrink-0 border border-black/30"
                    style={{ backgroundColor: bl.color }}
                  />
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--ink-2)] truncate"
                  >
                    {bl.ref}
                  </span>
                </div>
                <span
                  className={`shrink-0 border px-1.5 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider ${badgeCls}`}
                >
                  {tr(lang, badgeTxt.fr, badgeTxt.ar, badgeTxt.en)}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: bl.color }} />
                <span className="text-[12px] font-extrabold text-[var(--ink)] truncate">
                  {tr(lang, bl.title.fr, bl.title.ar, bl.title.en)}
                </span>
              </div>

              <div className="mt-0.5 text-[11px] text-[var(--ink-2)] leading-snug">
                <span className="font-semibold text-[var(--ink)]">→ </span>
                {tr(lang, bl.part.fr, bl.part.ar, bl.part.en)}
              </div>

              <div
                dir="ltr"
                className="mt-1.5 inline-block border border-[var(--line)] bg-[var(--bg-paper)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--ink)]"
              >
                {bl.signal}
              </div>
            </button>
          );
        })}
      </div>

      {/* Détail du bloc sélectionné */}
      {selected && (
        <div
          className="border-t-2 border-[var(--line)] bg-[var(--bg-paper)] px-3.5 py-3"
          style={{ borderInlineStartWidth: '4px', borderInlineStartColor: selected.color }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-3 h-3 border border-black/30"
                style={{ backgroundColor: selected.color }}
              />
              <span className="text-[13px] font-black text-[var(--ink)]">
                {tr(lang, selected.title.fr, selected.title.ar, selected.title.en)}
              </span>
              <span
                dir="ltr"
                className="border border-[var(--line)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--ink-2)]"
              >
                {selected.ref}
              </span>
            </div>
            <span
              dir="ltr"
              className="font-mono text-[10px] font-black text-[var(--ink)] bg-[var(--bg-muted)] px-2 py-0.5 border border-[var(--line)]"
            >
              {selected.signal}
            </span>
          </div>
          <p className="text-[12px] text-[var(--ink)] leading-relaxed mb-1.5">
            {tr(lang, selected.role.fr, selected.role.ar, selected.role.en)}
          </p>
          <p className="text-[11px] text-[var(--ink-2)] leading-relaxed">
            <span className="font-mono font-black uppercase text-[var(--riso-blue)] me-1.5">
              {tr(lang, 'Contrôle / mesure :', 'فحص / قياس:', 'Test / check:')}
            </span>
            {tr(lang, selected.checkTip.fr, selected.checkTip.ar, selected.checkTip.en)}
          </p>
        </div>
      )}
    </div>
  );
};
