import { adapt, pawsFor, type Outcome, type Shift } from './adaptive';
import type { Category, Difficulty, Grade, ProgressState } from './types';

export interface Result extends Outcome {
  category: Category;
  grade: Grade;
  difficulty: Difficulty;
  solved: boolean;
}

/** Applique le résultat d'un exercice à la progression (fonction pure). */
export function record(state: ProgressState, r: Result): { state: ProgressState; shift: Shift; paws: number } {
  const { state: adaptive, shift } = adapt(state.adaptive[r.category], r, state.settings.lockedDifficulty);
  const key = `${r.category}:${r.grade}:${r.difficulty}`;
  const tally = state.stats[key] ?? { played: 0, firstTry: 0 };
  const paws = pawsFor(r.solved, r.firstTry, r.helped);
  return {
    shift,
    paws,
    state: {
      ...state,
      paws: state.paws + paws,
      adaptive: { ...state.adaptive, [r.category]: adaptive },
      stats: { ...state.stats, [key]: { played: tally.played + 1, firstTry: tally.firstTry + (r.firstTry ? 1 : 0) } },
    },
  };
}
