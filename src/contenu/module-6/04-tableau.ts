import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm6-l4',
  titre: 'Le tableau électrique',
  objectif: 'Savoir comment est organisé un tableau électrique de logement : branchement, rangées, différentiels, disjoncteurs, réserve et repérage.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Le **tableau électrique** (ou tableau de répartition) est le point de départ de **tous les circuits** du logement. Il reçoit le courant qui vient du compteur et le distribue, circuit par circuit, à travers les protections.' },
    { type: 'exemple', titre: 'La gare de triage', texte: 'Un seul train arrive (le courant du compteur), puis il est réparti sur plusieurs voies (les circuits). Chaque voie a son aiguilleur (son disjoncteur) qui peut la fermer en cas de problème.' },
    { type: 'titre', texte: 'Du compteur aux circuits' },
    { type: 'liste', items: [
      '**Le disjoncteur de branchement** (appelé **AGCP** : appareil général de commande et de protection) : il est à l’entrée du logement, après le compteur. Il permet de **tout couper**. Il est réglé selon l’abonnement et contient un différentiel **500 mA** (protection contre l’incendie). Il appartient au réseau de distribution : seul le distributeur peut le régler.',
      '**Les interrupteurs différentiels 30 mA** : en tête de chaque rangée, ils protègent les personnes pour les circuits de la rangée.',
      '**Les disjoncteurs divisionnaires** : un par circuit (éclairage, prises, plaque de cuisson…). Ils protègent les câbles.',
    ] },
    { type: 'schema', id: 'tableau-rangees', legende: 'Exemple simplifié : chaque rangée commence par un interrupteur différentiel 30 mA, suivi des disjoncteurs de ses circuits. Les gros appareils (plaque, lave-linge) sont sous le différentiel de type A. Des places libres restent en réserve.' },
    { type: 'titre', texte: 'Les règles d’organisation' },
    { type: 'liste', items: [
      '**Répartir les circuits** entre les différentiels : par exemple, ne pas mettre tous les éclairages sous le même différentiel. Si l’un coupe, on n’est pas dans le noir partout.',
      '**Garder une réserve** d’au moins **20 %** de places libres, pour pouvoir ajouter des circuits plus tard.',
      '**Repérer chaque circuit** : une étiquette sous chaque disjoncteur (« prises cuisine », « éclairage chambres »…). En cas de panne ou pour consigner, on sait tout de suite quoi couper.',
      'Le tableau est placé dans la **GTL** (gaine technique logement), un emplacement réservé avec le tableau, le disjoncteur de branchement et la communication (box, téléphone).',
    ] },
    { type: 'attention', texte: 'Travailler dans un tableau exige d’être habilité et de consigner. Même disjoncteur de branchement ouvert, les bornes d’arrivée du disjoncteur de branchement restent sous tension (côté compteur).' },
    { type: 'aVerifier', texte: 'La réserve de 20 % et le différentiel 500 mA du disjoncteur de branchement sont donnés par plusieurs fabricants et par Enedis. Le nombre maximal de circuits par interrupteur différentiel, le calibre des interrupteurs différentiels selon la surface du logement et les règles détaillées de la GTL dépendent de la NF C 15-100 (partie logement), que nous n’avons pas pu lire : ils ne sont pas donnés ici.' },
  ],
  aRetenir: [
    'Compteur → disjoncteur de branchement (AGCP, 500 mA) → interrupteurs différentiels 30 mA → disjoncteurs divisionnaires → circuits.',
    'Un différentiel 30 mA en tête de chaque rangée.',
    'Répartir les circuits entre différentiels, garder 20 % de réserve, étiqueter chaque circuit.',
    'Le tableau est dans la GTL.',
  ],
  exercices: [
    {
      enonce: 'Un tableau a 2 rangées de 13 modules, soit 26 places. 22 places sont déjà occupées. La réserve de 20 % est-elle respectée ?',
      etapes: [
        'Places libres : 26 − 22 = 4.',
        'Réserve nécessaire : 20 % de 26 = 0,20 × 26 = 5,2 places.',
        '4 est moins que 5,2.',
      ],
      reponse: 'Non : il faudrait au moins 6 places libres (5,2 arrondi au-dessus). Il faut un tableau plus grand ou une rangée de plus.',
    },
    {
      enonce: 'Tous les circuits d’éclairage d’une maison sont sous le même interrupteur différentiel. Quel est l’inconvénient ? Comment faire mieux ?',
      etapes: [
        'Si ce différentiel coupe (fuite sur un circuit), tous les éclairages s’éteignent.',
        'On se retrouve dans le noir dans toute la maison, ce qui est dangereux et gênant pour chercher la panne.',
        'Mieux : répartir les circuits d’éclairage sur les différents différentiels (un éclairage sous chaque rangée par exemple).',
      ],
      reponse: 'Tout s’éteint au moindre défaut. Il faut répartir les éclairages entre plusieurs différentiels.',
    },
  ],
  quiz: [
    {
      id: 'm6-l4-q1',
      question: 'Quel appareil permet de couper toute l’installation d’un logement ?',
      choix: [
        { texte: 'Le disjoncteur de branchement (AGCP)', correct: true, explication: 'Oui : il est à l’entrée du logement, juste après le compteur.' },
        { texte: 'Un disjoncteur divisionnaire', explication: 'Il ne coupe qu’un seul circuit.' },
        { texte: 'Le bouton test d’un différentiel', explication: 'Il ne coupe que la rangée de ce différentiel, et sert à le tester.' },
      ],
    },
    {
      id: 'm6-l4-q2',
      question: 'Quelle est la sensibilité du différentiel intégré au disjoncteur de branchement ?',
      choix: [
        { texte: '500 mA', correct: true, explication: 'Oui : il protège surtout contre les risques d’incendie.' },
        { texte: '30 mA', explication: '30 mA, ce sont les différentiels des rangées, qui protègent les personnes.' },
        { texte: '20 A', explication: '20 A est un calibre de disjoncteur, pas une sensibilité.' },
      ],
    },
    {
      id: 'm6-l4-q3',
      question: 'Quelle réserve de places libres faut-il prévoir dans le tableau ?',
      choix: [
        { texte: 'Au moins 20 %', correct: true, explication: 'Oui : pour pouvoir ajouter des circuits plus tard.' },
        { texte: 'Aucune', explication: 'Une réserve est demandée pour l’évolution de l’installation.' },
        { texte: 'Au moins 50 %', explication: 'Trop : le chiffre retenu est de 20 % au moins.' },
      ],
    },
    {
      id: 'm6-l4-q4',
      question: 'Pourquoi étiqueter chaque disjoncteur ?',
      choix: [
        { texte: 'Pour savoir tout de suite quel circuit couper (panne, consignation)', correct: true, explication: 'Oui : un repérage clair évite les erreurs et fait gagner du temps.' },
        { texte: 'Pour faire joli', explication: 'C’est une question de sécurité : on doit savoir quel circuit on coupe.' },
        { texte: 'Pour connaître le prix de chaque circuit', explication: 'Non : l’étiquette indique quel circuit est protégé.' },
      ],
    },
    {
      id: 'm6-l4-q5',
      question: 'Qu’est-ce que la GTL ?',
      choix: [
        { texte: 'La gaine technique logement, qui regroupe tableau, branchement et communication', correct: true, explication: 'Oui : c’est un emplacement réservé et accessible.' },
        { texte: 'Un type de différentiel', explication: 'Non : les types de différentiel sont AC, A, F…' },
        { texte: 'Un câble de terre', explication: 'Non : la GTL est un emplacement qui accueille le tableau.' },
      ],
    },
    {
      id: 'm6-l4-q6',
      question: 'Le disjoncteur de branchement est ouvert. Les bornes d’arrivée sont-elles hors tension ?',
      choix: [
        { texte: 'Non : côté compteur, elles restent sous tension', correct: true, explication: 'Exact : l’amont du disjoncteur de branchement reste alimenté par le réseau.' },
        { texte: 'Oui, tout le tableau est hors tension', explication: 'Les bornes d’arrivée restent sous tension. Toujours vérifier avec un VAT.' },
        { texte: 'Oui, si le compteur est éteint', explication: 'Un compteur n’a pas d’interrupteur : l’arrivée reste sous tension.' },
      ],
    },
  ],
}

export default lecon
