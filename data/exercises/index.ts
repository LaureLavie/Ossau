import type { Activity, Category, MascotId } from '@/lib/types';
import { anglaisActivities } from './anglais';
import { defisActivities } from './defis';
import { francaisActivities } from './francais';
import { lectureActivities } from './lecture';
import { lsfActivities } from './lsf';
import { mathsActivities } from './maths';
import { musiqueActivities } from './musique';
import { sciencesActivities } from './sciences';
import { tempsActivities } from './temps';
import { traceActivities } from './trace';

/** Pour ajouter un jeu : créer une Activity et l'ajouter à sa matière. */
export const ACTIVITIES: Activity[] = [
  ...traceActivities,
  ...lectureActivities,
  ...francaisActivities,
  ...anglaisActivities,
  ...mathsActivities,
  ...sciencesActivities,
  ...musiqueActivities,
  ...tempsActivities,
  ...defisActivities,
  ...lsfActivities,
];

export const CATEGORY_INFO: Record<Category, { title: string; subtitle: string; color: string; mascot: MascotId }> = {
  francais: { title: 'Français et anglais', subtitle: 'Mots, phrases, lecture', color: 'var(--color-terracotta)', mascot: 'gypaete' },
  maths: { title: 'Maths', subtitle: 'Nombres, formes, problèmes', color: 'var(--color-sapin)', mascot: 'ours' },
  sciences: { title: 'Sciences', subtitle: 'Vivant, matière, ciel', color: 'var(--color-glacier)', mascot: 'gypaete' },
  musique: { title: 'Musique', subtitle: 'Mélodies et rythmes', color: 'var(--color-miel)', mascot: 'marmotte' },
  temps: { title: 'Heure et agenda', subtitle: 'Horloge, jours, saisons', color: 'var(--color-terracotta)', mascot: 'isard' },
  defis: { title: 'Défis', subtitle: 'Un peu de tout', color: 'var(--color-sapin)', mascot: 'loup' },
  lsf: { title: 'Langue des signes', subtitle: 'Alphabet, couleurs, politesse', color: 'var(--color-glacier)', mascot: 'marmotte' },
};
