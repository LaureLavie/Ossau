# Ossau & Savoirs

Jeux éducatifs du CP au CM2 (6-10 ans), dessinés au trait continu, au cœur des Pyrénées.

## Démarrer
Il faut Node 20.9 ou plus récent et une base PostgreSQL (Neon).
```bash
npm install
cp .env.example .env.local   # puis remplir
npm run db:migrate           # crée les tables
npm run dev                  # http://localhost:3000
npm test
```

## Comptes et sécurité
- Un compte parent est obligatoire ; jusqu'à 6 enfants par compte, chacun avec sa progression.
- Après une mise à jour, relancer `npm run db:migrate`.
- Authentification : Better Auth (mots de passe hachés, cookie de session httpOnly, limite d'essais).
- Lien de réinitialisation valable 1 heure ; les sessions ouvertes sont alors fermées.
- L'identifiant utilisé pour lire et écrire vient toujours de la session.
- Pas de vérification de l'adresse e-mail à l'inscription : à décider avant l'ouverture au public.

## Mise en ligne
L'application a besoin d'un serveur Node : GitHub Pages ne convient pas.
Chez l'hébergeur, déclarer les variables de `.env.example` (`BETTER_AUTH_URL` = adresse publique), puis lancer `npm run db:migrate` une fois.

### E-mails avec Gmail

Activer la validation en deux étapes sur le compte Google, créer un mot de passe d’application, puis renseigner `EMAIL_USERNAME`, `EMAIL_PASSWORD` et `EMAIL_FROM` (en local dans `.env.local`, en ligne chez l’hébergeur). Gmail limite le nombre d’envois quotidiens : pour un grand nombre de parents, passer à un service d’envoi avec son propre nom de domaine.

## Organisation
- `app/` : accueil, `jeux/[categorie]`, `sommets`, `parents`
- `components/` : interface ; `components/players/` : un composant par type d'interaction
- `data/exercises/` : contenus pédagogiques, sans code d'interface
- `data/mascot-lines/` : tracés extraits des SVG de `images/`
- `lib/` : types, difficulté adaptative, progression, stockage, sons, voix

## Difficulté adaptative
Un niveau (1 à 3) par catégorie. 3 réussites d'affilée au premier essai, sans indice et dans le temps : +1.
2 erreurs d'affilée : indice et -1. Un niveau choisi à la main ne bouge pas.

## Ajouter du contenu
- Une question : dans la banque du bon fichier, à la case classe / difficulté.
- Un jeu : une `Activity` (`lib/types.ts`) ajoutée à la liste de sa matière.
- Un type d'interaction : un nouveau `kind` dans `Exercise`, puis son composant dans `ExercisePlayer`.

## Langue des signes (LSF)
Vidéos et photos sous licence libre, lues depuis Wikimedia Commons : connexion Internet nécessaire.
Auteur et licence sont affichés sous chaque signe (`data/lsf/signes.json`).
Références recensées à partir du dépôt public `AnaisBZR/signes-en-main`.
Les nombres attendent des vidéos : voir `data/lsf/nombres.ts`.
La sélection et la progression par classe sont à faire valider par un enseignant de LSF.

## À savoir
- Les contenus s'inspirent des attendus du CP au CM2 et doivent être relus par un enseignant.
- Les voix de synthèse dépendent de l'appareil.
- Le calcul de l'espace parent est une barrière douce, pas une protection.

## Ajouter des questions

Les banques sont dans `data/banques/` : une ligne par question, champs séparés par `|` (par exemple `question|bonne réponse|mauvaise|mauvaise|explication`), rangées par classe puis par difficulté. Lancer `npm test` après modification : les doublons et les champs vides sont signalés. Les questions déjà vues par un enfant repassent en dernier (mémoire gardée sur l’appareil).
