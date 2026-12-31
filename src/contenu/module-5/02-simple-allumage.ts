import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm5-l2',
  titre: 'Le simple allumage',
  objectif: 'Câbler une lampe commandée par un interrupteur depuis un seul endroit, en coupant la phase.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Le **simple allumage** est le montage le plus courant : **un interrupteur** commande **une lampe** (ou plusieurs lampes ensemble) depuis **un seul endroit**. C’est l’éclairage typique d’une chambre ou d’un placard.' },
    { type: 'schema', id: 'simple-allumage', legende: 'La phase (rouge) va à l’interrupteur. Le « retour lampe » (orange) va de l’interrupteur à la lampe. Le neutre (bleu) va directement à la lampe, sans passer par l’interrupteur.' },
    { type: 'titre', texte: 'La règle d’or : l’interrupteur coupe la phase' },
    { type: 'texte', texte: 'L’interrupteur est placé sur la **phase**, jamais sur le neutre. Ainsi, quand il est éteint, la lampe n’est plus reliée à la phase.' },
    { type: 'exemple', titre: 'Changer une ampoule', texte: 'Vous éteignez et dévissez une ampoule. Si l’interrupteur coupait le neutre, la douille resterait reliée à la phase : en touchant le culot, vous pourriez être électrisé. C’est pour cela que l’interrupteur coupe la phase. (Et par prudence, pour toute intervention sur le luminaire lui-même, on coupe au tableau.)' },
    { type: 'titre', texte: 'Les fils, tronçon par tronçon' },
    { type: 'liste', items: [
      '**Du tableau à la boîte de dérivation** : phase, neutre, terre.',
      '**De la boîte à l’interrupteur** : la phase, et le retour lampe qui revient.',
      '**De la boîte à la lampe** : le retour lampe, le neutre, la terre.',
      'Le **retour lampe** est un fil de phase « commandé » : il peut être de n’importe quelle couleur sauf bleu et vert-jaune (souvent orange ou violet, pour le distinguer).',
    ] },
    { type: 'titre', texte: 'Les règles de base du circuit d’éclairage' },
    { type: 'liste', items: [
      'Câble en **1,5 mm²**, protégé par un disjoncteur de **16 A maximum** (le 10 A est courant).',
      '**8 points lumineux** au maximum par circuit.',
      'Dans les logements neufs, chaque point lumineux se termine par un **DCL** (dispositif de connexion pour luminaire) : une boîte avec une prise spéciale, sur laquelle on branche le luminaire sans outil.',
    ] },
    { type: 'aVerifier', texte: 'Ces règles (1,5 mm², 16 A max, 8 points, DCL) sont données de la même façon par plusieurs fabricants. Les cas particuliers et exceptions sont dans la NF C 15-100, que nous n’avons pas pu lire en entier.' },
  ],
  aRetenir: [
    'Simple allumage : un interrupteur, une commande depuis un seul endroit.',
    'L’interrupteur coupe la phase, jamais le neutre.',
    'Phase → interrupteur → retour lampe → lampe → neutre.',
    'Éclairage : 1,5 mm², 16 A max, 8 points lumineux max.',
  ],
  exercices: [
    {
      enonce: 'Un apprenti a câblé l’interrupteur sur le neutre. La lampe s’allume et s’éteint correctement. Où est le problème ?',
      etapes: [
        'La lampe fonctionne, car couper le neutre ouvre aussi la boucle.',
        'Mais interrupteur ouvert, la lampe reste reliée à la phase.',
        'La douille reste sous tension même lampe éteinte.',
        'Risque d’électrisation en changeant l’ampoule.',
      ],
      reponse: 'Le montage « marche » mais il est dangereux : la lampe reste sous tension une fois éteinte. Il faut placer l’interrupteur sur la phase.',
    },
    {
      enonce: 'Combien de conducteurs faut-il entre la boîte de dérivation et l’interrupteur ? Et entre la boîte et la lampe ?',
      etapes: [
        'Vers l’interrupteur : la phase y va, le retour lampe en revient → 2 conducteurs.',
        'Vers la lampe : le retour lampe, le neutre et la terre → 3 conducteurs.',
      ],
      reponse: '2 conducteurs vers l’interrupteur (phase et retour lampe). 3 vers la lampe (retour lampe, neutre, terre).',
    },
  ],
  quiz: [
    {
      id: 'm5-l2-q1',
      question: 'Quel conducteur l’interrupteur doit-il couper ?',
      choix: [
        { texte: 'La phase', correct: true, explication: 'Oui : ainsi la lampe n’est plus reliée à la phase quand elle est éteinte.' },
        { texte: 'Le neutre', explication: 'La lampe s’éteindrait, mais resterait reliée à la phase : dangereux en changeant l’ampoule. On coupe la phase.' },
        { texte: 'La terre', explication: 'On ne coupe jamais la terre : elle protège. L’interrupteur coupe la phase.' },
      ],
    },
    {
      id: 'm5-l2-q2',
      question: 'Comment appelle-t-on le fil qui va de l’interrupteur à la lampe ?',
      choix: [
        { texte: 'Le retour lampe', correct: true, explication: 'Oui : c’est la phase commandée par l’interrupteur.' },
        { texte: 'Le neutre', explication: 'Le neutre va directement à la lampe, sans passer par l’interrupteur. Le fil interrupteur-lampe est le retour lampe.' },
        { texte: 'La navette', explication: 'Les navettes relient deux va-et-vient entre eux. Ici, c’est le retour lampe.' },
      ],
    },
    {
      id: 'm5-l2-q3',
      question: 'Le neutre passe-t-il par l’interrupteur dans un simple allumage ?',
      choix: [
        { texte: 'Non, il va directement à la lampe', correct: true, explication: 'Oui : seule la phase passe par l’interrupteur.' },
        { texte: 'Oui, toujours', explication: 'Non : le neutre va directement à la lampe. L’interrupteur coupe la phase.' },
        { texte: 'Oui, avec la terre', explication: 'Ni le neutre ni la terre ne passent par l’interrupteur. Seule la phase.' },
      ],
    },
    {
      id: 'm5-l2-q4',
      question: 'Combien de points lumineux au maximum sur un circuit d’éclairage ?',
      choix: [
        { texte: '8', correct: true, explication: 'Oui : au-delà, on crée un second circuit d’éclairage.' },
        { texte: '12', explication: '12, c’est le nombre maximal de prises en 2,5 mm² / 20 A. Pour l’éclairage : 8 points.' },
        { texte: '3', explication: 'C’est trop peu : un circuit d’éclairage accepte jusqu’à 8 points lumineux.' },
      ],
    },
    {
      id: 'm5-l2-q5',
      question: 'Quelle section pour un circuit d’éclairage ?',
      choix: [
        { texte: '1,5 mm²', correct: true, explication: 'Oui : protégé par un disjoncteur de 16 A au maximum.' },
        { texte: '6 mm²', explication: '6 mm², c’est pour la plaque de cuisson. L’éclairage se câble en 1,5 mm².' },
        { texte: '0,75 mm²', explication: 'Trop fin pour un circuit fixe d’éclairage. La règle : 1,5 mm².' },
      ],
    },
    {
      id: 'm5-l2-q6',
      question: 'Combien de conducteurs entre la boîte de dérivation et l’interrupteur d’un simple allumage ?',
      choix: [
        { texte: '2 : la phase et le retour lampe', correct: true, explication: 'Oui : la phase va à l’interrupteur, le retour lampe en revient.' },
        { texte: '3 : phase, neutre et terre', explication: 'Le neutre ne passe pas par l’interrupteur. Il y a la phase et le retour lampe : 2 conducteurs.' },
        { texte: '1 : la phase', explication: 'Il faut aussi que le courant revienne de l’interrupteur vers la lampe : c’est le retour lampe. Donc 2.' },
      ],
    },
  ],
}

export default lecon
