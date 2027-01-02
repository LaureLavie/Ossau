import type { Activity, Difficulty, GenContext } from '@/lib/types';
import { pick, quizExercise, scramble, shuffle } from './helpers';

/* Apprentissage de la lecture : du son à la syllabe, puis au mot (CP, révisions CE1). */

type Word = { word: string; syllables: string[]; image: string };
const W = (syllables: string, image: string): Word => ({ word: syllables.replace(/-/g, ''), syllables: syllables.split('-'), image });

/** 1 : syllabes simples. 2 : plus de consonnes. 3 : sons complexes (ou, on, oi, ch…). */
export const WORDS: Word[][] = [
  [W('mo-to', '🏍️'), W('vé-lo', '🚲'), W('la-ma', '🦙'), W('lu-ne', '🌙'), W('so-fa', '🛋️'), W('to-ma-te', '🍅'), W('sa-la-de', '🥗'), W('ro-bot', '🤖'), W('ra-dis', '🌱'), W('ca-fé', '☕'), W('li-la', '🌸'), W('pu-ma', '🐆'), W('ko-a-la', '🐨'), W('ki-wi', '🥝')],
  [W('ba-na-ne', '🍌'), W('ca-nard', '🦆'), W('tor-tue', '🐢'), W('ce-ri-se', '🍒'), W('fu-sée', '🚀'), W('ro-be', '👗'), W('pom-me', '🍎'), W('ca-rot-te', '🥕'), W('tu-li-pe', '🌷'), W('gi-ra-fe', '🦒'), W('pi-ra-te', '🏴‍☠️'), W('ca-mé-ra', '📷'), W('li-vre', '📖'), W('sa-pin', '🌲'), W('ti-gre', '🐯'), W('zè-bre', '🦓'), W('a-na-nas', '🍍'), W('é-co-le', '🏫')],
  [W('mou-ton', '🐑'), W('pois-son', '🐟'), W('cha-peau', '🎩'), W('mai-son', '🏠'), W('co-chon', '🐷'), W('la-pin', '🐰'), W('é-toi-le', '⭐'), W('bal-lon', '🎈'), W('cham-pi-gnon', '🍄'), W('oi-seau', '🐦'), W('gâ-teau', '🎂'), W('ba-teau', '⛵'), W('dau-phin', '🐬'), W('che-val', '🐴'), W('mon-ta-gne', '⛰️'), W('gre-nouil-le', '🐸'), W('a-beil-le', '🐝'), W('é-cu-reuil', '🐿️'), W('pa-pil-lon', '🦋'), W('es-car-got', '🐌')],
];

const syllables = (consonants: string[], vowels: string[]) => consonants.flatMap((c) => vowels.map((v) => c + v));

export const SYLLABLES: string[][] = [
  syllables(['l', 'm', 'r', 's'], ['a', 'i', 'o', 'u', 'é', 'e']),
  syllables(['p', 't', 'n', 'f', 'v', 'b', 'd', 'j', 'z'], ['a', 'i', 'o', 'u', 'é']),
  syllables(['m', 'l', 'r', 'p', 'b', 'ch', 't', 'v', 'br', 'tr', 'pl'], ['ou', 'on', 'an', 'oi', 'in']),
];

/** Élément jamais vu du niveau, sinon du niveau inférieur. */
function fresh<T>(ctx: GenContext, levels: T[][], difficulty: Difficulty, key: (item: T) => string): T {
  for (let d = difficulty - 1; d >= 0; d--) {
    const left = levels[d].filter((item) => !ctx.seen.has(key(item)));
    if (left.length) return pick(ctx.rng, left);
  }
  return pick(ctx.rng, levels[difficulty - 1]);
}

const spell = (w: Word) => w.syllables.join(' - ');

export const lectureActivities: Activity[] = [
  {
    id: 'syllabes', category: 'francais', grades: ['CP', 'CE1'], title: 'J’écoute les syllabes', description: 'Écoute, puis touche la syllabe entendue.', mascot: 'marmotte', rounds: 6,
    generate(ctx) {
      const s = fresh(ctx, SYLLABLES, ctx.difficulty, (x) => `syl:${x}`);
      const wrong = shuffle(ctx.rng, SYLLABLES[ctx.difficulty - 1].filter((x) => x !== s)).slice(0, 3);
      return {
        ...quizExercise(ctx, ['Écoute. Quelle syllabe entends-tu ?', s, wrong, `C’était « ${s} ».`], { id: `syl:${s}`, hint: `La syllabe commence par la lettre ${s[0]}.` }),
        say: { text: s, lang: 'fr-FR', secret: true },
      };
    },
  },
  {
    id: 'mot-image', category: 'francais', grades: ['CP', 'CE1'], title: 'Je lis, je trouve l’image', description: 'Lis le mot tout seul et touche son image.', mascot: 'ours', rounds: 5,
    generate(ctx) {
      const w = fresh(ctx, WORDS, ctx.difficulty, (x) => `img:${x.word}`);
      const wrong = shuffle(ctx.rng, WORDS[ctx.difficulty - 1].filter((x) => x.word !== w.word)).slice(0, 3).map((x) => x.image);
      return quizExercise(ctx, ['Lis le mot, puis trouve son image.', w.image, wrong, `${spell(w)} : « ${w.word} ».`], { id: `img:${w.word}`, passage: w.word, hint: `Lis morceau par morceau : ${spell(w)}` });
    },
  },
  {
    id: 'construire', category: 'francais', grades: ['CP', 'CE1'], title: 'Le puzzle des syllabes', description: 'Assemble les syllabes pour faire le mot.', mascot: 'gypaete', rounds: 5,
    generate(ctx) {
      const w = fresh(ctx, WORDS, ctx.difficulty, (x) => `puz:${x.word}`);
      return {
        kind: 'order', id: `puz:${w.word}`, prompt: 'Assemble les syllabes du mot.', visual: { type: 'emoji', value: w.image },
        items: scramble(ctx.rng, w.syllables), answer: w.syllables, say: { text: w.word, lang: 'fr-FR' },
        hint: `Le mot commence par « ${w.syllables[0]} ».`, explanation: `${spell(w)} : « ${w.word} ».`,
      };
    },
  },
  {
    id: 'dictee', category: 'francais', grades: ['CP', 'CE1'], title: 'J’écris le mot', description: 'Écoute le mot et écris-le avec les lettres.', mascot: 'loup', rounds: 4,
    generate(ctx) {
      const w = fresh(ctx, WORDS, ctx.difficulty, (x) => `dic:${x.word}`);
      const letters = [...w.word];
      return {
        kind: 'order', id: `dic:${w.word}`, prompt: 'Écris le mot avec les lettres.', visual: { type: 'emoji', value: w.image },
        items: scramble(ctx.rng, letters), answer: letters, say: { text: w.word, lang: 'fr-FR' },
        hint: `Écoute les morceaux : ${spell(w)}. La première lettre est « ${letters[0]} ».`, explanation: `Le mot s’écrit « ${w.word} ».`,
      };
    },
  },
];
