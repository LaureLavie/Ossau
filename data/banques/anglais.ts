/* mot anglais:français, séparés par des virgules (une chaîne par niveau). */
export const VOCAB_PLUS = {
  CP: [
    'black:noir, white:blanc, pink:rose, orange:orange, brown:marron, purple:violet, grey:gris',
    'rabbit:lapin, horse:cheval, cow:vache, pig:cochon, duck:canard, mouse:souris, frog:grenouille, bee:abeille',
    'four:quatre, six:six, seven:sept, eight:huit, nine:neuf, yes:oui, no:non, hello:bonjour, goodbye:au revoir',
  ],
  CE1: [
    'banana:banane, cheese:fromage, egg:œuf, cake:gâteau, juice:jus, rice:riz, butter:beurre, honey:miel',
    'grandmother:grand-mère, grandfather:grand-père, baby:bébé, friend:ami, boy:garçon, girl:fille, family:famille',
    'mouth:bouche, ear:oreille, hair:cheveux, leg:jambe, arm:bras, finger:doigt, tooth:dent, knee:genou, shoulder:épaule',
  ],
  CE2: [
    'table:table, door:porte, bed:lit, house:maison, kitchen:cuisine, garden:jardin, ruler:règle, rubber:gomme, bag:sac',
    'sky:ciel, storm:orage, fog:brouillard, hot:chaud, cold:froid, spring:printemps, summer:été, autumn:automne, winter:hiver',
    'Wednesday:mercredi, Thursday:jeudi, Saturday:samedi, January:janvier, March:mars, July:juillet, August:août, December:décembre',
  ],
  CM1: [
    'tree:arbre, flower:fleur, stone:pierre, path:sentier, bridge:pont, hill:colline, snowman:bonhomme de neige, village:village, field:champ',
    'fox:renard, deer:cerf, squirrel:écureuil, owl:chouette, goat:chèvre, butterfly:papillon, snail:escargot, hedgehog:hérisson, bat:chauve-souris',
    'library:bibliothèque, playground:cour de récréation, teacher:professeur, homework:devoirs, bakery:boulangerie, shop:magasin, station:gare, swimming pool:piscine',
  ],
  CM2: [
    'angry:en colère, scared:effrayé, surprised:surpris, proud:fier, bored:ennuyé, shy:timide, brave:courageux, kind:gentil, busy:occupé',
    'in front of:devant, next to:à côté de, opposite:en face de, near:près de, far from:loin de, inside:à l’intérieur, outside:à l’extérieur, around:autour de',
    'sometimes:parfois, often:souvent, today:aujourd’hui, tonight:ce soir, early:tôt, late:tard, before:avant, after:après, again:encore',
  ],
} as const;

/* Consigne ou phrase|sens, une par ligne. */
export const ORDERS_PLUS = {
  CP: [
    'Open the door.|Ouvre la porte.\nSit on the floor.|Assieds-toi par terre.\nJump!|Saute !\nRun!|Cours !\nStop!|Arrête !\nHello, my friend.|Bonjour, mon ami.',
    'Touch your nose.|Touche ton nez.\nShow me your hand.|Montre-moi ta main.\nTurn around.|Fais un tour.\nBe careful!|Fais attention !\nGood morning.|Bonjour (le matin).\nGood night.|Bonne nuit.',
    'Take your coat.|Prends ton manteau.\nLine up, please.|Mettez-vous en rang.\nWash your hands.|Lave-toi les mains.\nGive me the ball.|Donne-moi le ballon.\nCount to ten.|Compte jusqu’à dix.\nPoint to the window.|Montre la fenêtre.',
  ],
  CE1: [
    'Take your pencil.|Prends ton crayon.\nListen and repeat.|Écoute et répète.\nWrite your name.|Écris ton nom.\nRead the word.|Lis le mot.\nClose your eyes.|Ferme les yeux.\nThank you very much.|Merci beaucoup.',
    'Put it in your bag.|Range-le dans ton sac.\nCome to the board.|Viens au tableau.\nWork in pairs.|Travaillez à deux.\nMay I have some water?|Puis-je avoir de l’eau ?\nI am sorry.|Je suis désolé.\nIt is my turn.|C’est mon tour.',
    'Cut out the picture.|Découpe l’image.\nCircle the right answer.|Entoure la bonne réponse.\nUnderline the word.|Souligne le mot.\nStick it in your notebook.|Colle-le dans ton cahier.\nCan I go out, please?|Puis-je sortir ?\nMatch the words and pictures.|Relie les mots aux images.',
  ],
  CE2: [
    'My name is Leo.|Je m’appelle Léo.\nHow are you?|Comment vas-tu ?\nI am fine.|Je vais bien.\nWhere do you live?|Où habites-tu ?\nI live in France.|J’habite en France.\nNice to meet you.|Enchanté.',
    'I have got a sister.|J’ai une sœur.\nDo you like apples?|Aimes-tu les pommes ?\nI don’t like milk.|Je n’aime pas le lait.\nMy favourite colour is blue.|Ma couleur préférée est le bleu.\nI am hungry.|J’ai faim.\nWhat is this?|Qu’est-ce que c’est ?',
    'When is your birthday?|Quand est ton anniversaire ?\nHow many books are there?|Combien y a-t-il de livres ?\nThere is a cat under the table.|Il y a un chat sous la table.\nCan I borrow your pen?|Puis-je emprunter ton stylo ?\nHe has got blue eyes.|Il a les yeux bleus.\nWe play football on Monday.|Nous jouons au football le lundi.',
  ],
  CM1: [
    'The sun is shining.|Le soleil brille.\nIt is windy.|Il y a du vent.\nIt is snowing.|Il neige.\nGo straight on.|Va tout droit.\nStop at the bridge.|Arrête-toi au pont.\nFollow me.|Suis-moi.',
    'I usually walk to school.|D’habitude, je vais à l’école à pied.\nShe plays the guitar.|Elle joue de la guitare.\nDo you have any pets?|As-tu des animaux ?\nHow much is it?|Combien ça coûte ?\nI would like a sandwich.|Je voudrais un sandwich.\nWhere is the station?|Où est la gare ?',
    'What do you do after school?|Que fais-tu après l’école ?\nMy brother is taller than me.|Mon frère est plus grand que moi.\nThere are many trees in the forest.|Il y a beaucoup d’arbres dans la forêt.\nYou must not feed the animals.|Il ne faut pas nourrir les animaux.\nCould you speak more slowly?|Pourrais-tu parler plus lentement ?\nI have been here before.|Je suis déjà venu ici.',
  ],
  CM2: [
    'I go to bed at nine.|Je me couche à neuf heures.\nWe are having lunch.|Nous sommes en train de déjeuner.\nHe is reading a book.|Il est en train de lire un livre.\nWhat are you doing?|Qu’est-ce que tu fais ?\nCan you ride a bike?|Sais-tu faire du vélo ?\nI can’t find my keys.|Je ne trouve pas mes clés.',
    'Yesterday I played tennis.|Hier, j’ai joué au tennis.\nShe visited her grandparents.|Elle a rendu visite à ses grands-parents.\nDid you see the eagle?|As-tu vu l’aigle ?\nWe didn’t go out.|Nous ne sommes pas sortis.\nThey were very happy.|Ils étaient très heureux.\nWhere did you go?|Où es-tu allé ?',
    'Tomorrow we will climb the mountain.|Demain, nous gravirons la montagne.\nI am going to learn English.|Je vais apprendre l’anglais.\nIf it rains, we will stay inside.|S’il pleut, nous resterons à l’intérieur.\nThe lake was colder than the river.|Le lac était plus froid que la rivière.\nShe has never seen a bear.|Elle n’a jamais vu d’ours.\nWould you like to come with us?|Voudrais-tu venir avec nous ?',
  ],
} as const;
