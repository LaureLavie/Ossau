import { NOMBRES } from '@/data/lsf/nombres';
import signs from '@/data/lsf/signes.json';
import type { Activity, GenContext, Media } from '@/lib/types';
import { gradeIndex, pick, quizExercise, shuffle } from './helpers';

export interface Sign {
  label: string;
  media: Media;
}

export const SIGNS = {
  expressions: signs.expressions as Sign[],
  couleurs: signs.couleurs as Sign[],
  alphabet: signs.alphabet as Sign[],
  nombres: NOMBRES,
};

/** Le nombre de signes proposés grandit avec la classe et la difficulté. */
function pool(ctx: GenContext, list: Sign[]) {
  return list.slice(0, 7 + gradeIndex(ctx.grade) * 2 + (ctx.difficulty - 1) * 5);
}

function signQuiz(ctx: GenContext, list: Sign[], prefix: string, question: string) {
  const available = pool(ctx, list);
  const fresh = available.filter((s) => !ctx.seen.has(`${prefix}:${s.label}`));
  const sign = pick(ctx.rng, fresh.length ? fresh : available);
  const wrong = shuffle(ctx.rng, available.filter((s) => s.label !== sign.label)).slice(0, 3).map((s) => s.label);
  return {
    ...quizExercise(ctx, [question, sign.label, wrong, `Ce signe veut dire « ${sign.label} ». Refais-le avec tes mains !`], {
      id: `${prefix}:${sign.label}`,
      hint: 'Regarde encore : la forme de la main, sa place et son mouvement.',
    }),
    media: [sign.media],
  };
}

/* Mots à épeler, sans accent : un par case [classe]. */
const SPELLED = [
  'AMI LAC SAC PIC BOL LIT RAT NID MUR SOL ROI FEU NEZ JUS SEL COQ BUS VIN ILE OIE',
  'OURS LOUP PAPA LUNE CHAT PAIN LAIT TOIT BOIS ROBE PONT MOTO VELO POMME JOUE PLUIE VENT PRE NUIT CIEL',
  'ISARD SAPIN NEIGE MAMAN LAPIN FLEUR ROUTE LIVRE CHIEN POULE VACHE FORET SOLEIL HERBE PIERRE GLACE SOURIS AIGLE TRAIN ECOLE',
  'BERGER REFUGE SOMMET NUAGE MOUTON BREBIS SENTIER VALLEE CABANE JARDIN RENARD CHEVAL OISEAU BATEAU ORANGE CITRON FROMAGE VILLAGE CASTOR HIBOU',
  'MARMOTTE GYPAETE PYRENEES MONTAGNE GLACIER CASCADE TROUPEAU PAPILLON GRENOUILLE ECUREUIL CHAMPIGNON FONTAINE BOUSSOLE PRAIRIE TORRENT COCCINELLE HIRONDELLE LIBELLULE CHOUETTE NOISETTE',
].map((words) => words.split(' '));

export const lsfActivities: Activity[] = [
  { id: 'lsf-expressions', category: 'lsf', title: 'Bonjour, merci…', description: 'Les expressions de tous les jours.', mascot: 'marmotte', rounds: 5, generate: (ctx) => signQuiz(ctx, SIGNS.expressions, 'lsfe', 'Que veut dire ce signe ?') },
  { id: 'lsf-couleurs', category: 'lsf', title: 'Les couleurs', description: 'Reconnais la couleur signée.', mascot: 'ours', rounds: 5, generate: (ctx) => signQuiz(ctx, SIGNS.couleurs, 'lsfc', 'Quelle couleur est signée ?') },
  { id: 'lsf-alphabet', category: 'lsf', title: 'L’alphabet avec les mains', description: 'La dactylologie, lettre par lettre.', mascot: 'gypaete', rounds: 6, generate: (ctx) => signQuiz(ctx, SIGNS.alphabet, 'lsfa', 'Quelle est cette lettre ?') },
  {
    id: 'lsf-epeler', category: 'lsf', title: 'Le mot épelé', description: 'Lis le mot lettre après lettre.', mascot: 'loup', rounds: 3,
    generate(ctx) {
      const words = SPELLED[Math.min(4, gradeIndex(ctx.grade) + ctx.difficulty - 1)];
      const fresh = words.filter((w) => !ctx.seen.has(`lsfw:${w}`));
      const word = pick(ctx.rng, fresh.length ? fresh : words);
      return {
        ...quizExercise(ctx, ['Quel mot est épelé ?', word, shuffle(ctx.rng, words.filter((w) => w !== word)).slice(0, 3), `Le mot épelé était ${word}.`], { id: `lsfw:${word}`, hint: `Le mot commence par la lettre ${word[0]}.` }),
        media: [...word].map((letter) => SIGNS.alphabet.find((s) => s.label === letter)!.media),
      };
    },
  },
  ...(NOMBRES.length >= 4
    ? [{ id: 'lsf-nombres', category: 'lsf', title: 'Les nombres', description: 'Compte avec les mains.', mascot: 'isard', rounds: 5, generate: (ctx: GenContext) => signQuiz(ctx, NOMBRES, 'lsfn', 'Quel nombre est signé ?') } satisfies Activity]
    : []),
];
