import { MUSIQUE_QUIZ } from '@/data/banques/musique';
import type { Activity } from '@/lib/types';
import { draw, gradeIndex, int, pick, quizExercise, shuffle } from './helpers';

export const musiqueActivities: Activity[] = [
  {
    id: 'musique-quiz', category: 'musique', title: 'Le quiz du petit musicien', description: 'Instruments, notes et compositeurs.', mascot: 'gypaete', rounds: 5,
    generate: (ctx) => quizExercise(ctx, draw(MUSIQUE_QUIZ, ctx, (q) => q[0]), { hint: 'Imagine le son, ou la place de la note dans la gamme.' }),
  },
  {
    id: 'melodie', category: 'musique', title: 'L’écho de la vallée', description: 'Écoute la mélodie et rejoue-la au xylophone.', mascot: 'marmotte', rounds: 4,
    generate({ grade, difficulty, rng }) {
      const length = 2 + difficulty + Math.floor(gradeIndex(grade) / 2) + int(rng, 0, 1);
      const scale = [[0, 1, 2, 4], [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6, 7]][difficulty - 1];
      const notes = Array.from({ length }, () => pick(rng, scale));
      return { kind: 'melody', id: `mel:${notes.join('')}`, notes, prompt: `Écoute, puis rejoue les ${length} notes.`, hint: 'Les touches vont s’allumer : regarde-les.', explanation: 'Écoute plusieurs fois et chante la mélodie dans ta tête.' };
    },
  },
  {
    id: 'rythme', category: 'musique', title: 'Les pas du randonneur', description: 'Reconnais et reproduis le rythme.', mascot: 'isard', rounds: 4,
    generate({ grade, difficulty, rng }) {
      const length = 2 + difficulty + (gradeIndex(grade) >= 3 ? 1 : 0) + int(rng, 0, 1);
      const beats = Array.from({ length }, () => (int(rng, 0, 1) ? 'long' : 'court') as 'long' | 'court');
      return { kind: 'rhythm', id: `ryt:${beats.join('')}`, beats, prompt: 'Écoute le rythme, puis retape-le : court ou long.', hint: `Le rythme commence par un son ${beats[0]}.`, explanation: `Le rythme était : ${beats.join(', ')}.` };
    },
  },
  {
    id: 'memoire', category: 'musique', title: 'Mémoire sonore', description: 'Retrouve les paires de sons identiques.', mascot: 'loup', rounds: 2,
    generate({ grade, difficulty, rng }) {
      const pairs = difficulty + 1 + (gradeIndex(grade) >= 3 ? 1 : 0);
      const chosen = shuffle(rng, [0, 2, 4, 5, 7]).slice(0, pairs);
      const notes = shuffle(rng, [...chosen, ...chosen]);
      return { kind: 'memory', id: `mem:${notes.join('')}`, notes, prompt: `Retrouve les ${pairs} paires de sons.`, hint: 'Retiens la place des sons graves et des sons aigus.', explanation: 'Deux cartes d’une paire jouent exactement la même note.' };
    },
  },
];
