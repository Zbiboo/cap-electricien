import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm3-l1',
  titre: 'Les fils et les câbles',
  objectif: 'Reconnaître un fil et un câble, connaître le code des couleurs et lire une désignation comme H07V-U.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Un **fil** (ou conducteur isolé) est une seule **âme** en cuivre entourée d’un isolant. Un **câble** regroupe plusieurs fils isolés dans une **gaine** commune, qui les protège.' },
    { type: 'liste', items: [
      '**Âme rigide** : un seul gros brin (ou quelques brins). Elle garde sa forme. On l’utilise pour les installations fixes, dans les murs.',
      '**Âme souple** : beaucoup de brins très fins. Elle se plie facilement. On l’utilise pour les cordons d’appareils, les rallonges, ou le câblage des tableaux.',
    ] },
    { type: 'exemple', titre: 'À la maison', texte: 'Le cordon d’un aspirateur est un câble souple : il se plie des milliers de fois sans casser. Dans les murs, derrière une prise, on trouve des fils rigides passés dans un tuyau en plastique (un conduit).' },
    { type: 'titre', texte: 'Le code des couleurs' },
    { type: 'schema', id: 'couleurs-fils', legende: 'Deux couleurs sont réservées : vert-et-jaune pour la terre, bleu pour le neutre. La phase peut être de n’importe quelle autre couleur (souvent marron, noir ou rouge).' },
    { type: 'liste', items: [
      '**Vert et jaune** : conducteur de **protection**, la **terre** (PE). Cette couleur ne sert jamais à autre chose.',
      '**Bleu** : le **neutre** (N).',
      '**Toutes les autres couleurs** : la **phase** (L), qui amène la tension. On utilise souvent le rouge, le marron ou le noir, et d’autres couleurs (orange, violet…) pour les fils qui relient deux interrupteurs (les « navettes », module 5).',
    ] },
    { type: 'attention', texte: 'Dans une installation ancienne, les couleurs ne respectent pas toujours ce code (autrefois, le neutre pouvait être d’une autre couleur). Une couleur n’est **jamais une preuve** : on vérifie toujours l’absence de tension avec un VAT.' },
    { type: 'titre', texte: 'Lire une désignation' },
    { type: 'texte', texte: 'Sur la gaine, un code est imprimé. Il décrit le fil ou le câble.' },
    { type: 'schema', id: 'designation-cable', legende: 'H07V-U : H = norme harmonisée européenne, 07 = tension assignée 450/750 V, V = isolant en PVC, U = âme rigide à un seul brin.' },
    { type: 'liste', items: [
      '**H07V-U** : fil rigide à un brin. **H07V-R** : fil rigide à plusieurs brins (pour les grosses sections). **H07V-K** : fil souple. Ces fils n’ont qu’un isolant : ils doivent être protégés dans un **conduit** ou une goulotte.',
      '**U-1000 R2V** : câble rigide prévu pour 1 000 V, avec sa propre gaine de protection. Plus robuste, il peut être posé dans plus de situations (en apparent sur un mur, ou enterré dans un fourreau).',
      '**H05VV-F** : câble souple pour cordons d’appareils et rallonges.',
    ] },
    { type: 'titre', texte: 'La section' },
    { type: 'texte', texte: 'La section de l’âme est écrite en mm² : 1,5 mm², 2,5 mm², 6 mm²… Plus un circuit transporte de courant, plus la section doit être grande (leçon sur la résistance). Les sections imposées pour chaque circuit seront vues au module 6.' },
    { type: 'aVerifier', texte: 'Pour la phase, la norme interdit seulement le bleu et le vert-jaune ; les sources ne s’accordent pas sur une couleur « préférée ». En triphasé, l’usage européen courant est marron, noir et gris. Le sens exact de chaque lettre de « U-1000 R2V » est défini par la norme NF C 32-321, que nous n’avons pas consultée.' },
  ],
  aRetenir: [
    'Fil = un conducteur isolé. Câble = plusieurs conducteurs dans une gaine.',
    'Vert-jaune = terre. Bleu = neutre. Autre couleur = phase.',
    'La couleur n’est jamais une preuve : on vérifie avec un VAT.',
    'H07V-U = fil rigide 450/750 V en PVC, à passer sous conduit. K = souple.',
  ],
  exercices: [
    {
      enonce: 'Décodez la désignation « H07V-K ».',
      etapes: [
        'H : norme harmonisée européenne.',
        '07 : tension assignée 450/750 V.',
        'V : isolant en PVC.',
        'K : âme souple.',
      ],
      reponse: 'Fil souple, isolant PVC, 450/750 V, à protéger dans un conduit ou une goulotte.',
    },
    {
      enonce: 'En ouvrant une boîte, vous trouvez trois fils : un vert-jaune, un bleu et un rouge. À quoi sert chacun ? Pouvez-vous en déduire que le bleu est sans danger ?',
      etapes: [
        'Vert-jaune : terre (protection).',
        'Bleu : neutre.',
        'Rouge : phase (elle amène la tension).',
        'Le neutre peut présenter une tension dangereuse en cas de défaut, et l’installation peut ne pas respecter le code des couleurs.',
      ],
      reponse: 'Terre, neutre, phase. Non : on ne touche aucun fil sans avoir consigné et vérifié l’absence de tension avec un VAT.',
    },
  ],
  quiz: [
    {
      id: 'm3-l1-q1',
      question: 'Quelle est la couleur du conducteur de terre ?',
      choix: [
        { texte: 'Vert et jaune', correct: true, explication: 'Oui : le vert-jaune est réservé à la terre (conducteur de protection PE).' },
        { texte: 'Bleu', explication: 'Le bleu est réservé au neutre. La terre est vert et jaune.' },
        { texte: 'Noir', explication: 'Le noir est souvent utilisé pour une phase. La terre est toujours vert et jaune.' },
      ],
    },
    {
      id: 'm3-l1-q2',
      question: 'Quelle couleur est réservée au neutre ?',
      choix: [
        { texte: 'Bleu', correct: true, explication: 'Oui : le bleu est réservé au neutre.' },
        { texte: 'Rouge', explication: 'Le rouge est une couleur de phase. Le neutre est bleu.' },
        { texte: 'Vert et jaune', explication: 'Le vert-jaune est réservé à la terre. Le neutre est bleu.' },
      ],
    },
    {
      id: 'm3-l1-q3',
      question: 'Que veut dire la lettre K dans « H07V-K » ?',
      choix: [
        { texte: 'Âme souple', correct: true, explication: 'Oui : K = souple. U = rigide à un brin, R = rigide à plusieurs brins.' },
        { texte: 'Âme rigide à un brin', explication: 'L’âme rigide à un brin, c’est U (H07V-U). K = souple.' },
        { texte: 'Kilovolt', explication: 'Ce n’est pas une unité : la tension est donnée par « 07 ». K = âme souple.' },
      ],
    },
    {
      id: 'm3-l1-q4',
      question: 'Un fil H07V-U peut-il être posé seul, directement sur un mur, sans protection ?',
      choix: [
        { texte: 'Non, il doit être dans un conduit ou une goulotte', correct: true, explication: 'Oui : il n’a qu’un isolant, sans gaine de protection.' },
        { texte: 'Oui, son isolant suffit', explication: 'Son isolant seul ne le protège pas des chocs. Il doit être dans un conduit ou une goulotte.' },
        { texte: 'Oui, s’il est vert et jaune', explication: 'La couleur n’y change rien : un fil H07V doit être protégé dans un conduit ou une goulotte.' },
      ],
    },
    {
      id: 'm3-l1-q5',
      question: 'Quelle est la différence entre un fil et un câble ?',
      choix: [
        { texte: 'Un câble regroupe plusieurs fils isolés dans une gaine commune', correct: true, explication: 'Oui : le fil est un conducteur isolé seul ; le câble en contient plusieurs sous une gaine.' },
        { texte: 'Le câble est toujours plus gros', explication: 'Ce n’est pas la taille qui compte : un câble a une gaine qui regroupe plusieurs conducteurs isolés.' },
        { texte: 'Aucune, ce sont deux noms pour la même chose', explication: 'En électricité, on distingue bien : fil = un conducteur isolé, câble = plusieurs dans une gaine.' },
      ],
    },
    {
      id: 'm3-l1-q6',
      question: 'Dans une vieille maison, un fil est bleu. Peut-on être sûr que c’est le neutre ?',
      choix: [
        { texte: 'Non : la couleur n’est jamais une preuve, on vérifie', correct: true, explication: 'Oui : les anciennes installations ne suivent pas toujours le code actuel, et des erreurs sont possibles.' },
        { texte: 'Oui, le bleu est toujours le neutre', explication: 'Le code le prévoit, mais une vieille installation ou une erreur de câblage peut le contredire. On vérifie toujours.' },
        { texte: 'Oui, et on peut donc le toucher', explication: 'Jamais : même un vrai neutre peut présenter une tension dangereuse en cas de défaut. Consignation et VAT d’abord.' },
      ],
    },
  ],
}

export default lecon
