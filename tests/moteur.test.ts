import { describe, expect, it } from 'vitest';
import { ACTIVITIES } from '@/data/exercises';
import { adapt } from '@/lib/adaptive';
import { record } from '@/lib/progress';
import { CATEGORIES, initialState, sanitize } from '@/lib/storage';
import { GRADES, type Difficulty, type Exercise } from '@/lib/types';

const win = { firstTry: true, helped: false, fast: true };
const miss = { firstTry: false, helped: false, fast: true };

describe('difficulté adaptative', () => {
  const run = (outcomes: (typeof win)[], level: Difficulty = 1, locked: Difficulty | null = null) =>
    outcomes.reduce((acc, o) => adapt(acc.state, o, locked), { state: { level, streak: 0, errors: 0 }, shift: null as ReturnType<typeof adapt>['shift'] });

  it('monte après 3 réussites', () => expect(run([win, win, win]).state.level).toBe(2));
  it('ne monte pas avec aide ou lenteur', () => {
    expect(run([win, win, { ...win, helped: true }]).state.level).toBe(1);
    expect(run([win, win, { ...win, fast: false }]).state.level).toBe(1);
  });
  it('descend après 2 erreurs', () => expect(run([miss, miss], 3)).toMatchObject({ shift: 'down', state: { level: 2 } }));
  it('propose un indice au niveau 1', () => expect(run([miss, miss]).shift).toBe('hint'));
  it('respecte le verrou', () => {
    expect(run([win, win, win], 2, 2).state.level).toBe(2);
    expect(run([miss, miss], 2, 2).state.level).toBe(2);
  });
});

describe('progression', () => {
  it('enregistre sans retirer d’empreintes', () => {
    const r = record(initialState(), { ...miss, category: 'maths', grade: 'CP', difficulty: 1, solved: false });
    expect(r.state.paws).toBe(0);
    expect(r.state.stats['maths:CP:1']).toEqual({ played: 1, firstTry: 0 });
  });
  it('répare des données abîmées', () => {
    expect(sanitize('n’importe quoi')).toEqual(initialState());
    expect(sanitize({ version: 1, paws: 'x' }).paws).toBe(0);
  });
});

function check(e: Exercise) {
  expect(e.prompt && e.hint && e.explanation).toBeTruthy();
  switch (e.kind) {
    case 'choice':
      expect(e.choices).toContain(e.answer);
      expect(new Set(e.choices).size).toBe(e.choices.length);
      expect(e.choices.length).toBeGreaterThanOrEqual(3);
      break;
    case 'number': expect(Number.isFinite(e.answer) && e.answer >= 0).toBe(true); break;
    case 'order':
      expect([...e.items].sort()).toEqual([...e.answer].sort());
      expect(e.items.join('|')).not.toBe(e.answer.join('|'));
      break;
    case 'hangman': expect(e.word).toMatch(/^[A-Z]+$/); break;
    case 'sort': e.items.forEach((i) => expect(e.bins).toContain(i.bin)); break;
    case 'clock': expect(e.minute % e.step).toBe(0); break;
    case 'trace': expect(e.strokes.length).toBeGreaterThan(0); e.strokes.forEach((d) => expect(d).toMatch(/^M[\d.]+ [\d.]+/)); break;
    case 'memory': e.notes.forEach((n) => expect(e.notes.filter((m) => m === n)).toHaveLength(2)); break;
  }
}

describe('exercices', () => {
  it('au moins un jeu par catégorie', () => CATEGORIES.forEach((c) => expect(ACTIVITIES.some((a) => a.category === c)).toBe(true)));

  it.each(ACTIVITIES.map((a) => [a.id, a] as const))('%s : valide pour chaque classe et niveau', (_, activity) => {
    for (const grade of GRADES)
      for (const difficulty of [1, 2, 3] as const)
        for (let run = 0; run < 40; run++) {
          const seen = new Set<string>();
          for (let i = 0; i < activity.rounds; i++) {
            const e = activity.generate({ grade, difficulty, rng: Math.random, seen });
            check(e);
            seen.add(e.id);
          }
        }
  });
});
