import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm1-l1',
  titre: 'La tension électrique',
  objectif: 'Savoir ce qu’est une tension, son unité (le volt) et reconnaître les tensions de la vie courante.',
  duree: 15,
  blocs: [
    { type: 'texte', texte: 'L’électricité, c’est le déplacement de toutes petites particules appelées **électrons** dans un matériau, par exemple dans un fil de cuivre. Pour que ces électrons se mettent en mouvement, il faut quelque chose qui les « pousse » : c’est la **tension électrique**.' },
    { type: 'exemple', titre: 'Comme l’eau d’un château d’eau', texte: 'Plus un château d’eau est haut, plus l’eau sort fort du robinet. La hauteur crée une « pression ». En électricité, la tension joue le même rôle : plus elle est grande, plus elle pousse fort les électrons.' },
    { type: 'titre', texte: 'L’unité : le volt' },
    { type: 'texte', texte: 'La tension se mesure en **volts**, symbole **V**. Dans les formules, on la note avec la lettre **U**. On dit aussi « différence de potentiel » : une tension existe toujours **entre deux points** (par exemple entre les deux bornes d’une pile, ou entre les deux trous d’une prise).' },
    { type: 'liste', items: [
      'Une pile ronde AA : **1,5 V**',
      'Une batterie de voiture : **12 V**',
      'Une prise de courant d’un logement en France : **230 V**',
      'L’alimentation de certains ateliers et gros appareils (triphasé) : **400 V** entre deux phases',
    ] },
    { type: 'schema', id: 'circuit-simple', legende: 'La pile crée une tension U entre ses deux bornes. Quand l’interrupteur est fermé, cette tension fait circuler un courant I qui allume la lampe.' },
    { type: 'titre', texte: 'Tension continue et tension alternative' },
    { type: 'texte', texte: 'Une pile donne une tension **continue** : elle pousse toujours dans le même sens. Elle a une borne **+** et une borne **−**. Le réseau électrique (EDF / Enedis) fournit une tension **alternative** : elle change de sens **50 fois par seconde**. On dit que sa **fréquence** est de **50 hertz (Hz)**.' },
    { type: 'texte', texte: 'Les multiples utiles : **1 kV** (kilovolt) = 1 000 V ; **1 mV** (millivolt) = 0,001 V.' },
    { type: 'attention', texte: '230 V peut tuer. Ce n’est pas une « petite » tension. Pour vous entraîner, utilisez uniquement des piles ou une alimentation de très basse tension (≤ 12 V), jamais le secteur.' },
  ],
  aRetenir: [
    'La tension (U) « pousse » les électrons. Elle se mesure en volts (V).',
    'Une tension existe toujours entre deux points.',
    'Pile = tension continue. Prise = tension alternative 230 V, 50 Hz.',
    '1 kV = 1 000 V.',
  ],
  exercices: [
    {
      enonce: 'Convertissez 20 kV (la tension d’une ligne électrique de quartier) en volts.',
      etapes: [
        'Le préfixe « k » (kilo) veut dire « mille ».',
        'Donc 1 kV = 1 000 V.',
        'On multiplie : 20 × 1 000 = 20 000.',
      ],
      reponse: '20 kV = 20 000 V.',
    },
    {
      enonce: 'On met 3 piles de 1,5 V les unes derrière les autres (le + de l’une touche le − de la suivante), comme dans une lampe de poche. Quelle tension obtient-on ?',
      etapes: [
        'Quand on place des piles « bout à bout » dans le même sens, leurs tensions s’additionnent (on dit qu’elles sont « en série » — nous le verrons au module 4).',
        'On additionne : 1,5 + 1,5 + 1,5.',
        'Ou bien : 3 × 1,5 = 4,5.',
      ],
      reponse: 'On obtient 4,5 V.',
    },
  ],
  quiz: [
    {
      id: 'm1-l1-q1',
      question: 'Quelle est l’unité de la tension électrique ?',
      choix: [
        { texte: 'Le volt (V)', correct: true, explication: 'Oui : la tension se mesure en volts, notée V. Dans les formules, la tension s’écrit U.' },
        { texte: 'L’ampère (A)', explication: 'L’ampère est l’unité du courant (le débit d’électrons), pas de la tension (la « poussée »).' },
        { texte: 'Le watt (W)', explication: 'Le watt est l’unité de la puissance. La tension, c’est le volt.' },
        { texte: 'L’ohm (Ω)', explication: 'L’ohm est l’unité de la résistance (ce qui freine le courant).' },
      ],
    },
    {
      id: 'm1-l1-q2',
      question: 'Quelle est la tension d’une prise de courant ordinaire dans un logement en France ?',
      choix: [
        { texte: '230 V', correct: true, explication: 'Oui : 230 V alternatif, 50 Hz. On entend parfois « 220 V », c’est l’ancienne valeur.' },
        { texte: '12 V', explication: '12 V, c’est une batterie de voiture. Une prise est bien plus dangereuse : 230 V.' },
        { texte: '400 V', explication: '400 V, c’est la tension entre deux phases en triphasé (ateliers, gros appareils). Une prise ordinaire : 230 V.' },
        { texte: '110 V', explication: '110-120 V, c’est la tension de certains pays comme les États-Unis. En France : 230 V.' },
      ],
    },
    {
      id: 'm1-l1-q3',
      question: 'Dans l’analogie du château d’eau, à quoi correspond la tension ?',
      choix: [
        { texte: 'À la hauteur de l’eau (la pression)', correct: true, explication: 'Oui : plus le réservoir est haut, plus l’eau est poussée fort. La tension « pousse » les électrons de la même façon.' },
        { texte: 'Au débit d’eau dans le tuyau', explication: 'Le débit correspond au courant (combien d’électrons passent). La tension, c’est ce qui pousse : la hauteur.' },
        { texte: 'Au diamètre du tuyau', explication: 'Un tuyau plus ou moins étroit freine l’eau : cela correspond à la résistance, pas à la tension.' },
      ],
    },
    {
      id: 'm1-l1-q4',
      question: 'Combien font 0,4 kV ?',
      choix: [
        { texte: '400 V', correct: true, explication: 'Oui : 0,4 × 1 000 = 400 V.' },
        { texte: '40 V', explication: 'Erreur de virgule : 1 kV = 1 000 V, donc on multiplie par 1 000 (et pas par 100). 0,4 × 1 000 = 400 V.' },
        { texte: '4 000 V', explication: 'On a décalé la virgule dans le mauvais sens ou d’un cran de trop : 0,4 × 1 000 = 400 V.' },
      ],
    },
    {
      id: 'm1-l1-q5',
      question: 'Que veut dire « tension alternative 50 Hz » ?',
      choix: [
        { texte: 'La tension change de sens 50 fois par seconde', correct: true, explication: 'Oui : le hertz (Hz) compte des cycles par seconde. Le réseau français est à 50 Hz.' },
        { texte: 'La tension vaut 50 V', explication: 'Hz n’est pas une unité de tension (c’est le volt). Hz mesure une fréquence : combien de fois par seconde la tension change de sens.' },
        { texte: 'La tension pousse toujours dans le même sens', explication: 'Ça, c’est la tension continue (une pile). « Alternative » veut dire qu’elle change de sens.' },
      ],
    },
    {
      id: 'm1-l1-q6',
      question: 'Entre quoi et quoi mesure-t-on une tension ?',
      choix: [
        { texte: 'Entre deux points', correct: true, explication: 'Oui : une tension est toujours une différence entre deux points (par exemple les deux bornes d’une pile).' },
        { texte: 'En un seul point du fil', explication: 'Une tension n’existe pas « en un point » : elle se mesure toujours entre deux points. C’est pour ça que le voltmètre a deux pointes de touche.' },
        { texte: 'À l’intérieur du fil, en le coupant', explication: 'On ne coupe pas le fil pour mesurer une tension. Le voltmètre se branche entre deux points, sans rien couper.' },
      ],
    },
  ],
}

export default lecon
