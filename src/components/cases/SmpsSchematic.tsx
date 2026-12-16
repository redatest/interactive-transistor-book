import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { SMPS_COMPS, SmpsCompId } from '../../data/smpsCircuit';
import { SmpsProbe, SmpsSimReadout } from '../../utils/smpsPhysics';

// Schéma du flyback RCC, porté du dépôt « smps-interactif » (viewBox 1000 × 560, HV à gauche de x = 600).
// Le SVG est construit en chaînes statiques (aucune donnée utilisateur) puis cliqué par délégation.

const WIRES: Record<SmpsProbe, string[]> = {
  ac: ['w-ac'],
  rect: ['w-ac', 'w-dc'],
  dc: ['w-dc'],
  sw: ['w-start', 'w-pri', 'w-aux'],
  pri: ['w-pri', 'w-snub'],
  sec: ['w-sec'],
  out: ['w-out'],
  fb: ['w-fbl', 'w-fbh'],
};

/** Cycle RCC découpé en quatre phases : fils et composants parcourus par le courant à chaque instant. */
const PHASES: { wires: string[]; comps: SmpsCompId[]; t: BiText }[] = [
  {
    wires: ['w-dc', 'w-start'],
    comps: ['C2', 'R3', 'R4', 'T2'],
    t: {
      fr: 'Démarrage : R3 et R4 injectent un petit courant de base dans T2 depuis le rail HV, T2 commence à conduire.',
      ar: 'الإقلاع: تحقن R3 وR4 تيار قاعدة صغيرًا في T2 من خط HV، فيبدأ T2 بالتوصيل.',
      en: 'Start-up: R3 and R4 feed a small base current into T2 from the HV rail, and T2 starts to conduct.',
    },
  },
  {
    wires: ['w-dc', 'w-pri', 'w-aux'],
    comps: ['C2', 'TR1', 'T2', 'AUX', 'C3', 'R2'],
    t: {
      fr: 'T2 conduit : le courant primaire monte en rampe et stocke l’énergie dans l’entrefer de TR1. L’enroulement auxiliaire, via C3 et R2, maintient T2 saturé (réaction positive). D7 et D8 sont bloquées.',
      ar: 'T2 يوصل: يرتفع التيار الابتدائي خطيًا ويخزّن الطاقة في فجوة TR1. يحافظ الملف المساعد عبر C3 وR2 على تشبّع T2 (تغذية راجعة موجبة). D7 وD8 مسدودان.',
      en: 'T2 on: the primary current ramps up and stores energy in TR1’s air gap. The auxiliary winding, through C3 and R2, keeps T2 saturated (positive feedback). D7 and D8 are off.',
    },
  },
  {
    wires: ['w-sec', 'w-out', 'w-snub'],
    comps: ['TR1', 'D7', 'D8', 'C6', 'C7', 'OUT1', 'OUT2', 'D5', 'R5', 'C4'],
    t: {
      fr: 'T2 bloqué : les tensions s’inversent, D7 et D8 conduisent et TR1 restitue son énergie à C6, C7 et aux sorties. Le snubber D5-R5-C4 absorbe la pointe due à l’inductance de fuite.',
      ar: 'T2 مسدود: تنعكس الجهود، فيوصل D7 وD8 ويعيد TR1 طاقته إلى C6 وC7 والمخارج. يمتص المخمِّد D5-R5-C4 الذروة الناتجة عن محاثة التسرّب.',
      en: 'T2 off: the voltages reverse, D7 and D8 conduct and TR1 returns its energy to C6, C7 and the outputs. The D5-R5-C4 snubber absorbs the leakage-inductance spike.',
    },
  },
  {
    wires: ['w-fbl', 'w-fbh'],
    comps: ['U1', 'R7', 'R8', 'R9', 'C5', 'OK1', 'R6', 'D6', 'T1', 'R1', 'C1'],
    t: {
      fr: 'Régulation : si OUT_2 dépasse sa consigne, U1 (TL431) allume la LED de OK1. Le phototransistor polarise T1, qui court-circuite la base de T2 et raccourcit le temps de conduction suivant.',
      ar: 'التنظيم: إذا تجاوز OUT_2 قيمته المرجعية، يُضيء U1 (TL431) صمام OK1. يستقطب الترانزستور الضوئي T1 الذي يقصر قاعدة T2 فيقصّر زمن التوصيل التالي.',
      en: 'Regulation: if OUT_2 rises above its set-point, U1 (TL431) lights OK1’s LED. The phototransistor biases T1, which shorts T2’s base and shortens the next on-time.',
    },
  },
];

const KIND: Record<string, string> = { 'w-ac': 'hv', 'w-dc': 'hv', 'w-pri': 'hv', 'w-start': 'hv', 'w-aux': 'hv', 'w-snub': 'hv', 'w-sec': 'lv', 'w-out': 'lv', 'w-fbl': 'fb', 'w-fbh': 'fb' };

function buildSvg(lang: Lang, lit: Set<string>, selected: string | null, wiresOn: Set<string>, live: { vbus: string; out1: string; out2: string }) {
  const parts: string[] = [];
  const wire = (cls: string, ...p: number[]) => {
    const pts: string[] = [];
    for (let i = 0; i < p.length; i += 2) pts.push(`${p[i]},${p[i + 1]}`);
    parts.push(`<polyline class="wire ${KIND[cls] ?? ''}${wiresOn.has(cls) ? ' live' : ''}" points="${pts.join(' ')}"/>`);
  };
  const dot = (x: number, y: number) => parts.push(`<circle class="dot" cx="${x}" cy="${y}" r="3.5"/>`);
  const gnd = (x: number, y: number) =>
    parts.push(`<g class="gnd"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 8}"/><line x1="${x - 10}" y1="${y + 8}" x2="${x + 10}" y2="${y + 8}"/><line x1="${x - 6}" y1="${y + 12}" x2="${x + 6}" y2="${y + 12}"/><line x1="${x - 2}" y1="${y + 16}" x2="${x + 2}" y2="${y + 16}"/></g>`);
  const txt = (x: number, y: number, t: string, extra = '') => parts.push(`<text class="netlbl" x="${x}" y="${y}" ${extra}>${t}</text>`);

  const twoT = (x1: number, y1: number, x2: number, y2: number, h: number, body: string) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const L = Math.hypot(dx, dy);
    const ux = dx / L;
    const uy = dy / L;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const a = (Math.atan2(dy, dx) * 180) / Math.PI;
    return (
      `<line class="lead" x1="${x1}" y1="${y1}" x2="${mx - ux * h}" y2="${my - uy * h}"/>` +
      `<line class="lead" x1="${mx + ux * h}" y1="${my + uy * h}" x2="${x2}" y2="${y2}"/>` +
      `<g transform="translate(${mx} ${my}) rotate(${a})">${body}</g>`
    );
  };
  const RES = `<rect class="body" x="-15" y="-6" width="30" height="12" rx="2"/>`;
  const CAP = `<line class="plate" x1="-4" y1="-11" x2="-4" y2="11"/><line class="plate" x1="4" y1="-11" x2="4" y2="11"/>`;
  const PCAP = `<line class="plate" x1="-4" y1="-11" x2="-4" y2="11"/><path class="plate" d="M7,-11 Q1,0 7,11"/><text class="fill" x="-16" y="-6" font-size="13" font-weight="700">+</text>`;
  const DIO = `<polygon class="fill" points="-8,-8 -8,8 8,0"/><line class="plate" x1="8" y1="-9" x2="8" y2="9"/>`;
  const FUSE = `<rect class="body" x="-15" y="-6" width="30" height="12" rx="2"/><line class="lead" x1="-15" y1="0" x2="15" y2="0"/>`;
  const POT = RES + `<path class="lead" d="M-12,14 L12,-12"/><polygon class="fill" points="14,-14 5,-11 11,-5"/>`;
  const SHUNT = `<polygon class="fill" points="-8,-8 -8,8 8,0"/><path class="plate" d="M5,-12 L8,-9 L8,9 L11,12"/>`;
  const res = (a: number, b: number, c: number, d: number) => twoT(a, b, c, d, 15, RES);
  const cap = (a: number, b: number, c: number, d: number) => twoT(a, b, c, d, 4, CAP);
  const pcap = (a: number, b: number, c: number, d: number) => twoT(a, b, c, d, 4, PCAP);
  const dio = (a: number, b: number, c: number, d: number) => twoT(a, b, c, d, 8, DIO);
  const coil = (x: number, y1: number, y2: number, side: number, n = 4) => {
    const r = (y2 - y1) / (2 * n);
    let d = `M${x},${y1}`;
    for (let i = 0; i < n; i++) d += ` a${r},${r} 0 0 ${side > 0 ? 1 : 0} 0,${2 * r}`;
    return `<path class="lead" d="${d}"/>`;
  };
  const npn = (cx: number, cy: number) =>
    `<circle class="body" cx="${cx}" cy="${cy}" r="18"/>` +
    `<line class="lead" x1="${cx - 24}" y1="${cy}" x2="${cx - 6}" y2="${cy}"/>` +
    `<line class="plate" x1="${cx - 6}" y1="${cy - 11}" x2="${cx - 6}" y2="${cy + 11}"/>` +
    `<polyline class="lead" points="${cx - 6},${cy - 5} ${cx + 10},${cy - 14} ${cx + 10},${cy - 28}"/>` +
    `<polyline class="lead" points="${cx - 6},${cy + 5} ${cx + 10},${cy + 14} ${cx + 10},${cy + 28}"/>` +
    `<polygon class="fill" points="${cx + 8},${cy + 13} ${cx - 1},${cy + 13} ${cx + 3},${cy + 5}"/>`;
  const comp = (id: SmpsCompId, inner: string, lx: number, ly: number, label: string, anchor = 'start', hit?: [number, number, number, number]) => {
    const c = SMPS_COMPS[id];
    const cls = `comp ${c.side}${lit.has(id) ? ' lit' : ''}${selected === id ? ' sel' : ''}`;
    const h = hit ? `<rect class="hit" x="${hit[0]}" y="${hit[1]}" width="${hit[2]}" height="${hit[3]}"/>` : '';
    parts.push(
      `<g class="${cls}" data-id="${id}" tabindex="0" role="button" aria-label="${c.name[lang].replace(/"/g, '')}">${h}${inner}` +
        (label ? `<text class="lbl" x="${lx}" y="${ly}" text-anchor="${anchor}">${label}</text>` : '') +
        `</g>`
    );
  };

  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  parts.push(`<rect x="0" y="0" width="600" height="560" class="bg-hv"/>`);
  parts.push(`<rect x="600" y="0" width="400" height="560" class="bg-lv"/>`);
  parts.push(`<line x1="600" y1="0" x2="600" y2="560" class="barrier"/>`);
  txt(20, 545, L('PRIMAIRE – relié au secteur (HV)', 'الابتدائي – موصول بالشبكة (HV)', 'PRIMARY – mains connected (HV)'), 'font-size="14" class="hvtxt"');
  txt(615, 545, L('SECONDAIRE – isolé (LV)', 'الثانوي – معزول (LV)', 'SECONDARY – isolated (LV)'), 'font-size="14" class="lvtxt"');

  // Entrée, fusible, pont
  wire('w-ac', 30, 70, 55, 70);
  wire('w-ac', 95, 70, 170, 70);
  wire('w-ac', 30, 170, 170, 170);
  comp('ACIN', `<circle class="body" cx="30" cy="70" r="5"/><circle class="body" cx="30" cy="170" r="5"/><path class="lead" d="M14,112 q6,-10 12,0 t12,0"/>`, 6, 100, 'J1 · AC_IN', 'start', [4, 60, 40, 120]);
  comp('F1', twoT(55, 70, 95, 70, 15, FUSE), 66, 56, 'F1', 'start', [52, 44, 46, 34]);
  comp(
    'BR',
    dio(120, 120, 170, 70) + dio(170, 70, 220, 120) + dio(120, 120, 170, 170) + dio(170, 170, 220, 120) +
      `<text class="fill" x="128" y="88" font-size="10">D1</text><text class="fill" x="200" y="88" font-size="10">D2</text>` +
      `<text class="fill" x="124" y="160" font-size="10">D3</text><text class="fill" x="202" y="160" font-size="10">D4</text>`,
    170,
    124,
    L('Pont', 'الجسر', 'Bridge'),
    'middle',
    [114, 64, 112, 112]
  );
  dot(170, 70);
  dot(170, 170);
  wire('w-dc', 120, 120, 104, 120);
  gnd(104, 120);
  wire('w-dc', 220, 120, 250, 120, 250, 40);
  // C2 + rail HV
  comp('C2', pcap(280, 70, 280, 110), 290, 95, 'C2', 'start', [262, 64, 46, 52]);
  wire('w-dc', 250, 40, 570, 40, 570, 48);
  wire('w-dc', 280, 40, 280, 70);
  wire('w-dc', 280, 110, 280, 118);
  gnd(280, 118);
  dot(280, 40);
  txt(300, 30, `${L('Rail HV', 'خط HV', 'HV rail')} ≈ ${live.vbus}`, 'class="hvtxt"');
  // Démarrage R3/R4
  wire('w-start', 330, 40, 330, 60);
  dot(330, 40);
  comp('R3', res(330, 60, 330, 100), 340, 84, 'R3', 'start', [320, 58, 40, 44]);
  wire('w-start', 330, 100, 330, 130);
  comp('R4', res(330, 130, 330, 170), 340, 154, 'R4', 'start', [320, 128, 40, 44]);
  wire('w-start', 330, 170, 330, 215);
  wire('w-start', 310, 215, 476, 215);
  dot(330, 215);
  dot(430, 215);
  dot(310, 215);
  // Snubber R5 // C4 + D5
  wire('w-snub', 440, 40, 440, 58);
  dot(440, 40);
  wire('w-snub', 412, 58, 468, 58);
  wire('w-snub', 412, 102, 468, 102);
  comp('R5', res(412, 58, 412, 102), 382, 84, 'R5', 'start', [378, 60, 42, 40]);
  comp('C4', cap(468, 58, 468, 102), 476, 84, 'C4', 'start', [456, 64, 44, 32]);
  wire('w-snub', 440, 102, 440, 112);
  comp('D5', dio(440, 152, 440, 112), 450, 138, 'D5', 'start', [428, 110, 44, 44]);
  wire('w-snub', 440, 152, 440, 165, 510, 165);
  dot(510, 165);
  // TR1
  comp(
    'TR1',
    coil(570, 48, 120, 1) +
      `<line class="plate" x1="592" y1="35" x2="592" y2="230" style="stroke-width:2"/>` +
      `<line class="plate" x1="608" y1="35" x2="608" y2="230" style="stroke-width:2"/>` +
      coil(630, 45, 90, -1) +
      coil(630, 100, 145, -1) +
      `<line class="lead" x1="630" y1="40" x2="630" y2="45"/><line class="lead" x1="630" y1="90" x2="630" y2="100"/><line class="lead" x1="630" y1="145" x2="630" y2="150"/>` +
      `<text class="fill" x="545" y="105" font-size="9">Pri</text><text class="fill" x="638" y="125" font-size="9">Sec</text>`,
    600,
    250,
    'TR1',
    'middle',
    [560, 34, 82, 122]
  );
  wire('w-pri', 570, 120, 510, 120, 510, 187);
  // Enroulement auxiliaire
  comp('AUX', coil(570, 175, 220, 1) + `<text class="fill" x="574" y="164" font-size="9">Aux</text>`, 0, 0, '', 'start', [560, 158, 30, 66]);
  wire('w-aux', 570, 175, 570, 168, 545, 168, 545, 330);
  wire('w-aux', 570, 220, 570, 232);
  gnd(570, 232);
  // T2
  comp('T2', npn(500, 215), 470, 190, 'T2', 'start', [474, 185, 40, 60]);
  wire('w-pri', 510, 243, 510, 258);
  gnd(510, 258);
  // C3 + R2
  wire('w-aux', 430, 215, 430, 228);
  comp('C3', cap(430, 228, 430, 268), 396, 252, 'C3', 'start', [392, 230, 50, 36]);
  wire('w-aux', 430, 268, 430, 280);
  comp('R2', res(430, 280, 430, 320), 396, 304, 'R2', 'start', [392, 282, 50, 36]);
  wire('w-aux', 430, 320, 430, 330, 545, 330);
  dot(480, 330);
  // T1
  comp('T1', npn(300, 260), 324, 252, 'T1', 'start', [274, 232, 64, 56]);
  wire('w-start', 310, 232, 310, 215);
  wire('w-fbh', 310, 288, 310, 296);
  gnd(310, 296);
  wire('w-fbh', 276, 260, 200, 260, 200, 440);
  // R1 // C1
  wire('w-fbh', 200, 360, 170, 360);
  wire('w-fbh', 200, 400, 170, 400);
  comp('R1', res(170, 360, 130, 360), 140, 350, 'R1', 'start', [130, 338, 40, 30]);
  comp('C1', cap(170, 400, 130, 400), 142, 390, 'C1', 'start', [130, 378, 40, 34]);
  wire('w-fbh', 130, 360, 100, 360, 100, 400, 130, 400);
  wire('w-fbh', 100, 400, 100, 412);
  gnd(100, 412);
  dot(200, 360);
  dot(200, 400);
  // D6, R6 vers OK1
  wire('w-fbh', 480, 330, 480, 345);
  comp('D6', dio(480, 345, 480, 382), 490, 368, 'D6', 'start', [468, 345, 46, 38]);
  wire('w-fbh', 480, 382, 480, 400, 560, 400);
  wire('w-fbh', 200, 440, 360, 440);
  comp('R6', res(360, 440, 400, 440), 372, 428, 'R6', 'start', [360, 414, 40, 34]);
  wire('w-fbh', 400, 440, 560, 440);
  // OK1
  comp(
    'OK1',
    `<rect class="body" x="560" y="385" width="80" height="70" rx="4"/>` +
      twoT(620, 402, 620, 438, 7, `<polygon class="fill" points="-7,-7 -7,7 7,0"/><line class="plate" x1="7" y1="-8" x2="7" y2="8"/>`) +
      `<line class="lead" x1="640" y1="400" x2="620" y2="400"/><line class="lead" x1="620" y1="400" x2="620" y2="402"/>` +
      `<line class="lead" x1="620" y1="438" x2="620" y2="440"/><line class="lead" x1="620" y1="440" x2="640" y2="440"/>` +
      `<line class="plate" x1="582" y1="408" x2="582" y2="432"/>` +
      `<polyline class="lead" points="560,400 572,400 582,412"/><polyline class="lead" points="582,428 572,440 560,440"/>` +
      `<polygon class="fill" points="572,440 571,432 577,435"/>` +
      `<path class="lead ray" d="M610,412 L594,416 M610,424 L594,428"/><polygon class="fill" points="592,416 598,412 598,419"/><polygon class="fill" points="592,428 598,424 598,431"/>` +
      `<text class="fill" x="563" y="396" font-size="9">4</text><text class="fill" x="563" y="452" font-size="9">3</text>` +
      `<text class="fill" x="632" y="396" font-size="9">1</text><text class="fill" x="632" y="452" font-size="9">2</text>`,
    600,
    474,
    'OK1',
    'middle',
    [554, 380, 92, 100]
  );
  // Secondaire
  wire('w-sec', 630, 40, 700, 40);
  wire('w-sec', 630, 150, 700, 150);
  comp('D7', dio(700, 40, 740, 40), 712, 28, 'D7', 'start', [698, 16, 44, 36]);
  comp('D8', dio(700, 150, 740, 150), 712, 138, 'D8', 'start', [698, 126, 44, 36]);
  wire('w-out', 740, 40, 940, 40);
  wire('w-out', 740, 150, 940, 150);
  wire('w-out', 630, 95, 960, 95, 960, 530);
  dot(630, 95);
  comp('C6', pcap(800, 40, 800, 95), 812, 80, 'C6', 'start', [782, 46, 44, 44]);
  comp('C7', pcap(860, 150, 860, 95), 870, 128, 'C7', 'start', [842, 100, 44, 44]);
  dot(800, 40);
  dot(800, 95);
  dot(860, 95);
  dot(860, 150);
  comp('OUT1', `<circle class="body" cx="940" cy="40" r="5"/>`, 925, 26, `J2 · OUT_1 · ${live.out1}`, 'end', [926, 26, 30, 28]);
  comp('OUT2', `<circle class="body" cx="940" cy="150" r="5"/>`, 925, 176, `J2 · OUT_2 · ${live.out2}`, 'end', [926, 136, 30, 28]);
  txt(985, 92, L('J2 · COM (0 V sec.)', 'J2 · COM (0 V ثانوي)', 'J2 · COM (0 V sec.)'), 'text-anchor="end"');
  // Boucle LV
  wire('w-fbl', 900, 150, 900, 440);
  dot(900, 150);
  wire('w-fbl', 640, 400, 740, 400);
  comp('R7', res(740, 400, 780, 400), 752, 388, 'R7', 'start', [740, 378, 40, 32]);
  wire('w-fbl', 780, 400, 900, 400);
  dot(900, 400);
  wire('w-fbl', 640, 440, 730, 440);
  dot(700, 440);
  comp('C5', cap(730, 440, 770, 440), 744, 425, 'C5', 'start', [730, 414, 40, 38]);
  wire('w-fbl', 770, 440, 830, 440);
  dot(800, 440);
  comp('R9', res(830, 440, 870, 440), 842, 428, 'R9', 'start', [830, 418, 40, 30]);
  wire('w-fbl', 870, 440, 900, 440);
  comp(
    'U1',
    twoT(700, 500, 700, 440, 8, SHUNT) +
      `<line class="lead" x1="705" y1="472" x2="800" y2="472"/>` +
      `<text class="fill" x="686" y="452" font-size="9">C</text><text class="fill" x="686" y="498" font-size="9">A</text><text class="fill" x="712" y="468" font-size="9">R</text>`,
    650,
    478,
    'U1',
    'start',
    [646, 456, 64, 40]
  );
  wire('w-fbl', 800, 440, 800, 475);
  dot(800, 472);
  comp('R8', twoT(800, 475, 800, 515, 15, POT), 816, 500, 'R8', 'start', [784, 476, 52, 38]);
  wire('w-fbl', 700, 500, 700, 530, 960, 530);
  wire('w-fbl', 800, 515, 800, 530);
  dot(800, 530);
  return parts.join('');
}

const CSS = `
.smps-schem{font-family:ui-sans-serif,system-ui,sans-serif}
.smps-schem .bg-hv{fill:#fff1f2}.smps-schem .bg-lv{fill:#eff6ff}
.dark .smps-schem .bg-hv{fill:#2a1215}.dark .smps-schem .bg-lv{fill:#0f1b2d}
.smps-schem .barrier{stroke:#1c1917;stroke-width:2.5;stroke-dasharray:8 6}.dark .smps-schem .barrier{stroke:#e7e5e4}
.smps-schem .wire{fill:none;stroke:#78716c;stroke-width:2;stroke-linejoin:round}
.dark .smps-schem .wire{stroke:#a8a29e}
.smps-schem .wire.live.hv{stroke:#e11d48}.smps-schem .wire.live.lv{stroke:#0284c7}.smps-schem .wire.live.fb{stroke:#9333ea}
.dark .smps-schem .wire.live.hv{stroke:#fb7185}.dark .smps-schem .wire.live.lv{stroke:#38bdf8}.dark .smps-schem .wire.live.fb{stroke:#c084fc}
.smps-schem.run .wire.live{stroke-width:3;stroke-dasharray:7 7;animation:smpsflow var(--spd,0.9s) linear infinite}
@keyframes smpsflow{to{stroke-dashoffset:-14}}
.smps-schem .lead,.smps-schem .plate{fill:none;stroke:#292524;stroke-width:2}
.dark .smps-schem .lead,.dark .smps-schem .plate{stroke:#e7e5e4}
.smps-schem .plate{stroke-width:2.6}
.smps-schem .body{fill:#fff;stroke:#292524;stroke-width:2}
.dark .smps-schem .body{fill:#1c1917;stroke:#e7e5e4}
.smps-schem .fill{fill:#292524}.dark .smps-schem .fill{fill:#e7e5e4}
.smps-schem .dot{fill:#292524}.dark .smps-schem .dot{fill:#e7e5e4}
.smps-schem .gnd line{stroke:#57534e;stroke-width:2}.dark .smps-schem .gnd line{stroke:#a8a29e}
.smps-schem .lbl{font-size:13px;font-weight:700;fill:#1c1917}.dark .smps-schem .lbl{fill:#fafaf9}
.smps-schem .netlbl{font-size:11px;fill:#57534e;font-weight:600}.dark .smps-schem .netlbl{fill:#d6d3d1}
.smps-schem .hvtxt{fill:#be123c}.smps-schem .lvtxt{fill:#1d4ed8}
.dark .smps-schem .hvtxt{fill:#fb7185}.dark .smps-schem .lvtxt{fill:#60a5fa}
.smps-schem .comp{cursor:pointer;outline:none}
.smps-schem .hit{fill:transparent;stroke:none;rx:6}
.smps-schem .comp:hover .hit,.smps-schem .comp:focus-visible .hit{fill:rgba(249,115,22,.12);stroke:#f97316;stroke-width:1.5;stroke-dasharray:4 3}
.dark .smps-schem .comp:hover .hit,.dark .smps-schem .comp:focus-visible .hit{fill:rgba(251,146,60,.16);stroke:#fb923c}
.smps-schem .comp.lit .lead,.smps-schem .comp.lit .plate,.smps-schem .comp.lit .body{stroke:#ea580c}
.smps-schem .comp.lit .fill{fill:#ea580c}.smps-schem .comp.lit .lbl{fill:#c2410c}
.dark .smps-schem .comp.lit .lead,.dark .smps-schem .comp.lit .plate,.dark .smps-schem .comp.lit .body{stroke:#fb923c}
.dark .smps-schem .comp.lit .fill{fill:#fb923c}.dark .smps-schem .comp.lit .lbl{fill:#fdba74}
.smps-schem .comp.sel .hit{fill:rgba(249,115,22,.18);stroke:#ea580c;stroke-width:2;stroke-dasharray:none}
.dark .smps-schem .comp.sel .hit{fill:rgba(251,146,60,.22);stroke:#fb923c}
.smps-schem .ray{stroke:#f59e0b}
`;

interface Props {
  lang: Lang;
  probe: SmpsProbe;
  lit: SmpsCompId[];
  selected: SmpsCompId | null;
  onSelect: (id: SmpsCompId) => void;
  sim: SmpsSimReadout;
}

export const SmpsSchematic: React.FC<Props> = ({ lang, probe, lit, selected, onSelect, sim }) => {
  const running = sim.mode !== 'off' && sim.mode !== 'broken';
  // -1 : vue « sonde » (fils de la sonde active) ; 0..3 : phase du cycle RCC.
  const [phase, setPhase] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play || !running) return;
    const id = window.setInterval(() => setPhase((p) => (p < 0 ? 0 : (p + 1) % PHASES.length)), 1800);
    return () => window.clearInterval(id);
  }, [play, running]);
  const ph = running ? phase : -1;
  const litIds = ph >= 0 ? PHASES[ph].comps : lit;
  const wiresOn = ph >= 0 ? PHASES[ph].wires : running || probe === 'ac' || probe === 'rect' || probe === 'dc' ? WIRES[probe] : [];
  const live = {
    vbus: `${sim.v.vbus.toFixed(0)} V`,
    out1: `${sim.v.v1.toFixed(1)} V`,
    out2: `${sim.v.v2.toFixed(2)} V`,
  };
  const html = useMemo(
    () => buildSvg(lang, new Set(litIds), selected, new Set(wiresOn), live),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang, litIds.join(','), selected, wiresOn.join(','), live.vbus, live.out1, live.out2]
  );
  const pick = (target: EventTarget | null) => {
    const el = (target as Element | null)?.closest?.('[data-id]');
    const id = el?.getAttribute('data-id') as SmpsCompId | null;
    if (id && id in SMPS_COMPS) onSelect(id);
  };
  const spd = `${(1.4 - 0.9 * sim.flow).toFixed(2)}s`;
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden bg-white dark:bg-stone-950" dir="ltr">
      <style>{CSS}</style>
      <svg
        viewBox="0 0 1000 560"
        className={`smps-schem w-full h-auto block ${running ? 'run' : ''}`}
        style={{ ['--spd' as string]: spd } as React.CSSProperties}
        role="img"
        aria-label={lang === 'fr' ? 'Schéma du flyback RCC' : lang === 'ar' ? 'مخطط flyback RCC' : 'RCC flyback schematic'}
        onClick={(e) => pick(e.target)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pick(e.target);
          }
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className="px-3 py-2 border-t border-stone-200 dark:border-stone-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={!running}
            onClick={() => (setPlay((v) => !v), phase < 0 && setPhase(0))}
            className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
          >
            {play && running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          {PHASES.map((_, i) => (
            <button
              key={i}
              type="button"
              disabled={!running}
              onClick={() => (setPlay(false), setPhase(i))}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${i === ph ? 'bg-orange-500 border-orange-500 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200'}`}
            >
              {tr(lang, 'Phase', 'المرحلة', 'Phase')} {i + 1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => (setPlay(false), setPhase(-1))}
            className={`px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${ph < 0 ? 'bg-violet-600 border-violet-600 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200'}`}
          >
            {tr(lang, 'Sonde active', 'المسبار النشط', 'Active probe')}
          </button>
        </div>
        <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {ph >= 0
            ? PHASES[ph].t[lang]
            : running
              ? tr(lang, 'Fils et composants de la sonde choisie.', 'أسلاك ومكوّنات المسبار المختار.', 'Wires and parts of the selected probe.')
              : tr(lang, 'Convertisseur à l’arrêt : pas de cycle à animer.', 'المحوّل متوقف: لا توجد دورة لتحريكها.', 'Converter stopped: no cycle to animate.')}
        </p>
      </div>
    </div>
  );
};
