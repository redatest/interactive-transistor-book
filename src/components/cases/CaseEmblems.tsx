import React from 'react';
import { PracticalCaseId } from '../../data/practicalCases';
import smpsImg from '../../assets/images/cad_case_smps_1797778794646.jpg';
import motorImg from '../../assets/images/cad_case_motor_1797778795208.jpg';
import liionImg from '../../assets/images/cad_case_liion_1797778794804.jpg';
import audioImg from '../../assets/images/cad_case_audio_1797778795623.jpg';
import dimmerImg from '../../assets/images/cad_case_dimmer_1797778796561.jpg';
import inverterImg from '../../assets/images/cad_case_inverter_1797778795659.jpg';

const cadImg = (src: string, alt: string) => (cls: string) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    draggable={false}
    referrerPolicy="no-referrer"
    className={`${cls} object-contain select-none mix-blend-multiply`}
  />
);

/** Crisp isometric 3D CAD-style studio SVGs for the remaining 7 practical case cards. */
const IsoBldc = (cls: string) => (
  <svg viewBox="0 0 64 64" className={cls} aria-hidden="true">
    <ellipse cx="32" cy="52" rx="20" ry="6" fill="#0f2d46" opacity="0.1" />
    <path d="M16 26l16-9 16 9v14l-16 9-16-9z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M16 26l16 9 16-9-16-9z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M32 35v14l16-9V26z" fill="#94a3b8" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
    <ellipse cx="32" cy="26" rx="9" ry="5" fill="#d97706" stroke="#78350f" strokeWidth="1" />
    <circle cx="32" cy="25" r="3" fill="#475569" />
    <path d="M22 44l-5 4M32 49v5M42 44l5 4" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M32 49v5" stroke="#eab308" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M42 44l5 4" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const IsoMppt = (cls: string) => (
  <svg viewBox="0 0 64 64" className={cls} aria-hidden="true">
    <ellipse cx="32" cy="52" rx="20" ry="5.5" fill="#0f2d46" opacity="0.1" />
    <polygon points="10,31 34,15 54,27 30,43" fill="#1e3a8a" stroke="#0f172a" strokeWidth="1.3" strokeLinejoin="round" />
    <polygon points="10,31 30,43 30,46 10,34" fill="#94a3b8" stroke="#475569" strokeWidth="1" strokeLinejoin="round" />
    <polygon points="30,43 54,27 54,30 30,46" fill="#64748b" stroke="#475569" strokeWidth="1" strokeLinejoin="round" />
    <path d="M18,26l20,12M26,20.5l20,12M18,36l24-16M24,39.5l24-16" stroke="#93c5fd" strokeWidth="1" opacity="0.85" />
    <circle cx="48" cy="14" r="6" fill="#f59e0b" />
    <circle cx="48" cy="14" r="8.5" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="2 3" />
  </svg>
);

const IsoLed = (cls: string) => (
  <svg viewBox="0 0 64 64" className={cls} aria-hidden="true">
    <ellipse cx="32" cy="52" rx="18" ry="5" fill="#0f2d46" opacity="0.1" />
    <path d="M14 38l18-10 18 10v6l-18 10-18-10z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M14 38l18 10 18-10-18-10z" fill="#f1f5f9" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
    <ellipse cx="32" cy="37" rx="10" ry="6" fill="#facc15" stroke="#ca8a04" strokeWidth="1.2" />
    <ellipse cx="32" cy="36" rx="5.5" ry="3.2" fill="#fef08a" />
    <path d="M32 23v-6M20 26l-4-4M44 26l4-4" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="32" cy="36" r="14" fill="none" stroke="#fde047" strokeWidth="1.2" opacity="0.65" />
  </svg>
);

const IsoThermostat = (cls: string) => (
  <svg viewBox="0 0 64 64" className={cls} aria-hidden="true">
    <ellipse cx="32" cy="52" rx="20" ry="5.5" fill="#0f2d46" opacity="0.1" />
    <polygon points="12,31 34,18 52,29 30,42" fill="#38bdf8" stroke="#0f2d46" strokeWidth="1.2" strokeLinejoin="round" />
    <polygon points="12,31 30,42 30,50 12,39" fill="#0284c7" stroke="#0f2d46" strokeWidth="1.2" strokeLinejoin="round" />
    <polygon points="30,42 52,29 52,37 30,50" fill="#0369a1" stroke="#0f2d46" strokeWidth="1.2" strokeLinejoin="round" />
    <ellipse cx="31" cy="29" rx="10" ry="6" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
    <text x="31" y="31.5" fontSize="7.5" textAnchor="middle" fill="#fb7185" fontWeight="700" fontFamily="ui-monospace, monospace">37°</text>
    <rect x="40" y="13" width="5" height="14" rx="2.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1" />
    <circle cx="42.5" cy="25" r="3.4" fill="#ef4444" />
  </svg>
);

const IsoInverter600 = (cls: string) => (
  <svg viewBox="0 0 64 64" className={cls} aria-hidden="true">
    <ellipse cx="32" cy="52" rx="20" ry="5.5" fill="#0f2d46" opacity="0.1" />
    <polygon points="14,24 32,14 50,24 50,42 32,52 14,42" fill="#475569" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
    <polygon points="14,24 32,34 50,24 32,14" fill="#64748b" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
    <polygon points="18,28 32,36 32,48 18,40" fill="#b45309" stroke="#78350f" strokeWidth="1" strokeLinejoin="round" />
    <polygon points="32,36 46,28 46,40 32,48" fill="#d97706" stroke="#78350f" strokeWidth="1" strokeLinejoin="round" />
    <path d="M21 24c3-5 6 5 9 0s6-5 9 0" fill="none" stroke="#fef08a" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

const IsoBms = (cls: string) => (
  <svg viewBox="0 0 64 64" className={cls} aria-hidden="true">
    <ellipse cx="32" cy="52" rx="20" ry="5.5" fill="#0f2d46" opacity="0.1" />
    {[0, 1, 2].map((i) => {
      const x = 19 + i * 13;
      return (
        <g key={i}>
          <rect x={x - 5} y={20} width={10} height={26} rx={2.5} fill="#2563eb" stroke="#0f2d46" strokeWidth="1.1" />
          <rect x={x - 3} y={17} width={6} height={3} rx={1} fill="#cbd5e1" stroke="#475569" strokeWidth="0.9" />
          <rect x={x - 2.5} y={27 + (i === 1 ? 3 : 0)} width={5} height={11 - (i === 1 ? 3 : 0)} rx={0.8} fill="#34d399" />
        </g>
      );
    })}
    <rect x="14" y="42" width="36" height="8" rx="1.5" fill="#15803d" stroke="#052e16" strokeWidth="1.1" />
    <rect x="27" y="44" width="10" height="4" rx="0.5" fill="#1e293b" />
  </svg>
);

const IsoInduction = (cls: string) => (
  <svg viewBox="0 0 64 64" className={cls} aria-hidden="true">
    <ellipse cx="32" cy="52" rx="22" ry="6" fill="#0f2d46" opacity="0.1" />
    <ellipse cx="32" cy="36" rx="20" ry="11" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
    <ellipse cx="32" cy="34" rx="20" ry="11" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
    <ellipse cx="32" cy="34" rx="15" ry="8" fill="none" stroke="#d97706" strokeWidth="2.4" />
    <ellipse cx="32" cy="34" rx="10" ry="5.2" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
    <ellipse cx="32" cy="34" rx="5" ry="2.6" fill="none" stroke="#fbbf24" strokeWidth="2" />
    <path d="M25 22c0-4 3-5 3-9M32 20c0-4 3-5 3-9M39 22c0-4 3-5 3-9" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
  </svg>
);

export const CASE_EMBLEMS: Record<PracticalCaseId, (cls: string) => React.ReactElement> = {
  smps: cadImg(smpsImg, 'Alimentation à découpage SMPS'),
  motor: cadImg(motorImg, 'Variateur moteur DC en pont en H'),
  liion: cadImg(liionImg, 'Chargeur Li-ion USB-C'),
  audio: cadImg(audioImg, 'Amplificateur audio classe AB'),
  dimmer: cadImg(dimmerImg, 'Gradateur à triac 230 V'),
  inverter: cadImg(inverterImg, 'Onduleur pur sinus'),
  bldc: IsoBldc,
  mppt: IsoMppt,
  led: IsoLed,
  thermostat: IsoThermostat,
  inverter600: IsoInverter600,
  bms: IsoBms,
  induction: IsoInduction,
};
