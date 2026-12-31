import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm1-l2',
  titre: 'Le courant électrique',
  objectif: 'Comprendre ce qu’est le courant (l’intensité), son unité (l’ampère), et à quelle condition il circule.',
  duree: 15,
  blocs: [
    { type: 'texte', texte: 'Le **courant électrique**, c’est la quantité d’électrons qui passe dans un fil chaque seconde. C’est un **débit**. On parle aussi d’**intensité**.' },
    { type: 'exemple', titre: 'Le débit d’un robinet', texte: 'Un robinet à peine ouvert laisse passer un filet d’eau ; grand ouvert, il laisse passer beaucoup d’eau chaque seconde. Le courant, c’est pareil : un petit courant, c’est peu d’électrons par seconde ; un grand courant, c’est beaucoup.' },
    { type: 'schema', id: 'analogie-eau', legende: 'L’analogie de l’eau : la hauteur du réservoir correspond à la tension, le débit au courant, le passage étroit à la résistance.' },
    { type: 'titre', texte: 'L’unité : l’ampère' },
    { type: 'texte', texte: 'Le courant se mesure en **ampères**, symbole **A**. Dans les formules, on le note **I**. Sous-multiple courant : **1 mA** (milliampère) = 0,001 A.' },
    { type: 'liste', items: [
      'Une LED : environ **0,02 A** (20 mA)',
      'Une bouilloire de 2 000 W : environ **9 A**',
      'Un circuit de prises de la maison est souvent protégé à **16 A** ou **20 A** (nous verrons pourquoi au module 6)',
    ] },
    { type: 'titre', texte: 'Le courant ne circule que dans une boucle fermée' },
    { type: 'texte', texte: 'Pour que le courant passe, il faut un **circuit fermé** : un chemin continu qui part d’une borne du générateur (pile, prise…) et y revient par l’autre borne. Si le chemin est coupé quelque part (interrupteur ouvert, fil cassé), le courant s’arrête **partout** dans la boucle.' },
    { type: 'texte', texte: 'Sur un schéma, on dessine le sens du courant par une flèche : par convention, il sort de la borne **+** du générateur et revient par la borne **−**.' },
    { type: 'attention', texte: 'C’est le courant qui traverse le corps qui blesse ou tue. Votre corps peut fermer une boucle (par exemple entre un fil et la terre, via vos pieds). Le module 2 l’explique en détail.' },
  ],
  aRetenir: [
    'Le courant (I) est un débit d’électrons. Il se mesure en ampères (A).',
    '1 mA = 0,001 A ; 1 A = 1 000 mA.',
    'Le courant ne circule que si le circuit est fermé (une boucle complète).',
    'Par convention, le courant sort par le + du générateur.',
  ],
  exercices: [
    {
      enonce: 'Convertissez 30 mA en ampères. (C’est la sensibilité des « différentiels » qui protègent les personnes.)',
      etapes: [
        '« m » (milli) veut dire « millième » : 1 mA = 0,001 A.',
        'Pour passer des mA aux A, on divise par 1 000.',
        '30 ÷ 1 000 = 0,030.',
      ],
      reponse: '30 mA = 0,03 A.',
    },
    {
      enonce: 'Dans le circuit pile – interrupteur – lampe, on ouvre l’interrupteur. Que devient le courant dans la lampe ? Et dans le fil qui revient à la pile ?',
      etapes: [
        'Interrupteur ouvert = le chemin est coupé.',
        'Le circuit n’est plus une boucle fermée.',
        'Le courant s’arrête donc partout dans la boucle, pas seulement à l’endroit de la coupure.',
      ],
      reponse: 'Le courant est nul (0 A) partout : dans la lampe comme dans le fil de retour. La lampe s’éteint.',
    },
  ],
  quiz: [
    {
      id: 'm1-l2-q1',
      question: 'Quelle est l’unité du courant électrique ?',
      choix: [
        { texte: 'L’ampère (A)', correct: true, explication: 'Oui : le courant (ou intensité) se mesure en ampères. Dans les formules on l’écrit I.' },
        { texte: 'Le volt (V)', explication: 'Le volt mesure la tension (la poussée). Le débit d’électrons se mesure en ampères.' },
        { texte: 'Le hertz (Hz)', explication: 'Le hertz mesure une fréquence (combien de fois par seconde le courant alternatif change de sens).' },
      ],
    },
    {
      id: 'm1-l2-q2',
      question: 'Dans l’analogie de l’eau, le courant correspond à…',
      choix: [
        { texte: 'Le débit d’eau (la quantité qui passe chaque seconde)', correct: true, explication: 'Oui : le courant, c’est un débit d’électrons.' },
        { texte: 'La hauteur du réservoir', explication: 'La hauteur, c’est ce qui pousse : cela correspond à la tension.' },
        { texte: 'Le passage étroit du tuyau', explication: 'Ce qui freine correspond à la résistance.' },
      ],
    },
    {
      id: 'm1-l2-q3',
      question: '250 mA, cela fait combien d’ampères ?',
      choix: [
        { texte: '0,25 A', correct: true, explication: 'Oui : on divise par 1 000. 250 ÷ 1 000 = 0,25 A.' },
        { texte: '2,5 A', explication: 'On a divisé par 100 au lieu de 1 000. Rappel : 1 A = 1 000 mA.' },
        { texte: '250 000 A', explication: 'On a multiplié au lieu de diviser. Des mA vers les A, le nombre devient plus petit : 0,25 A.' },
      ],
    },
    {
      id: 'm1-l2-q4',
      question: 'Quelle condition est indispensable pour qu’un courant circule ?',
      choix: [
        { texte: 'Un circuit fermé, sans coupure, relié à un générateur', correct: true, explication: 'Oui : il faut une boucle complète et quelque chose qui crée une tension (pile, prise…).' },
        { texte: 'Il suffit qu’un fil soit relié à la borne + d’une pile', explication: 'Un seul fil ne suffit pas : le courant doit pouvoir revenir à l’autre borne. Sans boucle fermée, pas de courant.' },
        { texte: 'Il suffit d’avoir une lampe', explication: 'Une lampe seule ne produit rien : il faut un générateur et une boucle fermée.' },
      ],
    },
    {
      id: 'm1-l2-q5',
      question: 'Un interrupteur est ouvert dans une boucle. Où le courant est-il nul ?',
      choix: [
        { texte: 'Partout dans la boucle', correct: true, explication: 'Oui : une seule coupure suffit à arrêter le courant dans toute la boucle.' },
        { texte: 'Seulement juste après l’interrupteur', explication: 'Le courant n’est pas « bloqué » à un endroit : la boucle étant ouverte, il s’arrête partout.' },
        { texte: 'Nulle part, le courant passe quand même', explication: 'Un interrupteur ouvert coupe le chemin : le courant ne peut plus faire le tour.' },
      ],
    },
    {
      id: 'm1-l2-q6',
      question: 'Par convention, par quelle borne le courant sort-il d’une pile ?',
      choix: [
        { texte: 'Par la borne +', correct: true, explication: 'Oui : on dessine le courant sortant du + et revenant au −.' },
        { texte: 'Par la borne −', explication: 'C’est l’inverse dans la convention utilisée sur les schémas : il sort par le +. (Les électrons, eux, vont réellement dans l’autre sens, mais on garde cette convention historique.)' },
        { texte: 'Par les deux bornes à la fois', explication: 'Le courant fait une boucle : il sort par une borne (le +) et revient par l’autre (le −).' },
      ],
    },
  ],
}

export default lecon
