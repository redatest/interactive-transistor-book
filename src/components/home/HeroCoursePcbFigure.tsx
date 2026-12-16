import React from 'react';
import { Lang, tr } from '../../types';
import { Box3D, Cyl3D, Pcb, PcbStaticSvg, Pt, proj } from '../pcb/PcbEngine';

interface HeroCoursePcbFigureProps {
  lang: Lang;
}

const RAIL = 11;
const GND = 57;
const BEIGE = '#d6c4a0';

/**
 * Carte SMPS d'illustration pour le hero Riso :
 * dessinée exactement avec le moteur 2,5D des cours (vernis vert, pastilles dorées,
 * pistes colorées par potentiel, sérigraphie blanche) avec une légère vue éclatée
 * verticale sur le transformateur EE19, le tore cuivre et le condensateur HV.
 */
export const HeroCoursePcbFigure: React.FC<HeroCoursePcbFigureProps> = ({ lang }) => {
  const dropLines: Array<{ pt: Pt; z: number; color?: string }> = [];

  const buildHeroBoard = (b: Pcb): string => {
    dropLines.length = 0;

    // ------------------------------------------------------------ Barrière d'isolation primaire / secondaire
    b.outline(60, 32, 0.7, 58);
    b.text(60, 62.6, tr(lang, 'ISOLATION', 'العزل', 'ISOLATION'), 1.9, 'middle', '#fca5a5');
    b.text(4, 3.8, 'HV · 230 V~', 2.2, 'start', '#fda4af');
    b.text(96, 3.8, 'LV · 5 V⎓', 2.2, 'end', '#93c5fd');

    // ------------------------------------------------------------ Entrée secteur, fusible, pont redresseur
    const j1 = b.terminal('J1', 6, 30, 90, '230 V', ['L', 'N'], 'ac');
    const f1 = b.axial('F1', 15, 7, 0, ['#e5e7eb'], { body: '#e5e7eb', label: 'T1A' });

    const d1 = b.diode('D1', 21, 20, 270, { label: 'M7' });
    const d3 = b.diode('D3', 21, 32, 270, { label: 'M7' });
    const d2 = b.diode('D2', 27.5, 20, 270, { label: 'M7' });
    const d4 = b.diode('D4', 27.5, 32, 270, { label: 'M7' });

    b.net({ paths: [[j1.p1, [6, 7], f1.p1]], v: 1 });
    b.net({ paths: [[f1.p2, [19, 26], [21, 26]], [d1.p1, d3.p2]], v: 0.85 });
    b.net({ paths: [[d2.p1, d4.p2]], v: 0.2, bottom: [[j1.p2, [12, j1.p2[1]], [12, 26], [27.5, 26]]] });

    // ------------------------------------------------------------ Condensateur HV éclaté (C2) + rail 325 V
    const c2X = 36;
    const c2Y = 34;
    const c2Z = 7.5;
    const c2R = 5.4;
    const c2H = 13;
    const c2P1: Pt = [c2X, c2Y - 2.2];
    const c2P2: Pt = [c2X, c2Y + 2.2];
    b.padTht(c2P1[0], c2P1[1], 1.15);
    b.padTht(c2P2[0], c2P2[1], 1.15);
    b.outline(c2X, c2Y, c2R * 2 + 1.2, 0, 0, true);
    b.text(c2X + c2R + 1.4, c2Y - c2R + 1.5, 'C2', 2.2, 'start');
    dropLines.push({ pt: c2P1, z: c2Z, color: '#fde68a' }, { pt: c2P2, z: c2Z, color: '#fde68a' });
    b.addPart(
      c2X,
      c2Y,
      <Cyl3D
        gid={b.gid}
        c={{
          x: c2X,
          y: c2Y,
          r: c2R,
          h: c2H,
          z: c2Z,
          sideFill: `url(#${b.gid}-sleeveBlue)`,
          topFill: `url(#${b.gid}-alu)`,
          stripe: '#cbd5e1',
          detail: (
            <g stroke="#64748b" strokeWidth={0.22}>
              <line x1={-c2R * 0.6} y1={0} x2={c2R * 0.6} y2={0} />
              <line x1={0} y1={-c2R * 0.6} x2={0} y2={c2R * 0.6} />
              <circle cx={0} cy={0} r={c2R * 0.92} fill="none" stroke="#cbd5e1" strokeWidth={0.3} />
            </g>
          ),
        }}
      />
    );

    b.net({ paths: [[d1.p2, [21, RAIL]], [d2.p2, [27.5, RAIL]], [[21, RAIL], [51, RAIL]], [c2P1, [c2X, RAIL]]], v: 0.92 });
    b.net({ paths: [[d3.p1, [21, GND]], [d4.p1, [27.5, GND]], [c2P2, [c2X, GND]], [[9, GND], [52, GND]]], v: 0 });

    // ------------------------------------------------------------ Commande PWM, MOSFET T2 & dissipateur
    const r3 = b.axial('R3', 44, 18, 90, ['#f97316', '#f97316', '#facc15', '#c9a227'], { body: BEIGE, label: '330k' });
    b.net({ paths: [[[44, RAIL], r3.p1]], v: 0.92 });
    const u1 = b.soic8('U1', 42, 42, 'UC3842');
    const r1 = b.res('R1', 35, 49, 0, '102');
    b.net({ paths: [[r3.p2, [44, 34], [43.9, 39]], [u1[2], r1.p2], [r1.p1, [28, 49], [28, GND]]], v: 0.08 });

    b.heatsink(51, 45, 14, 5, 0.25);
    const t2 = b.to220('T2', 51, 45, 'MOSFET', 0.25);
    b.net({ paths: [[u1[6], [46, 46], t2[0]], [t2[2], [53.54, GND]]], v: 0.08 });

    // ------------------------------------------------------------ Transformateur EE19 éclaté en 3 étages (TR1)
    const trX = 60;
    const trY = 26;
    const trP1: Pt = [trX - 9, trY - 5];
    const trP2: Pt = [trX - 9, trY + 5];
    const trS1: Pt = [trX + 9, trY - 5];
    const trS2: Pt = [trX + 9, trY + 5];
    [trP1, trP2, trS1, trS2].forEach((q) => {
      b.padTht(q[0], q[1], 1.15);
      dropLines.push({ pt: q, z: 9.5, color: '#fde68a' });
    });
    b.outline(trX, trY, 20, 16);
    b.text(trX, trY - 10.5, 'TR1 · EE19', 2.1, 'middle', '#f8fafc');
    b.keepout.push([trX - 10.5, trY - 9, trX + 10.5, trY + 9]);

    b.addPart(
      trX,
      trY,
      <>
        {/* Demi-noyau ferrite inférieur posé sur la carte */}
        <Box3D gid={b.gid} b={{ x: trX, y: trY, w: 20, l: 16, h: 2.6, z: 0, side: '#1c1917', top: '#292524' }} />
        <Box3D gid={b.gid} b={{ x: trX, y: trY, w: 3.2, l: 16, h: 4.5, z: 0, side: '#27272a', top: '#3f3f46' }} />

        {/* Bobinage primaire / secondaire et ruban isolant jaune levés */}
        <Box3D
          gid={b.gid}
          b={{
            x: trX - 4.4,
            y: trY,
            w: 7.2,
            l: 12.6,
            h: 8.5,
            z: 9.5,
            side: '#ca8a04',
            top: '#facc15',
            glow: { color: '#f59e0b', amount: 0.16 },
          }}
        />
        <Box3D
          gid={b.gid}
          b={{
            x: trX + 4.4,
            y: trY,
            w: 7.2,
            l: 12.6,
            h: 8.5,
            z: 9.5,
            side: '#b45309',
            top: '#eab308',
            glow: { color: '#f59e0b', amount: 0.14 },
          }}
        />
        <Box3D gid={b.gid} b={{ x: trX, y: trY, w: 3, l: 15, h: 9.2, z: 9.2, side: '#3f3f46', top: '#52525b' }} />

        {/* Demi-noyau ferrite supérieur éclaté au sommet */}
        <Box3D
          gid={b.gid}
          b={{
            x: trX,
            y: trY,
            w: 20,
            l: 16,
            h: 2.8,
            z: 22.5,
            side: '#27272a',
            top: '#3f3f46',
            detail: (
              <text x={0} y={0.5} fontSize={1.55} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace" fontWeight={700}>
                EE19 · 230V/5V
              </text>
            ),
          }}
        />
      </>
    );

    b.net({ paths: [[[51, RAIL], trP1]], v: 0.92 });
    b.net({ paths: [[t2[1], [51, 36], trP2]], v: 0.65 });

    // Optocoupleur de boucle de retour sur la fente d'isolation
    const ok1 = b.dip4('OK1', 60, 50, 'PC817', { color: '#38bdf8', amount: 0.16 });
    b.net({ paths: [[ok1[4], [52, 48.73], u1[1]], [ok1[3], [52, 51.27], [52, GND]]], v: 0.04 });

    // ------------------------------------------------------------ Secondaire 5 V : diode, tore éclaté L1, capa, sortie
    const d7 = b.diode('D7', 74, 15, 0, { label: 'SR360' });
    b.net({ paths: [[trS1, [69, 15], d7.p1]], v: 0.18 });

    // Tore cuivre éclaté (L1)
    const l1X = 80;
    const l1Y = 27;
    const l1Z = 8;
    const l1R = 6.2;
    const l1P1: Pt = [l1X - l1R - 1.2, l1Y + 1.5];
    const l1P2: Pt = [l1X + l1R + 1.2, l1Y + 1.5];
    b.padTht(l1P1[0], l1P1[1], 1.1);
    b.padTht(l1P2[0], l1P2[1], 1.1);
    b.outline(l1X, l1Y, l1R * 2 + 1.2, 0, 0, true);
    b.text(l1X, l1Y - l1R - 2.2, 'L1', 2.2, 'middle');
    dropLines.push({ pt: l1P1, z: l1Z, color: '#fde68a' }, { pt: l1P2, z: l1Z, color: '#fde68a' });
    const turns = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={Math.cos(a) * l1R * 0.42}
          y1={Math.sin(a) * l1R * 0.42}
          x2={Math.cos(a) * l1R * 0.98}
          y2={Math.sin(a) * l1R * 0.98}
          stroke="#b45309"
          strokeWidth={0.55}
        />
      );
    });
    b.addPart(
      l1X,
      l1Y,
      <Cyl3D
        gid={b.gid}
        c={{
          x: l1X,
          y: l1Y,
          r: l1R,
          h: 4.5,
          z: l1Z,
          sideFill: `url(#${b.gid}-copper)`,
          topFill: '#d97706',
          detail: (
            <g>
              {turns}
              <circle cx={0} cy={0} r={l1R * 0.4} fill="#0b2e16" stroke="#78350f" strokeWidth={0.4} />
            </g>
          ),
        }}
      />
    );

    const c7 = b.cap('C7', 89, 44, 90, 470e-6, 16, { charge: 0.5 });
    const r7 = b.res('R7', 73, 47, 0, '471');
    const j2 = b.header('J2', 96, 26, ['+5V', 'GND']);

    b.net({ paths: [[d7.p2, [76.4, 15], [76.4, 21], l1P1]], v: 0.14 });
    b.net({ paths: [[l1P2, [89, 28.5], [89, 36], c7.p1], [[89, 24.7], j2[0]], [[89, 36], [78, 36], [78, 47], r7.p2]], v: 0.1 });
    b.net({ paths: [[r7.p1, [66, 47], [66, 48.73], ok1[1]]], v: 0.08 });
    b.net({
      paths: [[j2[1], [96, 56], [72, 56]]],
      v: 0,
      bottom: [[trS2, [69, 56], [72, 56]], [c7.p2, [89, 56]], [ok1[2], [66, 51.27], [66, 56], [72, 56]]],
    });

    // Deux repères discrets façon cours
    b.co(c2X, c2Y, c2Z + c2H, '325 V DC', '#fda4af', -65, -24);
    b.co(96, 26, 5, 'OUT 5.0 V', '#7dd3fc', -28, -95);

    return tr(
      lang,
      'Carte d’alimentation à découpage en vue isométrique 2,5D dans le style des laboratoires du cours',
      'لوحة تغذية بالتقطيع بمنظور ثلاثي الأبعاد بأسلوب بطاقات الدروس',
      '2.5D isometric switch-mode power supply PCB in the course lab board style'
    );
  };

  return (
    <PcbStaticSvg
      build={buildHeroBoard}
      tag="HW·LAB SMPS · 230V → 5V"
      viewBox="14 2 872 446"
      shadowOpacity={0.14}
      className="w-full h-auto select-none block opacity-[0.9] dark:opacity-95"
      renderUnderParts={() => (
        <g pointerEvents="none">
          {dropLines.map((ln, idx) => {
            const [x0, y0] = proj(ln.pt[0], ln.pt[1], 0);
            const [x1, y1] = proj(ln.pt[0], ln.pt[1], ln.z);
            return (
              <g key={`dl-${idx}`}>
                <line
                  x1={x0}
                  y1={y0}
                  x2={x1}
                  y2={y1}
                  stroke={ln.color ?? '#fde68a'}
                  strokeWidth={1.35}
                  strokeDasharray="3.5 3.5"
                  opacity={0.78}
                />
                <circle cx={x0} cy={y0} r={2} fill={ln.color ?? '#fde68a'} opacity={0.85} />
              </g>
            );
          })}
        </g>
      )}
    />
  );
};
