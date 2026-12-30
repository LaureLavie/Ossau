import type { Activity, Exercise, GenContext } from '@/lib/types';
import { anglaisActivities } from './anglais';
import { francaisActivities } from './francais';
import { gradeIndex, int, nearby, quizExercise } from './helpers';
import { mentalMath } from './maths';
import { sciencesActivities } from './sciences';
import { readClock } from './temps';

/** Suites logiques : le pas grandit avec la classe et la difficulté. */
export function logic(ctx: GenContext): Exercise {
  const { grade, difficulty, rng } = ctx;
  const g = gradeIndex(grade);
  const start = int(rng, 1, 5 + g * 3);
  const step = int(rng, 1, 1 + difficulty + g);
  const growing = difficulty === 3;
  const seq = [start];
  for (let i = 1; i < 5; i++) seq.push(seq[i - 1] + step + (growing ? i - 1 : 0));
  const answer = seq.pop()!;
  return quizExercise(ctx, [
    `Quel nombre vient ensuite ? ${seq.join(', ')}, …`,
    String(answer),
    nearby(rng, answer),
    growing ? `L’écart grandit de 1 à chaque pas : la réponse est ${answer}.` : `On ajoute ${step} à chaque fois : ${answer}.`,
  ], { hint: 'Compare chaque nombre avec le précédent.' });
}

const grammar = francaisActivities.find((a) => a.id === 'mots')!.generate;
const science = sciencesActivities.find((a) => a.id === 'curieux')!.generate;
const english = anglaisActivities.find((a) => a.id === 'english-words')!.generate;

const MIX = [mentalMath, grammar, logic, english, science, readClock];

export const defisActivities: Activity[] = [
  {
    id: 'ascension', category: 'defis', title: 'La grande ascension', description: 'Un peu de tout : maths, français, sciences, logique, anglais.', mascot: 'isard', rounds: 8,
    /* La taille de `seen` donne le numéro de l'étape : les matières alternent. */
    generate: (ctx) => MIX[ctx.seen.size % MIX.length](ctx),
  },
  { id: 'logique', category: 'defis', title: 'Les énigmes du loup', description: 'Trouve la suite logique.', mascot: 'loup', rounds: 5, generate: logic },
];
