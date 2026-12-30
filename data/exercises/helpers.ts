import { GRADES, type Difficulty, type Exercise, type GenContext, type Grade, type Visual } from '@/lib/types';

/** Banque de contenu : une liste par classe, puis par difficulté (1, 2, 3). */
export type Bank<T> = Record<Grade, [T[], T[], T[]]>;

export const gradeIndex = (g: Grade) => GRADES.indexOf(g);

export const int = (rng: () => number, min: number, max: number) =>
  min + Math.floor(rng() * (max - min + 1));

export const pick = <T>(rng: () => number, list: readonly T[]): T => list[int(rng, 0, list.length - 1)];

export function shuffle<T>(rng: () => number, list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = int(rng, 0, i);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Mélange en garantissant un ordre différent de l'original. */
export function scramble(rng: () => number, list: readonly string[]): string[] {
  const out = shuffle(rng, list);
  return out.join('|') === list.join('|') ? [...out.slice(1), out[0]] : out;
}

/** Tire un élément jamais vu ; complète avec les difficultés voisines si besoin. */
export function draw<T>(bank: Bank<T>, ctx: GenContext, key: (item: T) => string): T {
  const cells = bank[ctx.grade];
  const d = ctx.difficulty - 1;
  const order = [d, d - 1, d + 1, d - 2, d + 2].filter((i) => i >= 0 && i < 3);
  for (const i of order) {
    const fresh = cells[i].filter((item) => !ctx.seen.has(key(item)));
    if (fresh.length) return pick(ctx.rng, fresh);
  }
  return pick(ctx.rng, cells[d]);
}

/** Question à choix : [question, bonne réponse, mauvaises réponses, explication]. */
export type Quiz = [q: string, a: string, wrong: string[], why: string];

export function quizExercise(
  ctx: GenContext,
  [q, a, wrong, why]: Quiz,
  extra: { hint: string; passage?: string; visual?: Visual; id?: string },
): Exercise {
  return {
    kind: 'choice',
    id: extra.id ?? q,
    prompt: q,
    answer: a,
    choices: shuffle(ctx.rng, [a, ...wrong]),
    explanation: why,
    hint: extra.hint,
    passage: extra.passage,
    visual: extra.visual,
  };
}

/** Distracteurs numériques proches, distincts et positifs. */
export function nearby(rng: () => number, answer: number, count = 3, step = 1): string[] {
  const out = new Set<number>();
  for (const k of shuffle(rng, [1, -1, 2, -2, 10, -10, 3, -3])) {
    const v = Math.round((answer + k * step) * 100) / 100;
    if (v >= 0 && v !== answer) out.add(v);
    if (out.size === count) break;
  }
  return [...out].map(fmt);
}

export const fmt = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',');

export const level = (difficulty: Difficulty, grade: Grade) => gradeIndex(grade) * 3 + difficulty;
