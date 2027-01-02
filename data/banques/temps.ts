import { lines, quizBank } from './format';
import { GRADES, type Grade } from '@/lib/types';

export const CALENDRIER_PLUS = quizBank({
  CP: [`
Quel jour vient après mardi ?|mercredi|lundi|vendredi|Mardi, mercredi, jeudi.
Quel jour vient après samedi ?|dimanche|vendredi|mardi|Samedi, dimanche.
Quand prend-on le petit-déjeuner ?|le matin|le soir|la nuit|On se réveille et on mange.
Quand dîne-t-on ?|le soir|le matin|à midi|Le dîner est le repas du soir.
Quel repas prend-on à midi ?|le déjeuner|le dîner|le goûter|Midi : déjeuner.
Quand dort-on le plus ?|la nuit|à midi|l’après-midi|La nuit est faite pour dormir.
`, `
Quel jour est avant mercredi ?|mardi|jeudi|lundi|Lundi, mardi, mercredi.
Quel jour vient après jeudi ?|vendredi|mercredi|samedi|Jeudi, vendredi.
Combien de saisons dans une année ?|4|2|7|Printemps, été, automne, hiver.
Quand les feuilles tombent-elles ?|en automne|au printemps|en été|C’est l’automne.
Quand fait-il le plus chaud chez nous ?|en été|en hiver|en automne|L’été est la saison chaude.
Quand les fleurs s’ouvrent-elles partout ?|au printemps|en hiver|à la fin de l’automne|La nature se réveille.
`, `
Si aujourd’hui c’est lundi, demain c’est…|mardi|dimanche|jeudi|Demain suit aujourd’hui.
Si aujourd’hui c’est vendredi, hier c’était…|jeudi|samedi|lundi|Hier précède aujourd’hui.
Quel est le dernier jour de la semaine ?|dimanche|samedi|lundi|La semaine finit le dimanche.
Quel mois vient après janvier ?|février|mars|décembre|Janvier, février.
En quel mois fête-t-on Noël ?|en décembre|en juin|en octobre|Le 25 décembre.
Combien de jours dans un week-end ?|2|1|5|Samedi et dimanche.
`],
  CE1: [`
Quel mois vient après juin ?|juillet|mai|août|Juin, juillet, août.
Quel mois vient avant octobre ?|septembre|novembre|août|Septembre, octobre.
Quel est le dernier mois de l’année ?|décembre|novembre|janvier|L’année finit le 31 décembre.
Une semaine et un jour, cela fait…|8|7|9|7 + 1.
En quel mois est la fête nationale française ?|en juillet|en mai|en novembre|Le 14 juillet.
Deux semaines font…|14 jours|12 jours|20 jours|2 × 7.
`, `
Après-demain, si nous sommes lundi, ce sera…|mercredi|mardi|jeudi|Deux jours après.
Avant-hier, si nous sommes jeudi, c’était…|mardi|mercredi|lundi|Deux jours avant.
Quel mois vient après août ?|septembre|juillet|octobre|Août, septembre.
Combien de mois dans une demi-année ?|6|4|5|La moitié de 12.
Quelle saison vient après l’été ?|l’automne|le printemps|l’hiver|Été puis automne.
Combien de jours a le mois de janvier ?|31|30|28|Janvier est un mois long.
`, `
Combien de jours a le mois d’avril ?|30|31|29|Avril a 30 jours.
Quel est le huitième mois ?|août|septembre|juillet|Compte depuis janvier.
Quel est le dixième mois ?|octobre|novembre|septembre|Octobre est le dixième.
Midi, c’est aussi…|12 heures|24 heures|6 heures|Le milieu de la journée.
Minuit marque…|le début d’un nouveau jour|le milieu de l’après-midi|l’heure du goûter|La date change à minuit.
Combien de semaines environ dans un mois ?|4|2|8|Environ quatre semaines.
`],
  CE2: [`
Combien de secondes dans une minute ?|60|100|24|Une minute a 60 secondes.
Deux heures font…|120 minutes|200 minutes|60 minutes|2 × 60.
Trois semaines font…|21 jours|18 jours|30 jours|3 × 7.
Combien de mois dans un trimestre ?|3|4|2|Tri : trois.
Trois quarts d’heure, c’est…|45 minutes|34 minutes|75 minutes|3 × 15.
Quel mois suit novembre ?|décembre|octobre|janvier|Novembre, décembre.
`, `
Une heure et demie, c’est…|90 minutes|150 minutes|130 minutes|60 + 30.
De 8 h à 11 h, il s’écoule…|3 heures|4 heures|2 heures|11 − 8.
De 14 h à 14 h 45, il s’écoule…|45 minutes|15 minutes|1 heure|La grande aiguille avance de 45.
16 h, c’est aussi…|4 h de l’après-midi|6 h du soir|8 h du matin|16 − 12 = 4.
Combien de jours en février d’une année bissextile ?|29|28|30|Un jour de plus.
Combien de semaines dans une année environ ?|52|12|100|365 divisé par 7.
`, `
Un film commence à 15 h 30 et dure 1 h. Il finit à…|16 h 30|15 h 40|17 h|Ajoute une heure.
Il est 9 h 50. Dans 20 minutes, il sera…|10 h 10|9 h 70|10 h 30|10 min jusqu’à 10 h, puis 10.
Il est 13 h. Il y a 2 heures, il était…|11 h|15 h|10 h|13 − 2.
Quelle saison commence en décembre ?|l’hiver|l’automne|le printemps|Vers le 21 décembre.
Dix ans, c’est…|une décennie|un siècle|un millénaire|Déca : dix.
20 h 15, c’est aussi…|8 h et quart du soir|10 h et quart du soir|8 h et demie du matin|20 − 12 = 8.
`],
  CM1: [`
Combien de minutes dans 2 h 30 ?|150|230|120|2 × 60 + 30.
200 secondes, c’est…|3 min 20 s|2 min|3 min 50 s|180 + 20.
Un millénaire dure…|1000 ans|100 ans|10 000 ans|Mille ans.
Trois jours font…|72 heures|36 heures|60 heures|3 × 24.
Un semestre compte…|6 mois|3 mois|4 mois|La moitié d’une année.
Quel trimestre contient mai ?|le deuxième|le premier|le troisième|Avril, mai, juin.
`, `
De 7 h 35 à 8 h 10, il s’écoule…|35 minutes|45 minutes|75 minutes|25 min puis 10 min.
De 11 h 50 à 13 h 05, il s’écoule…|1 h 15|2 h 15|1 h 55|10 min, 1 h, puis 5 min.
Il est 17 h 40. Dans 45 minutes, il sera…|18 h 25|17 h 85|18 h 15|20 min jusqu’à 18 h, puis 25.
Une recette demande 100 minutes, soit…|1 h 40|1 h|1 h 50|100 − 60 = 40.
Quel siècle commence en 1901 ?|le XXe|le XIXe|le XXIe|De 1901 à 2000.
Combien de jours du 1er au 31 mars inclus ?|31|30|32|Mars a 31 jours.
`, `
Un car part à 9 h 55 et arrive à 11 h 20. Le trajet dure…|1 h 25|2 h 25|1 h 65|5 min + 1 h + 20 min.
Il faut arriver à 8 h 30 et le trajet prend 50 minutes. Partir au plus tard à…|7 h 40|7 h 50|8 h|Recule de 50 minutes.
0,25 heure, c’est…|15 minutes|25 minutes|2 minutes et demie|Un quart d’heure.
5 400 secondes, c’est…|1 h 30|54 minutes|2 h|5 400 ÷ 60 = 90 min.
Combien de jours dans deux années ordinaires ?|730|720|700|2 × 365.
En quelle année finit le XIXe siècle ?|1900|1899|2000|Le siècle va de 1801 à 1900.
`],
  CM2: [`
Combien de minutes dans un quart de journée ?|360|240|600|6 h × 60.
1,5 jour, c’est…|36 heures|30 heures|15 heures|24 + 12.
En quel siècle est l’année 1515 ?|le XVIe|le XVe|le XVIIe|De 1501 à 1600.
En quel siècle est l’année 800 ?|le VIIIe|le IXe|le VIIe|De 701 à 800.
De 1914 à 1918, il s’écoule…|4 ans|5 ans|14 ans|1918 − 1914.
Un siècle compte combien de décennies ?|10|100|5|100 ÷ 10.
`, `
De 23 h 15 à 0 h 40, il s’écoule…|1 h 25|23 h 25|2 h 25|45 min puis 40 min.
2,25 heures, c’est…|2 h 15|2 h 25|2 h 45|0,25 h = 15 min.
7 500 secondes, c’est…|2 h 05|1 h 25|7 h 50|7 200 s + 300 s.
Un train de nuit part à 21 h 45 et roule 9 h 30. Il arrive à…|7 h 15|6 h 15|8 h 15|2 h 15 jusqu’à minuit, puis 7 h 15.
Combien d’heures dans une semaine ?|168|148|240|7 × 24.
Quelle date vient après le 28 février 2028 ?|le 29 février|le 1er mars|le 30 février|2028 est bissextile.
`, `
Un coureur met 4 min 45 s, un autre 5 min 10 s. L’écart est de…|25 secondes|35 secondes|1 min 25 s|15 s + 10 s.
Le quart d’un siècle, c’est…|25 ans|40 ans|4 ans|100 ÷ 4.
Quelle année est bissextile ?|2028|2027|2030|Elle est divisible par 4.
En l’an 2000, une personne née en 1963 fêtait…|37 ans|47 ans|27 ans|2000 − 1963.
Trois films de 1 h 40 durent en tout…|5 h|3 h 40|4 h 20|3 × 100 min = 300 min.
250 minutes, c’est…|4 h 10|2 h 50|4 h 50|4 × 60 + 10.
`],
});

/* Suites à remettre en ordre : titre|étape|étape|… */
const AGENDA: Record<Grade, [string, string, string]> = {
  CP: [
    'La toilette du matin|Se lever|Se laver|S’habiller\nLe repas|Mettre la table|Manger|Débarrasser\nLe coucher|Mettre son pyjama|Écouter une histoire|Dormir\nLa neige|Il neige|On fait un bonhomme|Il fond',
    'La baignade|Mettre son maillot|Entrer dans l’eau|Nager|Se sécher\nLa tartine|Couper le pain|Étaler la confiture|Croquer|S’essuyer la bouche\nLa graine|Creuser un trou|Semer la graine|Arroser|Voir la pousse',
    'Les jours du début|lundi|mardi|mercredi|jeudi\nLa fin de semaine|jeudi|vendredi|samedi|dimanche\nUne grande journée|Réveil|Petit-déjeuner|École|Dîner|Dodo',
  ],
  CE1: [
    'Le gâteau|Casser les œufs|Mélanger la pâte|Mettre au four|Déguster\nLa lettre|Écrire le message|Fermer l’enveloppe|Coller le timbre|Poster\nLes âges de la vie|bébé|enfant|adulte|personne âgée',
    'Le milieu de l’année|mai|juin|juillet|août\nLa journée en heures|7 h|10 h|12 h|16 h|20 h\nLa fin de semaine du berger|mercredi|jeudi|vendredi|samedi|dimanche',
    'Les saisons depuis l’été|été|automne|hiver|printemps\nLes fêtes de l’année|Nouvel An|Pâques|14 juillet|Noël\nLe pommier|bourgeons|fleurs|petites pommes|pommes mûres|feuilles qui tombent',
  ],
  CE2: [
    'Les derniers mois|septembre|octobre|novembre|décembre\nDu plus court au plus long|un quart d’heure|une demi-heure|trois quarts d’heure|une heure\nLes horaires de l’école|8 h 30|10 h 15|11 h 45|13 h 30|16 h 30',
    'Du plus court au plus long|un jour|une semaine|un mois|une saison|un an\nLes heures de l’après-midi|13 h 05|14 h 50|15 h 15|17 h 40|18 h 00\nLe voyage|Faire la valise|Aller à la gare|Monter dans le train|Arriver|Défaire la valise',
    'Du plus court au plus long|50 minutes|1 heure|90 minutes|2 heures|150 minutes\nLe matin de l’expédition|6 h 45|7 h 05|7 h 50|8 h 10|9 h 00\nLes mois dans l’ordre|février|avril|juin|septembre|novembre',
  ],
  CM1: [
    'Du plus ancien au plus récent|1789|1848|1914|1969|2000\nDu plus court au plus long|45 secondes|1 minute|100 secondes|2 minutes|150 secondes\nDu plus court au plus long|un an|une décennie|un siècle|un millénaire',
    'Du plus court au plus long|1 h 10|80 minutes|1 h 30|100 minutes|2 h\nLes départs du bus|07:05|07:50|12:15|16:35|18:05\nDu plus court au plus long|20 heures|1 jour|30 heures|2 jours|1 semaine',
    'Du plus court au plus long|0,5 heure|40 minutes|3 000 secondes|1 heure|4 000 secondes\nDu plus ancien au plus récent|XIIe siècle|année 1492|XVIIe siècle|année 1815|XXIe siècle\nDu plus court au plus long|500 heures|1 mois|100 jours|1 an|500 jours',
  ],
  CM2: [
    'Inventions, de la plus ancienne à la plus récente|La roue|L’imprimerie|La machine à vapeur|Le téléphone|Internet\nDu plus ancien au plus récent|Les dinosaures|Les premiers humains|Les pyramides d’Égypte|Les châteaux forts|La tour Eiffel\nDu plus court au plus long|un trimestre|un semestre|un an|un lustre|une décennie',
    'Du plus ancien au plus récent|Vercingétorix|Charlemagne|Louis XIV|Napoléon|De Gaulle\nDu plus court au plus long|0,1 heure|500 secondes|10 minutes|0,25 heure|1 000 secondes\nDu plus court au plus long|36 heures|2 jours|1 semaine|200 heures|10 jours',
    'Du plus ancien au plus récent|476|800|1492|1789|1945\nDu plus court au plus long|1 h 05|1,25 heure|78 minutes|1,5 heure|5 500 secondes\nDu plus court au plus long|11 mois|400 jours|60 semaines|2 ans|1 000 jours',
  ],
};

export const AGENDA_PLUS = Object.fromEntries(
  GRADES.map((g) => [g, AGENDA[g].map((cell) => lines(cell).map((l) => { const [title, ...steps] = l.split('|'); return [title, steps] as [string, string[]]; }))]),
) as unknown as Record<Grade, [[string, string[]][], [string, string[]][], [string, string[]][]]>;
