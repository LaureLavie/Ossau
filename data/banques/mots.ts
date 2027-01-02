import { parse } from './format';

/** MOT|indice (majuscules sans accent). */
export const MOTS = parse<[string, string]>({
  CP: [`
BOL|On y boit le lait
LIT|On y dort
RAT|Il a une longue queue
NID|La maison de l’oiseau
MUR|Il est fait de briques
SOL|On marche dessus
ROI|Il porte une couronne
FEU|Il chauffe et il brûle
AMI|On joue avec lui
NEZ|Il sert à sentir
VELO|Il a deux roues
LUNE|On la voit la nuit
`, `
CHAT|Il miaule
LAIT|La vache le donne
PAIN|Le boulanger le fait
TOIT|Il couvre la maison
BOIS|On le tire des arbres
POULE|Elle pond des œufs
VACHE|Elle fait meuh
LIVRE|On le lit
POMME|Un fruit à croquer
MOTO|Elle a un moteur et deux roues
ROBE|Un vêtement
PONT|Il traverse la rivière
`, `
MAISON|On y habite
MOUTON|Il donne la laine
BATEAU|Il flotte sur l’eau
LAPIN|Il a de longues oreilles
SOLEIL|Il brille le jour
CHEVAL|On peut le monter
BONNET|Il tient la tête au chaud
BALLON|On joue avec
FRAISE|Un petit fruit rouge
OISEAU|Il a des plumes
CABANE|Une petite maison en bois
GATEAU|On le mange à l’anniversaire
`],
  CE1: [`
NEIGE|Elle tombe en flocons
PRAIRIE|Un champ d’herbe
RIVIERE|Elle coule vers la mer
CHEMIN|On le suit pour avancer
FERMIER|Il s’occupe des animaux
JARDIN|On y fait pousser des légumes
NUIT|Elle suit le jour
PLUIE|Elle mouille
RACINE|La partie de l’arbre sous terre
BRANCHE|Le bras de l’arbre
ABEILLE|Elle fait le miel
HIBOU|Il veille la nuit
`, `
MONTAGNE|Plus haute qu’une colline
CHATAIGNE|Un fruit d’automne dans une bogue
ECHARPE|Elle entoure le cou
FONTAINE|On y prend de l’eau
VILLAGE|Plus petit qu’une ville
COCCINELLE|Rouge à points noirs
HIRONDELLE|Elle revient au printemps
TARTINE|Du pain avec de la confiture
CHAUSSURE|Elle protège le pied
LANTERNE|Elle éclaire dehors
MOULIN|Ses ailes tournent avec le vent
CASTOR|Il construit des barrages
`, `
CHAMPIGNON|Il a un chapeau et un pied
JUMELLES|Pour voir de loin
PARAPLUIE|On l’ouvre quand il pleut
EMPREINTE|La trace d’un pas
NOISETTE|L’écureuil l’adore
SIFFLET|Il fait un son aigu
COUVERTURE|Elle réchauffe au lit
BOUQUET|Des fleurs réunies
TERRASSE|On y prend l’air
CHOUETTE|Un rapace de nuit
LIBELLULE|Insecte aux ailes transparentes
CHENILLE|Elle deviendra papillon
`],
  CE2: [`
COLLINE|Une petite montagne
SOURCE|L’eau sort de terre
PELAGE|Les poils d’un animal
TANIERE|Le logis de l’ours
AUTOMNE|Les feuilles tombent
HORIZON|La ligne où le ciel touche la terre
TEMPETE|Un vent très violent
VERGER|Un champ d’arbres fruitiers
GRANGE|On y range le foin
BROUILLARD|Un nuage au ras du sol
PLUMAGE|Les plumes d’un oiseau
VOYAGEUR|Il va loin de chez lui
`, `
ECLAIRCIE|Le soleil revient entre les nuages
PRECIPICE|Un vide très profond
BOUSSOLE|Son aiguille indique le nord
CARREFOUR|Deux routes se croisent
CLAIRIERE|Un espace sans arbres dans la forêt
CHARPENTE|Le squelette d’un toit
AFFLUENT|Il se jette dans une rivière
MAMMIFERE|Il allaite ses petits
GISEMENT|Un dépôt de minéraux sous terre
PROMONTOIRE|Une pointe élevée
RAQUETTES|Pour marcher sur la neige
CIRCUIT|Une boucle qui ramène au départ
`, `
CONSTELLATION|Un groupe d’étoiles
MIGRATION|Le long voyage des oiseaux
PREDATEUR|Il chasse pour se nourrir
REFLEXION|Quand on réfléchit
ARCHIPEL|Un groupe d’îles
LABYRINTHE|On s’y perd facilement
THERMOMETRE|Il mesure la température
BIBLIOTHEQUE|On y emprunte des livres
SOUTERRAIN|Un passage sous la terre
CREPUSCULE|La fin du jour
DICTIONNAIRE|Il explique les mots
TOURBILLON|L’eau qui tourne en rond
`],
  CM1: [`
CREVASSE|Une fente dans un glacier
STALACTITE|Elle pend au plafond d’une grotte
VEGETATION|L’ensemble des plantes
HERBIVORE|Il mange des végétaux
AQUEDUC|Un pont qui porte de l’eau
PASTORALISME|L’élevage sur les pâturages
BALISAGE|Les marques d’un sentier
VERSANT|Un côté de la montagne
ALTIMETRE|Il mesure la hauteur
NATURALISTE|Il étudie la nature
PLATEAU|Une étendue plate en hauteur
GORGE|Une vallée étroite et profonde
`, `
PRECIPITATION|La pluie, la neige, la grêle
PHOSPHORESCENT|Qui luit dans le noir
GEOGRAPHIE|L’étude des paysages et des pays
ARCHEOLOGUE|Il fouille le passé
HYDRAULIQUE|L’énergie de l’eau
RESPIRATION|Faire entrer et sortir l’air
SOLIDIFICATION|Le liquide devient solide
METAMORPHOSE|Le têtard devient grenouille
EPHEMERE|Qui dure très peu
PERSEVERANCE|Ne pas abandonner
CARTOGRAPHE|Il dessine les cartes
AMPHIBIEN|Il vit dans l’eau puis sur terre
`, `
RECHAUFFEMENT|La température qui monte
ENVIRONNEMENT|Tout ce qui nous entoure
EBOULEMENT|Des rochers qui s’écroulent
ORNITHOLOGUE|Le spécialiste des oiseaux
INACCESSIBLE|Qu’on ne peut pas atteindre
CONSERVATION|La protection des espèces
SEDIMENTATION|Des dépôts qui s’accumulent
EXPEDITION|Un grand voyage d’exploration
PANORAMIQUE|Qui permet de voir tout autour
INFILTRATION|L’eau qui pénètre dans le sol
REPRODUCTION|Donner naissance à des petits
HEMISPHERE|La moitié du globe
`],
  CM2: [`
TECTONIQUE|Les mouvements des plaques
PELERINAGE|Un voyage vers un lieu sacré
PATRIMOINE|Ce que nous héritons et protégeons
MEANDRE|Une boucle de rivière
ESTUAIRE|Là où le fleuve rejoint l’océan
ALLUVIONS|La terre déposée par les crues
EQUINOXE|Jour et nuit de même durée
SOLSTICE|Le jour le plus long ou le plus court
ATMOSPHERE|La couche d’air autour de la Terre
MINERAL|Une matière de la roche
ASTEROIDE|Un gros caillou dans l’espace
VERTEBRE|Un os du dos
`, `
BIOLUMINESCENCE|La lumière produite par un être vivant
CHLOROPHYLLE|Le pigment vert des feuilles
FOSSILISATION|Comment un reste devient pierre
PLURIDISCIPLINAIRE|Qui réunit plusieurs matières
CARBONIQUE|Le gaz que nous expirons
TOPOGRAPHIE|La description du relief
CIRCONFERENCE|Le tour d’un cercle
PARALLELOGRAMME|Quatre côtés parallèles deux à deux
HYPOTHESE|Une idée à vérifier
PERPENDICULAIRE|Qui forme un angle droit
CHRONOLOGIE|Les événements dans l’ordre du temps
DEMOCRATIE|Le pouvoir au peuple
`, `
INTERDEPENDANCE|Chacun a besoin des autres
ECHOLOCATION|La chauve-souris se guide par les échos
EVAPOTRANSPIRATION|L’eau rejetée par le sol et les plantes
PREHISTOIRE|Avant l’invention de l’écriture
MICROSCOPIQUE|Trop petit pour l’œil nu
ELECTRICITE|Elle circule dans un circuit
GRAVITATION|La force qui attire les astres
RENOUVELABLE|Qui ne s’épuise pas
MULTIPLICATEUR|Le nombre qui multiplie
METAPHORE|Une image sans le mot « comme »
ANTONYME|Un mot de sens contraire
PERSONNIFICATION|Un objet agit comme une personne
`],
}, ([w, clue]) => [w, clue]);
