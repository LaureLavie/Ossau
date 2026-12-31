import type { AdaptiveState, Difficulty, Exercise, Grade } from './types';

export interface Outcome {
  /** Juste au premier essai. */
  firstTry: boolean;
  /** Un indice a été demandé. */
  helped: boolean;
  /** Réponse dans le temps « rapide » (voir fastLimit). */
  fast: boolean;
}

export type Shift = 'up' | 'down' | 'hint' | null;

export const UP_AFTER = 3;
export const DOWN_AFTER = 2;

/** Fonction pure : ne modifie jamais l'état reçu. */
export function adapt(
  state: AdaptiveState,
  outcome: Outcome,
  locked: Difficulty | null = null,
): { state: AdaptiveState; shift: Shift } {
  const success = outcome.firstTry && !outcome.helped && outcome.fast;
  const streak = success ? state.streak + 1 : 0;
  const errors = outcome.firstTry ? 0 : state.errors + 1;

  if (errors >= DOWN_AFTER) {
    const canDrop = locked === null && state.level > 1;
    return {
      state: { level: canDrop ? ((state.level - 1) as Difficulty) : state.level, streak: 0, errors: 0 },
      shift: canDrop ? 'down' : 'hint',
    };
  }
  if (streak >= UP_AFTER && locked === null && state.level < 3) {
    return { state: { level: (state.level + 1) as Difficulty, streak: 0, errors: 0 }, shift: 'up' };
  }
  return { state: { level: state.level, streak, errors }, shift: null };
}

const LIMITS: Record<Exercise['kind'], number> = {
  choice: 20, number: 25, order: 40, hangman: 70, sort: 60, clock: 35, melody: 40, rhythm: 40, memory: 100, trace: 90,
};

/** Seuil de rapidité en ms, plus large pour les jeunes lecteurs. */
export function fastLimit(kind: Exercise['kind'], grade: Grade): number {
  return LIMITS[kind] * 1000 * (grade === 'CP' || grade === 'CE1' ? 1.5 : 1);
}

/** Empreintes gagnées : on récompense toujours l'effort, jamais de retrait. */
export function pawsFor(solved: boolean, firstTry: boolean, helped: boolean): number {
  if (!solved) return 0;
  if (!firstTry) return 1;
  return helped ? 2 : 3;
}
