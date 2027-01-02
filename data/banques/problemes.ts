import { int } from '@/data/exercises/helpers';
import type { Grade } from '@/lib/types';

/** Un énoncé tiré avec des nombres au hasard : [texte, réponse, explication, indice]. */
export type Made = [text: string, answer: number, why: string, hint: string];
export type Template = (r: () => number) => Made;

type N = (min: number, max: number) => number;
const t = (make: (n: N) => Made): Template => (r) => make((min, max) => int(r, min, max));
const f = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');

const plus = (a: number, b: number, text: string): Made => [text, a + b, `${a} + ${b} = ${a + b}`, 'On réunit les deux quantités.'];
const moins = (a: number, b: number, text: string): Made => [text, a - b, `${a} − ${b} = ${a - b}`, 'On enlève, ou on cherche la différence.'];
const fois = (a: number, b: number, text: string): Made => [text, a * b, `${a} × ${b} = ${a * b}`, 'Plusieurs fois la même quantité : on multiplie.'];
const partage = (q: number, b: number, text: string): Made => [text, q, `${q * b} ÷ ${b} = ${q}`, `Cherche le nombre qui, multiplié par ${b}, donne ${q * b}.`];

export const PROBLEMES_PLUS: Record<Grade, [Template[], Template[], Template[]]> = {
  CP: [
    [
      t((n) => { const a = n(2, 5), b = n(1, 4); return plus(a, b, `Lina a ${a} cailloux. Elle en trouve ${b} de plus. Combien en a-t-elle ?`); }),
      t((n) => { const a = n(4, 9), b = n(1, 3); return moins(a, b, `Il y a ${a} oiseaux sur une branche. ${b} s’envolent. Combien en reste-t-il ?`); }),
      t((n) => { const a = n(1, 5), b = n(1, 4); return plus(a, b, `Dans le pré, il y a ${a} vaches brunes et ${b} vaches blanches. Combien de vaches ?`); }),
      t((n) => { const a = n(5, 9), b = n(1, 4); return moins(a, b, `Noé avait ${a} billes. Il en perd ${b}. Combien lui en reste-t-il ?`); }),
    ],
    [
      t((n) => { const a = n(5, 9), b = n(3, 8); return plus(a, b, `Tom ramasse ${a} pommes, puis ${b} autres. Combien de pommes en tout ?`); }),
      t((n) => { const a = n(11, 16), b = n(2, 6); return moins(a, b, `Il y a ${a} moutons dans l’enclos. ${b} sortent. Combien restent ?`); }),
      t((n) => { const a = n(3, 9); return [`Combien de pattes ont ${a} poules ?`, 2 * a, `Chaque poule a 2 pattes : ${2 * a}.`, 'Compte 2 par 2.']; }),
      t((n) => { const a = n(2, 7), b = n(9, 15); return [`Mila a ${a} fleurs. Elle veut un bouquet de ${b} fleurs. Combien lui en manque-t-il ?`, b - a, `${a} + ${b - a} = ${b}`, `Compte à partir de ${a} jusqu’à ${b}.`]; }),
    ],
    [
      t((n) => { const a = n(2, 5), b = n(2, 5), c = n(1, 5); return [`Au lac, il y a ${a} canards, ${b} grenouilles et ${c} poissons. Combien d’animaux ?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c}`, 'Additionne les trois groupes.']; }),
      t((n) => { const a = n(2, 10); return [`Sam a ${a} billes. Zoé en a le double. Combien Zoé en a-t-elle ?`, 2 * a, `${a} + ${a} = ${2 * a}`, 'Le double, c’est deux fois.']; }),
      t((n) => { const a = n(12, 19), b = n(3, 8); return moins(a, b, `La classe a ${a} crayons. La maîtresse en prête ${b}. Combien en reste-t-il dans la boîte ?`); }),
      t((n) => { const a = n(2, 9) * 2; return [`Deux amis se partagent ${a} noisettes. Chacun en a autant. Combien chacun ?`, a / 2, `${a / 2} + ${a / 2} = ${a}`, 'Distribue une noisette à chacun, encore et encore.']; }),
    ],
  ],
  CE1: [
    [
      t((n) => { const a = n(15, 40), b = n(8, 30); return plus(a, b, `Le berger a ${a} fromages dans une cave et ${b} dans une autre. Combien en a-t-il ?`); }),
      t((n) => { const a = n(30, 60), b = n(5, 25); return moins(a, b, `Un livre a ${a} pages. Léo en a lu ${b}. Combien de pages reste-t-il ?`); }),
      t((n) => { const a = n(2, 9); return fois(a, 2, `${a} enfants mettent chacun 2 chaussures. Combien de chaussures ?`); }),
      t((n) => { const a = n(2, 8) * 5, b = n(1, 5) * 5; return plus(a, b, `Une sucette coûte ${b} centimes. Une glace coûte ${a} centimes de plus. Combien coûte la glace (en centimes) ?`); }),
    ],
    [
      t((n) => { const a = n(3, 9), b = n(3, 5); return fois(a, b, `Il y a ${a} paquets de ${b} biscuits. Combien de biscuits ?`); }),
      t((n) => { const a = n(60, 95), b = n(18, 55); return moins(a, b, `La balade dure ${a} minutes. Tu as déjà marché ${b} minutes. Combien de minutes reste-t-il ?`); }),
      t((n) => { const a = n(25, 48), b = n(17, 45); return plus(a, b, `Une école a ${a} filles et ${b} garçons. Combien d’élèves ?`); }),
      t((n) => { const q = n(3, 9); return partage(q, 2, `${q * 2} cartes sont partagées entre 2 joueurs. Combien chacun ?`); }),
    ],
    [
      t((n) => { const a = n(20, 40), b = n(5, 12), c = n(4, 15); return [`Dans le car, il y a ${a} personnes. ${b} descendent et ${c} montent. Combien sont-elles maintenant ?`, a - b + c, `${a} − ${b} + ${c} = ${a - b + c}`, 'Fais les deux changements l’un après l’autre.']; }),
      t((n) => { const a = n(2, 5), b = n(3, 10); return [`Tu achètes ${a} cartes postales à 2 € et tu paies avec ${a * 2 + b} €. Combien te rend-on (en €) ?`, b, `${a * 2 + b} − ${a * 2} = ${b}`, 'Calcule d’abord le prix des cartes.']; }),
      t((n) => { const q = n(3, 10); return partage(q, 5, `${q * 5} billes sont rangées dans 5 sacs identiques. Combien par sac ?`); }),
      t((n) => { const a = n(35, 70), b = n(12, 28); return [`Un arbre mesurait ${a} cm. Il mesure maintenant ${a + b} cm. De combien a-t-il grandi (en cm) ?`, b, `${a + b} − ${a} = ${b} cm`, 'Cherche la différence entre les deux tailles.']; }),
    ],
  ],
  CE2: [
    [
      t((n) => { const a = n(120, 480), b = n(100, 390); return plus(a, b, `Samedi, ${a} personnes visitent le parc, dimanche ${b}. Combien de visiteurs ?`); }),
      t((n) => { const a = n(300, 900), b = n(100, 290); return moins(a, b, `Un chemin mesure ${a} m. Tu as parcouru ${b} m. Combien de mètres reste-t-il ?`); }),
      t((n) => { const a = n(3, 8), b = n(6, 10); return fois(a, b, `Une ruche donne ${b} pots de miel. Combien de pots donnent ${a} ruches ?`); }),
      t((n) => { const q = n(4, 9), b = n(3, 6); return partage(q, b, `${q * b} élèves forment ${b} équipes égales. Combien d’élèves par équipe ?`); }),
    ],
    [
      t((n) => { const a = n(12, 35), b = n(3, 6); return fois(a, b, `Un carton contient ${a} œufs. Combien d’œufs dans ${b} cartons ?`); }),
      t((n) => { const k = n(2, 7); return [`Tu as parcouru ${k} km. Combien cela fait-il de mètres ?`, k * 1000, `${k} × 1000 = ${k * 1000} m`, '1 km vaut 1000 m.']; }),
      t((n) => { const a = n(5, 9), b = n(4, 8); return [`Un billet adulte coûte ${a} € et un billet enfant ${b - 2} €. Combien pour 2 adultes et 1 enfant (en €) ?`, 2 * a + b - 2, `2 × ${a} + ${b - 2} = ${2 * a + b - 2} €`, 'Calcule d’abord le prix des deux adultes.']; }),
      t((n) => { const q = n(6, 12), b = n(4, 8); return partage(q, b, `Un ruban de ${q * b} cm est coupé en ${b} morceaux égaux. Quelle est la longueur d’un morceau (en cm) ?`); }),
    ],
    [
      t((n) => { const a = n(4, 9), b = n(12, 25), c = n(5, 20); return [`${a} rangées de ${b} sapins sont plantées. ${c} ne poussent pas. Combien de sapins poussent ?`, a * b - c, `${a} × ${b} − ${c} = ${a * b - c}`, 'Calcule d’abord le total planté.']; }),
      t((n) => { const a = n(2, 4) * 100, b = n(2, 6) * 50; return [`Tu verses ${b} mL d’eau dans une bouteille d’1 L qui contient déjà ${a} mL. Combien de mL manque-t-il pour la remplir ?`, 1000 - a - b, `1000 − ${a} − ${b} = ${1000 - a - b} mL`, '1 L vaut 1000 mL.']; }),
      t((n) => { const q = n(7, 15), b = n(3, 5), reste = n(1, 2); return [`${q * b + reste} pommes sont rangées par sacs de ${b}. Combien de sacs pleins peut-on faire ?`, q, `${b} × ${q} = ${q * b}, il reste ${reste}.`, 'Le reste ne remplit pas un sac.']; }),
      t((n) => { const a = n(15, 30), b = n(2, 4); return [`Léa économise ${a} € par mois pendant ${b} mois, puis dépense ${a} €. Combien lui reste-t-il (en €) ?`, a * b - a, `${a} × ${b} − ${a} = ${a * b - a} €`, 'Additionne les économies avant d’enlever la dépense.']; }),
    ],
  ],
  CM1: [
    [
      t((n) => { const a = n(1200, 2500), b = n(300, 900); return plus(a, b, `Un refuge est à ${a} m. Le sommet est ${b} m plus haut. À quelle altitude est le sommet (en m) ?`); }),
      t((n) => { const a = n(12, 45), b = n(11, 25); return fois(a, b, `Un carton contient ${a} livres. Combien de livres dans ${b} cartons ?`); }),
      t((n) => { const q = n(12, 35), b = n(4, 8); return partage(q, b, `${q * b} photos sont collées par pages de ${b}. Combien de pages sont remplies ?`); }),
      t((n) => { const a = n(3, 8) * 4; return [`Un quart des ${a} élèves porte des lunettes. Combien d’élèves portent des lunettes ?`, a / 4, `${a} ÷ 4 = ${a / 4}`, 'Un quart : on partage en 4.']; }),
    ],
    [
      t((n) => { const p = n(3, 9), q = n(12, 24), d = n(1, 3) * 10; return [`Une classe vend ${q} gâteaux à ${p} € et dépense ${d} € d’ingrédients. Quel est le bénéfice (en €) ?`, q * p - d, `${q} × ${p} − ${d} = ${q * p - d} €`, 'Calcule d’abord l’argent gagné.']; }),
      t((n) => { const l = n(12, 30), w = n(6, 11); return [`Un pré rectangulaire mesure ${l} m sur ${w} m. Quelle longueur de clôture faut-il pour en faire le tour (en m) ?`, 2 * (l + w), `2 × (${l} + ${w}) = ${2 * (l + w)} m`, 'Le périmètre fait le tour.']; }),
      t((n) => { const a = n(2, 6), b = n(1, 9) * 100; return [`Un sac pèse ${a} kg ${b} g. Combien pèse-t-il en grammes ?`, a * 1000 + b, `${a} × 1000 + ${b} = ${a * 1000 + b} g`, '1 kg vaut 1000 g.']; }),
      t((n) => { const a = n(15, 40) / 10, b = n(11, 30) / 10; return [`Tu marches ${f(a)} km le matin et ${f(b)} km l’après-midi. Quelle distance en tout (en km) ?`, a + b, `${f(a)} + ${f(b)} = ${f(a + b)} km`, 'Aligne les virgules.']; }),
    ],
    [
      t((n) => { const a = n(3, 7) * 5; return [`Sur ${a * 3} randonneurs, les deux cinquièmes sont des enfants. Combien d’enfants ?`, (a * 3 / 5) * 2, `${a * 3} ÷ 5 = ${a * 3 / 5}, puis × 2 = ${(a * 3 / 5) * 2}`, 'Cherche d’abord un cinquième.']; }),
      t((n) => { const p = n(26, 45), e = n(100, 180); return [`${e} élèves partent en cars de ${p} places. Combien de cars faut-il au minimum ?`, Math.ceil(e / p), `${Math.ceil(e / p) - 1} cars ne suffisent pas (${(Math.ceil(e / p) - 1) * p} places) : il en faut ${Math.ceil(e / p)}.`, 'Personne ne doit rester sans place.']; }),
      t((n) => { const a = n(4, 12) * 25; return [`Une recette pour 4 personnes utilise ${a} g de farine. Combien en faut-il pour 12 personnes (en g) ?`, a * 3, `12, c’est 3 fois 4 : ${a} × 3 = ${a * 3} g`, 'Combien de fois 4 dans 12 ?']; }),
      t((n) => { const a = n(14, 19), b = n(2, 9) / 10; return [`Une corde de ${a} m est raccourcie de ${f(b)} m. Quelle est sa nouvelle longueur (en m) ?`, a - b, `${a} − ${f(b)} = ${f(a - b)} m`, `Écris ${a} avec une virgule : ${a},0.`]; }),
    ],
  ],
  CM2: [
    [
      t((n) => { const a = n(2, 12) * 20; return [`Un article coûte ${a} €. Il est soldé à moitié prix. Quel est son nouveau prix (en €) ?`, a / 2, `${a} ÷ 2 = ${a / 2} €`, '50 % : la moitié.']; }),
      t((n) => { const v = n(40, 90), h = n(2, 5); return [`Une voiture roule à ${v} km/h pendant ${h} heures. Quelle distance parcourt-elle (en km) ?`, v * h, `${v} × ${h} = ${v * h} km`, 'La même distance à chaque heure.']; }),
      t((n) => { const a = n(25, 85) / 10, b = n(3, 6); return [`${b} cahiers coûtent ${f(a)} € chacun. Quel est le prix total (en €) ?`, a * b, `${f(a)} × ${b} = ${f(a * b)} €`, 'Multiplie, puis replace la virgule.']; }),
      t((n) => { const a = n(6, 25) * 4; return [`75 % des ${a} places d’un refuge sont occupées. Combien de places occupées ?`, a * 3 / 4, `75 %, ce sont les trois quarts : ${a} ÷ 4 × 3 = ${a * 3 / 4}`, '75 % = 3/4.']; }),
    ],
    [
      t((n) => { const a = n(4, 18) * 10; return [`Un vélo à ${a} € bénéficie d’une remise de 20 %. Combien le paie-t-on (en €) ?`, a * 0.8, `20 % de ${a} = ${f(a * 0.2)} ; ${a} − ${f(a * 0.2)} = ${f(a * 0.8)} €`, '10 % d’abord, puis le double.']; }),
      t((n) => { const l = n(5, 12), w = n(3, 8), h = n(2, 5); return [`Un bac mesure ${l} dm × ${w} dm × ${h} dm. Combien de litres contient-il ?`, l * w * h, `${l} × ${w} × ${h} = ${l * w * h} dm³, soit autant de litres.`, '1 dm³ = 1 litre.']; }),
      t((n) => { const a = n(9, 16), b = n(9, 16), c = n(9, 14), d = c + ((3 - ((a + b + c) % 3)) % 3); return [`Les notes d’Inès sont ${a}, ${b} et ${d}. Quelle est sa moyenne ?`, (a + b + d) / 3, `(${a} + ${b} + ${d}) ÷ 3 = ${f((a + b + d) / 3)}`, 'Additionne, puis divise par 3.']; }),
      t((n) => { const e = n(3, 9); return [`Sur une carte au 1/25 000, deux lacs sont à ${e * 4} cm. Quelle est la distance réelle (en km) ?`, e, `4 cm font 1 km : ${e * 4} ÷ 4 = ${e} km`, '1 cm sur la carte = 250 m.']; }),
    ],
    [
      t((n) => { const v = n(3, 6) * 20, m = n(2, 5) * 15; return [`Un train roule à ${v} km/h. Quelle distance parcourt-il en ${m} minutes (en km) ?`, v * m / 60, `${v} × ${m} ÷ 60 = ${f(v * m / 60)} km`, `${m} minutes, c’est ${m}/60 d’heure.`]; }),
      t((n) => { const a = n(2, 8) * 100; return [`Un prix de ${a} € augmente de 10 %, puis baisse de 10 %. Quel est le prix final (en €) ?`, a * 0.99, `${a} → ${f(a * 1.1)} → ${f(a * 0.99)} €`, 'La baisse porte sur le nouveau prix.']; }),
      t((n) => { const q = n(12, 30), p = n(2, 5), m = n(4, 12); return [`${p} robinets identiques remplissent chacun ${q} L par minute. Combien de minutes pour remplir ${p * q * m} L avec tous ?`, m, `${p} × ${q} = ${p * q} L par minute ; ${p * q * m} ÷ ${p * q} = ${m}`, 'Cherche d’abord le débit total.']; }),
      t((n) => { const d = n(6, 20) * 2; return [`Un randonneur monte ${d} km à 2 km/h, puis redescend à 4 km/h. Combien d’heures marche-t-il en tout ?`, d / 2 + d / 4, `${d} ÷ 2 + ${d} ÷ 4 = ${f(d / 2 + d / 4)} h`, 'Calcule le temps de la montée et celui de la descente.']; }),
    ],
  ],
};
