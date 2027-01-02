import { merge } from '@/data/banques/format';
import { AGENDA_PLUS, CALENDRIER_PLUS } from '@/data/banques/temps';
import type { Activity, Exercise, GenContext } from '@/lib/types';
import { draw, gradeIndex, int, pick, quizExercise, scramble, type Bank, type Quiz } from './helpers';

/* Précision des minutes selon la classe puis la difficulté. */
const STEPS = [[60, 60, 30], [30, 15, 15], [15, 5, 5], [5, 5, 1], [1, 1, 1]];

export const clockText = (h: number, m: number) => (m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')}`);

function time({ grade, difficulty, rng }: GenContext) {
  const step = STEPS[gradeIndex(grade)][difficulty - 1];
  const hour = int(rng, 1, 12);
  const minute = step === 60 ? 0 : int(rng, 0, 60 / step - 1) * step;
  return { hour, minute, step };
}

export function readClock(ctx: GenContext): Exercise {
  const { hour, minute } = time(ctx);
  const answer = clockText(hour, minute);
  const wrong = new Set([
    clockText((hour % 12) + 1, minute),
    clockText(minute === 0 ? ((hour + 4) % 12) + 1 : Math.floor(minute / 5) || 12, (hour * 5) % 60),
    clockText(hour, (minute + 30) % 60),
    clockText(((hour + 10) % 12) + 1, minute),
  ]);
  wrong.delete(answer);
  return quizExercise(ctx, ['Quelle heure est-il ?', answer, [...wrong].slice(0, 3), `La petite aiguille donne les heures, la grande les minutes : ${answer}.`], {
    id: `read:${answer}`, visual: { type: 'clock', hour, minute }, hint: 'Regarde d’abord la petite aiguille.',
  });
}

function setClock(ctx: GenContext): Exercise {
  const { hour, minute, step } = time(ctx);
  /* Au CM2, niveau expert : énoncé sur 24 heures. */
  const evening = ctx.grade === 'CM2' && ctx.difficulty === 3;
  const shown = clockText(evening ? (hour % 12) + 12 : hour, minute);
  return {
    kind: 'clock', id: `set:${shown}`, hour, minute, step,
    prompt: `Place les aiguilles sur ${shown}.`,
    hint: minute === 0 ? 'La grande aiguille va tout en haut, sur le 12.' : `La grande aiguille se place sur ${minute} minutes (chaque chiffre vaut 5 minutes).`,
    explanation: `${shown} : petite aiguille vers ${hour}, grande aiguille sur ${minute} minute${minute > 1 ? 's' : ''}.`,
  };
}

const DAYS_BASE: Bank<[string, string[]]> = {
  CP: [
    [['La journée de la marmotte', ['Se réveiller', 'Manger des fleurs', 'Dormir']]],
    [['La journée d’école', ['Se lever', 'Aller à l’école', 'Goûter', 'Se coucher']]],
    [['Les moments de la journée', ['Matin', 'Midi', 'Après-midi', 'Soir', 'Nuit']]],
  ],
  CE1: [
    [['Les jours de la semaine', ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi']]],
    [['Les saisons, depuis le printemps', ['printemps', 'été', 'automne', 'hiver']]],
    [['La sortie du randonneur', ['Préparer le sac', 'Lacer les chaussures', 'Monter au lac', 'Pique-niquer', 'Redescendre']]],
  ],
  CE2: [
    [['Les premiers mois de l’année', ['janvier', 'février', 'mars', 'avril', 'mai']]],
    [['La fin de l’année', ['août', 'septembre', 'octobre', 'novembre', 'décembre']]],
    [['L’agenda du berger', ['7 h : traite', '9 h 30 : départ aux estives', '12 h 15 : repas', '16 h : soins', '19 h 45 : retour']]],
  ],
  CM1: [
    [['Du plus court au plus long', ['une seconde', 'une minute', 'une heure', 'un jour', 'une semaine']]],
    [['Du plus court au plus long', ['90 secondes', '2 minutes', '1 heure', '75 minutes', '2 heures']]],
    [['Le programme du refuge', ['06:45 réveil', '07:20 petit-déjeuner', '08:05 départ', '11:50 sommet', '17:35 retour']]],
  ],
  CM2: [
    [['Du plus court au plus long', ['un mois', 'un trimestre', 'un an', 'une décennie', 'un siècle']]],
    [['Du plus ancien au plus récent', ['Préhistoire', 'Antiquité', 'Moyen Âge', 'Temps modernes', 'Époque contemporaine']]],
    [['Du plus court au plus long', ['100 minutes', '1 h 45', '2 h', '7500 secondes', '0,5 jour']]],
  ],
};

const CALENDAR_BASE: Bank<Quiz> = {
  CP: [
    [['Quel jour vient après lundi ?', 'mardi', ['jeudi', 'dimanche'], 'Lundi, mardi, mercredi…'], ['Quand le soleil se lève, c’est…', 'le matin', ['le soir', 'la nuit'], 'La journée commence.']],
    [['Combien de jours dans une semaine ?', '7', ['5', '10'], 'De lundi à dimanche.'], ['Quel jour est avant dimanche ?', 'samedi', ['lundi', 'vendredi'], '… vendredi, samedi, dimanche.']],
    [['Hier était mardi. Aujourd’hui nous sommes…', 'mercredi', ['lundi', 'jeudi'], 'Aujourd’hui vient après hier.'], ['En quelle saison neige-t-il le plus ?', 'en hiver', ['en été', 'au printemps'], 'L’hiver est la saison froide.']],
  ],
  CE1: [
    [['Combien de mois dans une année ?', '12', ['10', '7'], 'De janvier à décembre.'], ['Quel mois vient après mars ?', 'avril', ['mai', 'février'], 'Mars, avril, mai.']],
    [['Demain sera vendredi. Aujourd’hui nous sommes…', 'jeudi', ['samedi', 'mercredi'], 'Demain vient après aujourd’hui.'], ['Quel est le premier mois de l’année ?', 'janvier', ['septembre', 'mars'], 'L’année commence le 1er janvier.']],
    [['Combien d’heures dans une journée ?', '24', ['12', '60'], 'Deux tours de la petite aiguille.'], ['La rentrée des classes a lieu en…', 'septembre', ['juin', 'décembre'], 'Après les vacances d’été.']],
  ],
  CE2: [
    [['Combien de minutes dans une heure ?', '60', ['100', '24'], 'Un tour complet de la grande aiguille.'], ['Quelle saison commence en mars ?', 'le printemps', ['l’été', 'l’automne'], 'Vers le 20 mars.']],
    [['Une demi-heure, c’est…', '30 minutes', ['50 minutes', '15 minutes'], 'La moitié de 60.'], ['Quel mois a le moins de jours ?', 'février', ['avril', 'novembre'], '28 ou 29 jours.']],
    [['Un quart d’heure, c’est…', '15 minutes', ['25 minutes', '4 minutes'], '60 divisé par 4.'], ['Combien de jours compte une année ordinaire ?', '365', ['356', '360'], '366 les années bissextiles.']],
  ],
  CM1: [
    [['Combien de secondes dans 3 minutes ?', '180', ['90', '300'], '3 × 60 = 180.'], ['Un siècle dure…', '100 ans', ['10 ans', '1000 ans'], 'Siècle = cent ans.']],
    [['De 9 h 45 à 10 h 20, il s’écoule…', '35 minutes', ['75 minutes', '25 minutes'], '15 min jusqu’à 10 h, puis 20 min.'], ['135 minutes, c’est…', '2 h 15', ['1 h 35', '2 h 35'], '120 + 15.']],
    [['Un train part à 14 h 50 et roule 1 h 25. Il arrive à…', '16 h 15', ['15 h 75', '16 h 05'], '14 h 50 + 1 h = 15 h 50, puis + 25 min.'], ['Une année bissextile revient en général tous les…', '4 ans', ['2 ans', '10 ans'], 'Elle ajoute le 29 février.']],
  ],
  CM2: [
    [['2 jours et 3 heures font…', '51 heures', ['27 heures', '23 heures'], '2 × 24 + 3.'], ['En quel siècle est l’année 1789 ?', 'le XVIIIe', ['le XVIIe', 'le XIXe'], 'De 1701 à 1800.']],
    [['De 22 h 40 à 6 h 10, il s’écoule…', '7 h 30', ['16 h 30', '8 h 30'], '1 h 20 jusqu’à minuit, puis 6 h 10.'], ['3,5 heures, c’est…', '3 h 30', ['3 h 50', '3 h 05'], '0,5 h = 30 min.']],
    [['4500 secondes, c’est…', '1 h 15', ['45 min', '1 h 50'], '3600 s + 900 s.'], ['En quel siècle sommes-nous en 2000 ?', 'le XXe', ['le XXIe', 'le XIXe'], 'Le XXIe siècle commence en 2001.']],
  ],
};

const DAYS = merge(DAYS_BASE, AGENDA_PLUS);
const CALENDAR = merge(CALENDAR_BASE, CALENDRIER_PLUS);

export const tempsActivities: Activity[] = [
  { id: 'aiguilles', category: 'temps', title: 'Règle l’horloge', description: 'Déplace les aiguilles à la bonne heure.', mascot: 'marmotte', rounds: 5, generate: setClock },
  { id: 'lire', category: 'temps', title: 'Quelle heure est-il ?', description: 'Lis l’horloge.', mascot: 'marmotte', rounds: 5, generate: readClock },
  {
    id: 'agenda', category: 'temps', title: 'L’agenda du randonneur', description: 'Range les moments dans l’ordre.', mascot: 'marmotte', rounds: 2,
    generate(ctx) {
      const [title, steps] = draw(DAYS, ctx, (d) => d[1].join());
      return { kind: 'order', vertical: true, id: steps.join(), prompt: `${title} : remets dans l’ordre.`, items: scramble(ctx.rng, steps), answer: steps, hint: `On commence par « ${steps[0]} ».`, explanation: steps.join(' → ') };
    },
  },
  {
    id: 'calendrier', category: 'temps', title: 'Jours, mois et saisons', description: 'Le calendrier et les durées.', mascot: 'marmotte', rounds: 4,
    generate: (ctx) => quizExercise(ctx, draw(CALENDAR, ctx, (q) => q[0]), { hint: pick(ctx.rng, ['Récite la suite dans ta tête.', 'Prends ton temps et compte sur tes doigts.']) }),
  },
];
