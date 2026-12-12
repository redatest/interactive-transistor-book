import React from 'react';

// Track emblems (moved from the former home cards). Size is set by the caller.
export const TRACK_EMBLEMS: Record<string, (cls: string) => React.ReactElement> = {
  resistor: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
      <line x1="12" y1="50" x2="98" y2="50" stroke="#cbd5e1" strokeWidth="2.4" />
      <rect x="30" y="39" width="50" height="22" rx="8" fill="#d6c3a0" stroke="#fda4af" strokeWidth="1.4" />
      <rect x="38" y="39" width="4" height="22" fill="#eab308" />
      <rect x="47" y="39" width="4" height="22" fill="#7c3aed" />
      <rect x="56" y="39" width="4" height="22" fill="#dc2626" />
      <rect x="70" y="39" width="3" height="22" fill="#ca8a04" />
      <text x="55" y="80" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#fda4af">4,7 kΩ</text>
    </svg>
  ),
  kirchhoff: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
      <rect x="26" y="28" width="58" height="44" rx="4" fill="none" stroke="#34d399" strokeWidth="2.2" />
      <line x1="55" y1="28" x2="55" y2="72" stroke="#38bdf8" strokeWidth="2.2" />
      <circle cx="55" cy="28" r="4.5" fill="#fbbf24" />
      <circle cx="55" cy="72" r="4.5" fill="#2dd4bf" />
      <path d="M 35 55 A 7 7 0 1 1 46 55" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
      <path d="M 64 55 A 7 7 0 1 1 75 55" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="55" y="20" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#fbbf24">Nœud A</text>
    </svg>
  ),
  capacitor: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#d946ef" strokeWidth="2" />
      <line x1="14" y1="50" x2="47" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1="63" y1="50" x2="96" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1="47" y1="28" x2="47" y2="72" stroke="#f0abfc" strokeWidth="5" />
      <line x1="63" y1="28" x2="63" y2="72" stroke="#f0abfc" strokeWidth="5" />
      <text x="38" y="33" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#fca5a5">+</text>
      <text x="72" y="33" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#93c5fd">−</text>
      <text x="55" y="94" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#f5d0fe">C</text>
    </svg>
  ),
  inductor: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#8b5cf6" strokeWidth="2" />
      <line x1="14" y1="54" x2="25" y2="54" stroke="#e2e8f0" strokeWidth="2.5" />
      <path d="M25,54 a7.5,7.5 0 0 1 15,0 a7.5,7.5 0 0 1 15,0 a7.5,7.5 0 0 1 15,0 a7.5,7.5 0 0 1 15,0" fill="none" stroke="#a78bfa" strokeWidth="3" />
      <line x1="85" y1="54" x2="96" y2="54" stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1="26" y1="36" x2="84" y2="36" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3" />
      <polygon points="84,32 92,36 84,40" fill="#38bdf8" />
      <text x="55" y="76" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#c4b5fd">L</text>
    </svg>
  ),
  diode: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
      <line x1="14" y1="50" x2="42" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1="68" y1="50" x2="96" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
      <polygon points="42,34 42,66 66,50" fill="#a5b4fc" />
      <line x1="67" y1="33" x2="67" y2="67" stroke="#a5b4fc" strokeWidth="4" />
      <text x="30" y="40" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">A</text>
      <text x="80" y="40" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">K</text>
      <text x="55" y="94" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#c7d2fe">PN</text>
    </svg>
  ),
  zener: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#14b8a6" strokeWidth="2" />
      <line x1="14" y1="50" x2="44" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
      <polygon points="44,36 44,64 66,50" fill="#2dd4bf" />
      <path d="M60,32 L66,36 L66,64 L72,68" fill="none" stroke="#2dd4bf" strokeWidth="3" />
      <line x1="66" y1="50" x2="96" y2="50" stroke="#e2e8f0" strokeWidth="2.5" />
      <text x="55" y="82" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#99f6e4">Z</text>
    </svg>
  ),
  motor: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#f97316" strokeWidth="2" />
      <path d="M27,50 A28,28 0 0 1 41,26" fill="none" stroke="#ef4444" strokeWidth="6" />
      <path d="M83,50 A28,28 0 0 1 69,74" fill="none" stroke="#3b82f6" strokeWidth="6" />
      <circle cx="55" cy="50" r="15" fill="#334155" stroke="#fb923c" strokeWidth="2" />
      <line x1="44" y1="50" x2="66" y2="50" stroke="#fdba74" strokeWidth="3" />
      <circle cx="55" cy="50" r="3" fill="#fed7aa" />
      <text x="55" y="94" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#fed7aa">M</text>
    </svg>
  ),
  bjt: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="58" cy="50" r="38" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
      <line x1="16" y1="50" x2="46" y2="50" stroke="#38bdf8" strokeWidth="2.5" />
      <line x1="46" y1="30" x2="46" y2="70" stroke="#e2e8f0" strokeWidth="3.5" />
      <line x1="46" y1="40" x2="72" y2="22" stroke="#f59e0b" strokeWidth="2.5" />
      <line x1="46" y1="60" x2="72" y2="78" stroke="#f59e0b" strokeWidth="2.5" />
      <polygon points="70,76 58,74 64,65" fill="#f59e0b" />
      <text x="10" y="45" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#38bdf8">B</text>
      <text x="76" y="24" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#f59e0b">C</text>
      <text x="76" y="83" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#f59e0b">E</text>
    </svg>
  ),
  mosfet: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="58" cy="50" r="38" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <line x1="16" y1="62" x2="43" y2="62" stroke="#38bdf8" strokeWidth="2.5" />
      <line x1="43" y1="30" x2="43" y2="68" stroke="#38bdf8" strokeWidth="3" />
      <line x1="51" y1="30" x2="51" y2="39" stroke="#e2e8f0" strokeWidth="3" />
      <line x1="51" y1="45" x2="51" y2="55" stroke="#e2e8f0" strokeWidth="3" />
      <line x1="51" y1="61" x2="51" y2="70" stroke="#e2e8f0" strokeWidth="3" />
      <line x1="51" y1="34" x2="73" y2="34" stroke="#f59e0b" strokeWidth="2.2" />
      <line x1="73" y1="18" x2="73" y2="34" stroke="#f59e0b" strokeWidth="2.2" />
      <line x1="51" y1="50" x2="73" y2="50" stroke="#e2e8f0" strokeWidth="2" />
      <line x1="51" y1="66" x2="73" y2="66" stroke="#e2e8f0" strokeWidth="2.2" />
      <line x1="73" y1="50" x2="73" y2="82" stroke="#e2e8f0" strokeWidth="2.2" />
      <polygon points="54,50 63,46 63,54" fill="#38bdf8" />
      <text x="10" y="57" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#38bdf8">G</text>
      <text x="79" y="26" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#f59e0b">D</text>
      <text x="79" y="80" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">S</text>
    </svg>
  ),
  thyristor: (cls) => (
    <svg viewBox="0 0 110 100" className={cls} direction="ltr" aria-hidden="true">
      <circle cx="55" cy="50" r="38" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
      <line x1="55" y1="6" x2="55" y2="30" stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1="55" y1="70" x2="55" y2="94" stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1="35" y1="30" x2="75" y2="30" stroke="#22d3ee" strokeWidth="3" />
      <line x1="35" y1="70" x2="75" y2="70" stroke="#22d3ee" strokeWidth="3" />
      <polygon points="37,30 55,30 46,70" fill="rgba(34,211,238,0.25)" stroke="#22d3ee" strokeWidth="2" />
      <polygon points="55,70 73,70 64,30" fill="rgba(34,211,238,0.25)" stroke="#22d3ee" strokeWidth="2" />
      <line x1="64" y1="70" x2="86" y2="84" stroke="#f59e0b" strokeWidth="2.5" />
      <text x="61" y="16" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">MT2</text>
      <text x="61" y="92" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">MT1</text>
      <text x="88" y="80" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#f59e0b">G</text>
    </svg>
  ),
};
