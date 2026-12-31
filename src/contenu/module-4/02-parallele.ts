import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm4-l2',
  titre: 'Le circuit parallèle',
  objectif: 'Reconnaître un montage en parallèle, calculer ses courants et sa résistance équivalente, et comprendre pourquoi une maison est câblée ainsi.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Des composants sont **en parallèle** (on dit aussi **en dérivation**) quand ils sont tous branchés **entre les deux mêmes points**. Chacun a **sa propre branche** : le courant se divise pour passer dans chacune.' },
    { type: 'schema', id: 'circuit-parallele', legende: 'Deux lampes en parallèle. Le courant se divise au point de connexion (le « nœud »). Chaque lampe reçoit toute la tension U de la pile.' },
    { type: 'exemple', titre: 'Votre maison', texte: 'Toutes les prises et tous les éclairages d’une maison sont en parallèle sur le 230 V. Chaque appareil reçoit 230 V, et éteindre la télé n’éteint pas le frigo. Mais plus vous branchez d’appareils, plus le courant total demandé est grand.' },
    { type: 'titre', texte: 'Les trois lois du montage parallèle' },
    { type: 'liste', items: [
      '**La tension est la même** aux bornes de chaque branche : U = U₁ = U₂.',
      '**Les courants s’additionnent** : le courant total est la somme des courants des branches. I = I₁ + I₂.',
      '**La résistance équivalente est plus petite** que la plus petite des résistances : on ouvre plus de chemins au courant.',
    ] },
    { type: 'formule', formule: 'R = (R₁ × R₂) ÷ (R₁ + R₂)', legende: ['Pour deux résistances en parallèle : « produit sur somme »', 'Pour n résistances identiques de valeur R₀ : R = R₀ ÷ n'] },
    { type: 'titre', texte: 'Ce qu’il faut en retenir en pratique' },
    { type: 'liste', items: [
      'Si une branche est coupée, **les autres continuent** de fonctionner.',
      'Chaque appareil reçoit la tension **complète** : c’est pour cela qu’on branche les appareils en parallèle.',
      'Chaque appareil ajouté **augmente le courant total** : c’est ce courant que surveille le disjoncteur du circuit (module 6).',
    ] },
  ],
  aRetenir: [
    'Parallèle = chaque composant entre les deux mêmes points, sur sa propre branche.',
    'Même tension partout. I = I₁ + I₂.',
    'Deux résistances : R = (R₁ × R₂) ÷ (R₁ + R₂). Résultat plus petit que la plus petite.',
    'Une branche coupée n’arrête pas les autres. La maison est câblée en parallèle.',
  ],
  exercices: [
    {
      enonce: 'R₁ = 60 Ω et R₂ = 30 Ω sont en parallèle sur une pile de 12 V. Calculez le courant dans chaque résistance, le courant total, puis la résistance équivalente.',
      etapes: [
        'En parallèle, chaque résistance reçoit 12 V.',
        'I₁ = U ÷ R₁ = 12 ÷ 60 = 0,2 A.',
        'I₂ = U ÷ R₂ = 12 ÷ 30 = 0,4 A.',
        'Courant total : I = I₁ + I₂ = 0,2 + 0,4 = 0,6 A.',
        'Résistance équivalente : R = (60 × 30) ÷ (60 + 30) = 1 800 ÷ 90 = 20 Ω.',
        'Vérification : U ÷ R = 12 ÷ 20 = 0,6 A. On retrouve bien le courant total.',
      ],
      reponse: 'I₁ = 0,2 A ; I₂ = 0,4 A ; I = 0,6 A ; R = 20 Ω.',
    },
    {
      enonce: 'Sur un même circuit de prises (230 V), on branche une bouilloire de 2 000 W et un grille-pain de 1 000 W. Quel courant total circule dans le câble du circuit ?',
      etapes: [
        'Les appareils sont en parallèle : chacun reçoit 230 V.',
        'Bouilloire : I₁ = P ÷ U = 2 000 ÷ 230 ≈ 8,7 A.',
        'Grille-pain : I₂ = 1 000 ÷ 230 ≈ 4,3 A.',
        'Courant total : I = 8,7 + 4,3 = 13 A.',
        'Autre méthode : puissance totale 3 000 W, et 3 000 ÷ 230 ≈ 13 A.',
      ],
      reponse: 'Environ 13 A.',
    },
  ],
  quiz: [
    {
      id: 'm4-l2-q1',
      question: 'En parallèle, la tension aux bornes de chaque branche est…',
      choix: [
        { texte: 'la même pour toutes les branches', correct: true, explication: 'Oui : toutes les branches sont entre les deux mêmes points.' },
        { texte: 'partagée entre les branches', explication: 'C’est en série que la tension se partage. En parallèle, chaque branche a toute la tension.' },
        { texte: 'nulle', explication: 'Non : chaque branche reçoit toute la tension du générateur.' },
      ],
    },
    {
      id: 'm4-l2-q2',
      question: 'Deux branches en parallèle sont parcourues par 2 A et 3 A. Quel est le courant total ?',
      choix: [
        { texte: '5 A', correct: true, explication: 'Oui : en parallèle, les courants s’additionnent. 2 + 3 = 5 A.' },
        { texte: '3 A', explication: 'Le courant total est la somme des branches : 2 + 3 = 5 A.' },
        { texte: '1,2 A', explication: 'Vous avez utilisé « produit sur somme », qui sert pour les résistances. Les courants s’additionnent : 5 A.' },
      ],
    },
    {
      id: 'm4-l2-q3',
      question: 'Deux résistances de 20 Ω sont en parallèle. Quelle est la résistance équivalente ?',
      choix: [
        { texte: '10 Ω', correct: true, explication: 'Oui : deux résistances identiques en parallèle donnent la moitié. 20 ÷ 2 = 10 Ω.' },
        { texte: '40 Ω', explication: 'Vous avez additionné comme en série. En parallèle, la résistance diminue : 10 Ω.' },
        { texte: '20 Ω', explication: 'En parallèle, on ouvre un deuxième chemin : la résistance diminue. (20 × 20) ÷ (20 + 20) = 10 Ω.' },
      ],
    },
    {
      id: 'm4-l2-q4',
      question: 'Pourquoi les appareils d’une maison sont-ils branchés en parallèle ?',
      choix: [
        { texte: 'Pour que chacun reçoive 230 V et fonctionne indépendamment', correct: true, explication: 'Oui : éteindre un appareil n’éteint pas les autres.' },
        { texte: 'Pour consommer moins d’électricité', explication: 'Le montage ne change pas ce que chaque appareil consomme. On le fait pour que chacun ait 230 V et soit indépendant.' },
        { texte: 'Parce que c’est moins cher en câble', explication: 'La raison est électrique : chaque appareil reçoit 230 V et fonctionne seul.' },
      ],
    },
    {
      id: 'm4-l2-q5',
      question: 'On ajoute un appareil en parallèle sur un circuit. Le courant total…',
      choix: [
        { texte: 'augmente', correct: true, explication: 'Oui : on ajoute une branche, donc son courant s’ajoute au total.' },
        { texte: 'diminue', explication: 'Chaque branche ajoute son courant au total : il augmente.' },
        { texte: 'ne change pas', explication: 'Le courant de la nouvelle branche s’ajoute : le total augmente.' },
      ],
    },
    {
      id: 'm4-l2-q6',
      question: 'R₁ = 6 Ω et R₂ = 3 Ω sont en parallèle. Quelle est la résistance équivalente ?',
      choix: [
        { texte: '2 Ω', correct: true, explication: 'Oui : (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 Ω. C’est bien plus petit que 3 Ω.' },
        { texte: '9 Ω', explication: 'Vous avez additionné comme en série. En parallèle : (6 × 3) ÷ (6 + 3) = 2 Ω.' },
        { texte: '4,5 Ω', explication: 'Ce n’est pas une moyenne. Produit sur somme : 18 ÷ 9 = 2 Ω.' },
      ],
    },
  ],
}

export default lecon
