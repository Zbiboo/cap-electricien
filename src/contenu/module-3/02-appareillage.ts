import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm3-l2',
  titre: 'L’appareillage : interrupteurs, prises, boîtes',
  objectif: 'Reconnaître les principaux appareils d’une installation, leurs symboles, et comprendre les indices IP.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'L’**appareillage**, ce sont les appareils qu’on installe pour **commander** (allumer, éteindre), **raccorder** (brancher un appareil) et **relier** les fils entre eux. On les reconnaît sur les plans grâce à des **symboles** normalisés.' },
    { type: 'schema', id: 'symboles-appareillage', legende: 'Quelques symboles à connaître. L’interrupteur reste dans la position où on le met. Le bouton-poussoir ne fait contact que pendant qu’on appuie (le pointillé représente l’appui).' },
    { type: 'titre', texte: 'Pour commander' },
    { type: 'liste', items: [
      '**Interrupteur simple allumage** : allume ou éteint un éclairage depuis un seul endroit.',
      '**Va-et-vient** : permet de commander la même lampe depuis **deux** endroits (en haut et en bas d’un escalier).',
      '**Bouton-poussoir** : fait contact seulement pendant l’appui. Il commande par exemple une sonnette, ou un **télérupteur** (un appareil qui allume ou éteint à chaque impulsion).',
    ] },
    { type: 'exemple', titre: 'Escalier et couloir', texte: 'Dans un escalier, vous allumez en bas et éteignez en haut : ce sont deux va-et-vient. Dans un long couloir avec trois boutons ou plus, on utilise souvent des boutons-poussoirs et un télérupteur. Ces montages sont détaillés au module 5.' },
    { type: 'titre', texte: 'Pour raccorder : les prises' },
    { type: 'liste', items: [
      '**Prise 2P+T 16 A** : la prise ordinaire. 2P = deux pôles (phase et neutre), T = la broche de terre.',
      '**Prise spécialisée 32 A** : pour la plaque de cuisson, sur un circuit à part.',
      'Les prises des logements ont des **obturateurs** (ou « éclipses ») : des volets qui ferment les trous et empêchent d’y enfoncer un objet.',
    ] },
    { type: 'titre', texte: 'Pour relier les fils' },
    { type: 'liste', items: [
      '**Boîte d’encastrement** : boîte ronde noyée dans le mur, qui reçoit un interrupteur ou une prise. Le diamètre courant est de 67 mm.',
      '**Boîte de dérivation** (ou de connexion) : on y relie les fils entre eux. Les connexions doivent rester **accessibles** : on ne les noie jamais dans le plâtre.',
      '**Bornes de connexion** : bornes automatiques ou à levier (on enfonce le fil dénudé), ou dominos à vis. Sur un fil souple serré par une vis, on sertit d’abord un **embout de câblage**.',
    ] },
    { type: 'titre', texte: 'Les indices IP et IK' },
    { type: 'texte', texte: 'L’indice **IP** dit comment un appareil est protégé. Il a deux chiffres : le **premier** contre les **corps solides** (doigts, poussières), de 0 à 6 ; le **second** contre l’**eau**, de 0 à 8. Plus le chiffre est grand, meilleure est la protection. Exemple : **IP44** = protégé contre les petits objets (plus de 1 mm) et contre les projections d’eau. Un **X** remplace un chiffre non précisé (IP2X).' },
    { type: 'texte', texte: 'L’indice **IK** indique la résistance aux **chocs**, de IK00 à IK10.' },
    { type: 'aVerifier', texte: 'Les indices IP minimaux à respecter (salle de bains, extérieur) et le nombre de prises par circuit sont fixés par la NF C 15-100 (partie logement). Ils seront vus au module 6, avec leurs sources.' },
  ],
  aRetenir: [
    'Interrupteur : reste en position. Bouton-poussoir : contact seulement pendant l’appui.',
    'Va-et-vient : une lampe commandée de deux endroits.',
    'Prise 2P+T 16 A : phase, neutre et terre. Plaque de cuisson : prise 32 A sur son propre circuit.',
    'Les connexions restent accessibles, dans des boîtes.',
    'IP : 1er chiffre = solides, 2e chiffre = eau.',
  ],
  exercices: [
    {
      enonce: 'Que signifie l’indice IP55 ? Et IP20 ?',
      etapes: [
        'Le 1er chiffre concerne les solides, le 2e l’eau.',
        'IP55 : 5 = protégé contre la poussière (en quantité gênante) ; 5 = protégé contre les jets d’eau.',
        'IP20 : 2 = un doigt ne peut pas toucher les parties dangereuses ; 0 = aucune protection contre l’eau.',
      ],
      reponse: 'IP55 : appareil pour l’extérieur ou un local humide. IP20 : appareil pour un endroit sec seulement.',
    },
    {
      enonce: 'On veut commander la lumière d’une chambre depuis la porte seulement. Puis celle d’un escalier, depuis le bas et depuis le haut. Quel appareil choisir dans chaque cas ?',
      etapes: [
        'Chambre : un seul point de commande → interrupteur simple allumage.',
        'Escalier : deux points de commande pour la même lampe → deux va-et-vient.',
      ],
      reponse: 'Chambre : simple allumage. Escalier : deux interrupteurs va-et-vient.',
    },
  ],
  quiz: [
    {
      id: 'm3-l2-q1',
      question: 'Quelle est la différence entre un interrupteur et un bouton-poussoir ?',
      choix: [
        { texte: 'Le bouton-poussoir ne fait contact que pendant l’appui', correct: true, explication: 'Oui : relâché, il revient au repos. L’interrupteur, lui, reste dans la position choisie.' },
        { texte: 'Le bouton-poussoir est plus puissant', explication: 'Ce n’est pas une question de puissance : le bouton-poussoir donne une impulsion, il ne reste pas enclenché.' },
        { texte: 'Aucune, c’est le même appareil', explication: 'Ils sont différents : l’interrupteur reste en position, le poussoir revient au repos dès qu’on le relâche.' },
      ],
    },
    {
      id: 'm3-l2-q2',
      question: 'Que veut dire « 2P+T » sur une prise ?',
      choix: [
        { texte: 'Deux pôles (phase et neutre) plus la terre', correct: true, explication: 'Oui : deux trous pour la phase et le neutre, et la broche de terre.' },
        { texte: 'Deux prises et un transformateur', explication: 'P veut dire « pôle », T « terre ». 2P+T = phase, neutre et terre.' },
        { texte: 'Deux phases et un neutre', explication: 'Une prise ordinaire n’a qu’une phase. 2P = phase et neutre, T = terre.' },
      ],
    },
    {
      id: 'm3-l2-q3',
      question: 'Que protège le 2e chiffre de l’indice IP ?',
      choix: [
        { texte: 'La protection contre l’eau', correct: true, explication: 'Oui : le 2e chiffre (de 0 à 8) concerne l’eau.' },
        { texte: 'La protection contre les chocs', explication: 'Les chocs sont indiqués par l’indice IK. Le 2e chiffre de l’IP concerne l’eau.' },
        { texte: 'La protection contre les poussières', explication: 'Les solides et poussières, c’est le 1er chiffre. Le 2e concerne l’eau.' },
      ],
    },
    {
      id: 'm3-l2-q4',
      question: 'On veut commander une lampe depuis deux endroits. Quel montage ?',
      choix: [
        { texte: 'Un va-et-vient', correct: true, explication: 'Oui : deux interrupteurs va-et-vient commandent la même lampe.' },
        { texte: 'Deux simples allumages', explication: 'Deux simples allumages ne permettent pas d’allumer d’un côté et d’éteindre de l’autre. Il faut un va-et-vient.' },
        { texte: 'Une prise 32 A', explication: 'Une prise ne commande pas un éclairage. Il faut un va-et-vient.' },
      ],
    },
    {
      id: 'm3-l2-q5',
      question: 'Peut-on cacher une connexion de fils dans le plâtre d’un mur ?',
      choix: [
        { texte: 'Non, les connexions doivent rester accessibles dans une boîte', correct: true, explication: 'Oui : pour pouvoir les vérifier et les réparer.' },
        { texte: 'Oui, si on met du ruban adhésif', explication: 'Non : une connexion doit être dans une boîte accessible, pas noyée dans le mur.' },
        { texte: 'Oui, si les fils sont bien serrés', explication: 'Même bien serrée, une connexion doit rester accessible dans une boîte.' },
      ],
    },
    {
      id: 'm3-l2-q6',
      question: 'À quoi servent les obturateurs (éclipses) d’une prise ?',
      choix: [
        { texte: 'À empêcher d’enfoncer un objet dans les trous', correct: true, explication: 'Oui : ils protègent notamment les enfants contre le contact direct.' },
        { texte: 'À éteindre la prise', explication: 'Ils ne coupent pas le courant : ce sont des volets de protection devant les trous.' },
        { texte: 'À protéger la prise de l’eau', explication: 'La protection contre l’eau, c’est l’indice IP. Les obturateurs empêchent d’enfoncer un objet.' },
      ],
    },
  ],
}

export default lecon
