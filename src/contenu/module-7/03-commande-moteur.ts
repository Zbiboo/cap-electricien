import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm7-l3',
  titre: 'Commander un moteur',
  objectif: 'Comprendre le rôle du contacteur et du relais thermique, et lire un schéma marche-arrêt avec auto-maintien.',
  duree: 30,
  blocs: [
    { type: 'texte', texte: 'On ne commande pas un moteur avec un simple interrupteur : le courant est trop fort et on veut le piloter à distance, avec des boutons. On sépare donc deux parties, comme pour le télérupteur (module 5) :' },
    { type: 'liste', items: [
      '**Le circuit de puissance** : il amène les trois phases au moteur, à travers un **disjoncteur moteur** ou des fusibles, les **contacts de puissance du contacteur**, puis le **relais thermique**.',
      '**Le circuit de commande** : boutons, bobine du contacteur, voyants. Il fonctionne souvent sous une tension plus faible (par exemple 24 V ou 230 V).',
    ] },
    { type: 'exemple', titre: 'Le chauffeur et le camion', texte: 'Le chauffeur (circuit de commande) appuie sur des pédales légères. Le moteur du camion (circuit de puissance) développe une énorme force. Le contacteur fait le lien : un petit courant dans sa bobine ferme de gros contacts.' },
    { type: 'titre', texte: 'Les appareils' },
    { type: 'liste', items: [
      '**Le contacteur (KM)** : un interrupteur commandé par une **bobine**. Bobine alimentée : ses contacts se ferment. Bobine plus alimentée : ils s’ouvrent. Il possède des contacts de puissance (pour le moteur) et des petits contacts auxiliaires (pour la commande).',
      '**Le relais thermique (F)** : il surveille le courant du moteur. Si le moteur force trop longtemps (surcharge), il ouvre un contact dans le circuit de commande, ce qui coupe le contacteur. On le règle sur le **courant nominal** de la plaque signalétique.',
      '**Les boutons** : **S1 Marche** (ouvert au repos, souvent vert) et **S0 Arrêt** (fermé au repos, souvent rouge).',
    ] },
    { type: 'schema', id: 'marche-arret', legende: 'Schéma de commande : un appui sur S1 alimente la bobine KM1. Le contact KM1, en parallèle sur S1, se ferme et maintient la bobine alimentée quand on relâche S1 : c’est l’auto-maintien. S0 ou le relais thermique F coupent tout.' },
    { type: 'titre', texte: 'L’auto-maintien, étape par étape' },
    { type: 'liste', items: [
      '**Appui sur S1** : le courant passe par F, S0, S1, et arrive à la bobine KM1. Le contacteur se ferme, le moteur démarre.',
      'Le contact auxiliaire **KM1 (13-14)**, branché en parallèle sur S1, se ferme lui aussi.',
      '**On relâche S1** : le courant passe maintenant par le contact KM1. La bobine reste alimentée : le moteur continue de tourner.',
      '**Appui sur S0** (ou déclenchement de F) : le circuit est ouvert, la bobine n’est plus alimentée, le contacteur s’ouvre, le contact KM1 aussi. Le moteur s’arrête et **ne redémarre pas** tout seul.',
    ] },
    { type: 'texte', texte: 'Ce dernier point est important pour la sécurité : après une coupure de courant, la machine ne redémarre pas toute seule, il faut rappuyer sur Marche.' },
    { type: 'attention', texte: 'Les boutons d’arrêt sont « fermés au repos » exprès : si un fil se coupe, la machine s’arrête au lieu de devenir impossible à arrêter. Un arrêt d’urgence se câble de la même façon.' },
    { type: 'aVerifier', texte: 'Les repères 13-14 (contact auxiliaire ouvert au repos) et 95-96 (contact du relais thermique fermé au repos) sont ceux qu’on trouve sur la plupart des appareils du marché. Les couleurs des boutons (vert pour la marche, rouge pour l’arrêt) sont l’usage courant ; les règles exactes figurent dans les normes des machines, que nous n’avons pas lues.' },
  ],
  aRetenir: [
    'Circuit de puissance (moteur) et circuit de commande (boutons, bobine) sont séparés.',
    'Contacteur KM : bobine alimentée → contacts fermés.',
    'Relais thermique F : protège le moteur contre la surcharge ; réglé sur le courant de la plaque.',
    'Auto-maintien : contact KM1 en parallèle sur le bouton Marche.',
    'Arrêt = contact fermé au repos ; après coupure, pas de redémarrage automatique.',
  ],
  exercices: [
    {
      enonce: 'Le moteur démarre quand on appuie sur Marche, mais s’arrête dès qu’on relâche le bouton. Quelle est la cause probable ?',
      etapes: [
        'Tant qu’on appuie, S1 alimente la bobine : la partie Marche fonctionne.',
        'Quand on relâche, c’est le contact d’auto-maintien KM1 qui doit prendre le relais.',
        'S’il ne le fait pas : contact KM1 non câblé, mal câblé (sur un contact fermé au repos par exemple), ou défectueux.',
        'Vérification : consigner, puis contrôler le câblage du contact 13-14 et sa continuité à l’ohmmètre en actionnant le contacteur à la main si l’appareil le permet.',
      ],
      reponse: 'L’auto-maintien ne fonctionne pas : contact KM1 (13-14) absent, mal câblé ou défectueux.',
    },
    {
      enonce: 'Plaque du moteur : 230 V Δ / 400 V Y, 10,4 A / 6 A. Le moteur est couplé en étoile sur un réseau 400 V. Sur quelle valeur régler le relais thermique ?',
      etapes: [
        'En étoile sur 400 V, le courant nominal est celui indiqué sous 400 V Y.',
        'La plaque donne 6 A pour ce couplage.',
        'On règle donc le relais thermique sur 6 A.',
      ],
      reponse: 'Sur 6 A.',
    },
  ],
  quiz: [
    {
      id: 'm7-l3-q1',
      question: 'Que se passe-t-il quand on alimente la bobine d’un contacteur ?',
      choix: [
        { texte: 'Ses contacts changent d’état (ouverts → fermés)', correct: true, explication: 'Oui : un petit courant dans la bobine ferme de gros contacts.' },
        { texte: 'Le moteur s’arrête', explication: 'C’est l’inverse : contacteur alimenté, le moteur tourne.' },
        { texte: 'La bobine fond', explication: 'Non : la bobine est faite pour rester alimentée tant que le moteur tourne.' },
      ],
    },
    {
      id: 'm7-l3-q2',
      question: 'Quel est le rôle du relais thermique ?',
      choix: [
        { texte: 'Protéger le moteur contre la surcharge', correct: true, explication: 'Oui : si le moteur force trop longtemps, il fait couper le contacteur.' },
        { texte: 'Protéger les personnes contre les fuites', explication: 'Ça, c’est le rôle du différentiel.' },
        { texte: 'Démarrer le moteur', explication: 'Non : le démarrage, c’est le bouton Marche et le contacteur.' },
      ],
    },
    {
      id: 'm7-l3-q3',
      question: 'Où est branché le contact d’auto-maintien ?',
      choix: [
        { texte: 'En parallèle sur le bouton Marche', correct: true, explication: 'Oui : il prend le relais quand on relâche le bouton.' },
        { texte: 'En série avec le bouton Arrêt', explication: 'Non : en série, il ne pourrait pas maintenir la bobine quand S1 est relâché.' },
        { texte: 'Directement sur le moteur', explication: 'Le contact d’auto-maintien fait partie du circuit de commande, pas de la puissance.' },
      ],
    },
    {
      id: 'm7-l3-q4',
      question: 'Pourquoi le bouton Arrêt est-il « fermé au repos » ?',
      choix: [
        { texte: 'Si un fil se coupe, la machine s’arrête', correct: true, explication: 'Oui : c’est une sécurité, la panne provoque l’arrêt.' },
        { texte: 'Pour économiser de l’énergie', explication: 'Non : c’est un choix de sécurité.' },
        { texte: 'Pour que le moteur redémarre seul', explication: 'Au contraire : on évite tout démarrage non voulu.' },
      ],
    },
    {
      id: 'm7-l3-q5',
      question: 'Après une coupure de courant, le moteur avec auto-maintien…',
      choix: [
        { texte: 'Ne redémarre pas tout seul', correct: true, explication: 'Oui : le contact KM1 s’est ouvert, il faut rappuyer sur Marche.' },
        { texte: 'Redémarre automatiquement', explication: 'Non : c’est justement l’intérêt de l’auto-maintien pour la sécurité.' },
        { texte: 'Tourne dans l’autre sens', explication: 'Non : le sens dépend de l’ordre des phases, pas de la coupure.' },
      ],
    },
    {
      id: 'm7-l3-q6',
      question: 'Quels sont les deux circuits d’une commande de moteur ?',
      choix: [
        { texte: 'Le circuit de puissance et le circuit de commande', correct: true, explication: 'Oui : la puissance alimente le moteur, la commande pilote le contacteur.' },
        { texte: 'Le circuit de terre et le circuit de neutre', explication: 'Non : ce sont des conducteurs, pas les deux parties d’une commande.' },
        { texte: 'Le circuit d’éclairage et celui des prises', explication: 'Ce sont des circuits du logement, pas d’une commande de moteur.' },
      ],
    },
  ],
}

export default lecon
