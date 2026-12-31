# Ossau & Savoirs

Jeux éducatifs du CP au CM2 (6-10 ans), dessinés au trait continu, au cœur des Pyrénées.

## Démarrer
```bash
npm install
npm run dev        # http://localhost:3000
npm test           # moteur adaptatif et exercices
npm run typecheck
npm run build && npm start
```
Node 20.9 ou plus récent.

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

## Brancher une base de données
Implémenter `ProgressRepository` (`lib/storage.ts`) et l'utiliser dans `AppProvider`.

## À savoir
- Les contenus s'inspirent des attendus du CP au CM2 et doivent être relus par un enseignant.
- Les voix de synthèse dépendent de l'appareil.
- Le calcul de l'espace parent est une barrière douce, pas une protection.
