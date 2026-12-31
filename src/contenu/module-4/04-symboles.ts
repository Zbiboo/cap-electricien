import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm4-l4',
  titre: 'Les symboles normalisés',
  objectif: 'Reconnaître les symboles les plus courants des schémas électriques.',
  duree: 15,
  blocs: [
    { type: 'texte', texte: 'Un schéma électrique est un dessin simplifié où chaque appareil est remplacé par un **symbole**. Ces symboles sont **normalisés** : ils sont les mêmes pour tous les électriciens, ce qui permet à n’importe qui de lire le schéma d’un autre.' },
    { type: 'exemple', titre: 'Comme les panneaux routiers', texte: 'Un panneau « stop » se comprend dans tous les pays sans lire un mot. Les symboles électriques, c’est pareil : un cercle barré d’une croix veut dire « lampe » pour tout électricien.' },
    { type: 'titre', texte: 'Les symboles déjà rencontrés' },
    { type: 'liste', items: [
      '**Trait** : un conducteur (un fil).',
      '**Grand trait + petit trait** : une pile ou un générateur de courant continu (le grand trait est le +).',
      '**Cercle barré d’une croix** : une lampe.',
      '**Rectangle** : une résistance.',
      '**Trait incliné** : un contact d’interrupteur (dessiné ouvert).',
      '**Cercle avec V, A ou Ω** : un appareil de mesure.',
    ] },
    { type: 'schema', id: 'symboles-normalises', legende: 'Six nouveaux symboles. Attention au point : deux fils qui se croisent ne sont reliés que s’il y a un point au croisement.' },
    { type: 'titre', texte: 'Les nouveaux symboles' },
    { type: 'liste', items: [
      '**Fusible** : un rectangle traversé par un trait. Il fond et coupe le circuit si le courant est trop fort.',
      '**Disjoncteur** : un contact avec une petite croix. Il coupe automatiquement en cas de problème, et on peut le réarmer (module 6).',
      '**Terre** : trois traits horizontaux de plus en plus courts.',
      '**Connexion** : un point noir au croisement de deux fils. **Sans point**, les fils se croisent sans être reliés.',
      '**Moteur** : un cercle avec la lettre M.',
      '**Va-et-vient** : un contact qui bascule entre deux positions (module 5).',
    ] },
    { type: 'texte', texte: 'Règle importante : sur un schéma, les contacts sont toujours dessinés **au repos**, c’est-à-dire quand personne n’appuie dessus et que l’installation est hors tension.' },
    { type: 'aVerifier', texte: 'Ces symboles suivent la norme internationale CEI 60617 (en France NF EN 60617), que nous n’avons pas consultée directement. Les dessins peuvent légèrement varier d’un document à l’autre, et de vieux schémas utilisent d’anciens symboles. À l’examen, référez-vous aux documents fournis et aux symboles utilisés par votre formateur.' },
  ],
  aRetenir: [
    'Les symboles sont normalisés : les mêmes pour tous.',
    'Point au croisement = fils reliés. Sans point = pas reliés.',
    'Fusible : rectangle traversé. Disjoncteur : contact avec une croix. Terre : trois traits décroissants. Moteur : M dans un cercle.',
    'Les contacts sont dessinés au repos.',
  ],
  exercices: [
    {
      enonce: 'Sur un schéma, deux fils se croisent. À un premier croisement il y a un point noir, à un second il n’y en a pas. Que signifie chaque cas ?',
      etapes: [
        'Le point noir représente une connexion.',
        'Premier croisement : les deux fils sont reliés électriquement.',
        'Second croisement, sans point : les fils passent l’un au-dessus de l’autre sans se toucher.',
      ],
      reponse: 'Avec point : reliés. Sans point : simple croisement, pas reliés.',
    },
    {
      enonce: 'Décrivez avec des mots le schéma suivant : une pile, puis un fusible, puis un interrupteur, puis un moteur, puis retour à la pile. Le moteur tourne-t-il sur le schéma ?',
      etapes: [
        'Tous les éléments sont à la suite : c’est un circuit série.',
        'Le fusible protège le circuit ; l’interrupteur commande le moteur.',
        'Sur un schéma, les contacts sont dessinés au repos : l’interrupteur est ouvert.',
        'Boucle ouverte = pas de courant.',
      ],
      reponse: 'Circuit série protégé par un fusible et commandé par un interrupteur. Sur le schéma (au repos), l’interrupteur est ouvert : le moteur ne tourne pas. Il tournera quand on fermera l’interrupteur.',
    },
  ],
  quiz: [
    {
      id: 'm4-l4-q1',
      question: 'Sur un schéma, deux fils se croisent sans point noir. Sont-ils reliés ?',
      choix: [
        { texte: 'Non', correct: true, explication: 'Oui : seul un point au croisement indique une connexion.' },
        { texte: 'Oui', explication: 'Sans point, il s’agit d’un simple croisement sur le dessin : les fils ne sont pas reliés.' },
        { texte: 'Ça dépend de leur couleur', explication: 'Un schéma n’indique pas de couleur ici : c’est le point qui compte. Sans point, pas reliés.' },
      ],
    },
    {
      id: 'm4-l4-q2',
      question: 'Quel symbole représente un moteur ?',
      choix: [
        { texte: 'Un cercle avec la lettre M', correct: true, explication: 'Oui : M comme moteur, dans un cercle.' },
        { texte: 'Un cercle barré d’une croix', explication: 'Le cercle barré d’une croix représente une lampe. Le moteur : M dans un cercle.' },
        { texte: 'Un rectangle', explication: 'Le rectangle représente une résistance. Le moteur : M dans un cercle.' },
      ],
    },
    {
      id: 'm4-l4-q3',
      question: 'Trois traits horizontaux de plus en plus courts représentent…',
      choix: [
        { texte: 'La terre', correct: true, explication: 'Oui : c’est le symbole de la prise de terre.' },
        { texte: 'Une pile', explication: 'La pile, c’est un grand trait et un petit trait. Trois traits décroissants : la terre.' },
        { texte: 'Un fusible', explication: 'Le fusible est un rectangle traversé par un trait. Trois traits décroissants : la terre.' },
      ],
    },
    {
      id: 'm4-l4-q4',
      question: 'Comment sont dessinés les contacts sur un schéma ?',
      choix: [
        { texte: 'Au repos (personne n’appuie, installation hors tension)', correct: true, explication: 'Oui : c’est une convention commune à tous les schémas.' },
        { texte: 'En position de fonctionnement', explication: 'Non : par convention, les contacts sont dessinés au repos.' },
        { texte: 'Toujours fermés', explication: 'Non : ils sont dessinés au repos. Un interrupteur au repos est ouvert.' },
      ],
    },
    {
      id: 'm4-l4-q5',
      question: 'Un rectangle traversé par un trait sur toute sa longueur représente…',
      choix: [
        { texte: 'Un fusible', correct: true, explication: 'Oui : le trait représente le fil fusible qui fond en cas de surintensité.' },
        { texte: 'Une résistance', explication: 'La résistance est un rectangle simple, sans trait qui le traverse. Avec le trait : un fusible.' },
        { texte: 'Un disjoncteur', explication: 'Le disjoncteur est un contact avec une petite croix. Le rectangle traversé est un fusible.' },
      ],
    },
    {
      id: 'm4-l4-q6',
      question: 'Pourquoi les symboles sont-ils normalisés ?',
      choix: [
        { texte: 'Pour que tous les électriciens lisent les schémas de la même façon', correct: true, explication: 'Oui : un schéma se comprend sans que son auteur soit là.' },
        { texte: 'Pour que les schémas soient plus jolis', explication: 'Le but est la compréhension : tout le monde lit les mêmes symboles de la même façon.' },
        { texte: 'Pour que seuls les ingénieurs puissent les lire', explication: 'Au contraire : grâce aux normes, tout électricien formé peut lire n’importe quel schéma.' },
      ],
    },
  ],
}

export default lecon
