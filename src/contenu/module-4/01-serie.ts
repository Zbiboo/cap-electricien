import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm4-l1',
  titre: 'Le circuit série',
  objectif: 'Reconnaître un montage en série et calculer son courant, ses tensions et sa résistance totale.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Des composants sont **en série** quand ils sont branchés **les uns à la suite des autres**, sur **un seul chemin**. Le courant n’a pas le choix : il traverse chaque composant, l’un après l’autre.' },
    { type: 'schema', id: 'circuit-serie', legende: 'Deux lampes en série. Il n’y a qu’une seule boucle : le courant I est le même partout. La tension de la pile se partage entre les deux lampes.' },
    { type: 'exemple', titre: 'Les anciennes guirlandes et la lampe de poche', texte: 'Dans les anciennes guirlandes de Noël, les ampoules étaient en série : une seule grillait, et toute la guirlande s’éteignait. Dans une lampe de poche, les piles sont en série pour additionner leurs tensions (3 × 1,5 V = 4,5 V).' },
    { type: 'titre', texte: 'Les trois lois du montage série' },
    { type: 'liste', items: [
      '**Le courant est le même partout** : I = I₁ = I₂.',
      '**Les tensions s’additionnent** : la tension du générateur se partage entre les composants. U = U₁ + U₂.',
      '**Les résistances s’additionnent** : la résistance totale (dite « équivalente ») est R = R₁ + R₂.',
    ] },
    { type: 'formule', formule: 'R = R₁ + R₂ + …', legende: ['R : résistance équivalente (totale), en ohms', 'R₁, R₂… : les résistances placées en série'] },
    { type: 'titre', texte: 'Ce qu’il faut en retenir en pratique' },
    { type: 'liste', items: [
      'Si un composant est coupé (lampe grillée, fil cassé), **plus rien ne fonctionne** : la boucle est ouverte.',
      'Chaque composant ne reçoit qu’**une partie** de la tension. Deux lampes de 230 V identiques en série sur 230 V reçoivent chacune 115 V : elles éclairent faiblement.',
      'Un **interrupteur** est toujours placé **en série** avec ce qu’il commande : c’est justement pour pouvoir ouvrir la boucle.',
    ] },
    { type: 'attention', texte: 'Les calculs de ce module se font sur des circuits à pile ou en très basse tension. Les montages sur 230 V se réalisent hors tension, et ne se mettent sous tension qu’en atelier, sous la responsabilité d’un formateur.' },
  ],
  aRetenir: [
    'Série = un seul chemin, les composants à la suite.',
    'Même courant partout. U = U₁ + U₂. R = R₁ + R₂.',
    'Un composant coupé → tout s’arrête.',
    'L’interrupteur est en série avec ce qu’il commande.',
  ],
  exercices: [
    {
      enonce: 'Deux résistances R₁ = 20 Ω et R₂ = 40 Ω sont en série sur une pile de 12 V. Calculez la résistance totale, le courant, puis la tension aux bornes de chaque résistance.',
      etapes: [
        'Résistance totale : R = R₁ + R₂ = 20 + 40 = 60 Ω.',
        'Courant (loi d’Ohm) : I = U ÷ R = 12 ÷ 60 = 0,2 A. C’est le même dans les deux résistances.',
        'U₁ = R₁ × I = 20 × 0,2 = 4 V.',
        'U₂ = R₂ × I = 40 × 0,2 = 8 V.',
        'Vérification : U₁ + U₂ = 4 + 8 = 12 V, c’est bien la tension de la pile.',
      ],
      reponse: 'R = 60 Ω ; I = 0,2 A ; U₁ = 4 V ; U₂ = 8 V.',
    },
    {
      enonce: 'Trois lampes identiques sont en série sur une alimentation de 12 V. Quelle tension reçoit chaque lampe ? Que se passe-t-il si l’une d’elles grille ?',
      etapes: [
        'En série, la tension se partage. Les lampes sont identiques : elles reçoivent la même part.',
        '12 ÷ 3 = 4 V par lampe.',
        'Si une lampe grille, son filament est coupé : la boucle est ouverte.',
        'Le courant s’arrête partout.',
      ],
      reponse: '4 V par lampe. Si une lampe grille, les trois s’éteignent.',
    },
  ],
  quiz: [
    {
      id: 'm4-l1-q1',
      question: 'Dans un circuit série, le courant est…',
      choix: [
        { texte: 'le même dans tous les composants', correct: true, explication: 'Oui : il n’y a qu’un seul chemin, donc un seul courant.' },
        { texte: 'partagé entre les composants', explication: 'C’est la tension qui se partage en série. Le courant, lui, est le même partout.' },
        { texte: 'plus fort dans le premier composant', explication: 'Le courant n’est pas « usé » en chemin : il est le même partout dans une boucle série.' },
      ],
    },
    {
      id: 'm4-l1-q2',
      question: 'R₁ = 100 Ω et R₂ = 50 Ω sont en série. Quelle est la résistance totale ?',
      choix: [
        { texte: '150 Ω', correct: true, explication: 'Oui : en série, les résistances s’additionnent. 100 + 50 = 150 Ω.' },
        { texte: '33 Ω', explication: 'Vous avez utilisé la formule du parallèle. En série, on additionne : 150 Ω.' },
        { texte: '50 Ω', explication: 'En série, la résistance totale est plus grande que chacune : on additionne, 150 Ω.' },
      ],
    },
    {
      id: 'm4-l1-q3',
      question: 'Une pile de 9 V alimente deux résistances en série. Aux bornes de la première, on mesure 6 V. Combien aux bornes de la seconde ?',
      choix: [
        { texte: '3 V', correct: true, explication: 'Oui : en série, U = U₁ + U₂, donc U₂ = 9 − 6 = 3 V.' },
        { texte: '9 V', explication: 'En série, la tension se partage : la seconde reçoit ce qui reste, 9 − 6 = 3 V.' },
        { texte: '15 V', explication: 'On n’additionne pas 9 et 6 : la tension de la pile se partage. 9 − 6 = 3 V.' },
      ],
    },
    {
      id: 'm4-l1-q4',
      question: 'Dans un montage série, une lampe grille. Que deviennent les autres ?',
      choix: [
        { texte: 'Elles s’éteignent toutes', correct: true, explication: 'Oui : la boucle est ouverte, le courant s’arrête partout.' },
        { texte: 'Elles brillent plus fort', explication: 'Une lampe grillée ouvre la boucle : plus aucun courant ne passe. Elles s’éteignent.' },
        { texte: 'Rien ne change pour elles', explication: 'En série, tout dépend du même chemin : une coupure éteint tout.' },
      ],
    },
    {
      id: 'm4-l1-q5',
      question: 'Comment est branché un interrupteur par rapport à la lampe qu’il commande ?',
      choix: [
        { texte: 'En série', correct: true, explication: 'Oui : en s’ouvrant, il coupe la boucle et éteint la lampe.' },
        { texte: 'En parallèle', explication: 'Un interrupteur fermé en parallèle sur la lampe ferait un court-circuit. Il est en série.' },
        { texte: 'Peu importe', explication: 'Ça compte : il doit être en série pour pouvoir couper le courant de la lampe.' },
      ],
    },
    {
      id: 'm4-l1-q6',
      question: 'Deux lampes de 230 V identiques sont branchées en série sur 230 V. Que se passe-t-il ?',
      choix: [
        { texte: 'Chacune reçoit 115 V et éclaire faiblement', correct: true, explication: 'Oui : la tension se partage en deux parts égales.' },
        { texte: 'Chacune reçoit 230 V et éclaire normalement', explication: 'Ce serait le cas en parallèle. En série, elles se partagent les 230 V : 115 V chacune.' },
        { texte: 'Elles grillent', explication: 'Elles reçoivent moins que leur tension prévue (115 V au lieu de 230 V) : elles éclairent faiblement, sans griller.' },
      ],
    },
  ],
}

export default lecon
