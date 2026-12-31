import type { Category, ProgressState } from './types';

export interface Badge {
  id: string;
  name: string;
  detail: string;
  earned: boolean;
}

const PEAKS = [
  ['Pibeste', 1349, 10],
  ['Canigou', 2784, 40],
  ['Pic du Midi de Bigorre', 2877, 90],
  ['Pic du Midi d’Ossau', 2884, 160],
  ['Vignemale', 3298, 260],
  ['Aneto', 3404, 400],
] as const;

const SPECIALS: [Category, string][] = [
  ['francais', 'Sommet des Mots'],
  ['maths', 'Sommet des Nombres'],
  ['sciences', 'Sommet des Curieux'],
  ['musique', 'Sommet des Échos'],
  ['temps', 'Sommet du Temps'],
  ['defis', 'Sommet des Défis'],
  ['lsf', 'Sommet des Signes'],
];

export function firstTries(state: ProgressState, category: Category): number {
  return Object.entries(state.stats)
    .filter(([key]) => key.startsWith(`${category}:`))
    .reduce((sum, [, t]) => sum + t.firstTry, 0);
}

export function badges(state: ProgressState): Badge[] {
  return [
    ...PEAKS.map(([name, altitude, paws]) => ({
      id: name,
      name,
      detail: `${altitude} m · ${paws} empreintes`,
      earned: state.paws >= paws,
    })),
    ...SPECIALS.map(([category, name]) => ({
      id: category,
      name,
      detail: '10 réussites du premier coup',
      earned: firstTries(state, category) >= 10,
    })),
  ];
}
