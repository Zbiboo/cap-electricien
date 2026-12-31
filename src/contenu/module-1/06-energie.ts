import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm1-l6',
  titre: 'L’énergie électrique',
  objectif: 'Distinguer puissance et énergie, calculer une énergie en kWh et estimer le coût d’utilisation d’un appareil.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'La puissance dit à quelle « vitesse » un appareil consomme. L’**énergie**, c’est la quantité totale consommée **pendant un certain temps**. C’est l’énergie que compte votre compteur et que vous payez.' },
    { type: 'exemple', titre: 'La voiture', texte: 'La puissance, c’est comme la vitesse d’une voiture (en km/h). L’énergie, c’est comme la distance parcourue (en km) : elle dépend de la vitesse ET du temps de trajet. Un petit appareil allumé longtemps peut consommer autant qu’un gros appareil allumé peu de temps.' },
    { type: 'formule', formule: 'E = P × t', legende: ['E : l’énergie, en wattheures (Wh)', 'P : la puissance, en watts (W)', 't : le temps, en heures (h)'] },
    { type: 'texte', texte: 'L’unité pratique est le **kilowattheure (kWh)** : 1 kWh = 1 000 Wh. C’est l’énergie consommée par un appareil de 1 000 W pendant 1 heure. (En physique, l’unité officielle est le **joule** : 1 Wh = 3 600 J. L’électricien utilise surtout le kWh.)' },
    { type: 'schema', id: 'energie-surface', legende: 'L’énergie est la « surface » puissance × temps. Un radiateur de 2 000 W pendant une demi-heure consomme autant qu’une ampoule LED de 10 W pendant 100 heures : 1 kWh.' },
    { type: 'titre', texte: 'Piège n°1 : convertir les minutes en heures' },
    { type: 'liste', items: [
      '30 min = 0,5 h',
      '15 min = 0,25 h',
      '45 min = 0,75 h',
      '20 min = 20 ÷ 60 ≈ 0,33 h',
    ] },
    { type: 'titre', texte: 'Calculer un coût' },
    { type: 'texte', texte: 'Coût = énergie (en kWh) × prix d’un kWh. Le prix du kWh change selon le fournisseur, l’offre et l’année : regardez votre facture. Dans les exercices, nous utilisons un **prix fictif** de 0,25 € par kWh, juste pour apprendre à calculer.' },
  ],
  aRetenir: [
    'Énergie = puissance × temps : E = P × t.',
    'En W et en heures, on obtient des Wh. 1 kWh = 1 000 Wh.',
    'Toujours convertir les minutes en heures (÷ 60).',
    'Coût = kWh × prix du kWh.',
  ],
  exercices: [
    {
      enonce: 'Un radiateur de 1 500 W fonctionne 4 heures. Quelle énergie consomme-t-il ? Combien cela coûte-t-il, avec un prix fictif de 0,25 €/kWh ?',
      etapes: [
        'E = P × t = 1 500 × 4 = 6 000 Wh.',
        'On convertit en kWh : 6 000 ÷ 1 000 = 6 kWh.',
        'Coût = 6 × 0,25 = 1,50.',
      ],
      reponse: '6 kWh, soit 1,50 € (avec le prix fictif).',
    },
    {
      enonce: 'Un sèche-cheveux de 2 000 W est utilisé 15 minutes par jour pendant 30 jours. Quelle énergie consomme-t-il sur le mois ?',
      etapes: [
        'Temps par jour : 15 min = 0,25 h.',
        'Temps sur le mois : 0,25 × 30 = 7,5 h.',
        'P en kW : 2 000 W = 2 kW.',
        'E = 2 × 7,5 = 15 kWh.',
      ],
      reponse: '15 kWh sur le mois.',
    },
  ],
  quiz: [
    {
      id: 'm1-l6-q1',
      question: 'Quelle est l’unité utilisée sur une facture d’électricité pour l’énergie ?',
      choix: [
        { texte: 'Le kilowattheure (kWh)', correct: true, explication: 'Oui : le compteur compte des kWh, et on paie chaque kWh.' },
        { texte: 'Le kilowatt (kW)', explication: 'Le kW est une puissance (la « vitesse » de consommation). L’énergie, qui tient compte du temps, se compte en kWh.' },
        { texte: 'Le volt (V)', explication: 'Le volt mesure la tension. L’énergie se compte en kWh.' },
      ],
    },
    {
      id: 'm1-l6-q2',
      question: 'Un four de 2 000 W fonctionne 3 h. Quelle énergie consomme-t-il ?',
      choix: [
        { texte: '6 kWh', correct: true, explication: 'Oui : E = 2 000 × 3 = 6 000 Wh = 6 kWh.' },
        { texte: '667 kWh', explication: 'Vous avez divisé P par t. L’énergie, c’est P × t = 6 000 Wh = 6 kWh.' },
        { texte: '6 000 kWh', explication: 'Le calcul 2 000 × 3 = 6 000 donne des Wh, pas des kWh. Il faut diviser par 1 000 : 6 kWh.' },
      ],
    },
    {
      id: 'm1-l6-q3',
      question: '45 minutes, cela fait combien d’heures ?',
      choix: [
        { texte: '0,75 h', correct: true, explication: 'Oui : 45 ÷ 60 = 0,75 h (trois quarts d’heure).' },
        { texte: '0,45 h', explication: 'Piège classique : une heure compte 60 minutes, pas 100. 45 ÷ 60 = 0,75 h.' },
        { texte: '4,5 h', explication: '45 minutes, c’est moins d’une heure. On divise par 60 : 0,75 h.' },
      ],
    },
    {
      id: 'm1-l6-q4',
      question: 'Quelle différence entre puissance et énergie ?',
      choix: [
        { texte: 'L’énergie, c’est la puissance multipliée par le temps d’utilisation', correct: true, explication: 'Oui : E = P × t. La puissance est une « vitesse », l’énergie une « quantité ».' },
        { texte: 'C’est la même chose, avec deux noms', explication: 'Non : un appareil de 2 000 W allumé 1 minute consomme très peu d’énergie. L’énergie dépend aussi du temps.' },
        { texte: 'La puissance se paie, l’énergie non', explication: 'C’est l’énergie (les kWh) qui se paie principalement.' },
      ],
    },
    {
      id: 'm1-l6-q5',
      question: 'Une LED de 10 W reste allumée 100 h. Quelle énergie ?',
      choix: [
        { texte: '1 kWh', correct: true, explication: 'Oui : 10 × 100 = 1 000 Wh = 1 kWh.' },
        { texte: '10 kWh', explication: '10 × 100 = 1 000 Wh, et 1 000 Wh = 1 kWh (pas 10).' },
        { texte: '0,1 kWh', explication: '10 × 100 = 1 000 Wh = 1 kWh.' },
      ],
    },
    {
      id: 'm1-l6-q6',
      question: '4 kWh à 0,25 €/kWh (prix fictif) coûtent…',
      choix: [
        { texte: '1 €', correct: true, explication: 'Oui : 4 × 0,25 = 1 €.' },
        { texte: '16 €', explication: 'Vous avez divisé 4 ÷ 0,25. Le coût, c’est kWh × prix : 4 × 0,25 = 1 €.' },
        { texte: '4,25 €', explication: 'On multiplie, on n’additionne pas : 4 × 0,25 = 1 €.' },
      ],
    },
  ],
}

export default lecon
