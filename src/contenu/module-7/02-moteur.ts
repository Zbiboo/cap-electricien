import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm7-l2',
  titre: 'Le moteur asynchrone',
  objectif: 'Lire la plaque signalétique d’un moteur triphasé, choisir le couplage étoile ou triangle et savoir inverser son sens de rotation.',
  duree: 30,
  blocs: [
    { type: 'texte', texte: 'Le **moteur asynchrone triphasé** est le moteur le plus répandu dans l’industrie : pompes, ventilateurs, tapis roulants, machines-outils. Il est simple et solide. Ses trois **enroulements** (des bobines de fil de cuivre dans la partie fixe, le **stator**) créent un champ magnétique qui **tourne**, et entraîne la partie mobile, le **rotor**.' },
    { type: 'exemple', titre: 'Le chien et la balle', texte: 'Le champ magnétique tournant, c’est comme une balle qu’on fait tourner autour d’un chien : le chien (le rotor) court derrière, sans jamais tout à fait la rattraper. C’est pour cela qu’on dit « asynchrone » : le rotor tourne un peu moins vite que le champ (par exemple 1 450 tr/min au lieu de 1 500).' },
    { type: 'titre', texte: 'La plaque signalétique' },
    { type: 'texte', texte: 'Chaque moteur porte une **plaque signalétique**, sa carte d’identité. On y lit notamment :' },
    { type: 'liste', items: [
      '**La puissance utile** (en kW) : la puissance mécanique donnée sur l’arbre.',
      '**Les tensions**, par exemple **230 V Δ / 400 V Y** : le moteur se couple en triangle (Δ) sur un réseau 230 V entre phases, en étoile (Y) sur un réseau 400 V.',
      '**Les courants** correspondants, par exemple 10,4 A / 6 A. Ils servent à régler la protection.',
      '**La vitesse** (en tr/min) et le **cos φ**.',
    ] },
    { type: 'titre', texte: 'Le couplage sur la plaque à bornes' },
    { type: 'texte', texte: 'Les 6 extrémités des 3 enroulements arrivent sur la **plaque à bornes** : U1, V1, W1 en haut, W2, U2, V2 en bas. Les trois phases du réseau arrivent toujours sur U1, V1, W1. On choisit le couplage avec des **barrettes** métalliques :' },
    { type: 'schema', id: 'couplage-moteur', legende: 'Étoile : une barrette relie les trois bornes du bas. Triangle : trois barrettes verticales relient chaque borne du haut à celle du dessous.' },
    { type: 'liste', items: [
      '**Étoile (Y)** : chaque enroulement reçoit la tension simple (230 V sur un réseau 400 V).',
      '**Triangle (Δ)** : chaque enroulement reçoit la tension entre phases.',
      '**Règle** : chaque enroulement doit recevoir la plus petite tension écrite sur la plaque. Un moteur 230/400 V sur un réseau 400 V se couple **en étoile**.',
    ] },
    { type: 'titre', texte: 'Inverser le sens de rotation' },
    { type: 'texte', texte: 'Pour faire tourner le moteur dans l’autre sens, on **inverse deux phases** (par exemple L1 et L2) à l’arrivée. Dans une installation, ce sont deux contacteurs qui s’en chargent (montage « inverseur de sens de marche »).' },
    { type: 'attention', texte: 'Un moteur 230/400 V couplé en triangle sur un réseau 400 V reçoit trop de tension : ses enroulements chauffent et grillent. On vérifie toujours la plaque signalétique avant de placer les barrettes, et on travaille hors tension.' },
    { type: 'aVerifier', texte: 'Les valeurs de la plaque (courants, vitesse, cos φ) sont des exemples : chaque moteur a les siennes. Le démarrage étoile-triangle (démarrer en étoile puis passer en triangle pour limiter le courant de démarrage) concerne des moteurs prévus pour le triangle sur le réseau utilisé (par exemple 400/690 V) ; il n’est pas détaillé ici.' },
  ],
  aRetenir: [
    'Moteur asynchrone : stator (3 enroulements) + rotor ; le rotor tourne un peu moins vite que le champ.',
    'Plaque signalétique : puissance, tensions (ex. 230 Δ / 400 Y), courants, vitesse, cos φ.',
    'Les phases arrivent sur U1, V1, W1. Étoile = 1 barrette en bas ; triangle = 3 barrettes verticales.',
    'Moteur 230/400 V sur réseau 400 V → étoile.',
    'Inverser le sens : permuter deux phases.',
  ],
  exercices: [
    {
      enonce: 'Plaque d’un moteur : 400 V Δ / 690 V Y. Le réseau de l’atelier est en 230/400 V. Quel couplage ?',
      etapes: [
        'Réseau 230/400 V : la tension entre phases est 400 V.',
        'La plaque indique 400 V en triangle (Δ).',
        'Chaque enroulement supporte donc 400 V : on peut le brancher directement entre deux phases, en triangle.',
      ],
      reponse: 'Couplage triangle (3 barrettes verticales).',
    },
    {
      enonce: 'Un tapis roulant tourne dans le mauvais sens après le remplacement de son moteur. Que faire ?',
      etapes: [
        'Consigner l’installation (couper, condamner, vérifier l’absence de tension).',
        'Inverser deux des trois phases à l’arrivée du moteur (par exemple les fils arrivant sur U1 et V1).',
        'Ne pas toucher au neutre ni à la terre, ni aux barrettes de couplage.',
        'Remettre sous tension et vérifier le sens de rotation.',
      ],
      reponse: 'Hors tension, permuter deux phases à l’arrivée, puis essayer.',
    },
  ],
  quiz: [
    {
      id: 'm7-l2-q1',
      question: 'Sur un réseau 400 V entre phases, comment coupler un moteur 230 V Δ / 400 V Y ?',
      choix: [
        { texte: 'En étoile', correct: true, explication: 'Oui : chaque enroulement reçoit alors 230 V, sa tension prévue.' },
        { texte: 'En triangle', explication: 'Non : en triangle, chaque enroulement recevrait 400 V au lieu de 230 V. Il grillerait.' },
        { texte: 'Peu importe', explication: 'Le couplage compte : un mauvais choix détruit les enroulements.' },
      ],
    },
    {
      id: 'm7-l2-q2',
      question: 'Sur quelles bornes arrivent les trois phases ?',
      choix: [
        { texte: 'U1, V1, W1', correct: true, explication: 'Oui : les barrettes se placent ensuite selon le couplage.' },
        { texte: 'W2, U2, V2', explication: 'Ce sont les bornes du bas, reliées par les barrettes.' },
        { texte: 'U1, U2 et la terre', explication: 'Non : la terre se raccorde sur la borne de masse du moteur, et les phases sur U1, V1, W1.' },
      ],
    },
    {
      id: 'm7-l2-q3',
      question: 'Comment inverser le sens de rotation d’un moteur triphasé ?',
      choix: [
        { texte: 'Permuter deux phases', correct: true, explication: 'Oui : le champ magnétique tourne alors dans l’autre sens.' },
        { texte: 'Permuter les trois phases', explication: 'Permuter les trois en rond ne change pas le sens. Il faut en permuter deux.' },
        { texte: 'Inverser phase et neutre', explication: 'Un moteur triphasé n’utilise pas forcément le neutre. On permute deux phases.' },
      ],
    },
    {
      id: 'm7-l2-q4',
      question: 'Que veut dire « asynchrone » ?',
      choix: [
        { texte: 'Le rotor tourne un peu moins vite que le champ magnétique', correct: true, explication: 'Oui : par exemple 1 450 tr/min pour un champ à 1 500 tr/min.' },
        { texte: 'Le moteur ne marche qu’en courant continu', explication: 'Non : il fonctionne en courant alternatif triphasé.' },
        { texte: 'Le moteur n’a pas de rotor', explication: 'Il a bien un rotor, qui « court derrière » le champ tournant.' },
      ],
    },
    {
      id: 'm7-l2-q5',
      question: 'Dans un couplage étoile, comment sont placées les barrettes ?',
      choix: [
        { texte: 'Une barrette relie les trois bornes du bas', correct: true, explication: 'Oui : W2, U2, V2 sont reliées ensemble.' },
        { texte: 'Trois barrettes verticales', explication: 'Ça, c’est le couplage triangle.' },
        { texte: 'Pas de barrette', explication: 'Il faut des barrettes, sinon les enroulements ne sont pas reliés.' },
      ],
    },
    {
      id: 'm7-l2-q6',
      question: 'À quoi sert le courant indiqué sur la plaque signalétique ?',
      choix: [
        { texte: 'À régler la protection du moteur (relais thermique)', correct: true, explication: 'Oui : on règle le relais thermique sur le courant nominal correspondant au couplage.' },
        { texte: 'À choisir la couleur des fils', explication: 'Non : il sert à choisir et régler les protections et les câbles.' },
        { texte: 'À rien, c’est indicatif', explication: 'Il est très utile : c’est la base du réglage du relais thermique.' },
      ],
    },
  ],
}

export default lecon
