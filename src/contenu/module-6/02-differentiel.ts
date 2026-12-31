import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm6-l2',
  titre: 'Le différentiel',
  objectif: 'Comprendre comment un différentiel protège les personnes, ce que veut dire 30 mA, et connaître les types AC, A et F.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Un **dispositif différentiel** surveille le courant qui **part** par la phase et celui qui **revient** par le neutre. Normalement, c’est exactement le même. S’il manque un peu de courant au retour, c’est qu’il **fuit** ailleurs : par la terre… ou à travers une personne. Le différentiel coupe alors le circuit.' },
    { type: 'exemple', titre: 'Le compteur de la piscine', texte: 'Imaginez un gardien qui compte les personnes qui entrent dans une piscine et celles qui en sortent. S’il en manque à la sortie, il donne l’alerte. Le différentiel fait la même chose avec le courant.' },
    { type: 'schema', id: 'differentiel-principe', legende: '10 A partent par la phase, 9,97 A reviennent par le neutre : 0,03 A (30 mA) fuit vers la terre. Le différentiel 30 mA coupe.' },
    { type: 'titre', texte: 'La sensibilité : 30 mA' },
    { type: 'texte', texte: 'La **sensibilité** (notée **IΔn**, « I delta n ») est la fuite à partir de laquelle le différentiel coupe. Dans le logement, les circuits sont protégés par des différentiels **30 mA** (0,030 A) : c’est la protection des **personnes**, car on reste en dessous des courants les plus dangereux pour le cœur (revoir le module 2).' },
    { type: 'titre', texte: 'Interrupteur différentiel ou disjoncteur différentiel ?' },
    { type: 'liste', items: [
      '**Interrupteur différentiel (ID)** : il ne détecte **que les fuites**. Il ne protège pas contre la surcharge ni le court-circuit. On place donc des disjoncteurs après lui. Il protège souvent toute une rangée du tableau.',
      '**Disjoncteur différentiel (DD)** : il fait **les deux** (disjoncteur + différentiel) pour un seul circuit.',
      'Les deux ont un **bouton test (T)** : en appuyant dessus, on crée une petite fuite volontaire pour vérifier qu’il coupe bien. Les fabricants conseillent de le faire régulièrement (par exemple une fois par mois).',
    ] },
    { type: 'titre', texte: 'Les types : AC, A et F' },
    { type: 'liste', items: [
      '**Type AC** : détecte les fuites de courant alternatif « classique ». Pour l’éclairage, les prises, le chauffage.',
      '**Type A** : détecte aussi les fuites avec une part de courant continu, produites par l’électronique de certains appareils. Il est exigé pour la **plaque de cuisson** et le **lave-linge**.',
      '**Type F** : comme le type A, en plus résistant aux déclenchements intempestifs. Il est demandé pour certains appareils (variateurs de vitesse monophasés, pompe à chaleur, congélateur…).',
    ] },
    { type: 'texte', texte: 'Dans un logement, la norme demande **au moins deux** dispositifs différentiels 30 mA, quelle que soit la surface, dont au moins un de **type A**.' },
    { type: 'attention', texte: 'Le différentiel ne remplace pas la prise de terre. Et il ne protège pas contre tout : une personne qui touche à la fois la phase et le neutre (sans contact avec la terre) n’est pas détectée, car le courant repart par le neutre. D’où la règle : on ne travaille jamais sous tension.' },
    { type: 'aVerifier', texte: 'La composition exacte varie selon les sources : certaines disent « un AC et un A », d’autres « au moins un A ». Pour le type F, certains fabricants le présentent comme exigé par la version 2024 de la norme (NF C 15-100-1) pour les circuits avec variateur de vitesse monophasé, d’autres comme seulement conseillé. Nous n’avons pas pu lire le texte de la norme (payant). Le nombre de circuits maximal par interrupteur différentiel n’est pas donné ici pour la même raison.' },
  ],
  aRetenir: [
    'Le différentiel compare le courant aller (phase) et retour (neutre). S’il manque du courant : il coupe.',
    '30 mA = protection des personnes.',
    'Interrupteur différentiel : fuites seulement. Disjoncteur différentiel : fuites + surcharge + court-circuit.',
    'Type A obligatoire pour plaque de cuisson et lave-linge. Au moins 2 différentiels 30 mA par logement.',
    'Bouton test : à essayer régulièrement.',
  ],
  exercices: [
    {
      enonce: 'Un différentiel mesure 12,000 A qui partent par la phase et 11,965 A qui reviennent par le neutre. C’est un modèle 30 mA. Coupe-t-il ?',
      etapes: [
        'Fuite = aller − retour = 12,000 − 11,965 = 0,035 A.',
        'Conversion : 0,035 A = 35 mA.',
        '35 mA est plus que la sensibilité de 30 mA.',
      ],
      reponse: 'Oui : la fuite (35 mA) dépasse 30 mA, il coupe.',
    },
    {
      enonce: 'Le tableau a un seul interrupteur différentiel 30 mA de type AC, qui protège tout, y compris la plaque de cuisson et le lave-linge. Qu’est-ce qui ne va pas ?',
      etapes: [
        'La norme demande au moins deux dispositifs différentiels 30 mA par logement : il en manque un.',
        'La plaque de cuisson et le lave-linge doivent être protégés par un différentiel de type A : le type AC ne convient pas.',
        'Solution : ajouter un interrupteur différentiel 30 mA de type A et y placer les circuits plaque et lave-linge.',
      ],
      reponse: 'Il faut au moins deux différentiels 30 mA, et un type A pour la plaque de cuisson et le lave-linge.',
    },
  ],
  quiz: [
    {
      id: 'm6-l2-q1',
      question: 'Que compare un différentiel ?',
      choix: [
        { texte: 'Le courant qui part par la phase et celui qui revient par le neutre', correct: true, explication: 'Oui : s’il y a une différence, du courant fuit ailleurs, peut-être à travers une personne.' },
        { texte: 'La tension et le courant', explication: 'Non : il compare deux courants, l’aller et le retour.' },
        { texte: 'Le courant et le calibre du câble', explication: 'Ça, c’est plutôt le rôle du disjoncteur. Le différentiel compare l’aller et le retour.' },
      ],
    },
    {
      id: 'm6-l2-q2',
      question: 'Quelle sensibilité protège les personnes dans un logement ?',
      choix: [
        { texte: '30 mA', correct: true, explication: 'Oui : les circuits du logement sont protégés par des différentiels 30 mA.' },
        { texte: '500 mA', explication: '500 mA, c’est la sensibilité du disjoncteur de branchement : elle protège plutôt contre l’incendie, pas les personnes.' },
        { texte: '16 A', explication: '16 A est un calibre de disjoncteur, pas une sensibilité de différentiel.' },
      ],
    },
    {
      id: 'm6-l2-q3',
      question: 'Un interrupteur différentiel protège-t-il contre la surcharge ?',
      choix: [
        { texte: 'Non, il faut des disjoncteurs en plus', correct: true, explication: 'Exact : l’interrupteur différentiel ne détecte que les fuites.' },
        { texte: 'Oui, il fait tout', explication: 'Non : c’est le disjoncteur différentiel qui fait tout. L’interrupteur différentiel ne voit que les fuites.' },
        { texte: 'Oui, mais seulement en courbe C', explication: 'Les courbes concernent les disjoncteurs. L’interrupteur différentiel ne protège pas contre la surcharge.' },
      ],
    },
    {
      id: 'm6-l2-q4',
      question: 'Quel type de différentiel est exigé pour la plaque de cuisson et le lave-linge ?',
      choix: [
        { texte: 'Type A', correct: true, explication: 'Oui : leur électronique peut produire des fuites que le type AC ne détecte pas bien.' },
        { texte: 'Type AC', explication: 'Le type AC ne détecte pas les fuites avec une part de courant continu produites par ces appareils.' },
        { texte: 'Aucun différentiel', explication: 'Non : tous les circuits du logement sont protégés par un différentiel 30 mA.' },
      ],
    },
    {
      id: 'm6-l2-q5',
      question: 'À quoi sert le bouton test (T) ?',
      choix: [
        { texte: 'À vérifier que le différentiel coupe bien', correct: true, explication: 'Oui : il crée une petite fuite volontaire. S’il ne coupe pas, l’appareil est à remplacer.' },
        { texte: 'À réarmer le différentiel', explication: 'On réarme en remontant la manette. Le bouton test, lui, fait couper.' },
        { texte: 'À mesurer la tension', explication: 'Non : on mesure la tension avec un multimètre ou un VAT.' },
      ],
    },
    {
      id: 'm6-l2-q6',
      question: 'Une personne touche la phase et le neutre en même temps, sans contact avec la terre. Le différentiel la protège-t-il ?',
      choix: [
        { texte: 'Non : le courant repart par le neutre, il ne voit pas de fuite', correct: true, explication: 'Exact. C’est pourquoi on ne travaille jamais sous tension, même avec un différentiel.' },
        { texte: 'Oui, toujours', explication: 'Non : aller et retour restent égaux, il ne détecte rien. D’où la consignation obligatoire.' },
        { texte: 'Oui, si c’est un type A', explication: 'Le type ne change rien ici : aucun courant ne fuit vers la terre.' },
      ],
    },
  ],
}

export default lecon
