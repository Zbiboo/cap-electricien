import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm5-l3',
  titre: 'Le va-et-vient',
  objectif: 'Comprendre et câbler un va-et-vient : une lampe commandée depuis deux endroits.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Le **va-et-vient** permet d’allumer et d’éteindre **la même lampe depuis deux endroits**. Il utilise deux interrupteurs spéciaux, appelés eux aussi « va-et-vient » (ou **inverseurs**).' },
    { type: 'exemple', titre: 'L’escalier et le couloir', texte: 'Vous allumez en bas de l’escalier, vous montez, et vous éteignez en haut. Ou dans une chambre : vous allumez à la porte et éteignez depuis le lit. Chaque appui change l’état de la lampe, quel que soit l’interrupteur.' },
    { type: 'titre', texte: 'L’interrupteur va-et-vient' },
    { type: 'texte', texte: 'Il a **trois bornes** : une borne **commune** (souvent marquée C ou L) et deux bornes de sortie (1 et 2). Selon sa position, il relie la borne commune soit à la sortie 1, soit à la sortie 2. Il ne coupe jamais tout : il **aiguille** le courant, comme un aiguillage de train.' },
    { type: 'schema', id: 'va-et-vient', legende: 'La phase arrive sur la borne commune du premier va-et-vient. Deux navettes (violet) relient les sorties 1 et 2 des deux va-et-vient. La borne commune du second va vers la lampe (retour lampe). Ici, les deux sont sur la navette 1 : le courant passe, la lampe est allumée.' },
    { type: 'titre', texte: 'Le câblage' },
    { type: 'liste', items: [
      'La **phase** arrive sur la borne **commune** du va-et-vient 1.',
      'Deux **navettes** relient les sorties 1 et 2 du va-et-vient 1 aux sorties 1 et 2 du va-et-vient 2.',
      'La borne **commune** du va-et-vient 2 part vers la lampe : c’est le **retour lampe**.',
      'Le **neutre** va directement à la lampe.',
    ] },
    { type: 'titre', texte: 'Le tableau de fonctionnement' },
    { type: 'liste', items: [
      'Va-et-vient 1 sur 1, va-et-vient 2 sur 1 : le courant passe par la navette 1 → **allumée**.',
      'Va-et-vient 1 sur 2, va-et-vient 2 sur 2 : le courant passe par la navette 2 → **allumée**.',
      'Va-et-vient 1 sur 1, va-et-vient 2 sur 2 : aucun chemin complet → **éteinte**.',
      'Va-et-vient 1 sur 2, va-et-vient 2 sur 1 : aucun chemin complet → **éteinte**.',
    ] },
    { type: 'texte', texte: 'Pour trois points de commande ou plus, on préfère un **télérupteur** (leçon suivante). Un interrupteur va-et-vient peut aussi servir de simple interrupteur : on n’utilise alors que la borne commune et une sortie.' },
  ],
  aRetenir: [
    'Va-et-vient : une lampe commandée de deux endroits.',
    'Chaque va-et-vient a 3 bornes : commune, 1 et 2.',
    'Phase → commune du 1er ; 2 navettes entre les deux ; commune du 2e → lampe ; neutre direct à la lampe.',
    'Lampe allumée quand les deux sont sur la même navette.',
  ],
  exercices: [
    {
      enonce: 'Combien de conducteurs faut-il entre les deux interrupteurs va-et-vient ? Et entre le second va-et-vient et la lampe (terre comprise) ?',
      etapes: [
        'Entre les deux va-et-vient : les deux navettes → 2 conducteurs.',
        'Du second va-et-vient vers la lampe : le retour lampe part de sa borne commune.',
        'La lampe reçoit en plus le neutre et la terre, qui viennent de la boîte de dérivation.',
      ],
      reponse: '2 navettes entre les va-et-vient. La lampe reçoit le retour lampe, le neutre et la terre.',
    },
    {
      enonce: 'La lampe est allumée. Quelqu’un appuie sur le va-et-vient 1, puis un autre sur le va-et-vient 2. Dans quel état est la lampe à la fin ?',
      etapes: [
        'Chaque appui sur l’un des deux va-et-vient change l’état de la lampe.',
        'Allumée → appui sur le 1 → éteinte.',
        'Éteinte → appui sur le 2 → allumée.',
      ],
      reponse: 'La lampe est de nouveau allumée.',
    },
  ],
  quiz: [
    {
      id: 'm5-l3-q1',
      question: 'Combien de bornes a un interrupteur va-et-vient ?',
      choix: [
        { texte: '3 : une commune et deux sorties', correct: true, explication: 'Oui : il relie la commune soit à la sortie 1, soit à la sortie 2.' },
        { texte: '2', explication: 'Deux bornes, c’est un simple interrupteur. Le va-et-vient en a 3 : commune, 1 et 2.' },
        { texte: '4', explication: 'Quatre bornes, c’est le cas d’un permutateur (pour un 3e point de commande). Le va-et-vient en a 3.' },
      ],
    },
    {
      id: 'm5-l3-q2',
      question: 'Comment s’appellent les fils qui relient les deux va-et-vient ?',
      choix: [
        { texte: 'Les navettes', correct: true, explication: 'Oui : deux navettes relient les sorties 1 et 2 des deux interrupteurs.' },
        { texte: 'Les retours lampe', explication: 'Le retour lampe va du second va-et-vient à la lampe. Entre les deux interrupteurs : les navettes.' },
        { texte: 'Les neutres', explication: 'Le neutre ne passe jamais par les interrupteurs. Ce sont les navettes.' },
      ],
    },
    {
      id: 'm5-l3-q3',
      question: 'Où arrive la phase dans un montage va-et-vient ?',
      choix: [
        { texte: 'Sur la borne commune du premier va-et-vient', correct: true, explication: 'Oui : elle est ensuite aiguillée vers l’une des deux navettes.' },
        { texte: 'Directement sur la lampe', explication: 'C’est le neutre qui va directement à la lampe. La phase arrive sur la commune du premier va-et-vient.' },
        { texte: 'Sur une navette', explication: 'Les navettes relient les sorties des deux interrupteurs. La phase arrive sur la borne commune du premier.' },
      ],
    },
    {
      id: 'm5-l3-q4',
      question: 'Les deux va-et-vient sont sur la même navette. La lampe est…',
      choix: [
        { texte: 'Allumée', correct: true, explication: 'Oui : le courant trouve un chemin complet par cette navette.' },
        { texte: 'Éteinte', explication: 'Sur la même navette, le chemin est complet : la lampe est allumée.' },
        { texte: 'Ça dépend de la navette', explication: 'Que ce soit la navette 1 ou la 2, si les deux sont dessus, le chemin est complet : allumée.' },
      ],
    },
    {
      id: 'm5-l3-q5',
      question: 'Combien de conducteurs entre les deux interrupteurs va-et-vient ?',
      choix: [
        { texte: '2 (les navettes)', correct: true, explication: 'Oui : les deux navettes suffisent entre les deux interrupteurs.' },
        { texte: '3 (phase, neutre, terre)', explication: 'Le neutre et la terre ne passent pas entre les interrupteurs. Il y a seulement les 2 navettes.' },
        { texte: '1', explication: 'Avec un seul fil, on ne pourrait pas aiguiller le courant. Il faut 2 navettes.' },
      ],
    },
    {
      id: 'm5-l3-q6',
      question: 'On veut commander une lampe depuis 4 endroits. Quelle solution est la plus simple ?',
      choix: [
        { texte: 'Un télérupteur avec 4 boutons-poussoirs', correct: true, explication: 'Oui : on ajoute autant de poussoirs qu’on veut, en parallèle.' },
        { texte: 'Quatre va-et-vient', explication: 'Un va-et-vient ne fonctionne qu’à deux points. Pour 4 points, le télérupteur est la solution la plus simple.' },
        { texte: 'Quatre simples allumages', explication: 'Des simples allumages ne permettent pas d’allumer d’un endroit et d’éteindre d’un autre. Il faut un télérupteur.' },
      ],
    },
  ],
}

export default lecon
