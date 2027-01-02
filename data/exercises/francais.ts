import { merge } from '@/data/banques/format';
import { GRAMMAIRE } from '@/data/banques/grammaire';
import { MOTS } from '@/data/banques/mots';
import { PHRASES } from '@/data/banques/phrases';
import { RECITS } from '@/data/banques/recits';
import type { Activity } from '@/lib/types';
import { draw, quizExercise, scramble, type Bank, type Quiz } from './helpers';

const SENTENCES_BASE: Bank<string> = {
  CP: [
    ['Le chat dort.', 'La marmotte siffle.', 'Papa lit vite.', 'Léo a un vélo.'],
    ['Le loup court vite.', 'Lina voit un isard.', 'Il neige sur le pic.', 'Le bébé ours joue.'],
    ['La petite marmotte mange une fleur.', 'Mon ami porte un sac rouge.', 'Le soleil brille sur la neige.', 'Nous allons au lac demain.'],
  ],
  CE1: [
    ['Les isards sautent sur les rochers.', 'La rivière coule dans la vallée.', 'Le berger garde ses brebis.', 'Nous avons vu un grand oiseau.'],
    ['Ce matin, nous partons en randonnée.', 'La marmotte se cache dans son terrier.', 'Les enfants ramassent des feuilles jaunes.', 'Mon grand-père connaît bien la montagne.'],
    ['Pourquoi le gypaète vole-t-il si haut ?', 'En hiver, l’ours dort dans sa tanière.', 'Les fleurs poussent quand la neige fond.', 'Ne laisse pas de déchets sur le sentier.'],
  ],
  CE2: [
    ['Le vieux berger appelle son chien fidèle.', 'Du sommet, on aperçoit un lac bleu.', 'La neige recouvre les pentes en hiver.', 'Nous préparerons nos sacs avant de partir.'],
    ['Quand le vent souffle, les nuages filent vite.', 'Les randonneurs prudents regardent la météo.', 'Au printemps, les troupeaux montent vers les estives.', 'Le guide nous a montré des traces d’ours.'],
    ['Si tu restes silencieux, tu verras peut-être un isard.', 'Après une longue marche, nous avons enfin atteint le refuge.', 'Les gypaètes, qui sont très grands, nichent sur les falaises.', 'Avant la nuit, les promeneurs doivent redescendre au village.'],
  ],
  CM1: [
    ['Le torrent glacé dévale la montagne avec bruit.', 'Chaque été, des milliers de brebis paissent en altitude.', 'Les scientifiques observent les ours sans les déranger.', 'La brume matinale enveloppait la vallée silencieuse.'],
    ['Bien que le sentier soit raide, nous continuons.', 'Le refuge que nous cherchions se trouvait derrière la forêt.', 'Lorsque l’orage éclata, les marcheurs étaient déjà à l’abri.', 'On protège cette espèce parce qu’elle est devenue rare.'],
    ['Plus nous montions, plus l’air devenait frais et léger.', 'Les glaciers des Pyrénées, autrefois immenses, reculent d’année en année.', 'Sans les conseils du guide, nous nous serions sûrement perdus.', 'En observant les empreintes, l’enfant comprit qu’un animal était passé.'],
  ],
  CM2: [
    ['Les rapaces profitent des courants chauds pour planer longtemps.', 'La forêt, encore couverte de givre, semblait endormie.', 'Il faut respecter la tranquillité des animaux sauvages.', 'Nos ancêtres traversaient déjà ces cols à pied.'],
    ['Quoique fatiguée, la randonneuse décida de poursuivre son ascension.', 'Dès que le soleil disparaît, la température chute brusquement.', 'Les fossiles que tu as découverts témoignent d’un océan disparu.', 'Le berger affirma qu’il n’avait jamais vu pareille tempête.'],
    ['Si nous étions partis plus tôt, nous aurions vu le lever du soleil.', 'Ce que le gypaète recherche avant tout, ce sont les os.', 'Non seulement la marmotte hiberne, mais elle partage aussi son terrier.', 'Après avoir consulté la carte, ils choisirent l’itinéraire le plus sûr.'],
  ],
};

/* Sons, accords, nature des mots, conjugaison. */
const GRAMMAR_BASE: Bank<Quiz> = {
  CP: [
    [
      ['Dans quel mot entends-tu le son « ou » ?', 'loup', ['lune', 'lit'], 'Dans « loup », les lettres o et u chantent ensemble : « ou ».'],
      ['Dans quel mot entends-tu le son « a » ?', 'sac', ['sol', 'sur'], '« Sac » contient la lettre a.'],
      ['Quelle syllabe commence « moto » ?', 'mo', ['to', 'ma'], 'mo - to : la première syllabe est « mo ».'],
      ['Complète : ___ chèvre', 'une', ['un', 'des'], '« Chèvre » est un nom féminin : une chèvre.'],
    ],
    [
      ['Dans quel mot entends-tu le son « on » ?', 'mouton', ['moto', 'mare'], 'mou - ton : on entend « on » à la fin.'],
      ['Complète : les ___', 'vaches', ['vache', 'vachent'], 'Après « les », le nom prend un s.'],
      ['Comment s’écrit le son de « bat___ » (bateau) ?', 'eau', ['o', 'ot'], '« Bateau » se termine par e-a-u.'],
      ['Complète : Il ___ content.', 'est', ['es', 'et'], 'Avec « il », le verbe être s’écrit « est ».'],
    ],
    [
      ['Complète : Les enfants ___.', 'jouent', ['joue', 'joues'], 'Quand plusieurs personnes font l’action, le verbe finit par -ent.'],
      ['Quel mot s’écrit avec « ch » ?', 'chaussure', ['sapin', 'soleil'], 'On entend « ch » au début de « chaussure ».'],
      ['Complète : Tu ___ un sac.', 'as', ['a', 'à'], 'Avec « tu », le verbe avoir s’écrit « as ».'],
      ['Quel mot désigne un animal ?', 'isard', ['sentier', 'nuage'], 'L’isard est le chamois des Pyrénées.'],
    ],
  ],
  CE1: [
    [
      ['Quel mot est un verbe ?', 'courir', ['montagne', 'joli'], 'Un verbe dit une action : courir.'],
      ['Quel mot est un nom ?', 'rivière', ['boire', 'froide'], 'Un nom désigne une chose, un être ou un lieu.'],
      ['Complète : des ___ blanches', 'fleurs', ['fleur', 'fleurent'], '« Des » annonce le pluriel : fleurs.'],
      ['Devant quelle lettre écrit-on « m » au lieu de « n » ?', 'p', ['t', 'd'], 'Devant m, b et p, on écrit m : « lampe ».'],
    ],
    [
      ['Complète : Nous ___ au refuge. (aller)', 'allons', ['allez', 'vont'], 'Au présent : nous allons.'],
      ['Complète : Les isards sont ___.', 'agiles', ['agile', 'agilent'], 'L’adjectif s’accorde avec « les isards » : pluriel.'],
      ['Dans « la grande forêt », quel mot est l’adjectif ?', 'grande', ['la', 'forêt'], 'L’adjectif dit comment est le nom.'],
      ['Complète : Il a un sac ___ une gourde.', 'et', ['est', 'es'], '« Et » relie deux choses ; on peut dire « et puis ».'],
    ],
    [
      ['Complète : Demain, je ___ le lac. (voir)', 'verrai', ['vois', 'voyais'], '« Demain » demande le futur : je verrai.'],
      ['Complète : Le chien ___ son maître.', 'a suivi', ['à suivi', 'as suivi'], '« A » vient du verbe avoir : on peut dire « avait ».'],
      ['Quel est le féminin de « berger » ?', 'bergère', ['bergerette', 'bergée'], 'Les noms en -er font souvent leur féminin en -ère.'],
      ['Complète : ___ sacs sont lourds.', 'Ces', ['C’est', 'Ses est'], '« Ces » montre plusieurs choses.'],
    ],
  ],
  CE2: [
    [
      ['Quel est le sujet : « Le vent pousse les nuages » ?', 'Le vent', ['les nuages', 'pousse'], 'Qui est-ce qui pousse ? Le vent.'],
      ['Complète : Tu ___ vite. (marcher, présent)', 'marches', ['marche', 'marchent'], 'Avec « tu », le verbe en -er prend -es.'],
      ['Dans « Il marche lentement », « lentement » est…', 'un adverbe', ['un adjectif', 'un nom'], 'L’adverbe précise le verbe et ne s’accorde pas.'],
      ['Quel est le contraire de « monter » ?', 'descendre', ['grimper', 'avancer'], 'Monter et descendre sont des antonymes.'],
    ],
    [
      ['Complète : Hier, nous ___ au sommet. (être, imparfait)', 'étions', ['sommes', 'serons'], 'Imparfait d’être : nous étions.'],
      ['Complète : Les brebis et le chien ___.', 'rentrent', ['rentre', 'rentres'], 'Deux sujets : le verbe se met au pluriel.'],
      ['Complète : Il prépare ___ affaires.', 'ses', ['ces', 's’est'], '« Ses » : les siennes.'],
      ['Quel mot est un déterminant ?', 'notre', ['nous', 'vite'], 'Le déterminant se place devant un nom : notre sac.'],
    ],
    [
      ['Complète : Elle est ___ au village. (rester)', 'restée', ['resté', 'rester'], 'Avec être, le participe s’accorde avec « elle ».'],
      ['Complète : Ils ___ leurs gourdes. (prendre, présent)', 'prennent', ['prends', 'prenent'], 'Prendre : ils prennent, avec deux n.'],
      ['Complète : Je vais ___ la carte.', 'regarder', ['regardé', 'regardez'], 'Après « je vais », on met l’infinitif.'],
      ['Quel mot est de la même famille que « neige » ?', 'enneigé', ['nuage', 'beige'], 'On retrouve le radical « neig ».'],
    ],
  ],
  CM1: [
    [
      ['Complète : Les randonneurs sont ___.', 'arrivés', ['arrivé', 'arriver'], 'Avec être, accord avec le sujet : masculin pluriel.'],
      ['Dans « Il voit un aigle », « un aigle » est…', 'complément d’objet direct', ['sujet', 'complément de lieu'], 'Il voit quoi ? Un aigle, sans préposition.'],
      ['Au passé composé : « nous (finir) »', 'nous avons fini', ['nous avons finis', 'nous finissions'], 'Auxiliaire avoir au présent + participe passé.'],
      ['Quel est le synonyme de « gravir » ?', 'escalader', ['dévaler', 'contourner'], 'Gravir, c’est monter avec effort.'],
    ],
    [
      ['Complète : Demain, vous ___ le guide. (suivre)', 'suivrez', ['suivez', 'suiviez'], 'Futur : vous suivrez.'],
      ['Complète : ___ il pleut, nous restons.', 'Quand', ['Quant', 'Qu’en'], '« Quand » indique le moment.'],
      ['Complète : La marmotte, avec ses petits, ___.', 'siffle', ['sifflent', 'siffles'], 'Le sujet est « la marmotte », au singulier.'],
      ['Au passé simple : « il (prendre) »', 'il prit', ['il prenait', 'il prendra'], 'Passé simple de prendre : il prit.'],
    ],
    [
      ['Complète : Les fleurs que j’ai ___.', 'vues', ['vu', 'vus'], 'Avec avoir, accord avec le COD placé avant : les fleurs.'],
      ['Dans « la brebis dont je parle », « dont » est…', 'un pronom relatif', ['une conjonction', 'un adverbe'], 'Il remplace « la brebis » et relie deux parties.'],
      ['Que signifie le préfixe dans « prévoir » ?', 'avant', ['contre', 'sous'], 'Pré- veut dire « avant ».'],
      ['Complète : Il faut que tu ___ prudent.', 'sois', ['es', 'soit'], 'Après « il faut que », subjonctif : que tu sois.'],
    ],
  ],
  CM2: [
    [
      ['Complète : Elles se sont ___ tôt.', 'levées', ['levé', 'levés'], 'Verbe pronominal : ici, accord avec « elles ».'],
      ['« Le sommet est atteint par Lina. » Cette phrase est…', 'à la voix passive', ['à la voix active', 'à l’impératif'], 'Le sujet subit l’action faite par Lina.'],
      ['Au conditionnel : « nous (aimer) »', 'nous aimerions', ['nous aimerons', 'nous aimions'], 'Radical du futur + terminaisons de l’imparfait.'],
      ['Quel mot est une conjonction de coordination ?', 'mais', ['quand', 'avec'], 'Mais, ou, et, donc, or, ni, car.'],
    ],
    [
      ['Complète : ___ soient les conditions, il part.', 'Quelles que', ['Quelque', 'Quels que'], '« Conditions » est féminin pluriel : quelles que.'],
      ['« Il est fort comme un ours » contient…', 'une comparaison', ['une métaphore', 'une rime'], 'Le mot « comme » compare.'],
      ['Complète : Après qu’il ___ parti, il neigea.', 'fut', ['soit', 'soient'], 'Après « après que », on utilise l’indicatif.'],
      ['Dans « Parce qu’il pleut, je rentre », la première partie exprime…', 'la cause', ['le but', 'la conséquence'], '« Parce que » donne la raison.'],
    ],
    [
      ['Complète : Les heures qu’il a ___ étaient longues.', 'marché', ['marchées', 'marchés'], '« Les heures » indique la durée, ce n’est pas un COD : pas d’accord.'],
      ['Complète : La plupart des refuges ___ ouverts.', 'sont', ['est', 'a'], 'Avec « la plupart des », le verbe est au pluriel.'],
      ['Au plus-que-parfait : « je (voir) »', 'j’avais vu', ['j’aurai vu', 'j’eus vu'], 'Auxiliaire à l’imparfait + participe passé.'],
      ['Que veut dire « aquatique » ?', 'qui vit dans l’eau', ['qui vole', 'qui vit sous terre'], 'Le radical latin « aqua » signifie eau.'],
    ],
  ],
};

/* [mot, indice] */
const WORDS_BASE: Bank<[string, string]> = {
  CP: [
    [['LAC', 'De l’eau entourée de terre'], ['OURS', 'Un gros animal poilu'], ['SAC', 'On le porte sur le dos'], ['PIC', 'La pointe d’une montagne']],
    [['LOUP', 'Il hurle à la lune'], ['NEIGE', 'Elle est blanche et froide'], ['FLEUR', 'Elle pousse au printemps'], ['ROUTE', 'Les voitures roulent dessus']],
    [['ISARD', 'Le chamois des Pyrénées'], ['SAPIN', 'Un arbre toujours vert'], ['BERGER', 'Il garde les moutons'], ['NUAGE', 'Il flotte dans le ciel']],
  ],
  CE1: [
    [['VALLEE', 'Entre deux montagnes'], ['BREBIS', 'La femelle du mouton'], ['SENTIER', 'Un petit chemin'], ['FORET', 'Beaucoup d’arbres ensemble']],
    [['TERRIER', 'La maison de la marmotte'], ['TORRENT', 'Une rivière rapide'], ['REFUGE', 'On y dort en montagne'], ['SOMMET', 'Tout en haut']],
    [['MARMOTTE', 'Elle siffle pour prévenir'], ['BOUSSOLE', 'Elle montre le nord'], ['PAPILLON', 'Il était chenille'], ['GRENOUILLE', 'Elle était têtard']],
  ],
  CE2: [
    [['GLACIER', 'Une grande masse de glace'], ['CASCADE', 'Une chute d’eau'], ['FALAISE', 'Une paroi à pic'], ['TROUPEAU', 'Un groupe d’animaux']],
    [['GOURDE', 'Elle garde ton eau'], ['ALTITUDE', 'La hauteur d’un lieu'], ['PATURAGE', 'Là où broute le bétail'], ['AVALANCHE', 'La neige qui dévale']],
    [['RANDONNEE', 'Une longue marche'], ['ECUREUIL', 'Il cache des noisettes'], ['BELVEDERE', 'On y admire la vue'], ['HIBERNATION', 'Le long sommeil de l’hiver']],
  ],
  CM1: [
    [['GYPAETE', 'Grand rapace casseur d’os'], ['ESTIVE', 'Pâturage d’été en montagne'], ['GAVE', 'Torrent des Pyrénées'], ['CIRQUE', 'Amphithéâtre de roche, comme à Gavarnie']],
    [['BIODIVERSITE', 'La variété du vivant'], ['CARNIVORE', 'Il mange de la viande'], ['EROSION', 'L’usure de la roche'], ['CONDENSATION', 'La vapeur redevient liquide']],
    [['TRANSHUMANCE', 'Le voyage des troupeaux'], ['ECOSYSTEME', 'Les êtres vivants et leur milieu'], ['METEOROLOGIE', 'La science du temps qu’il fait'], ['ITINERAIRE', 'Le chemin prévu']],
  ],
  CM2: [
    [['MORAINE', 'Amas de roches laissé par un glacier'], ['ENDEMIQUE', 'Qui ne vit que dans une région'], ['SEDIMENT', 'Dépôt au fond de l’eau'], ['LITHOSPHERE', 'L’enveloppe rigide de la Terre']],
    [['PHOTOSYNTHESE', 'La plante fabrique sa matière avec la lumière'], ['DECOMPOSEUR', 'Il recycle la matière morte'], ['EVAPORATION', 'Le liquide devient gaz'], ['CONSTELLATION', 'Un dessin d’étoiles']],
    [['CHRYSALIDE', 'L’étape avant le papillon'], ['SYNONYME', 'Un mot de sens proche'], ['PERIMETRE', 'Le tour d’une figure'], ['BOUQUETIN', 'Chèvre sauvage aux grandes cornes']],
  ],
};

type Passage = { text: string; questions: [Quiz, Quiz] };
const P = (text: string, a: Quiz, b: Quiz): Passage => ({ text, questions: [a, b] });

const READING_BASE: Bank<Passage> = {
  CP: [
    [P('Nino a un chien. Le chien est noir.', ['Qui a un chien ?', 'Nino', ['Lila', 'Papa'], 'La première phrase dit : « Nino a un chien ».'], ['De quelle couleur est le chien ?', 'noir', ['blanc', 'roux'], 'On lit : « Le chien est noir ».'])],
    [P('Lila va au lac. Elle voit un canard. Le canard nage.', ['Où va Lila ?', 'au lac', ['à l’école', 'au lit'], 'Lila va au lac.'], ['Que fait le canard ?', 'il nage', ['il dort', 'il vole'], 'La dernière phrase dit qu’il nage.'])],
    [P('La marmotte sort de son trou. Il fait beau. Elle mange une fleur jaune, puis elle fait la sieste.', ['Que mange la marmotte ?', 'une fleur', ['une pomme', 'du pain'], 'Elle mange une fleur jaune.'], ['Que fait-elle après avoir mangé ?', 'la sieste', ['une course', 'un dessin'], '« Puis » indique ce qui vient après.'])],
  ],
  CE1: [
    [P('Samedi, Tom monte au refuge avec sa tante. Il porte une gourde bleue dans son sac.', ['Avec qui monte Tom ?', 'sa tante', ['son père', 'son ami'], 'Il monte avec sa tante.'], ['Que porte-t-il dans son sac ?', 'une gourde', ['une corde', 'un livre'], 'Une gourde bleue.'])],
    [P('Le berger compte ses brebis. Il en manque une ! Son chien court vers les rochers et la retrouve.', ['Quel est le problème ?', 'une brebis manque', ['le chien dort', 'il pleut'], '« Il en manque une ».'], ['Qui retrouve la brebis ?', 'le chien', ['le berger', 'un isard'], 'Le chien la retrouve près des rochers.'])],
    [P('Inès voulait voir un isard. Elle a attendu sans bruit derrière un sapin. Au bout d’un long moment, deux isards sont passés. Inès a souri.', ['Pourquoi Inès reste-t-elle sans bruit ?', 'pour ne pas faire fuir les isards', ['parce qu’elle dort', 'parce qu’on la gronde'], 'Les animaux sauvages fuient le bruit.'], ['Pourquoi sourit-elle ?', 'elle a vu ce qu’elle espérait', ['elle a froid', 'elle rentre chez elle'], 'Elle voulait voir un isard, elle en a vu deux.'])],
  ],
  CE2: [
    [P('Chaque printemps, les troupeaux quittent la vallée pour les estives. Là-haut, l’herbe est tendre et abondante.', ['Quand les troupeaux montent-ils ?', 'au printemps', ['en hiver', 'en automne'], 'Le texte dit « chaque printemps ».'], ['Pourquoi montent-ils ?', 'pour trouver de l’herbe', ['pour skier', 'pour dormir'], 'L’herbe y est abondante.'])],
    [P('Le ciel s’assombrissait. Malo regarda le sommet, puis son petit frère fatigué. « Nous reviendrons », dit-il, et ils firent demi-tour.', ['Que décide Malo ?', 'de redescendre', ['de continuer', 'de camper au sommet'], 'Faire demi-tour, c’est repartir en sens inverse.'], ['Pourquoi est-ce une sage décision ?', 'l’orage menace et son frère est fatigué', ['le sommet a disparu', 'il a oublié son goûter'], 'Le ciel sombre annonce le mauvais temps.'])],
    [P('Le gypaète barbu se nourrit surtout d’os. Quand un os est trop gros, il le laisse tomber de très haut sur des rochers pour le briser.', ['De quoi se nourrit-il surtout ?', 'd’os', ['de baies', 'de poissons'], 'La première phrase le dit.'], ['Pourquoi lâche-t-il les gros os ?', 'pour les casser', ['pour jouer', 'pour les cacher'], 'Briser veut dire casser.'])],
  ],
  CM1: [
    [P('La marmotte hiberne environ six mois. Son cœur bat alors très lentement et sa température chute : elle économise ainsi la graisse accumulée pendant l’été.', ['Comment survit-elle sans manger ?', 'grâce à sa graisse', ['grâce à des réserves de foin', 'en mangeant de la neige'], 'Elle utilise la graisse accumulée l’été.'], ['Que fait son cœur en hiver ?', 'il ralentit', ['il accélère', 'il s’arrête'], 'Il bat très lentement.'])],
    [P('« Encore une heure », annonça le guide. Zoé soupira : ses jambes pesaient comme des pierres. Pourtant, en apercevant le lac turquoise, elle accéléra le pas.', ['Que ressent Zoé au début ?', 'de la fatigue', ['de la colère', 'de la peur'], 'Ses jambes lourdes et son soupir le montrent.'], ['Qu’est-ce qui lui redonne de l’énergie ?', 'la vue du lac', ['le soupir du guide', 'une pierre'], 'Elle accélère en l’apercevant.'])],
    [P('Autrefois, l’ours brun était nombreux dans les Pyrénées. Très chassé, il a presque disparu. Des ours venus de Slovénie ont été relâchés à partir de 1996 pour renforcer la population.', ['Pourquoi l’ours a-t-il presque disparu ?', 'à cause de la chasse', ['à cause des avalanches', 'faute de neige'], '« Très chassé ».'], ['Dans quel but a-t-on relâché des ours ?', 'renforcer la population', ['garder les troupeaux', 'attirer les skieurs'], 'C’est écrit à la fin du texte.'])],
  ],
  CM2: [
    [P('Les glaciers pyrénéens rétrécissent d’année en année. Les scientifiques les mesurent chaque automne : depuis le dix-neuvième siècle, la majorité de leur surface a disparu.', ['Quand mesure-t-on les glaciers ?', 'en automne', ['au printemps', 'en plein hiver'], '« Chaque automne ».'], ['Que montre ce texte ?', 'les glaciers reculent fortement', ['les glaciers grandissent', 'il neige plus qu’avant'], 'Ils rétrécissent d’année en année.'])],
    [P('Le vieux Pierre ne consultait jamais sa montre. L’ombre du pic sur la prairie lui suffisait : quand elle touchait le grand rocher, il sifflait son chien et rassemblait les bêtes.', ['Comment Pierre connaît-il l’heure ?', 'grâce à l’ombre du pic', ['grâce à sa montre', 'grâce au chien'], 'L’ombre sert de cadran solaire.'], ['Que fait-il quand l’ombre atteint le rocher ?', 'il rassemble le troupeau', ['il s’endort', 'il escalade le pic'], 'Il siffle son chien et rassemble les bêtes.'])],
    [P('On croit souvent que le désman des Pyrénées est une grosse souris. Ce petit mammifère discret, muni d’une longue trompe, vit pourtant au bord des torrents et nage fort bien.', ['Que corrige l’auteur ?', 'le désman n’est pas une grosse souris', ['le désman ne sait pas nager', 'le désman est un poisson'], '« On croit souvent… pourtant ».'], ['Où vit le désman ?', 'au bord des torrents', ['au sommet des pics', 'dans les granges'], 'Le texte précise son milieu.'])],
  ],
};

const SENTENCES = merge(SENTENCES_BASE, PHRASES);
const GRAMMAR = merge(GRAMMAR_BASE, GRAMMAIRE);
const WORDS = merge(WORDS_BASE, MOTS);
const READING = merge(READING_BASE, RECITS);

export const francaisActivities: Activity[] = [
  {
    id: 'phrases', category: 'francais', title: 'Phrases en désordre', description: 'Remets les mots dans le bon ordre.', mascot: 'gypaete', rounds: 5,
    generate(ctx) {
      const sentence = draw(SENTENCES, ctx, (s) => s);
      const words = sentence.split(' ').filter((w) => w !== '?');
      if (sentence.endsWith(' ?')) words[words.length - 1] += ' ?';
      return {
        kind: 'order', id: sentence, prompt: 'Remets la phrase dans l’ordre.', items: scramble(ctx.rng, words), answer: words,
        hint: `La phrase commence par « ${words[0]} ».`, explanation: `La phrase est : ${sentence}`,
      };
    },
  },
  {
    id: 'mots', category: 'francais', title: 'Chasse aux sons et accords', description: 'Sons, accords, nature des mots, conjugaison.', mascot: 'gypaete', rounds: 5,
    generate: (ctx) => quizExercise(ctx, draw(GRAMMAR, ctx, (q) => q[0]), { hint: 'Lis la phrase à voix haute avec chaque réponse.' }),
  },
  {
    id: 'pendu', category: 'francais', title: 'Le mot mystère', description: 'Trouve le mot lettre par lettre avant que la neige ne fonde.', mascot: 'marmotte', rounds: 4,
    generate(ctx) {
      const [word, clue] = draw(WORDS, ctx, (w) => w[0]);
      return {
        kind: 'hangman', id: word, word, prompt: `Devine le mot : ${clue}.`,
        hint: `Le mot commence par la lettre ${word[0]}.`, explanation: `Le mot mystère était ${word} (les accents sont retirés dans ce jeu).`,
      };
    },
  },
  {
    id: 'lecture', category: 'francais', title: 'Petit récit', description: 'Lis, puis réponds à la question.', mascot: 'gypaete', rounds: 4,
    generate(ctx) {
      const flat = Object.fromEntries(
        Object.entries(READING).map(([g, cells]) => [g, cells.map((c) => c.flatMap((p) => p.questions.map((q) => ({ q, text: p.text }))))]),
      ) as unknown as Bank<{ q: Quiz; text: string }>;
      const { q, text } = draw(flat, ctx, (i) => `${i.text}|${i.q[0]}`);
      return quizExercise(ctx, q, { id: `${text}|${q[0]}`, passage: text, hint: 'La réponse est cachée dans le texte : relis-le doucement.' });
    },
  },
];
