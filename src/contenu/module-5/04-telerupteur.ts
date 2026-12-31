import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm5-l4',
  titre: 'Le télérupteur',
  objectif: 'Comprendre le fonctionnement d’un télérupteur commandé par des boutons-poussoirs, et le distinguer d’une minuterie.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Un **télérupteur** est un appareil installé dans le tableau électrique. Il contient une **bobine** (un électroaimant) et un **contact**. À chaque fois que la bobine reçoit une courte **impulsion** de courant, le contact **change d’état** : s’il était ouvert, il se ferme ; s’il était fermé, il s’ouvre. Il garde ensuite sa position.' },
    { type: 'exemple', titre: 'Le stylo à bouton', texte: 'Un stylo à bouton : un clic sort la pointe, un nouveau clic la rentre. Le télérupteur fait pareil avec la lumière : une impulsion allume, l’impulsion suivante éteint.' },
    { type: 'schema', id: 'telerupteur', legende: 'Deux parties. À gauche, la commande : les boutons-poussoirs (BP), en parallèle, alimentent la bobine du télérupteur (TL). À droite, la puissance : le contact du télérupteur allume ou éteint la lampe.' },
    { type: 'titre', texte: 'Le fonctionnement' },
    { type: 'liste', items: [
      '**Partie commande** : phase → boutons-poussoirs (tous **en parallèle**) → bobine → neutre. Un appui sur **n’importe quel** poussoir envoie une impulsion à la bobine.',
      '**Partie puissance** : phase → contact du télérupteur → lampes → neutre.',
      'On peut mettre **autant de boutons-poussoirs** qu’on veut : il suffit de les ajouter en parallèle.',
    ] },
    { type: 'titre', texte: 'Pourquoi choisir un télérupteur ?' },
    { type: 'liste', items: [
      'Dès **trois points de commande ou plus** (long couloir, grande pièce avec plusieurs portes).',
      'Le câblage des poussoirs est simple : chaque poussoir n’a besoin que de deux fils.',
    ] },
    { type: 'titre', texte: 'Et la minuterie ?' },
    { type: 'texte', texte: 'Une **minuterie** est commandée elle aussi par des boutons-poussoirs, mais elle **éteint toute seule** au bout d’un temps réglé (par exemple 2 minutes). On la trouve dans les escaliers et parties communes des immeubles, pour ne pas laisser la lumière allumée.' },
    { type: 'attention', texte: 'Un bouton-poussoir qui reste bloqué enfoncé alimente la bobine en permanence. La plupart des bobines de télérupteurs ne sont pas faites pour cela : elles peuvent chauffer et être détruites. Un poussoir bloqué doit être remplacé.' },
  ],
  aRetenir: [
    'Télérupteur : chaque impulsion change l’état du contact (allumé ↔ éteint).',
    'Commande : poussoirs en parallèle → bobine. Puissance : contact → lampes.',
    'Idéal à partir de 3 points de commande. Nombre de poussoirs illimité.',
    'Minuterie : poussoirs aussi, mais extinction automatique après un temps réglé.',
  ],
  exercices: [
    {
      enonce: 'La lampe d’un couloir commandée par télérupteur est éteinte. On appuie successivement sur BP2, BP1, BP3, puis BP1. Dans quel état est la lampe ?',
      etapes: [
        'Chaque appui, sur n’importe quel poussoir, change l’état.',
        'Éteinte → BP2 → allumée.',
        'Allumée → BP1 → éteinte.',
        'Éteinte → BP3 → allumée.',
        'Allumée → BP1 → éteinte.',
        'Astuce : 4 appuis, nombre pair, on revient à l’état de départ.',
      ],
      reponse: 'La lampe est éteinte.',
    },
    {
      enonce: 'On veut ajouter un 4e bouton-poussoir à un couloir déjà équipé d’un télérupteur et de 3 poussoirs. Comment le brancher ?',
      etapes: [
        'Les poussoirs sont tous en parallèle sur la partie commande.',
        'Il suffit de brancher le nouveau poussoir entre les deux mêmes points que les autres : la phase de commande d’un côté, le fil qui va à la bobine de l’autre.',
        'On ne touche pas à la partie puissance (contact et lampes).',
        'Comme toujours : travail hors tension, après consignation.',
      ],
      reponse: 'En parallèle des autres poussoirs, sur la partie commande. Rien à changer côté lampes.',
    },
  ],
  quiz: [
    {
      id: 'm5-l4-q1',
      question: 'Que fait un télérupteur à chaque impulsion sur sa bobine ?',
      choix: [
        { texte: 'Il change l’état de son contact (ouvert ↔ fermé)', correct: true, explication: 'Oui : une impulsion allume, la suivante éteint.' },
        { texte: 'Il allume la lampe pendant 2 minutes', explication: 'Ça, c’est la minuterie. Le télérupteur change d’état et le garde.' },
        { texte: 'Il allume la lampe seulement pendant l’appui', explication: 'Non : il garde sa position après l’impulsion. La lampe reste allumée jusqu’à l’impulsion suivante.' },
      ],
    },
    {
      id: 'm5-l4-q2',
      question: 'Comment sont branchés les boutons-poussoirs d’un télérupteur entre eux ?',
      choix: [
        { texte: 'En parallèle', correct: true, explication: 'Oui : un appui sur n’importe lequel envoie une impulsion à la bobine.' },
        { texte: 'En série', explication: 'En série, il faudrait appuyer sur tous en même temps ! Ils sont en parallèle.' },
        { texte: 'En va-et-vient', explication: 'Les va-et-vient sont un autre montage. Les poussoirs d’un télérupteur sont en parallèle.' },
      ],
    },
    {
      id: 'm5-l4-q3',
      question: 'À partir de combien de points de commande préfère-t-on un télérupteur au va-et-vient ?',
      choix: [
        { texte: '3 points ou plus', correct: true, explication: 'Oui : le va-et-vient est fait pour 2 points.' },
        { texte: '2 points', explication: 'Pour 2 points, le va-et-vient suffit. Le télérupteur devient intéressant à partir de 3.' },
        { texte: '10 points', explication: 'Pas besoin d’attendre 10 : dès 3 points, le télérupteur est plus simple.' },
      ],
    },
    {
      id: 'm5-l4-q4',
      question: 'Quelle est la différence entre un télérupteur et une minuterie ?',
      choix: [
        { texte: 'La minuterie éteint toute seule après un temps réglé', correct: true, explication: 'Oui : on la trouve dans les escaliers d’immeubles.' },
        { texte: 'La minuterie n’utilise pas de boutons-poussoirs', explication: 'Si, la minuterie est aussi commandée par des boutons-poussoirs. Sa différence : elle éteint toute seule.' },
        { texte: 'Aucune différence', explication: 'La minuterie éteint automatiquement au bout d’un temps réglé, le télérupteur non.' },
      ],
    },
    {
      id: 'm5-l4-q5',
      question: 'Dans le schéma, où se trouve le contact du télérupteur ?',
      choix: [
        { texte: 'Dans la partie puissance, en série avec les lampes', correct: true, explication: 'Oui : c’est lui qui allume ou éteint les lampes.' },
        { texte: 'Dans la partie commande, avec les poussoirs', explication: 'La partie commande contient les poussoirs et la bobine. Le contact est côté puissance, avec les lampes.' },
        { texte: 'En parallèle sur les lampes', explication: 'Fermé, il court-circuiterait les lampes. Il est en série avec elles.' },
      ],
    },
    {
      id: 'm5-l4-q6',
      question: 'Un bouton-poussoir reste bloqué enfoncé. Quel risque ?',
      choix: [
        { texte: 'La bobine est alimentée en permanence et peut chauffer', correct: true, explication: 'Oui : la plupart des bobines ne supportent pas d’être alimentées en continu.' },
        { texte: 'Aucun, la lampe reste juste allumée', explication: 'Le vrai risque concerne la bobine, alimentée sans arrêt : elle peut chauffer et être détruite.' },
        { texte: 'Le disjoncteur différentiel saute', explication: 'Ce n’est pas un défaut vers la terre. Le risque : la bobine alimentée en permanence chauffe.' },
      ],
    },
  ],
}

export default lecon
