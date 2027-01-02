import { parse } from './format';

export const PHRASES = parse<string>({
  CP: [`
Léa a une pomme.
Le chien court.
Papa boit du lait.
Nina joue au parc.
Le vent est froid.
Tom a un sac.
La lune brille.
Mamie fait un gâteau.
Le lac est bleu.
Paul monte la côte.
`, `
Le petit chat dort bien.
Maman lit un beau livre.
La vache mange de l’herbe.
Nous jouons dans la neige.
Le mouton a la laine douce.
Mon frère lance le ballon.
L’oiseau chante sur la branche.
La fille porte un bonnet.
Le berger appelle son chien.
Il y a un nid.
`, `
Le chien noir garde les brebis blanches.
Dans la forêt, on voit des sapins.
Ma sœur cueille une jolie fleur jaune.
La marmotte se cache sous un rocher.
Les enfants boivent de l’eau fraîche.
Ce soir, nous dormons au refuge.
Le grand ours cherche du miel.
Papa prépare le sac pour demain.
Un isard saute près du torrent.
La neige fond au soleil du matin.
`],
  CE1: [`
Le soleil se lève sur la montagne.
Les brebis broutent l’herbe tendre.
Mon voisin possède un âne gris.
La cascade fait beaucoup de bruit.
Les élèves rangent leurs cahiers.
Un papillon bleu vole près de nous.
Le facteur apporte une lettre.
Julie écrit une carte à sa tante.
Le boulanger cuit le pain chaud.
Nous remplissons nos gourdes à la fontaine.
`, `
Pendant les vacances, nous visitons un village.
Le petit ruisseau traverse la prairie verte.
Avant de partir, Hugo lace ses chaussures.
Les nuages gris annoncent un orage.
Ma grand-mère raconte de belles histoires.
Au sommet, le vent souffle très fort.
Le chien du berger rassemble le troupeau.
Les écureuils cachent des noisettes en automne.
Chaque matin, le coq réveille la ferme.
Nous avons ramassé des châtaignes dans le bois.
`, `
Est-ce que tu veux monter jusqu’au lac ?
Quand il fait froid, je mets mon écharpe.
Les randonneurs ne doivent pas cueillir cette fleur.
Après le repas, les enfants feront une sieste.
Pourquoi les marmottes dorment-elles si longtemps ?
Le guide marche devant pour montrer le chemin.
Nous n’avons jamais vu un si grand arbre.
Mon cousin a reçu des jumelles pour observer les oiseaux.
Si la pluie cesse, nous sortirons jouer.
Les abeilles butinent les fleurs des prés.
`],
  CE2: [`
Le fromage du berger sèche dans la cave.
Une buse tourne au-dessus des champs.
Les truites nagent à contre-courant.
Nous avons suivi les marques sur les arbres.
La brume cache le fond de la vallée.
Le maçon répare le toit de la grange.
Des traces fraîches apparaissent dans la neige.
Les cloches des vaches résonnent au loin.
Le garde observe la forêt avec ses jumelles.
Nos voisins récoltent les pommes du verger.
`, `
En été, les journées sont plus longues qu’en hiver.
Le pont de pierre enjambe un torrent impétueux.
Les chevreuils sortent souvent à la tombée du jour.
Avant l’orage, les hirondelles volent très bas.
Mon oncle connaît le nom de tous ces sommets.
La boulangère du village se lève avant le soleil.
Nous rapportons toujours nos déchets à la maison.
Le vautour fauve plane sans battre des ailes.
Les enfants ont construit une cabane avec des branches.
À midi, la chaleur devient difficile à supporter.
`, `
Lorsque la neige arrive, les troupeaux redescendent dans la plaine.
Les fleurs que nous avons photographiées sont protégées par la loi.
Il faut marcher doucement pour ne pas effrayer les animaux.
Le lac, dont l’eau est glacée, reflète les montagnes.
Bien avant nous, des bergers empruntaient déjà ce passage.
Si tu regardes attentivement, tu apercevras un nid sur la falaise.
Malgré la fatigue, personne ne voulut s’arrêter en chemin.
La vieille carte que mon père conserve indique une source.
Dès que la cloche sonne, les écoliers courent dans la cour.
Les castors construisent des barrages pour protéger leur hutte.
`],
  CM1: [`
Le brouillard se dissipe lentement au-dessus des crêtes.
Les alpinistes vérifient soigneusement leur matériel.
Cette source alimente tous les hameaux des environs.
La tempête de la nuit a brisé plusieurs branches.
Nos correspondants arriveront par le train du matin.
Un silence profond régnait sur le plateau enneigé.
Les apiculteurs installent leurs ruches près des châtaigniers.
Le naturaliste note chaque observation dans son carnet.
Des siècles d’érosion ont sculpté ces gorges étroites.
La fromagère explique patiemment son métier aux visiteurs.
`, `
Quand le printemps revient, la montagne retrouve ses couleurs.
Les bouquetins escaladent des parois qui semblent inaccessibles.
Pour éviter les accidents, il faut consulter la météo.
Le refuge, construit en pierre, résiste aux vents violents.
Depuis qu’on la protège, cette espèce se porte mieux.
Les enfants écoutaient le conteur sans faire le moindre bruit.
Une fois le col franchi, la descente parut facile.
Les scientifiques ont équipé un vautour d’une petite balise.
Comme la nuit approchait, ils allumèrent leurs lampes frontales.
Le paysage que nous découvrions dépassait toutes nos espérances.
`, `
Plus le torrent descend, plus il devient large et paisible.
Tandis que certains animaux hibernent, d’autres changent de pelage.
Personne n’aurait imaginé que ce sentier menait à une cascade.
Les glaciers, qui façonnèrent ces vallées, ont presque tous disparu.
À force de persévérance, la jeune grimpeuse atteignit enfin le sommet.
Quels que soient vos projets, prévenez quelqu’un de votre itinéraire.
Le vieil homme, appuyé sur son bâton, contemplait les estives désertes.
Avant que l’hiver ne commence, la marmotte accumule des réserves.
Si chacun respecte la nature, nos enfants pourront encore l’admirer.
C’est en observant patiemment que l’on découvre la vie sauvage.
`],
  CM2: [`
Les pèlerins franchissaient autrefois ces cols enneigés à pied.
La transhumance perpétue une tradition vieille de plusieurs siècles.
Un éboulement avait obstrué l’unique route de la vallée.
Les ornithologues recensent les rapaces chaque automne.
Cette forêt ancienne abrite de nombreuses espèces menacées.
Le torrent gonflé par l’orage emportait tout sur son passage.
Les géologues ont daté les roches de cette falaise.
La municipalité envisage de restaurer la vieille fontaine.
Des milliers d’étoiles scintillaient dans un ciel sans lune.
Notre expédition nécessitera une préparation particulièrement rigoureuse.
`, `
Après avoir longuement hésité, le guide choisit l’itinéraire le plus sûr.
Les randonneurs qui s’écartent des sentiers abîment la végétation fragile.
Quoique discret, le desman joue un rôle dans la vie des torrents.
Il est indispensable que chacun emporte suffisamment d’eau potable.
La neige étant trop molle, les skieurs renoncèrent à leur sortie.
Les habitants du hameau se réunissaient autrefois pour tondre les brebis.
Lorsque le soleil déclina, les parois prirent une teinte rosée.
On raconte que ce lac abriterait un trésor oublié.
Bien que la pente fût raide, personne ne se plaignit.
Les chercheurs espèrent comprendre pourquoi ces insectes se raréfient.
`, `
Nous aurions atteint le refuge avant la nuit si l’orage n’avait pas éclaté.
Le berger affirmait qu’aucun de ses chiens n’avait jamais perdu une brebis.
Non seulement ce rapace mange des os, mais il les brise sur les rochers.
Les photographies que mon arrière-grand-père a prises montrent un glacier immense.
Plus on s’élève en altitude, moins l’air contient de dioxygène disponible.
À peine avions-nous quitté la forêt que le brouillard nous enveloppa.
Il suffit parfois de s’arrêter quelques instants pour entendre la montagne.
Les scientifiques craignent que le réchauffement ne bouleverse ces fragiles équilibres.
Quelque difficile que paraisse l’ascension, avancez à votre propre rythme.
Ce qui me fascine, c’est la patience avec laquelle la pierre se transforme.
`],
}, ([s]) => s);
