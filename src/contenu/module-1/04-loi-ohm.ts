import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm1-l4',
  titre: 'La loi d’Ohm',
  objectif: 'Utiliser la formule U = R × I pour calculer une tension, un courant ou une résistance.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Tension, courant et résistance sont liés par une règle très simple, découverte par le physicien Georg **Ohm** : la **loi d’Ohm**. C’est LA formule de base de l’électricien.' },
    { type: 'formule', formule: 'U = R × I', legende: ['U : la tension, en volts (V)', 'R : la résistance, en ohms (Ω)', 'I : le courant, en ampères (A)'] },
    { type: 'exemple', titre: 'En mots simples', texte: 'Pour une même résistance, si on pousse plus fort (plus de tension), il passe plus de courant. Pour une même tension, si on freine plus (plus de résistance), il passe moins de courant. Comme un robinet : plus de pression = plus de débit ; tuyau plus étroit = moins de débit.' },
    { type: 'schema', id: 'triangle-ohm', legende: 'L’astuce du triangle : cachez avec votre doigt la lettre que vous cherchez. Ce qui reste donne le calcul. Cachez U : il reste R × I. Cachez I : il reste U sur R, donc U ÷ R.' },
    { type: 'titre', texte: 'Les trois façons d’écrire la loi' },
    { type: 'liste', items: [
      'Je cherche la **tension** : U = R × I',
      'Je cherche le **courant** : I = U ÷ R',
      'Je cherche la **résistance** : R = U ÷ I',
    ] },
    { type: 'titre', texte: 'La méthode en 4 étapes (à appliquer à chaque calcul)' },
    { type: 'liste', items: [
      '1. Écrire ce qu’on connaît, avec les unités.',
      '2. Convertir si besoin dans les unités de base (V, A, Ω) : par exemple les mA en A, les kΩ en Ω.',
      '3. Choisir la bonne forme de la formule.',
      '4. Calculer, puis écrire le résultat avec son unité. Se demander : « est-ce que ça paraît raisonnable ? »',
    ] },
    { type: 'texte', texte: 'La loi d’Ohm s’applique exactement aux **résistances** (radiateur, bouilloire, grille-pain…). Pour certains composants (LED, moteurs), c’est plus compliqué ; on le verra plus tard.' },
  ],
  aRetenir: [
    'U = R × I (tension = résistance × courant).',
    'I = U ÷ R et R = U ÷ I.',
    'Toujours travailler en V, A et Ω (convertir les mA, kΩ…).',
    'Plus de tension → plus de courant. Plus de résistance → moins de courant.',
  ],
  exercices: [
    {
      enonce: 'Un grille-pain a une résistance de 50 Ω. Il est branché sur une prise de 230 V. Quel courant le traverse ?',
      etapes: [
        'On connaît : U = 230 V et R = 50 Ω. On cherche I.',
        'Les unités sont déjà les bonnes (V et Ω).',
        'On cherche le courant : I = U ÷ R.',
        'I = 230 ÷ 50 = 4,6.',
        'Raisonnable ? Quelques ampères pour un grille-pain : oui.',
      ],
      reponse: 'I = 4,6 A.',
    },
    {
      enonce: 'Une résistance de 2,2 kΩ est parcourue par un courant de 5 mA. Quelle est la tension à ses bornes ?',
      etapes: [
        'On connaît : R = 2,2 kΩ et I = 5 mA. On cherche U.',
        'Conversion : R = 2,2 × 1 000 = 2 200 Ω ; I = 5 ÷ 1 000 = 0,005 A.',
        'On cherche la tension : U = R × I.',
        'U = 2 200 × 0,005 = 11.',
      ],
      reponse: 'U = 11 V.',
    },
    {
      enonce: 'Sous 12 V, un appareil absorbe 0,5 A. Quelle est sa résistance ?',
      etapes: [
        'On connaît : U = 12 V et I = 0,5 A. On cherche R.',
        'R = U ÷ I.',
        'R = 12 ÷ 0,5 = 24.',
      ],
      reponse: 'R = 24 Ω.',
    },
  ],
  quiz: [
    {
      id: 'm1-l4-q1',
      question: 'Quelle est la loi d’Ohm ?',
      choix: [
        { texte: 'U = R × I', correct: true, explication: 'Oui : tension = résistance × courant.' },
        { texte: 'U = R ÷ I', explication: 'Ce n’est pas une division. Avec le triangle : U est en haut, R et I en bas côte à côte, donc on les multiplie.' },
        { texte: 'I = R × U', explication: 'Non : si on augmente la résistance, le courant doit diminuer. La bonne forme est I = U ÷ R.' },
      ],
    },
    {
      id: 'm1-l4-q2',
      question: 'Une résistance de 10 Ω est alimentée sous 230 V. Quel courant la traverse ?',
      choix: [
        { texte: '23 A', correct: true, explication: 'Oui : I = U ÷ R = 230 ÷ 10 = 23 A.' },
        { texte: '2 300 A', explication: 'Vous avez multiplié U × R. Pour trouver le courant, on divise : I = U ÷ R = 230 ÷ 10 = 23 A.' },
        { texte: '0,043 A', explication: 'Vous avez calculé R ÷ U (10 ÷ 230). Le bon calcul est U ÷ R = 230 ÷ 10 = 23 A.' },
      ],
    },
    {
      id: 'm1-l4-q3',
      question: 'Une résistance de 100 Ω est traversée par 0,2 A. Quelle tension à ses bornes ?',
      choix: [
        { texte: '20 V', correct: true, explication: 'Oui : U = R × I = 100 × 0,2 = 20 V.' },
        { texte: '500 V', explication: 'Vous avez divisé 100 ÷ 0,2. Pour la tension, on multiplie : U = R × I = 100 × 0,2 = 20 V.' },
        { texte: '0,002 V', explication: 'Vous avez divisé 0,2 ÷ 100. Pour la tension, on multiplie : U = R × I = 20 V.' },
      ],
    },
    {
      id: 'm1-l4-q4',
      question: 'Un appareil absorbe 2 A sous 230 V. Quelle est sa résistance ?',
      choix: [
        { texte: '115 Ω', correct: true, explication: 'Oui : R = U ÷ I = 230 ÷ 2 = 115 Ω.' },
        { texte: '460 Ω', explication: 'Vous avez multiplié 230 × 2. Pour la résistance : R = U ÷ I = 230 ÷ 2 = 115 Ω.' },
        { texte: '0,0087 Ω', explication: 'Vous avez divisé à l’envers (2 ÷ 230). R = U ÷ I = 230 ÷ 2 = 115 Ω.' },
      ],
    },
    {
      id: 'm1-l4-q5',
      question: 'R = 1 kΩ et U = 10 V. Quel est le courant ?',
      choix: [
        { texte: '0,01 A (10 mA)', correct: true, explication: 'Oui : on convertit d’abord 1 kΩ = 1 000 Ω, puis I = 10 ÷ 1 000 = 0,01 A = 10 mA.' },
        { texte: '10 A', explication: 'Vous avez oublié de convertir 1 kΩ en 1 000 Ω. I = 10 ÷ 1 000 = 0,01 A.' },
        { texte: '10 000 A', explication: 'Vous avez multiplié au lieu de diviser, et sans convertir. I = U ÷ R = 10 ÷ 1 000 = 0,01 A.' },
      ],
    },
    {
      id: 'm1-l4-q6',
      question: 'Pour une même tension, si la résistance augmente, le courant…',
      choix: [
        { texte: 'diminue', correct: true, explication: 'Oui : I = U ÷ R. Diviser par un nombre plus grand donne un résultat plus petit. Plus on freine, moins ça passe.' },
        { texte: 'augmente', explication: 'C’est l’inverse : la résistance freine le courant. Plus elle est grande, moins il passe de courant.' },
        { texte: 'reste le même', explication: 'Le courant dépend de la résistance : I = U ÷ R. Si R change, I change.' },
      ],
    },
  ],
}

export default lecon
