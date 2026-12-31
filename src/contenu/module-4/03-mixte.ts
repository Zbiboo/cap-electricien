import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm4-l3',
  titre: 'Circuits mixtes, loi des nœuds et loi des mailles',
  objectif: 'Calculer un circuit qui mélange série et parallèle, avec les deux lois qui relient courants et tensions.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Un **circuit mixte** mélange des parties en série et des parties en parallèle. Pour le calculer, on utilise deux lois simples, puis une méthode : **remplacer petit à petit** les groupes de résistances par une seule.' },
    { type: 'titre', texte: 'La loi des nœuds (pour les courants)' },
    { type: 'texte', texte: 'Un **nœud** est un point où au moins trois fils se rejoignent. Ce qui entre dans un nœud en ressort : **la somme des courants qui arrivent est égale à la somme des courants qui repartent**. C’est la règle « I = I₁ + I₂ » du montage parallèle.' },
    { type: 'titre', texte: 'La loi des mailles (pour les tensions)' },
    { type: 'texte', texte: 'Une **maille** est un chemin fermé dans le circuit. En faisant le tour d’une maille, **la tension du générateur est égale à la somme des tensions des récepteurs** rencontrés. C’est la règle « U = U₁ + U₂ » du montage série.' },
    { type: 'exemple', titre: 'Un interrupteur pour deux lampes', texte: 'Dans un salon, un seul interrupteur allume deux appliques. Les deux lampes sont en parallèle entre elles (chacune reçoit 230 V) et l’interrupteur est en série avec ce groupe (il les coupe toutes les deux). C’est un circuit mixte !' },
    { type: 'schema', id: 'circuit-mixte', legende: 'R₂ et R₃ sont en parallèle (entre les deux mêmes nœuds) ; on l’écrit R₂ // R₃. Ce groupe est en série avec R₁. Calcul détaillé dans l’exercice 1.' },
    { type: 'titre', texte: 'La méthode' },
    { type: 'liste', items: [
      '1. Repérer les groupes simples : des résistances **directement** en série, ou **directement** en parallèle.',
      '2. Remplacer chaque groupe par sa résistance équivalente. Redessiner si besoin.',
      '3. Recommencer jusqu’à n’avoir qu’une seule résistance : on calcule le courant total avec la loi d’Ohm.',
      '4. Revenir en arrière pour trouver chaque tension et chaque courant.',
      '5. Vérifier avec la loi des nœuds et la loi des mailles.',
    ] },
  ],
  aRetenir: [
    'Loi des nœuds : courants qui entrent = courants qui sortent.',
    'Loi des mailles : tension du générateur = somme des tensions des récepteurs sur la boucle.',
    'Méthode : remplacer les groupes un par un, puis revenir en arrière.',
    'Toujours vérifier le résultat avec les deux lois.',
  ],
  exercices: [
    {
      enonce: 'Avec le schéma de la leçon (pile 12 V, R₁ = 10 Ω, R₂ = 30 Ω, R₃ = 60 Ω), calculez le courant total, la tension aux bornes de R₁ et du groupe R₂-R₃, puis le courant dans R₂ et dans R₃.',
      etapes: [
        'Groupe R₂ // R₃ (« // » veut dire « en parallèle avec ») : (30 × 60) ÷ (30 + 60) = 1 800 ÷ 90 = 20 Ω.',
        'Ce groupe de 20 Ω est en série avec R₁ : R = 10 + 20 = 30 Ω.',
        'Courant total : I = 12 ÷ 30 = 0,4 A. Il traverse R₁.',
        'U₁ = 10 × 0,4 = 4 V.',
        'Loi des mailles : le groupe reçoit 12 − 4 = 8 V (ou 20 × 0,4 = 8 V).',
        'I₂ = 8 ÷ 30 ≈ 0,27 A ; I₃ = 8 ÷ 60 ≈ 0,13 A.',
        'Loi des nœuds : 0,27 + 0,13 = 0,4 A. C’est bien le courant total.',
      ],
      reponse: 'I = 0,4 A ; U₁ = 4 V ; U₂₃ = 8 V ; I₂ ≈ 0,27 A ; I₃ ≈ 0,13 A.',
    },
    {
      enonce: 'Trois fils arrivent à un nœud. Dans le premier, 5 A arrivent vers le nœud. Dans le deuxième, 2 A repartent. Que se passe-t-il dans le troisième ?',
      etapes: [
        'Loi des nœuds : ce qui entre = ce qui sort.',
        'Il entre 5 A. Il sort déjà 2 A par le deuxième fil.',
        'Il reste 5 − 2 = 3 A, qui doivent sortir par le troisième fil.',
      ],
      reponse: '3 A repartent du nœud par le troisième fil.',
    },
  ],
  quiz: [
    {
      id: 'm4-l3-q1',
      question: 'Que dit la loi des nœuds ?',
      choix: [
        { texte: 'La somme des courants qui entrent égale la somme des courants qui sortent', correct: true, explication: 'Oui : le courant ne disparaît pas et ne se crée pas à un nœud.' },
        { texte: 'Les tensions s’additionnent autour d’une boucle', explication: 'Ça, c’est la loi des mailles. La loi des nœuds parle des courants.' },
        { texte: 'Le courant est le même partout', explication: 'C’est vrai seulement dans un montage série. La loi des nœuds : entrants = sortants.' },
      ],
    },
    {
      id: 'm4-l3-q2',
      question: 'À un nœud, 10 A arrivent. Deux fils repartent ; dans l’un circulent 4 A. Combien dans l’autre ?',
      choix: [
        { texte: '6 A', correct: true, explication: 'Oui : 10 − 4 = 6 A.' },
        { texte: '14 A', explication: 'Il ne peut pas sortir plus qu’il n’entre. 10 − 4 = 6 A.' },
        { texte: '4 A', explication: 'Les deux fils ne se partagent pas forcément à égalité : 10 − 4 = 6 A.' },
      ],
    },
    {
      id: 'm4-l3-q3',
      question: 'Sur une boucle, une pile de 12 V alimente trois récepteurs en série. On mesure 5 V et 4 V sur les deux premiers. Combien sur le troisième ?',
      choix: [
        { texte: '3 V', correct: true, explication: 'Oui : loi des mailles, 12 − 5 − 4 = 3 V.' },
        { texte: '9 V', explication: '9 V, c’est la somme des deux premiers. Le troisième reçoit ce qui reste : 12 − 9 = 3 V.' },
        { texte: '12 V', explication: 'En série, la tension se partage : le troisième reçoit 12 − 5 − 4 = 3 V.' },
      ],
    },
    {
      id: 'm4-l3-q4',
      question: 'Pour calculer un circuit mixte, par quoi commence-t-on ?',
      choix: [
        { texte: 'Remplacer les groupes simples (série ou parallèle) par leur résistance équivalente', correct: true, explication: 'Oui : on simplifie petit à petit jusqu’à une seule résistance.' },
        { texte: 'Additionner toutes les résistances', explication: 'Ce n’est juste que si elles sont toutes en série. Dans un circuit mixte, on traite les groupes un par un.' },
        { texte: 'Diviser la tension par le nombre de résistances', explication: 'Cela ne marche que pour des résistances identiques en série. On simplifie d’abord les groupes.' },
      ],
    },
    {
      id: 'm4-l3-q5',
      question: 'Un interrupteur commande deux lampes en parallèle. Comment est-il branché par rapport au groupe de lampes ?',
      choix: [
        { texte: 'En série avec le groupe', correct: true, explication: 'Oui : il coupe le courant qui alimente les deux lampes à la fois.' },
        { texte: 'En parallèle avec le groupe', explication: 'Fermé, il court-circuiterait les lampes. Il est en série avec le groupe.' },
        { texte: 'En série avec une seule lampe', explication: 'Il n’en commanderait alors qu’une. Pour couper les deux, il est en série avec le groupe.' },
      ],
    },
    {
      id: 'm4-l3-q6',
      question: 'R₁ = 5 Ω est en série avec un groupe de deux résistances de 10 Ω en parallèle. Résistance totale ?',
      choix: [
        { texte: '10 Ω', correct: true, explication: 'Oui : le groupe vaut 10 ÷ 2 = 5 Ω, puis 5 + 5 = 10 Ω.' },
        { texte: '25 Ω', explication: 'Vous avez tout additionné. Le groupe en parallèle vaut 5 Ω, puis + 5 = 10 Ω.' },
        { texte: '2,5 Ω', explication: 'R₁ est en série avec le groupe : on additionne 5 Ω (groupe) + 5 Ω = 10 Ω.' },
      ],
    },
  ],
}

export default lecon
