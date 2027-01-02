import { merge } from '@/data/banques/format';
import { SCIENCES_PLUS } from '@/data/banques/sciences';
import type { Activity, GenContext } from '@/lib/types';
import { draw, gradeIndex, pick, quizExercise, scramble, shuffle, type Bank, type Quiz } from './helpers';

const SCIENCE_BASE: Bank<Quiz> = {
  CP: [
    [
      ['Avec quoi vois-tu ?', 'les yeux', ['les oreilles', 'le nez'], 'Les yeux sont l’organe de la vue.'],
      ['Qui est un animal ?', 'la marmotte', ['le sapin', 'le caillou'], 'La marmotte bouge, mange et fait des petits.'],
      ['De quoi une plante a-t-elle besoin ?', 'd’eau', ['de chocolat', 'de chaussures'], 'Sans eau, la plante se fane.'],
      ['Quand voit-on les étoiles ?', 'la nuit', ['à midi', 'jamais'], 'La nuit, le ciel est sombre.'],
    ],
    [
      ['Quand l’eau gèle, elle devient…', 'de la glace', ['de la vapeur', 'du sable'], 'Le froid transforme l’eau en glace.'],
      ['Avec quoi entends-tu ?', 'les oreilles', ['les mains', 'les yeux'], 'Les oreilles captent les sons.'],
      ['Quel animal a des plumes ?', 'le gypaète', ['l’ours', 'la truite'], 'Seuls les oiseaux ont des plumes.'],
      ['La graine peut devenir…', 'une plante', ['une pierre', 'un nuage'], 'Une graine germe et grandit.'],
    ],
    [
      ['Le bébé de la brebis est…', 'l’agneau', ['le veau', 'le poussin'], 'La brebis met au monde un agneau.'],
      ['Qu’est-ce qui n’est pas vivant ?', 'un rocher', ['un champignon', 'une fourmi'], 'Un rocher ne grandit pas et ne se nourrit pas.'],
      ['Que faut-il faire avant de manger ?', 'se laver les mains', ['courir', 'se coucher'], 'Cela élimine les microbes.'],
      ['D’où vient la pluie ?', 'des nuages', ['du soleil', 'de la lune'], 'Les nuages sont faits de gouttelettes.'],
    ],
  ],
  CE1: [
    [
      ['Combien de sens principaux avons-nous ?', '5', ['3', '8'], 'La vue, l’ouïe, l’odorat, le goût, le toucher.'],
      ['Un animal qui mange des plantes est…', 'herbivore', ['carnivore', 'omnivore'], 'Herbi- veut dire herbe.'],
      ['La glace qui chauffe…', 'fond', ['gèle', 'durcit'], 'Elle redevient de l’eau liquide.'],
      ['Quel organe bat dans ta poitrine ?', 'le cœur', ['l’estomac', 'le foie'], 'Le cœur pousse le sang.'],
    ],
    [
      ['Que mange un isard ?', 'des plantes', ['des poissons', 'des marmottes'], 'L’isard est herbivore.'],
      ['Combien de saisons y a-t-il ?', '4', ['2', '12'], 'Printemps, été, automne, hiver.'],
      ['Quel animal hiberne ?', 'la marmotte', ['l’isard', 'le mouton'], 'Elle dort tout l’hiver dans son terrier.'],
      ['L’ours qui mange baies et viande est…', 'omnivore', ['herbivore', 'carnivore'], 'Omni- veut dire « de tout ».'],
    ],
    [
      ['Les os de ton corps forment…', 'le squelette', ['les muscles', 'la peau'], 'Le squelette soutient le corps.'],
      ['L’eau bout à environ (au bord de la mer)…', '100 °C', ['10 °C', '50 °C'], 'À 100 °C, elle bout.'],
      ['Que devient le têtard ?', 'une grenouille', ['un poisson', 'un lézard'], 'C’est une métamorphose.'],
      ['Pour fonctionner, une lampe de poche a besoin…', 'd’une pile', ['d’eau', 'de terre'], 'La pile fournit l’énergie électrique.'],
    ],
  ],
  CE2: [
    [
      ['Quels sont les trois états de l’eau ?', 'solide, liquide, gaz', ['chaud, froid, tiède', 'pluie, neige, mer'], 'Glace, eau, vapeur.'],
      ['Quelle planète habitons-nous ?', 'la Terre', ['Mars', 'Vénus'], 'La Terre est la 3e planète.'],
      ['Que permettent les muscles ?', 'de bouger', ['de voir', 'de digérer l’os'], 'Ils tirent sur les os.'],
      ['Le Soleil est…', 'une étoile', ['une planète', 'un satellite'], 'Il produit sa propre lumière.'],
    ],
    [
      ['La vapeur qui refroidit devient…', 'liquide', ['plus chaude', 'du feu'], 'C’est la condensation.'],
      ['Au début d’une chaîne alimentaire, on trouve…', 'une plante', ['un loup', 'un aigle'], 'La plante fabrique sa propre matière.'],
      ['Combien de temps met la Terre à tourner sur elle-même ?', 'un jour', ['un mois', 'un an'], 'Environ 24 heures.'],
      ['Où commence la digestion ?', 'dans la bouche', ['dans les poumons', 'dans le cœur'], 'Les dents et la salive commencent le travail.'],
    ],
    [
      ['Quel gaz respirons-nous pour vivre ?', 'le dioxygène', ['l’hélium', 'la vapeur'], 'Il passe des poumons dans le sang.'],
      ['La Lune tourne autour de…', 'la Terre', ['Mars', 'Jupiter'], 'C’est le satellite naturel de la Terre.'],
      ['Comment s’appelle un animal mangé par un autre ?', 'une proie', ['un prédateur', 'un décomposeur'], 'Le prédateur chasse la proie.'],
      ['Pourquoi fait-il jour puis nuit ?', 'la Terre tourne sur elle-même', ['le Soleil s’éteint', 'les nuages le cachent'], 'Une moitié est éclairée à la fois.'],
    ],
  ],
  CM1: [
    [
      ['Combien de planètes dans le Système solaire ?', '8', ['7', '12'], 'De Mercure à Neptune.'],
      ['Où l’air va-t-il quand tu inspires ?', 'dans les poumons', ['dans l’estomac', 'dans le foie'], 'Les poumons font les échanges gazeux.'],
      ['L’évaporation, c’est le passage…', 'du liquide au gaz', ['du gaz au liquide', 'du solide au liquide'], 'L’eau devient vapeur.'],
      ['Quelle énergie utilise une éolienne ?', 'le vent', ['le charbon', 'la marée'], 'C’est une énergie renouvelable.'],
    ],
    [
      ['Quelle planète est la plus proche du Soleil ?', 'Mercure', ['Vénus', 'Mars'], 'Mercure est la première.'],
      ['Les champignons qui recyclent les feuilles mortes sont des…', 'décomposeurs', ['producteurs', 'prédateurs'], 'Ils rendent la matière au sol.'],
      ['Que transporte le sang ?', 'le dioxygène et les nutriments', ['les os', 'la salive'], 'Il les distribue aux organes.'],
      ['Un mélange sel + eau peut être séparé par…', 'évaporation', ['filtration', 'aimant'], 'L’eau part, le sel reste.'],
    ],
    [
      ['La Terre fait le tour du Soleil en…', 'environ 365 jours', ['24 heures', '28 jours'], 'C’est une année.'],
      ['Quand l’eau gèle, son volume…', 'augmente', ['diminue', 'disparaît'], 'C’est pourquoi une bouteille pleine peut éclater.'],
      ['Quelle source d’énergie n’est pas renouvelable ?', 'le pétrole', ['le soleil', 'le vent'], 'Il met des millions d’années à se former.'],
      ['Les articulations servent à…', 'plier le corps', ['digérer', 'respirer'], 'Genou, coude : les os y bougent.'],
    ],
  ],
  CM2: [
    [
      ['Quelle est la plus grande planète ?', 'Jupiter', ['Saturne', 'la Terre'], 'Jupiter est une géante gazeuse.'],
      ['Pour fabriquer leur matière, les plantes vertes utilisent…', 'la lumière', ['la viande', 'le sel'], 'C’est la photosynthèse.'],
      ['Un circuit électrique doit être … pour que la lampe brille.', 'fermé', ['ouvert', 'mouillé'], 'Le courant doit faire une boucle.'],
      ['Quel organe filtre le sang pour fabriquer l’urine ?', 'le rein', ['le poumon', 'l’estomac'], 'Les reins éliminent les déchets.'],
    ],
    [
      ['La masse se mesure en…', 'kilogrammes', ['mètres', 'litres'], 'Avec une balance.'],
      ['Qu’est-ce qui provoque les saisons ?', 'l’inclinaison de l’axe de la Terre', ['la distance à la Lune', 'les nuages'], 'L’axe penché change l’éclairement.'],
      ['Où les nutriments passent-ils dans le sang ?', 'dans l’intestin grêle', ['dans la bouche', 'dans l’œsophage'], 'Sa paroi les absorbe.'],
      ['Les Pyrénées se sont formées par…', 'la collision de plaques', ['un météore', 'le vent'], 'La plaque ibérique a poussé contre l’Europe.'],
    ],
    [
      ['Quand on dissout du sucre dans l’eau, la masse totale…', 'se conserve', ['diminue', 'double'], 'Le sucre est toujours là, même invisible.'],
      ['Que se passe-t-il à la puberté ?', 'le corps devient capable de se reproduire', ['on perd ses dents de lait', 'les os disparaissent'], 'C’est une période de changements.'],
      ['Une année-lumière mesure…', 'une distance', ['une durée', 'une vitesse'], 'C’est le chemin parcouru par la lumière en un an.'],
      ['Si les isards disparaissaient, leurs prédateurs…', 'auraient moins à manger', ['seraient plus nombreux', 'mangeraient de l’herbe'], 'Les êtres d’une chaîne dépendent les uns des autres.'],
    ],
  ],
};

export const SCIENCE_QUIZ = merge(SCIENCE_BASE, SCIENCES_PLUS);

type Sort = { from: number; to: number; prompt: string; bins: string[]; items: [string, string][]; why: string };

const SORTS: Sort[] = [
  { from: 0, to: 1, prompt: 'Vivant ou non vivant ?', bins: ['Vivant', 'Non vivant'], items: [['Marmotte', 'Vivant'], ['Sapin', 'Vivant'], ['Champignon', 'Vivant'], ['Rocher', 'Non vivant'], ['Gourde', 'Non vivant'], ['Nuage', 'Non vivant']], why: 'Un être vivant naît, grandit, se nourrit et se reproduit.' },
  { from: 0, to: 2, prompt: 'Poils, plumes ou écailles ?', bins: ['Poils', 'Plumes', 'Écailles'], items: [['Ours', 'Poils'], ['Isard', 'Poils'], ['Gypaète', 'Plumes'], ['Chouette', 'Plumes'], ['Truite', 'Écailles'], ['Lézard', 'Écailles']], why: 'Les mammifères ont des poils, les oiseaux des plumes.' },
  { from: 1, to: 4, prompt: 'Range chaque chose selon son état.', bins: ['Solide', 'Liquide', 'Gaz'], items: [['Glaçon', 'Solide'], ['Caillou', 'Solide'], ['Lait', 'Liquide'], ['Pluie', 'Liquide'], ['Vapeur d’eau', 'Gaz'], ['Air', 'Gaz']], why: 'Un solide garde sa forme, un liquide coule, un gaz se répand.' },
  { from: 1, to: 4, prompt: 'Qui mange quoi ?', bins: ['Herbivore', 'Carnivore', 'Omnivore'], items: [['Isard', 'Herbivore'], ['Marmotte', 'Herbivore'], ['Loup', 'Carnivore'], ['Aigle royal', 'Carnivore'], ['Ours brun', 'Omnivore'], ['Sanglier', 'Omnivore']], why: 'On regarde ce que l’animal mange le plus souvent.' },
  { from: 0, to: 1, prompt: 'Fruit ou légume ?', bins: ['Fruit', 'Légume'], items: [['Pomme', 'Fruit'], ['Fraise', 'Fruit'], ['Banane', 'Fruit'], ['Poire', 'Fruit'], ['Carotte', 'Légume'], ['Poireau', 'Légume'], ['Salade', 'Légume'], ['Chou', 'Légume']], why: 'En cuisine, les fruits se mangent souvent sucrés.' },
  { from: 0, to: 1, prompt: 'Dans l’eau, sur terre ou dans les airs ?', bins: ['Eau', 'Terre', 'Air'], items: [['Truite', 'Eau'], ['Saumon', 'Eau'], ['Vache', 'Terre'], ['Escargot', 'Terre'], ['Aigle', 'Air'], ['Hirondelle', 'Air']], why: 'On regarde où l’animal se déplace le plus.' },
  { from: 0, to: 2, prompt: 'Ça flotte ou ça coule ?', bins: ['Flotte', 'Coule'], items: [['Bouchon de liège', 'Flotte'], ['Feuille', 'Flotte'], ['Balle de ping-pong', 'Flotte'], ['Caillou', 'Coule'], ['Clé', 'Coule'], ['Pièce de monnaie', 'Coule']], why: 'Les objets très lourds pour leur taille coulent.' },
  { from: 1, to: 3, prompt: 'Insecte ou araignée ?', bins: ['Insecte', 'Araignée'], items: [['Abeille', 'Insecte'], ['Fourmi', 'Insecte'], ['Coccinelle', 'Insecte'], ['Papillon', 'Insecte'], ['Épeire', 'Araignée'], ['Tarentule', 'Araignée'], ['Mygale', 'Araignée'], ['Argiope', 'Araignée']], why: 'Un insecte a 6 pattes, une araignée 8.' },
  { from: 2, to: 4, prompt: 'Ovipare ou vivipare ?', bins: ['Ovipare', 'Vivipare'], items: [['Poule', 'Ovipare'], ['Tortue', 'Ovipare'], ['Grenouille', 'Ovipare'], ['Aigle', 'Ovipare'], ['Brebis', 'Vivipare'], ['Ours', 'Vivipare'], ['Dauphin', 'Vivipare'], ['Chauve-souris', 'Vivipare']], why: 'Les ovipares pondent des œufs.' },
  { from: 3, to: 4, prompt: 'Conducteur ou isolant ?', bins: ['Conducteur', 'Isolant'], items: [['Cuivre', 'Conducteur'], ['Fer', 'Conducteur'], ['Aluminium', 'Conducteur'], ['Eau salée', 'Conducteur'], ['Verre', 'Isolant'], ['Plastique', 'Isolant'], ['Caoutchouc', 'Isolant'], ['Bois sec', 'Isolant']], why: 'Un conducteur laisse passer le courant.' },
  { from: 3, to: 4, prompt: 'Étoile, planète ou satellite ?', bins: ['Étoile', 'Planète', 'Satellite'], items: [['Soleil', 'Étoile'], ['Sirius', 'Étoile'], ['Mars', 'Planète'], ['Jupiter', 'Planète'], ['Lune', 'Satellite'], ['Titan', 'Satellite']], why: 'Une étoile brille par elle-même ; un satellite tourne autour d’une planète.' },
  { from: 3, to: 4, prompt: 'Énergie renouvelable ou non ?', bins: ['Renouvelable', 'Non renouvelable'], items: [['Soleil', 'Renouvelable'], ['Vent', 'Renouvelable'], ['Eau des torrents', 'Renouvelable'], ['Pétrole', 'Non renouvelable'], ['Charbon', 'Non renouvelable'], ['Gaz naturel', 'Non renouvelable']], why: 'Une énergie renouvelable se reconstitue vite.' },
];

type Cycle = { from: number; to: number; prompt: string; steps: string[]; why: string };

const CYCLES: Cycle[] = [
  { from: 0, to: 1, prompt: 'Comment pousse une fleur ?', steps: ['Graine', 'Germination', 'Tige et feuilles', 'Fleur'], why: 'La graine germe, la tige grandit, puis la fleur s’ouvre.' },
  { from: 0, to: 2, prompt: 'La vie d’une grenouille.', steps: ['Œuf', 'Têtard', 'Têtard à pattes', 'Grenouille'], why: 'C’est une métamorphose.' },
  { from: 1, to: 4, prompt: 'Le cycle de l’eau, en partant du lac.', steps: ['Le soleil chauffe le lac', 'La vapeur monte', 'Des nuages se forment', 'Il pleut ou il neige', 'Les torrents rejoignent le lac'], why: 'Évaporation, condensation, précipitations, ruissellement.' },
  { from: 2, to: 4, prompt: 'Une chaîne alimentaire des Pyrénées (qui est mangé en premier ?).', steps: ['Herbe', 'Marmotte', 'Aigle royal'], why: 'La marmotte mange l’herbe, et l’aigle peut chasser la marmotte.' },
  { from: 0, to: 1, prompt: 'La vie d’un papillon.', steps: ['Œuf', 'Chenille', 'Chrysalide', 'Papillon'], why: 'La chenille se transforme en papillon.' },
  { from: 0, to: 1, prompt: 'La vie d’une poule.', steps: ['Œuf', 'Poussin', 'Jeune poulet', 'Poule'], why: 'Le poussin sort de l’œuf, puis grandit.' },
  { from: 0, to: 2, prompt: 'Un pommier au fil de l’année, depuis la fin de l’hiver.', steps: ['Bourgeons', 'Fleurs', 'Petits fruits verts', 'Pommes mûres'], why: 'La fleur devient un fruit.' },
  { from: 1, to: 3, prompt: 'Les âges d’un être humain.', steps: ['Nouveau-né', 'Enfant', 'Adolescent', 'Adulte', 'Personne âgée'], why: 'Le corps change tout au long de la vie.' },
  { from: 1, to: 4, prompt: 'Du blé au pain.', steps: ['Semer le blé', 'Moissonner', 'Moudre les grains', 'Pétrir la pâte', 'Cuire'], why: 'Le grain devient farine, puis pain.' },
  { from: 2, to: 4, prompt: 'Une chaîne alimentaire de la mare (en partant de la plante).', steps: ['Algue', 'Têtard', 'Truite', 'Héron'], why: 'Chacun est mangé par le suivant.' },
  { from: 2, to: 4, prompt: 'La fabrication du miel.', steps: ['L’abeille butine le nectar', 'Elle le rapporte à la ruche', 'Il est déposé dans les alvéoles', 'L’eau s’évapore', 'La cire ferme l’alvéole'], why: 'Le nectar épaissit et devient miel.' },
  { from: 3, to: 4, prompt: 'Les planètes, de la plus loin à la plus proche du Soleil (à partir de Neptune).', steps: ['Neptune', 'Uranus', 'Saturne', 'Jupiter', 'Mars'], why: 'Ensuite viennent la Terre, Vénus et Mercure.' },
  { from: 3, to: 4, prompt: 'Les couches de la Terre, de la surface vers le centre.', steps: ['Croûte', 'Manteau', 'Noyau externe', 'Noyau interne'], why: 'Plus on descend, plus il fait chaud.' },
  { from: 3, to: 4, prompt: 'Le trajet de l’air inspiré.', steps: ['Nez', 'Trachée', 'Bronches', 'Alvéoles', 'Sang'], why: 'Le dioxygène passe dans le sang au niveau des alvéoles.' },
  { from: 3, to: 4, prompt: 'Le trajet des aliments.', steps: ['Bouche', 'Œsophage', 'Estomac', 'Intestin grêle', 'Gros intestin'], why: 'C’est le tube digestif.' },
  { from: 3, to: 4, prompt: 'Les planètes, de la plus proche à la plus loin du Soleil.', steps: ['Mercure', 'Vénus', 'Terre', 'Mars', 'Jupiter'], why: 'Puis viennent Saturne, Uranus et Neptune.' },
];

const forGrade = <T extends { from: number; to: number; prompt: string }>(ctx: GenContext, list: T[]): T => {
  const g = gradeIndex(ctx.grade);
  const pool = list.filter((s) => g >= s.from && g <= s.to);
  const fresh = pool.filter((s) => !ctx.seen.has(s.prompt));
  return pick(ctx.rng, fresh.length ? fresh : pool);
};

export const sciencesActivities: Activity[] = [
  {
    id: 'tri', category: 'sciences', title: 'Le grand tri', description: 'Glisse chaque carte dans la bonne boîte.', mascot: 'gypaete', rounds: 2,
    generate(ctx) {
      const s = forGrade(ctx, SORTS);
      /* Niveau 1 : quatre cartes, niveaux suivants : toutes. */
      const perBin = ctx.difficulty === 1 ? Math.ceil(4 / s.bins.length) : s.items.length;
      const items = s.bins.flatMap((bin) => shuffle(ctx.rng, s.items.filter((i) => i[1] === bin)).slice(0, perBin));
      return { kind: 'sort', id: s.prompt, prompt: s.prompt, bins: s.bins, items: shuffle(ctx.rng, items).map(([label, bin]) => ({ label, bin })), hint: s.why, explanation: s.why };
    },
  },
  {
    id: 'cycles', category: 'sciences', title: 'Les cycles de la nature', description: 'Remets les étapes dans l’ordre.', mascot: 'gypaete', rounds: 2,
    generate(ctx) {
      const c = forGrade(ctx, CYCLES);
      return { kind: 'order', vertical: true, id: c.prompt, prompt: c.prompt, items: scramble(ctx.rng, c.steps), answer: c.steps, hint: `On commence par « ${c.steps[0]} ».`, explanation: c.why };
    },
  },
  {
    id: 'curieux', category: 'sciences', title: 'Quiz des curieux', description: 'Le vivant, la matière, le corps, le ciel.', mascot: 'gypaete', rounds: 5,
    generate: (ctx) => quizExercise(ctx, draw(SCIENCE_QUIZ, ctx, (q) => q[0]), { hint: 'Élimine d’abord la réponse qui te semble impossible.' }),
  },
];
