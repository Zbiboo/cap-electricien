import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm5-l1',
  titre: 'Le circuit de prises de courant',
  objectif: 'Comprendre comment les prises sont raccordées, et connaître les règles de base : nombre de prises, section, protection, circuits spécialisés.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Dans un logement, les prises sont regroupées en **circuits**. Un circuit part d’un **disjoncteur** du tableau et alimente plusieurs prises. Chaque prise reçoit trois conducteurs : la **phase**, le **neutre** et la **terre**.' },
    { type: 'schema', id: 'prise-raccordement', legende: 'Deux prises sur le même circuit. Elles sont en parallèle : chacune reçoit la phase (rouge), le neutre (bleu) et la terre (vert et jaune). La terre est reliée à la broche qui dépasse de la prise.' },
    { type: 'exemple', titre: 'La multiprise du salon', texte: 'Quand vous branchez la télé, la box et une lampe sur des prises du même circuit, les trois appareils sont en parallèle et se partagent le courant que le disjoncteur autorise. C’est pour cela qu’on limite le nombre de prises par circuit.' },
    { type: 'titre', texte: 'Raccorder une prise' },
    { type: 'liste', items: [
      'La **terre** (vert-jaune) va sur la borne de terre, reliée à la broche de la prise.',
      'La **phase** et le **neutre** vont sur les deux autres bornes.',
      'Pour passer à la prise suivante, on peut utiliser les **doubles bornes** prévues sur la prise (on parle de **repiquage**), ou partir d’une **boîte de dérivation**.',
      'On dénude à la bonne longueur, on serre bien, et aucun cuivre ne doit dépasser.',
    ] },
    { type: 'titre', texte: 'Les règles de base dans un logement' },
    { type: 'liste', items: [
      'Circuit en **1,5 mm²** protégé par un disjoncteur **16 A** : **8 prises** au maximum.',
      'Circuit en **2,5 mm²** protégé par un disjoncteur **20 A** : **12 prises** au maximum.',
      'Les gros appareils ont leur **circuit spécialisé**, rien que pour eux : plaque de cuisson (souvent 6 mm² et 32 A), lave-linge, lave-vaisselle, four (souvent 2,5 mm² et 20 A chacun).',
      'Les prises sont protégées par un **différentiel 30 mA** et reliées à la **terre** (module 6).',
    ] },
    { type: 'texte', texte: 'Pourquoi un câble plus gros pour un disjoncteur plus fort ? Le disjoncteur protège le **câble** : il doit couper **avant** que le câble ne chauffe trop. Un câble de 1,5 mm² supporte moins de courant qu’un 2,5 mm² (leçon sur la résistance), on le protège donc avec un disjoncteur plus petit.' },
    { type: 'attention', texte: 'Ne jamais mettre un disjoncteur plus fort que prévu sur un câble (par exemple un 20 A sur du 1,5 mm²) : le câble pourrait chauffer sans que le disjoncteur coupe. Risque d’incendie.' },
    { type: 'aVerifier', texte: 'Ces chiffres (8 prises en 1,5 mm² / 16 A, 12 prises en 2,5 mm² / 20 A, circuits spécialisés) sont donnés de la même façon par plusieurs fabricants et fournisseurs d’énergie. Nous n’avons pas trouvé de changement dans la version 2024 de la NF C 15-100, mais nous n’avons pas pu lire sa partie 10 (logement). D’autres règles (nombre minimal de prises par pièce, hauteurs, comptage des prises doubles) seront vérifiées avant d’être ajoutées.' },
  ],
  aRetenir: [
    'Chaque prise reçoit phase, neutre et terre. Les prises d’un circuit sont en parallèle.',
    '1,5 mm² + 16 A : 8 prises max. 2,5 mm² + 20 A : 12 prises max.',
    'Gros appareils : un circuit spécialisé chacun (cuisson souvent en 6 mm² / 32 A).',
    'Le disjoncteur protège le câble : jamais de disjoncteur trop fort pour la section.',
  ],
  exercices: [
    {
      enonce: 'Dans un séjour, on veut installer 10 prises. Proposez deux solutions qui respectent les règles.',
      etapes: [
        'En 1,5 mm² / 16 A, un circuit accepte 8 prises au maximum : 10 prises ne tiennent pas sur un seul circuit.',
        'Solution 1 : deux circuits en 1,5 mm² / 16 A (par exemple 5 + 5, ou 8 + 2).',
        'En 2,5 mm² / 20 A, un circuit accepte 12 prises : 10 prises tiennent sur un seul circuit.',
        'Solution 2 : un seul circuit en 2,5 mm² / 20 A.',
      ],
      reponse: 'Soit deux circuits en 1,5 mm² / 16 A, soit un circuit en 2,5 mm² / 20 A.',
    },
    {
      enonce: 'Sur un circuit de prises en 1,5 mm² / 16 A, quelqu’un veut brancher en même temps un radiateur de 2 000 W et un fer à repasser de 2 000 W. Que va-t-il se passer ?',
      etapes: [
        'Puissance totale : 2 000 + 2 000 = 4 000 W.',
        'Courant total : I = P ÷ U = 4 000 ÷ 230 ≈ 17,4 A.',
        'C’est plus que les 16 A du disjoncteur.',
        'Le disjoncteur va couper au bout d’un moment, pour protéger le câble.',
      ],
      reponse: 'Environ 17,4 A : le disjoncteur de 16 A finira par couper. Il faut brancher un des deux appareils sur un autre circuit.',
    },
  ],
  quiz: [
    {
      id: 'm5-l1-q1',
      question: 'Quels conducteurs arrivent sur une prise 2P+T ?',
      choix: [
        { texte: 'Phase, neutre et terre', correct: true, explication: 'Oui : 2P = phase et neutre, T = terre.' },
        { texte: 'Phase et neutre seulement', explication: 'Il manque la terre, indispensable à la protection des personnes. Une prise 2P+T reçoit trois conducteurs.' },
        { texte: 'Deux phases et une terre', explication: 'Une prise ordinaire n’a qu’une phase. Elle reçoit phase, neutre et terre.' },
      ],
    },
    {
      id: 'm5-l1-q2',
      question: 'Combien de prises au maximum sur un circuit en 1,5 mm² protégé par un disjoncteur de 16 A ?',
      choix: [
        { texte: '8', correct: true, explication: 'Oui : 8 prises au maximum.' },
        { texte: '12', explication: '12 prises, c’est pour un circuit en 2,5 mm² protégé à 20 A. En 1,5 mm² / 16 A : 8.' },
        { texte: 'Autant qu’on veut', explication: 'Non : le nombre est limité pour ne pas surcharger le circuit. En 1,5 mm² / 16 A : 8.' },
      ],
    },
    {
      id: 'm5-l1-q3',
      question: 'Quel disjoncteur pour un circuit de prises en 2,5 mm² ?',
      choix: [
        { texte: '20 A', correct: true, explication: 'Oui : le 2,5 mm² est protégé par un 20 A, avec 12 prises au maximum.' },
        { texte: '32 A', explication: '32 A est trop fort pour du 2,5 mm² : le câble pourrait chauffer sans que le disjoncteur coupe. C’est 20 A.' },
        { texte: '10 A', explication: '10 A protégerait le câble mais couperait trop souvent pour 12 prises. La règle pour 2,5 mm² : 20 A.' },
      ],
    },
    {
      id: 'm5-l1-q4',
      question: 'Pourquoi un lave-linge a-t-il son propre circuit ?',
      choix: [
        { texte: 'Il demande beaucoup de courant : on évite de surcharger un circuit partagé', correct: true, explication: 'Oui : c’est un circuit spécialisé, rien que pour lui.' },
        { texte: 'Parce qu’il utilise de l’eau', explication: 'L’eau impose une bonne protection (terre, différentiel), mais le circuit spécialisé, c’est à cause de sa forte puissance.' },
        { texte: 'Ce n’est pas nécessaire', explication: 'Si : les gros appareils comme le lave-linge ont un circuit spécialisé, à cause de leur forte puissance.' },
      ],
    },
    {
      id: 'm5-l1-q5',
      question: 'Que protège d’abord le disjoncteur d’un circuit ?',
      choix: [
        { texte: 'Le câble, contre l’échauffement', correct: true, explication: 'Oui : il coupe avant que le câble ne chauffe dangereusement. La protection des personnes, c’est le différentiel (module 6).' },
        { texte: 'Les personnes, contre l’électrocution', explication: 'La protection des personnes est surtout assurée par le différentiel 30 mA et la terre. Le disjoncteur protège le câble.' },
        { texte: 'Les appareils branchés', explication: 'Il ne protège pas un appareil en particulier : il protège le câble du circuit contre les surcharges et les courts-circuits.' },
      ],
    },
    {
      id: 'm5-l1-q6',
      question: 'Sur du câble 1,5 mm², un disjoncteur de 16 A saute souvent. Peut-on le remplacer par un 20 A ?',
      choix: [
        { texte: 'Non : le câble serait mal protégé, risque d’incendie', correct: true, explication: 'Oui : on répartit plutôt les appareils sur plusieurs circuits.' },
        { texte: 'Oui, c’est la bonne solution', explication: 'Dangereux : un 1,5 mm² protégé à 20 A peut chauffer sans que rien ne coupe. On répartit les appareils.' },
        { texte: 'Oui, si on ajoute des prises', explication: 'Ajouter des prises n’y change rien : le câble de 1,5 mm² se protège avec 16 A maximum.' },
      ],
    },
  ],
}

export default lecon
