import { GRADES, type Activity, type Exercise, type GenContext, type Visual } from '@/lib/types';
import { PROBLEMES_PLUS, type Template } from '@/data/banques/problemes';
import { draw, fmt, gradeIndex, int, level, nearby, pick, quizExercise, type Bank } from './helpers';

const num = (prompt: string, answer: number, hint: string, explanation: string, visual?: Visual): Exercise => ({
  kind: 'number', id: prompt, prompt, answer: Math.round(answer * 100) / 100, hint, explanation, visual,
});

/** Calcul à trou, double, moitié ou complément : varie la forme des questions. */
function variant({ grade, difficulty, rng }: GenContext): Exercise {
  const max = [[5, 10, 10], [10, 20, 50], [50, 100, 100], [100, 500, 1000], [1000, 5000, 10000]][gradeIndex(grade)][difficulty - 1];
  const kind = int(rng, 0, 3);
  if (kind === 0) {
    const a = int(rng, 1, max - 1);
    return num(`${a} + ? = ${max}`, max - a, `Compte de ${a} jusqu’à ${max}.`, `${a} + ${max - a} = ${max}`);
  }
  if (kind === 1) {
    const a = int(rng, 1, max);
    return num(`Quel est le double de ${a} ?`, 2 * a, 'Le double, c’est deux fois le nombre.', `${a} + ${a} = ${2 * a}`);
  }
  if (kind === 2) {
    const a = int(rng, 1, max);
    return num(`Quelle est la moitié de ${2 * a} ?`, a, 'Partage en deux parts égales.', `${a} + ${a} = ${2 * a}`);
  }
  const a = int(rng, 2, max); const b = int(rng, 1, a - 1);
  return num(`${a} − ? = ${a - b}`, b, `Combien faut-il enlever à ${a} pour obtenir ${a - b} ?`, `${a} − ${b} = ${a - b}`);
}

export function mentalMath(ctx: GenContext): Exercise {
  const { grade, difficulty, rng } = ctx;
  if (rng() < 0.4) return variant(ctx);
  const add = (a: number, b: number) => num(`${fmt(a)} + ${fmt(b)} = ?`, a + b, `Pars de ${fmt(Math.max(a, b))} et avance.`, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}`);
  const sub = (a: number, b: number) => num(`${a} − ${b} = ?`, a - b, `Pars de ${a} et recule de ${b}.`, `${a} − ${b} = ${a - b}, car ${a - b} + ${b} = ${a}.`);
  const mul = (a: number, b: number) => num(`${a} × ${b} = ?`, a * b, `C’est ${b} fois le nombre ${a}.`, `${a} × ${b} = ${a * b}`);
  switch (level(difficulty, grade)) {
    case 1: { const a = int(rng, 1, 5); return add(a, int(rng, 1, 5)); }
    case 2: { const a = int(rng, 5, 10); return add(a, int(rng, 2, 10)); }
    case 3: { const a = int(rng, 8, 20); return sub(a, int(rng, 1, 8)); }
    case 4: return add(int(rng, 2, 6) * 10 + int(rng, 1, 4), int(rng, 1, 3) * 10 + int(rng, 1, 5));
    case 5: return sub(int(rng, 40, 99), int(rng, 8, 39));
    case 6: return mul(pick(rng, [2, 5, 10]), int(rng, 2, 10));
    case 7: return mul(int(rng, 2, 5), int(rng, 2, 10));
    case 8: return mul(int(rng, 6, 9), int(rng, 3, 9));
    case 9: return add(int(rng, 125, 680), int(rng, 45, 299));
    case 10: return mul(int(rng, 12, 98), pick(rng, [10, 100]));
    case 11: return mul(int(rng, 12, 49), int(rng, 3, 9));
    case 12: { const b = int(rng, 3, 9); const q = int(rng, 4, 25); return num(`${b * q} ÷ ${b} = ?`, q, `Cherche : ${b} × ? = ${b * q}`, `${b} × ${q} = ${b * q}`); }
    case 13: return add(int(rng, 11, 89) / 10, int(rng, 11, 89) / 10);
    case 14: {
      const a = int(rng, 12, 98) / 10; const k = pick(rng, [10, 100]);
      return num(`${fmt(a)} × ${k} = ?`, a * k, 'Chaque chiffre prend une valeur plus grande.', `${fmt(a)} × ${k} = ${fmt(a * k)}`);
    }
    default: {
      const p = pick(rng, [10, 25, 50]); const n = int(rng, 2, 30) * 20;
      return num(`${p} % de ${n} = ?`, (n * p) / 100, p === 50 ? 'C’est la moitié.' : p === 25 ? 'C’est le quart.' : 'C’est le dixième.', `${p} % de ${n} = ${fmt((n * p) / 100)}`);
    }
  }
}

function decompose({ grade, difficulty, rng }: GenContext): Exercise {
  if (grade === 'CM2') {
    const u = int(rng, 1, 9); const t = int(rng, 1, 9); const h = difficulty > 1 ? int(rng, 1, 9) : 0;
    const value = u + t / 10 + h / 100;
    const text = `${u} unité${u > 1 ? 's' : ''}, ${t} dixième${t > 1 ? 's' : ''}${h ? ` et ${h} centième${h > 1 ? 's' : ''}` : ''}`;
    return num(`Écris en un seul nombre : ${text}.`, value, 'Les dixièmes se placent juste après la virgule.', `Cela fait ${fmt(value)}.`);
  }
  const ranks: Record<string, number[]> = { CP: [1, 1, 2], CE1: [2, 2, 3], CE2: [3, 4, 4], CM1: [5, 5, 6] };
  const size = ranks[grade][difficulty - 1];
  const min = size === 1 ? 11 : 10 ** (size - 1) + 1;
  const max = size === 1 ? 19 : 10 ** size - 1;
  const n = int(rng, size === 2 && grade === 'CP' ? 21 : min, size === 2 && grade === 'CP' ? 69 : max);
  const parts = String(n).split('').map((c, i, all) => Number(c) * 10 ** (all.length - 1 - i)).filter(Boolean);
  if (parts.length < 2) parts.splice(0, 1, parts[0] - 1, 1);
  const hidden = int(rng, 0, parts.length - 1);
  const shown = parts.map((p, i) => (i === hidden ? '?' : String(p))).join(' + ');
  return num(`Complète : ${n} = ${shown}`, parts[hidden], 'Regarde la place de chaque chiffre : unités, dizaines, centaines…', `${n} = ${parts.join(' + ')}`);
}

/* Formes au CP : question, réponse, deux erreurs, explication. */
const SHAPE_QUIZ: [string, string, string, string, string][][] = [
  [
    ['Quelle forme a une roue ?', 'un rond', 'un carré', 'un triangle', 'Une roue est ronde : elle roule.'],
    ['Quelle forme a une porte ?', 'un rectangle', 'un rond', 'un triangle', 'Deux grands côtés et deux petits.'],
    ['Quelle forme a le toit d’une cabane vu de face ?', 'un triangle', 'un rond', 'un carré', 'Il a trois côtés.'],
    ['Quelle forme n’a aucun coin ?', 'le rond', 'le carré', 'le triangle', 'Le rond est tout lisse.'],
    ['Quelle forme a une face de dé ?', 'un carré', 'un rond', 'un triangle', 'Quatre côtés égaux.'],
    ['Quelle forme a une pièce de monnaie ?', 'un rond', 'un rectangle', 'un carré', 'Elle est ronde.'],
  ],
  [
    ['Combien de côtés a un triangle ?', '3', '4', '5', 'Tri : trois.'],
    ['Combien de côtés a un carré ?', '4', '3', '6', 'Quatre côtés égaux.'],
    ['Combien de coins a un rectangle ?', '4', '2', '3', 'Un coin à chaque angle.'],
    ['Quelle forme a trois coins ?', 'le triangle', 'le carré', 'le rond', 'Trois coins, trois côtés.'],
    ['Quelle forme a quatre côtés égaux ?', 'le carré', 'le triangle', 'le rond', 'Tous les côtés du carré sont égaux.'],
    ['Quel objet a la forme d’un rectangle ?', 'un livre', 'un ballon', 'une orange', 'Le livre a quatre coins.'],
  ],
  [
    ['Combien de côtés ont deux triangles séparés ?', '6', '5', '3', '3 + 3 = 6.'],
    ['Quel objet a la forme d’une boule ?', 'un ballon', 'une boîte à chaussures', 'un cahier', 'La boule roule dans tous les sens.'],
    ['Quel objet a la forme d’un cube ?', 'un dé', 'un crayon', 'une assiette', 'Toutes ses faces sont des carrés.'],
    ['Deux carrés posés côte à côte forment…', 'un rectangle', 'un rond', 'un triangle', 'La forme devient plus longue que haute.'],
    ['Combien de côtés ont deux carrés séparés ?', '8', '6', '4', '4 + 4 = 8.'],
    ['Quelle forme peut-on plier en deux pour obtenir deux rectangles ?', 'un carré', 'un rond', 'un triangle', 'Plié par le milieu, il donne deux rectangles.'],
  ],
];

const SHAPES: Record<number, string> = { 3: 'un triangle', 4: 'un carré', 5: 'un pentagone', 6: 'un hexagone' };

export function figures(ctx: GenContext): Exercise {
  const { grade, difficulty, rng } = ctx;
  const ask = (q: string, a: string, wrong: string[], why: string, hint: string, visual?: Visual, id?: string) =>
    quizExercise(ctx, [q, a, wrong, why], { hint, visual, id });
  if (grade === 'CP') {
    if (rng() < 0.6) {
      const cell = SHAPE_QUIZ[difficulty - 1];
      const fresh = cell.filter(([q]) => !ctx.seen.has(q));
      const [q, a, w1, w2, why] = pick(rng, fresh.length ? fresh : cell);
      return ask(q, a, [w1, w2], why, 'Dessine la forme avec ton doigt.');
    }
    const sides = pick(rng, difficulty === 1 ? [3, 4] : [3, 4, 5, 6]);
    return difficulty < 3
      ? ask('Comment s’appelle cette forme ?', SHAPES[sides], Object.values(SHAPES).filter((s) => s !== SHAPES[sides]).slice(0, 2), `Elle a ${sides} côtés : c’est ${SHAPES[sides]}.`, 'Compte ses côtés.', { type: 'shape', sides }, `shape:${sides}`)
      : ask('Combien de côtés a cette forme ?', String(sides), nearby(rng, sides, 2), `On compte ${sides} côtés.`, 'Suis le contour avec ton doigt.', { type: 'shape', sides }, `sides:${sides}`);
  }
  const fraction = (parts: number[]) => {
    const n = pick(rng, parts); const f = int(rng, 1, n - 1);
    return ask('Quelle fraction est coloriée ?', `${f}/${n}`, [`${n - f}/${n}` === `${f}/${n}` ? `${f}/${n + 1}` : `${n - f}/${n}`, `${f}/${n + 2}`], `${f} part${f > 1 ? 's' : ''} sur ${n} : ${f}/${n}.`, 'En bas : toutes les parts. En haut : les parts coloriées.', { type: 'fraction', parts: n, filled: f }, `frac:${f}/${n}`);
  };
  const w = int(rng, 3, 9); const h = int(rng, 2, 6);
  const rect: Visual = { type: 'rect', w, h };
  const perimeter = () => num(`Quel est le périmètre de ce rectangle de ${w} cm sur ${h} cm ?`, 2 * (w + h), 'Ajoute les quatre côtés.', `${w} + ${h} + ${w} + ${h} = ${2 * (w + h)} cm`, rect);
  const area = () => num(`Quelle est l’aire de ce rectangle de ${w} cm sur ${h} cm (en cm²) ?`, w * h, 'Longueur × largeur.', `${w} × ${h} = ${w * h} cm²`, rect);
  if (grade === 'CE1') return fraction(difficulty === 1 ? [2, 4] : difficulty === 2 ? [3, 4, 5] : [5, 6, 8]);
  if (grade === 'CE2') return difficulty === 3 ? perimeter() : fraction(difficulty === 1 ? [3, 4, 5] : [6, 8, 10]);
  if (grade === 'CM1') {
    if (difficulty === 1) return fraction([6, 8, 10]);
    if (difficulty === 2) return perimeter();
    const a = int(rng, 1, 4); const b = int(rng, 5, 8);
    return ask('Quelle est la plus grande fraction ?', `${b}/9`, [`${a}/9`, `${a - 1}/9`], `Avec le même dénominateur, ${b} parts sont plus que ${a}.`, 'Les parts ont toutes la même taille.', undefined, `max:${a}/${b}`);
  }
  if (difficulty === 1) return perimeter();
  if (difficulty === 2) return area();
  const n = pick(rng, [2, 3, 4, 5]); const k = int(rng, 2, 4);
  return ask(`Quelle fraction est égale à 1/${n} ?`, `${k}/${n * k}`, [`${k}/${n * k + 1}`, `${k + 1}/${n * k}`], `On multiplie en haut et en bas par ${k}.`, 'Multiplie le haut et le bas par le même nombre.');
}

type Problem = (rng: () => number) => Exercise;
const p = (text: string, answer: number, hint: string, why: string) => num(text, answer, hint, why);

const fromTemplate = (make: Template): Problem => (rng) => {
  const [text, answer, why, hint] = make(rng);
  return p(text, answer, hint, why);
};

const PROBLEMS: Bank<[string, Problem]> = {
  CP: [
    [['marm', (r) => { const a = int(r, 1, 4), b = int(r, 1, 4); return p(`Il y a ${a} marmottes sur un rocher. ${b} autres arrivent. Combien sont-elles ?`, a + b, 'Ajoute celles qui arrivent.', `${a} + ${b} = ${a + b}`); }]],
    [['pomme', (r) => { const a = int(r, 6, 10), b = int(r, 1, 5); return p(`Tu as ${a} myrtilles. Tu en manges ${b}. Combien en reste-t-il ?`, a - b, 'Enlève celles que tu as mangées.', `${a} − ${b} = ${a - b}`); }]],
    [['brebis', (r) => { const a = int(r, 8, 12), b = int(r, 3, 8); return p(`Le berger a ${a} brebis blanches et ${b} noires. Combien de brebis en tout ?`, a + b, 'Réunis les deux groupes.', `${a} + ${b} = ${a + b}`); }]],
  ],
  CE1: [
    [['sentier', (r) => { const a = int(r, 20, 45), b = int(r, 10, 30); return p(`Tu marches ${a} minutes, puis ${b} minutes. Combien de minutes en tout ?`, a + b, 'Additionne les deux durées.', `${a} + ${b} = ${a + b} minutes`); }]],
    [['troupeau', (r) => { const a = int(r, 50, 90), b = int(r, 12, 38); return p(`Sur ${a} brebis, ${b} sont rentrées. Combien sont encore dehors ?`, a - b, 'Cherche la différence.', `${a} − ${b} = ${a - b}`); }]],
    [['refuge', (r) => { const a = int(r, 3, 6), b = pick(r, [2, 5]); return p(`Au refuge, ${a} tables accueillent chacune ${b} personnes. Combien de personnes ?`, a * b, `Ajoute ${a} fois le nombre ${b}.`, `${a} × ${b} = ${a * b}`); }]],
  ],
  CE2: [
    [['alt', (r) => { const a = int(r, 8, 14) * 100, b = int(r, 3, 9) * 100; return p(`Tu pars à ${a} m d’altitude et tu montes de ${b} m. À quelle altitude es-tu ?`, a + b, 'Monter, c’est ajouter.', `${a} + ${b} = ${a + b} m`); }]],
    [['gourde', (r) => { const a = int(r, 4, 8), b = int(r, 3, 6); return p(`${a * b} barres de céréales sont partagées entre ${a} amis. Combien chacun ?`, b, `Cherche : ${a} × ? = ${a * b}`, `${a * b} ÷ ${a} = ${b}`); }]],
    [['cabane', (r) => { const a = int(r, 3, 6), b = int(r, 4, 9), c = int(r, 2, 9); return p(`Le berger fait ${a} rangées de ${b} fromages et en ajoute ${c}. Combien de fromages ?`, a * b + c, 'Calcule d’abord les rangées.', `${a} × ${b} + ${c} = ${a * b + c}`); }]],
  ],
  CM1: [
    [['ossau', (r) => { const a = int(r, 14, 19) * 100; return p(`Le pic du Midi d’Ossau culmine à 2884 m. Tu es à ${a} m. Quel dénivelé reste-t-il ?`, 2884 - a, 'Soustrais ton altitude à celle du sommet.', `2884 − ${a} = ${2884 - a} m`); }]],
    [['car', (r) => { const a = int(r, 24, 48), b = int(r, 3, 6); return p(`${b} cars transportent chacun ${a} élèves. Combien d’élèves ?`, a * b, 'C’est une multiplication.', `${a} × ${b} = ${a * b}`); }]],
    [['prix', (r) => { const a = int(r, 3, 8), b = int(r, 4, 9), c = a * b + int(r, 3, 20); return p(`Tu as ${c} € et tu achètes ${a} fromages à ${b} € pièce. Combien te reste-t-il (en €) ?`, c - a * b, 'Calcule d’abord le prix des fromages.', `${c} − ${a} × ${b} = ${c - a * b} €`); }]],
  ],
  CM2: [
    [['vitesse', (r) => { const h = int(r, 2, 4), v = int(r, 3, 5); return p(`Un randonneur marche à ${v} km par heure pendant ${h} heures et demie. Quelle distance (en km) ?`, v * (h + 0.5), 'Une demi-heure donne la moitié de la distance d’une heure.', `${v} × ${fmt(h + 0.5)} = ${fmt(v * (h + 0.5))} km`); }]],
    [['temp', (r) => { const t = int(r, 18, 25), k = int(r, 2, 4) * 500; return p(`Il fait ${t} °C dans la vallée. La température baisse d’environ 3 °C tous les 500 m. Combien fait-il ${k} m plus haut ?`, t - (k / 500) * 3, `Compte combien de fois il y a 500 m dans ${k} m.`, `${t} − ${k / 500} × 3 = ${t - (k / 500) * 3} °C`); }]],
    [['echelle', (r) => { const cm = int(r, 3, 12); return p(`Sur la carte, 1 cm représente 250 m. Le lac est à ${cm} cm. Quelle distance réelle en km ?`, cm * 0.25, '4 cm font 1 km.', `${cm} × 250 m = ${cm * 250} m, soit ${fmt(cm * 0.25)} km`); }]],
  ],
};

export const mathsActivities: Activity[] = [
  { id: 'calcul', category: 'maths', title: 'Calcul mental', description: 'Calcule vite et bien, comme un isard.', mascot: 'isard', rounds: 6, generate: mentalMath },
  { id: 'nombres', category: 'maths', title: 'Casse-cailloux des nombres', description: 'Décompose les nombres.', mascot: 'ours', rounds: 5, generate: decompose },
  { id: 'figures', category: 'maths', title: 'Formes et fractions', description: 'Géométrie, fractions et mesures.', mascot: 'ours', rounds: 5, generate: figures },
  {
    id: 'problemes', category: 'maths', title: 'Problèmes de montagne', description: 'De petites histoires à résoudre.', mascot: 'ours', rounds: 4,
    generate(ctx) {
      const grade = ctx.grade;
      const all = Object.fromEntries(
        GRADES.map((g) => [g, [0, 1, 2].map((d) => [
          ...PROBLEMS[g][d].map(([key, make]) => [key, make] as [string, Problem]),
          ...PROBLEMES_PLUS[g][d].map((make, i) => [`${g}:${d}:${i}`, fromTemplate(make)] as [string, Problem]),
        ])]),
      ) as unknown as Bank<[string, Problem]>;
      const [key, make] = draw(all, { ...ctx, grade }, (i) => i[0]);
      return { ...make(ctx.rng), id: key };
    },
  },
];
