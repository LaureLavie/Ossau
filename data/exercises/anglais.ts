import { ORDERS_PLUS, VOCAB_PLUS } from '@/data/banques/anglais';
import { merge, parse, type Raw } from '@/data/banques/format';
import { GRADES, type Activity, type GenContext } from '@/lib/types';
import { draw, quizExercise, shuffle, type Bank, type Quiz } from './helpers';

type Word = [en: string, fr: string];
const W = (s: string): Word[] => s.split(', ').map((p) => p.split(':') as Word);

const VOCAB_BASE: Bank<Word> = {
  CP: [
    W('red:rouge, blue:bleu, green:vert, yellow:jaune'),
    W('cat:chat, dog:chien, bird:oiseau, fish:poisson'),
    W('one:un, two:deux, three:trois, five:cinq, ten:dix'),
  ],
  CE1: [
    W('apple:pomme, bread:pain, milk:lait, water:eau'),
    W('mother:mère, father:père, sister:sœur, brother:frère'),
    W('head:tête, hand:main, foot:pied, eye:œil, nose:nez'),
  ],
  CE2: [
    W('book:livre, pen:stylo, chair:chaise, window:fenêtre'),
    W('sun:soleil, rain:pluie, snow:neige, wind:vent, cloud:nuage'),
    W('Monday:lundi, Tuesday:mardi, Friday:vendredi, Sunday:dimanche'),
  ],
  CM1: [
    W('mountain:montagne, river:rivière, forest:forêt, lake:lac'),
    W('bear:ours, wolf:loup, eagle:aigle, sheep:mouton'),
    W('breakfast:petit-déjeuner, lunch:déjeuner, dinner:dîner, school:école'),
  ],
  CM2: [
    W('hungry:affamé, thirsty:assoiffé, tired:fatigué, happy:heureux'),
    W('behind:derrière, between:entre, under:sous, above:au-dessus de'),
    W('yesterday:hier, tomorrow:demain, always:toujours, never:jamais'),
  ],
};

/* Consignes : [consigne en anglais, sens en français] */
const ORDERS_BASE: Bank<Word> = {
  CP: [[['Sit down.', 'Assieds-toi.'], ['Stand up.', 'Lève-toi.']], [['Look!', 'Regarde !'], ['Listen!', 'Écoute !']], [['Come here.', 'Viens ici.'], ['Clap your hands.', 'Tape dans tes mains.']]],
  CE1: [[['Open your book.', 'Ouvre ton livre.'], ['Close the door.', 'Ferme la porte.']], [['Be quiet, please.', 'Silence, s’il te plaît.'], ['Raise your hand.', 'Lève la main.']], [['Draw a tree.', 'Dessine un arbre.'], ['Colour it green.', 'Colorie-le en vert.']]],
  CE2: [[['What’s your name?', 'Comment t’appelles-tu ?'], ['How old are you?', 'Quel âge as-tu ?']], [['I am eight.', 'J’ai huit ans.'], ['I like dogs.', 'J’aime les chiens.']], [['Can you help me?', 'Peux-tu m’aider ?'], ['Where is my bag?', 'Où est mon sac ?']]],
  CM1: [[['It is cold today.', 'Il fait froid aujourd’hui.'], ['It is raining.', 'Il pleut.']], [['Turn left.', 'Tourne à gauche.'], ['Turn right.', 'Tourne à droite.']], [['I don’t understand.', 'Je ne comprends pas.'], ['Can you repeat, please?', 'Peux-tu répéter ?']]],
  CM2: [[['What time is it?', 'Quelle heure est-il ?'], ['I get up at seven.', 'Je me lève à sept heures.']], [['She can swim.', 'Elle sait nager.'], ['He can’t ski.', 'Il ne sait pas skier.']], [['We went to the lake.', 'Nous sommes allés au lac.'], ['I was very tired.', 'J’étais très fatigué.']]],
};

const VOCAB = merge(VOCAB_BASE, Object.fromEntries(GRADES.map((g) => [g, VOCAB_PLUS[g].map(W)])) as Bank<Word>);
const ORDERS = merge(ORDERS_BASE, parse<Word>(ORDERS_PLUS as unknown as Raw, ([en, fr]) => [en, fr]));

const others = (ctx: GenContext, bank: Bank<Word>, word: Word) =>
  shuffle(ctx.rng, bank[ctx.grade].flat().filter((w) => w[0] !== word[0])).slice(0, 3);

export const anglaisActivities: Activity[] = [
  {
    id: 'english-words', category: 'francais', title: 'Anglais : les mots', description: 'Écoute et retrouve le bon mot.', mascot: 'loup', rounds: 5,
    generate(ctx) {
      const word = draw(VOCAB, ctx, (w) => `en:${w[0]}`);
      const [en, fr] = word;
      const quiz: Quiz = [`Que veut dire « ${en} » ?`, fr, others(ctx, VOCAB, word).map((w) => w[1]), `« ${en} » veut dire « ${fr} ».`];
      return { ...quizExercise(ctx, quiz, { id: `en:${en}`, hint: 'Écoute le mot encore une fois.' }), say: { text: en, lang: 'en-GB' } };
    },
  },
  {
    id: 'english-orders', category: 'francais', title: 'Anglais : écoute et comprends', description: 'Des consignes et des phrases simples.', mascot: 'loup', rounds: 4,
    generate(ctx) {
      const word = draw(ORDERS, ctx, (w) => `order:${w[0]}`);
      const [en, fr] = word;
      const quiz: Quiz = ['Écoute. Qu’as-tu entendu ?', fr, others(ctx, ORDERS, word).map((w) => w[1]), `« ${en} » veut dire « ${fr} »`];
      return { ...quizExercise(ctx, quiz, { id: `order:${en}`, hint: `La phrase s’écrit : ${en}` }), say: { text: en, lang: 'en-GB' } };
    },
  },
];
