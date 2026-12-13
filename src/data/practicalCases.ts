import { BiText, ChapterDef } from '../types';
import { SMPS_CHAPTERS } from './smpsChapters';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type PracticalCaseId = 'smps';

export interface PracticalCase {
  id: PracticalCaseId;
  title: BiText;
  subtitle: BiText;
  level: BiText;
  tags: string[];
  prereq: BiText;
  chapters: ChapterDef[];
}

/** Rubrique « Cas pratiques » : des montages réels étudiés de bout en bout, indépendants des filières. */
export const PRACTICAL_CASES: PracticalCase[] = [
  {
    id: 'smps',
    title: t('Alimentation à découpage flyback (RCC)', 'تغذية بالتقطيع flyback ‏(RCC)', 'Flyback switch-mode power supply (RCC)'),
    subtitle: t(
      'Un vrai bloc 230 V → 5 V / 12 V suivi de la prise à la sortie : pont et réservoir, découpage auto-oscillant, transformateur flyback, sorties et boucle TL431 + optocoupleur. Huit points de mesure et sept pannes à diagnostiquer.',
      'كتلة حقيقية 230 V ← 5 V / 12 V نتتبّعها من المقبس إلى المخرج: الجسر والخزّان، التقطيع الذاتي الاهتزاز، محوّل flyback، المخارج وحلقة TL431 + مقرنة ضوئية. ثماني نقاط قياس وسبعة أعطال للتشخيص.',
      'A real 230 V → 5 V / 12 V unit followed from plug to output: bridge and reservoir, self-oscillating switching, flyback transformer, outputs and the TL431 + optocoupler loop. Eight probe points and seven faults to diagnose.'
    ),
    level: t('Niveau avancé', 'مستوى متقدّم', 'Advanced level'),
    tags: ['MJE13003', 'TL431', 'PC817', 'Flyback', '230 V'],
    prereq: t('Prérequis : Diodes, Condensateurs, Bobines, BJT', 'المتطلّبات: الدايودات، المكثّفات، الوشائع، BJT', 'Prerequisites: Diodes, Capacitors, Inductors, BJT'),
    chapters: SMPS_CHAPTERS,
  },
];
