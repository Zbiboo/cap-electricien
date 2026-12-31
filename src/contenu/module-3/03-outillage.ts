import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm3-l3',
  titre: 'L’outillage de l’électricien',
  objectif: 'Connaître les outils de base, savoir reconnaître un outil isolé et choisir le bon outil pour chaque tâche.',
  duree: 15,
  blocs: [
    { type: 'texte', texte: 'Un bon outil, adapté à la tâche et en bon état, rend le travail plus propre et plus sûr. L’électricien utilise des **outils isolés** : leur manche et leur tige sont recouverts d’un isolant.' },
    { type: 'schema', id: 'outil-isole', legende: 'Le double triangle avec « 1000 V » signale un outil isolé pour les travaux électriques (norme NF EN 60900). Seule la pointe est nue.' },
    { type: 'attention', texte: 'Un outil isolé est une protection en plus, pas une autorisation à travailler sous tension. On consigne d’abord. Un outil dont l’isolant est fendu ou abîmé doit être remplacé.' },
    { type: 'titre', texte: 'La caisse à outils de base' },
    { type: 'liste', items: [
      '**Tournevis** isolés, plats et cruciformes (le cruciforme « PZ », ou Pozidriv, est très courant sur l’appareillage).',
      '**Pince à dénuder** : retire l’isolant sans abîmer l’âme du fil.',
      '**Pince coupante** (coupante diagonale) : coupe les fils.',
      '**Pince universelle** : tient, tord, coupe.',
      '**Couteau d’électricien** : ouvre la gaine des câbles.',
      '**Pince à sertir** : écrase les embouts de câblage sur les fils souples.',
      '**Tire-fil** (ou aiguille) : longue tige souple pour faire passer les fils dans les conduits.',
      '**Mètre, niveau, crayon** : pour placer les appareils droits et à la bonne hauteur.',
      '**Perceuse-visseuse**, avec une **scie cloche** pour percer les trous des boîtes d’encastrement.',
    ] },
    { type: 'exemple', titre: 'Le bon outil, comme en cuisine', texte: 'On ne coupe pas le pain avec une cuillère. Dénuder un fil avec un couteau de cuisine, c’est pareil : on risque d’entailler l’âme en cuivre. Le fil devient alors plus fragile et peut chauffer à cet endroit.' },
    { type: 'titre', texte: 'Bien dénuder' },
    { type: 'liste', items: [
      'Dénuder juste la longueur nécessaire. Beaucoup d’appareils ont un **gabarit** gravé au dos qui montre la bonne longueur.',
      'Aucun cuivre ne doit dépasser de la borne une fois le fil serré.',
      'L’âme ne doit pas être entaillée.',
    ] },
    { type: 'titre', texte: 'Sécurité avec les outils' },
    { type: 'liste', items: [
      'Lunettes de protection pour percer. Gants adaptés pour manipuler.',
      'Avant de percer un mur, repérer où passent les câbles encastrés.',
      'Ne jamais modifier un outil (rallonger un manche, limer une pointe isolée).',
    ] },
  ],
  aRetenir: [
    'Outil isolé : double triangle + 1000 V.',
    'Un outil isolé ne permet pas de travailler sous tension : on consigne d’abord.',
    'Pince à dénuder pour dénuder, pince coupante pour couper, pince à sertir pour les embouts.',
    'Dénuder juste ce qu’il faut, sans entailler l’âme.',
  ],
  exercices: [
    {
      enonce: 'Pour chaque tâche, choisissez l’outil : (a) faire passer trois fils dans un conduit de 10 m ; (b) poser un embout sur un fil souple ; (c) ouvrir la gaine d’un câble U-1000 R2V ; (d) percer un trou pour une boîte d’encastrement.',
      etapes: [
        '(a) Il faut pousser puis tirer les fils dans le conduit → tire-fil.',
        '(b) L’embout doit être écrasé sur le fil → pince à sertir.',
        '(c) Il faut fendre la gaine sans couper les fils dessous → couteau d’électricien (ou outil à dégainer).',
        '(d) Il faut un trou rond de la taille de la boîte → perceuse avec scie cloche.',
      ],
      reponse: '(a) tire-fil ; (b) pince à sertir ; (c) couteau d’électricien ; (d) perceuse + scie cloche.',
    },
    {
      enonce: 'Votre tournevis isolé a une fente dans l’isolant de la tige. Que faites-vous ?',
      etapes: [
        'L’isolant n’assure plus sa fonction à cet endroit.',
        'L’outil n’est plus sûr, même pour du travail hors tension (où il sert de protection en plus).',
        'On ne répare pas un isolant avec du ruban adhésif.',
      ],
      reponse: 'On le retire et on le remplace.',
    },
  ],
  quiz: [
    {
      id: 'm3-l3-q1',
      question: 'Quel marquage identifie un outil isolé pour les travaux électriques ?',
      choix: [
        { texte: 'Un double triangle avec « 1000 V »', correct: true, explication: 'Oui : c’est le marquage des outils isolés (norme NF EN 60900).' },
        { texte: 'Un manche rouge', explication: 'La couleur du manche ne prouve rien. Il faut le double triangle et « 1000 V ».' },
        { texte: 'Le logo CE seul', explication: 'Le marquage CE ne suffit pas à dire qu’un outil est isolé. Il faut le double triangle et « 1000 V ».' },
      ],
    },
    {
      id: 'm3-l3-q2',
      question: 'Avec un outil isolé 1000 V, peut-on travailler sous tension ?',
      choix: [
        { texte: 'Non : on consigne d’abord, l’outil isolé est une protection en plus', correct: true, explication: 'Oui : le travail sous tension demande une habilitation spéciale (T). L’outil ne la remplace pas.' },
        { texte: 'Oui, jusqu’à 1000 V', explication: 'Non : « 1000 V » décrit l’outil, pas une autorisation. On travaille hors tension, après consignation.' },
        { texte: 'Oui, si on porte des gants', explication: 'Non : le travail sous tension demande une habilitation et une formation spéciales. On consigne.' },
      ],
    },
    {
      id: 'm3-l3-q3',
      question: 'Quel outil sert à faire passer des fils dans un conduit ?',
      choix: [
        { texte: 'Le tire-fil', correct: true, explication: 'Oui : on le pousse dans le conduit, on y accroche les fils, puis on tire.' },
        { texte: 'La pince à sertir', explication: 'La pince à sertir écrase les embouts sur les fils souples. Pour passer les fils : le tire-fil.' },
        { texte: 'La scie cloche', explication: 'La scie cloche perce les trous des boîtes. Pour passer les fils : le tire-fil.' },
      ],
    },
    {
      id: 'm3-l3-q4',
      question: 'Pourquoi ne faut-il pas entailler l’âme d’un fil en le dénudant ?',
      choix: [
        { texte: 'L’âme devient plus fragile et peut chauffer à cet endroit', correct: true, explication: 'Oui : moins de cuivre = plus de résistance à cet endroit, et risque de casse.' },
        { texte: 'Ça change la couleur du fil', explication: 'La couleur n’est pas en cause : une entaille fragilise le fil et le fait chauffer.' },
        { texte: 'Ce n’est pas grave', explication: 'C’est grave : moins de cuivre veut dire plus de résistance, donc de la chaleur, et un risque de casse.' },
      ],
    },
    {
      id: 'm3-l3-q5',
      question: 'Sur un fil souple serré dans une borne à vis, on pose d’abord…',
      choix: [
        { texte: 'Un embout de câblage serti', correct: true, explication: 'Oui : il regroupe les brins fins pour un serrage fiable.' },
        { texte: 'Du ruban adhésif', explication: 'Le ruban ne tient pas les brins. On sertit un embout de câblage.' },
        { texte: 'Rien, on tord les brins', explication: 'Des brins seulement torsadés peuvent s’écarter sous la vis et mal serrer. On sertit un embout.' },
      ],
    },
    {
      id: 'm3-l3-q6',
      question: 'Quelle protection porter pour percer un mur ?',
      choix: [
        { texte: 'Des lunettes de protection', correct: true, explication: 'Oui : contre les projections de poussière et de morceaux.' },
        { texte: 'Aucune', explication: 'Les projections peuvent blesser les yeux : lunettes obligatoires.' },
        { texte: 'Des gants isolants électriques', explication: 'Ils servent contre le risque électrique. Pour percer, il faut surtout des lunettes.' },
      ],
    },
  ],
}

export default lecon
