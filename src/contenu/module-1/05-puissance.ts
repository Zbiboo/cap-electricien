import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm1-l5',
  titre: 'La puissance électrique',
  objectif: 'Comprendre ce qu’est la puissance (le watt), lire la plaque d’un appareil et calculer le courant qu’il absorbe.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'La **puissance** dit « combien de travail » un appareil fait à chaque instant : combien il chauffe, éclaire ou fait tourner. Un radiateur de 2 000 W chauffe plus vite qu’un radiateur de 500 W.' },
    { type: 'exemple', titre: 'La plaque signalétique', texte: 'Retournez une bouilloire ou un sèche-cheveux : une étiquette indique par exemple « 230 V ~ 50 Hz 2000 W ». Le « ~ » veut dire alternatif. 2000 W, c’est la puissance de l’appareil.' },
    { type: 'titre', texte: 'L’unité : le watt' },
    { type: 'texte', texte: 'La puissance se mesure en **watts**, symbole **W**, et se note **P**. Multiples : **1 kW** (kilowatt) = 1 000 W.' },
    { type: 'formule', formule: 'P = U × I', legende: ['P : la puissance, en watts (W)', 'U : la tension, en volts (V)', 'I : le courant, en ampères (A)'] },
    { type: 'schema', id: 'triangle-puissance', legende: 'Même astuce que pour la loi d’Ohm : cachez la lettre cherchée. Cachez I : il reste P sur U, donc I = P ÷ U.' },
    { type: 'texte', texte: 'Le calcul le plus utile pour un électricien : **I = P ÷ U**. Il permet de savoir quel courant un appareil va demander, donc quel câble et quelle protection choisir.' },
    { type: 'liste', items: [
      'Ampoule LED : environ 5 à 10 W',
      'Télévision : environ 100 W',
      'Bouilloire, sèche-cheveux : environ 2 000 W',
      'Four, plaque de cuisson : plusieurs milliers de watts',
    ] },
    { type: 'aVerifier', texte: 'P = U × I est exact pour les appareils qui chauffent (résistances). Pour les moteurs et certains appareils électroniques en courant alternatif, il faut ajouter un facteur appelé « facteur de puissance » (cos φ). On le verra au module 7. Pour l’instant, nos calculs portent sur des appareils de chauffage.' },
  ],
  aRetenir: [
    'La puissance (P) se mesure en watts (W). 1 kW = 1 000 W.',
    'P = U × I et donc I = P ÷ U.',
    'La puissance est écrite sur la plaque signalétique de l’appareil.',
    'Plus un appareil est puissant, plus il demande de courant.',
  ],
  exercices: [
    {
      enonce: 'Une bouilloire de 2 000 W est branchée sur 230 V. Quel courant absorbe-t-elle ?',
      etapes: [
        'On connaît : P = 2 000 W et U = 230 V. On cherche I.',
        'I = P ÷ U.',
        'I = 2 000 ÷ 230 ≈ 8,7.',
      ],
      reponse: 'I ≈ 8,7 A.',
    },
    {
      enonce: 'Un circuit de prises est protégé par un disjoncteur de 16 A (il coupe si le courant dépasse 16 A pendant un certain temps). Sous 230 V, quelle puissance totale peut-on brancher dessus, au maximum ?',
      etapes: [
        'On connaît : U = 230 V et I max = 16 A. On cherche P.',
        'P = U × I.',
        'P = 230 × 16 = 3 680.',
        'Conclusion pratique : une bouilloire (2 000 W) + un radiateur d’appoint (2 000 W) = 4 000 W sur le même circuit, c’est trop : le disjoncteur finira par couper.',
      ],
      reponse: 'P max = 3 680 W (environ 3,7 kW).',
    },
  ],
  quiz: [
    {
      id: 'm1-l5-q1',
      question: 'Quelle est l’unité de la puissance ?',
      choix: [
        { texte: 'Le watt (W)', correct: true, explication: 'Oui : la puissance se mesure en watts et se note P.' },
        { texte: 'Le kilowattheure (kWh)', explication: 'Le kWh est une unité d’énergie (puissance × temps), c’est ce que compte le compteur. La puissance, c’est le watt.' },
        { texte: 'Le volt (V)', explication: 'Le volt mesure la tension. La puissance se mesure en watts.' },
      ],
    },
    {
      id: 'm1-l5-q2',
      question: 'Un radiateur de 1 150 W fonctionne sous 230 V. Quel courant absorbe-t-il ?',
      choix: [
        { texte: '5 A', correct: true, explication: 'Oui : I = P ÷ U = 1 150 ÷ 230 = 5 A.' },
        { texte: '264 500 A', explication: 'Vous avez multiplié P × U. Pour trouver le courant : I = P ÷ U = 1 150 ÷ 230 = 5 A.' },
        { texte: '0,2 A', explication: 'Vous avez divisé U ÷ P (230 ÷ 1 150). Le bon calcul : I = P ÷ U = 5 A.' },
      ],
    },
    {
      id: 'm1-l5-q3',
      question: 'Un appareil absorbe 10 A sous 230 V. Quelle est sa puissance ?',
      choix: [
        { texte: '2 300 W', correct: true, explication: 'Oui : P = U × I = 230 × 10 = 2 300 W.' },
        { texte: '23 W', explication: 'Vous avez divisé 230 ÷ 10. La puissance, c’est U × I = 2 300 W.' },
        { texte: '240 W', explication: 'Vous avez additionné 230 + 10. On multiplie : P = U × I = 2 300 W.' },
      ],
    },
    {
      id: 'm1-l5-q4',
      question: 'Sur une plaque signalétique, que signifie « 230 V ~ » ?',
      choix: [
        { texte: 'L’appareil fonctionne sous 230 V alternatif', correct: true, explication: 'Oui : le symbole ~ désigne le courant alternatif.' },
        { texte: 'L’appareil fonctionne à environ 230 V, plus ou moins', explication: 'Le ~ n’est pas ici le signe « environ » : sur une plaque, il signifie « alternatif ».' },
        { texte: 'L’appareil consomme 230 W', explication: 'V est l’unité de tension, pas de puissance. La puissance est indiquée en W.' },
      ],
    },
    {
      id: 'm1-l5-q5',
      question: '3,5 kW, cela fait combien de watts ?',
      choix: [
        { texte: '3 500 W', correct: true, explication: 'Oui : 1 kW = 1 000 W, donc 3,5 × 1 000 = 3 500 W.' },
        { texte: '350 W', explication: 'On multiplie par 1 000, pas par 100 : 3,5 kW = 3 500 W.' },
        { texte: '0,0035 W', explication: 'Vous avez divisé au lieu de multiplier. 3,5 kW = 3 500 W.' },
      ],
    },
    {
      id: 'm1-l5-q6',
      question: 'Pourquoi un électricien calcule-t-il I = P ÷ U ?',
      choix: [
        { texte: 'Pour connaître le courant et choisir le bon câble et la bonne protection', correct: true, explication: 'Oui : c’est le courant qui fait chauffer les câbles et déclencher les disjoncteurs.' },
        { texte: 'Pour connaître le prix de l’électricité', explication: 'Le prix dépend de l’énergie consommée (en kWh), vue dans la leçon suivante. I = P ÷ U sert à dimensionner câbles et protections.' },
        { texte: 'Pour connaître la tension de la prise', explication: 'La tension de la prise est connue (230 V). On calcule le courant pour choisir câble et protection.' },
      ],
    },
  ],
}

export default lecon
