import React from 'react';
import resistorImg from '../../assets/images/cad_icon_resistor_1797777994608.jpg';
import kirchhoffImg from '../../assets/images/cad_icon_kirchhoff_1797777995774.jpg';
import capacitorImg from '../../assets/images/cad_icon_capacitor_1797777996072.jpg';
import inductorImg from '../../assets/images/cad_icon_inductor_1797777997222.jpg';
import diodeImg from '../../assets/images/cad_icon_diode_1797777996420.jpg';
import zenerImg from '../../assets/images/cad_icon_zener_1797778013270.jpg';
import motorImg from '../../assets/images/cad_icon_motor_1797778013138.jpg';
import bjtImg from '../../assets/images/cad_icon_bjt_1797778012606.jpg';
import mosfetImg from '../../assets/images/cad_icon_mosfet_1797778014630.jpg';
import thyristorImg from '../../assets/images/cad_icon_thyristor_iso_1797778029995.jpg';
import smpsImg from '../../assets/images/cad_icon_smps_roles_1798366704585.jpg';

const cadIcon = (src: string, alt: string) => (cls: string) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    draggable={false}
    className={`${cls} object-contain select-none mix-blend-multiply`}
  />
);

// Soft semi-realistic 3D CAD / KiCad studio renders for all 10 track cards.
export const TRACK_EMBLEMS: Record<string, (cls: string) => React.ReactElement> = {
  resistor: cadIcon(resistorImg, 'Résistance axiale'),
  kirchhoff: cadIcon(kirchhoffImg, 'Réseau Kirchhoff'),
  capacitor: cadIcon(capacitorImg, 'Condensateur électrolytique'),
  inductor: cadIcon(inductorImg, 'Inductance torique'),
  diode: cadIcon(diodeImg, 'Diode de redressement'),
  zener: cadIcon(zenerImg, 'Diode Zener'),
  motor: cadIcon(motorImg, 'Moteur électrique'),
  bjt: cadIcon(bjtImg, 'Transistor BJT'),
  mosfet: cadIcon(mosfetImg, 'Transistor MOSFET'),
  thyristor: cadIcon(thyristorImg, 'Thyristor / Triac'),
  smps: cadIcon(smpsImg, 'Notions avancées — SMPS'),
};
