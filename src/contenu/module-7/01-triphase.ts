import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm7-l1',
  titre: 'Le triphasé',
  objectif: 'Comprendre ce qu’est un réseau triphasé, ses deux tensions (230 V et 400 V) et pourquoi on l’utilise.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Jusqu’ici, nous avons utilisé le **monophasé** : une phase et un neutre, 230 V. Le **triphasé** utilise **trois phases** (notées **L1, L2, L3**) et, le plus souvent, un **neutre (N)**. Les trois phases sont décalées dans le temps : quand l’une est au plus haut, les autres sont en train de monter ou de descendre.' },
    { type: 'exemple', titre: 'Les trois pédaleurs', texte: 'Imaginez un vélo à trois pédaliers, avec trois cyclistes qui poussent chacun à leur tour. La roue tourne de façon beaucoup plus régulière qu’avec un seul cycliste. Le triphasé, c’est pareil : la puissance arrive en continu, sans à-coups. C’est idéal pour faire tourner des moteurs.' },
    { type: 'schema', id: 'triphase-tensions', legende: 'En triphasé, on peut mesurer deux tensions : 400 V entre deux phases, et 230 V entre une phase et le neutre.' },
    { type: 'titre', texte: 'Deux tensions sur le même réseau' },
    { type: 'liste', items: [
      '**Tension simple (V)** : entre une phase et le neutre : **230 V**. C’est la tension des prises.',
      '**Tension composée (U)** : entre deux phases : **400 V**.',
      'Le lien : 400 ≈ 230 × √3 (√3 ≈ 1,73). On note ce réseau **230/400 V**.',
    ] },
    { type: 'titre', texte: 'Où trouve-t-on du triphasé ?' },
    { type: 'liste', items: [
      'Dans l’**industrie**, les ateliers, les commerces : moteurs, machines, grosses pompes.',
      'Dans certaines **maisons**, si l’abonnement est triphasé : pompe à chaleur, borne de recharge, plaque de cuisson branchée en triphasé.',
      'On répartit alors les circuits monophasés (prises, éclairage) **sur les trois phases**, pour équilibrer : c’est l’**équilibrage des phases**.',
    ] },
    { type: 'titre', texte: 'La puissance en triphasé' },
    { type: 'formule', formule: 'P = √3 × U × I × cos φ', legende: ['P : puissance, en watts (W)', 'U : tension entre phases (400 V)', 'I : courant dans chaque phase, en ampères (A)', 'cos φ (« cosinus phi ») : facteur de puissance, entre 0 et 1 ; il vaut 1 pour un radiateur, environ 0,8 pour un moteur'] },
    { type: 'texte', texte: 'Pour une même puissance, le courant dans chaque fil est **plus faible** qu’en monophasé : on peut utiliser des câbles moins gros.' },
    { type: 'attention', texte: '400 V entre phases : le danger est encore plus grand qu’en monophasé. Les règles du module 2 (consignation, VAT, habilitation) s’appliquent toujours. Un VAT se vérifie entre toutes les phases deux à deux et entre chaque phase et le neutre, et la terre.' },
    { type: 'aVerifier', texte: 'Les couleurs des phases en triphasé (souvent marron, noir et gris, ou rouge pour L1) varient selon les installations et l’âge des câbles. Seules les couleurs du neutre (bleu clair) et de la terre (vert et jaune) sont strictement réservées. Les couleurs du schéma sont un choix de lisibilité.' },
  ],
  aRetenir: [
    'Triphasé : 3 phases (L1, L2, L3) + souvent un neutre.',
    'Tension simple (phase-neutre) = 230 V ; tension composée (phase-phase) = 400 V.',
    'Puissance : P = √3 × U × I × cos φ.',
    'Utilisé pour les moteurs et les gros appareils ; en maison, on équilibre les circuits sur les 3 phases.',
  ],
  exercices: [
    {
      enonce: 'Un radiateur triphasé de 9 000 W (cos φ = 1) est branché en 400 V. Quel courant passe dans chaque phase ?',
      etapes: [
        'Formule : P = √3 × U × I × cos φ, donc I = P ÷ (√3 × U × cos φ).',
        '√3 × 400 × 1 ≈ 1,73 × 400 = 692.',
        'I = 9 000 ÷ 692 ≈ 13 A.',
        'À comparer : en monophasé 230 V, il faudrait 9 000 ÷ 230 ≈ 39 A dans un seul câble.',
      ],
      reponse: 'Environ 13 A par phase.',
    },
    {
      enonce: 'Avec un VAT, on mesure dans un coffret triphasé : L1-N = 230 V, L1-L2 = 400 V, L2-L3 = 0 V. Que peut-on en penser ?',
      etapes: [
        'Entre deux phases, on devrait lire 400 V.',
        'L2-L3 = 0 V est anormal : L2 et L3 sont au même potentiel, ou l’une des deux n’arrive pas.',
        'Il faut continuer les mesures : L2-N, L3-N, L1-L3, pour trouver quelle phase manque (fusible fondu, disjoncteur, fil coupé).',
      ],
      reponse: 'Il y a un problème sur L2 ou L3 (phase absente probable) : il faut poursuivre les mesures.',
    },
  ],
  quiz: [
    {
      id: 'm7-l1-q1',
      question: 'Combien de phases dans un réseau triphasé ?',
      choix: [
        { texte: 'Trois : L1, L2, L3', correct: true, explication: 'Oui, plus souvent un neutre.' },
        { texte: 'Une phase et deux neutres', explication: 'Non : trois phases, et en général un seul neutre.' },
        { texte: 'Deux phases et une terre', explication: 'Non : « tri » veut dire trois phases. La terre est toujours là en plus.' },
      ],
    },
    {
      id: 'm7-l1-q2',
      question: 'Quelle tension mesure-t-on entre deux phases d’un réseau 230/400 V ?',
      choix: [
        { texte: '400 V', correct: true, explication: 'Oui : c’est la tension composée.' },
        { texte: '230 V', explication: '230 V, c’est entre une phase et le neutre (tension simple).' },
        { texte: '0 V', explication: 'Entre deux phases saines, il y a 400 V. 0 V signalerait un problème.' },
      ],
    },
    {
      id: 'm7-l1-q3',
      question: 'Comment s’appelle la tension entre une phase et le neutre ?',
      choix: [
        { texte: 'La tension simple', correct: true, explication: 'Oui : 230 V.' },
        { texte: 'La tension composée', explication: 'La tension composée est entre deux phases (400 V).' },
        { texte: 'La tension de terre', explication: 'Ce terme n’est pas utilisé ici : phase-neutre, c’est la tension simple.' },
      ],
    },
    {
      id: 'm7-l1-q4',
      question: 'Pourquoi le triphasé convient-il bien aux moteurs ?',
      choix: [
        { texte: 'La puissance arrive de façon régulière, sans à-coups', correct: true, explication: 'Oui : les trois phases se relaient, comme trois cyclistes qui poussent à tour de rôle.' },
        { texte: 'Parce qu’il n’y a pas de danger', explication: 'Au contraire : 400 V entre phases, le danger est grand.' },
        { texte: 'Parce qu’il n’a pas besoin de protection', explication: 'Faux : il faut toujours disjoncteurs, différentiels et terre.' },
      ],
    },
    {
      id: 'm7-l1-q5',
      question: 'Quel est le rôle de l’équilibrage des phases dans une maison en triphasé ?',
      choix: [
        { texte: 'Répartir les circuits monophasés sur les trois phases', correct: true, explication: 'Oui : pour qu’aucune phase ne soit beaucoup plus chargée que les autres.' },
        { texte: 'Mettre tous les circuits sur L1', explication: 'C’est justement ce qu’il faut éviter : L1 serait surchargée.' },
        { texte: 'Supprimer le neutre', explication: 'Non : les circuits monophasés ont besoin du neutre.' },
      ],
    },
    {
      id: 'm7-l1-q6',
      question: 'Pour une même puissance, comment est le courant par fil en triphasé par rapport au monophasé ?',
      choix: [
        { texte: 'Plus faible', correct: true, explication: 'Oui : la puissance est partagée sur trois phases, et la tension est plus haute.' },
        { texte: 'Plus fort', explication: 'Non : c’est l’inverse, d’où des câbles moins gros.' },
        { texte: 'Exactement le même', explication: 'Non : avec √3 × 400 V au lieu de 230 V, le courant est nettement plus faible.' },
      ],
    },
  ],
}

export default lecon
