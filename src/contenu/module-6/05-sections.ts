import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm6-l5',
  titre: 'Choisir la section et la protection',
  objectif: 'Savoir associer la bonne section de câble et le bon calibre de disjoncteur à un circuit, avec la règle Ib ≤ In ≤ Iz.',
  duree: 30,
  blocs: [
    { type: 'texte', texte: 'Un câble trop fin chauffe (module 1 : la résistance d’un fil augmente quand sa section diminue). Le disjoncteur est là pour couper **avant** que le câble chauffe trop. Il faut donc toujours choisir **ensemble** la section du câble et le calibre du disjoncteur.' },
    { type: 'exemple', titre: 'Le tuyau et le robinet', texte: 'Un tuyau d’arrosage fin ne supporte pas le débit d’une borne d’incendie : il éclaterait. Le disjoncteur, c’est un limiteur de débit réglé pour que le tuyau (le câble) ne soit jamais dépassé.' },
    { type: 'titre', texte: 'Trois courants à comparer' },
    { type: 'liste', items: [
      '**Ib, le courant d’emploi** : le courant que demandent les appareils du circuit (on le calcule avec I = P ÷ U).',
      '**In, le calibre** du disjoncteur : le courant à partir duquel il finit par couper.',
      '**Iz, le courant admissible** du câble : le courant que le câble supporte en permanence sans trop chauffer. Il dépend de la section, mais aussi de la façon dont le câble est posé (encastré, groupé avec d’autres…).',
    ] },
    { type: 'schema', id: 'ib-in-iz', legende: 'La règle d’or : le calibre du disjoncteur est au moins égal au besoin des appareils, et jamais plus grand que ce que le câble supporte.' },
    { type: 'formule', formule: 'Ib ≤ In ≤ Iz', legende: ['Ib ≤ In : les appareils ne font pas couper le disjoncteur en marche normale', 'In ≤ Iz : le disjoncteur coupe avant que le câble chauffe trop'] },
    { type: 'titre', texte: 'Les associations courantes du logement (cuivre, 230 V)' },
    { type: 'liste', items: [
      '**1,5 mm² → disjoncteur 16 A** : éclairage (8 points lumineux max.), prises (8 max.), volets roulants…',
      '**2,5 mm² → disjoncteur 20 A** : prises (12 max.), lave-linge, lave-vaisselle, four, congélateur (circuits spécialisés).',
      '**6 mm² → disjoncteur 32 A** : plaque de cuisson ou cuisinière en monophasé.',
    ] },
    { type: 'texte', texte: 'Ces associations sont celles qu’on retrouve dans les tableaux de choix des fabricants pour des longueurs habituelles dans une maison. Pour un très long câble, la **chute de tension** (la tension perdue dans le fil) peut obliger à prendre une section plus grosse.' },
    { type: 'attention', texte: 'On peut mettre un disjoncteur plus petit sur un gros câble (16 A sur du 2,5 mm²), jamais l’inverse : un 20 A sur du 1,5 mm² laisse le câble chauffer sans couper. Risque d’incendie.' },
    { type: 'aVerifier', texte: 'Les trois associations (1,5 mm²/16 A, 2,5 mm²/20 A, 6 mm²/32 A) sont données de la même façon par les fabricants et fournisseurs d’énergie pour le logement. D’autres combinaisons existent (par exemple pour les disjoncteurs 10 A ou 25 A, ou en aluminium) et les valeurs exactes de Iz dépendent du mode de pose et des tableaux de la norme, que nous n’avons pas pu consulter. Pour un cas réel, utilisez les tableaux à jour de la NF C 15-100 ou d’un fabricant.' },
  ],
  aRetenir: [
    'Ib (besoin des appareils) ≤ In (calibre du disjoncteur) ≤ Iz (ce que supporte le câble).',
    '1,5 mm² ↔ 16 A ; 2,5 mm² ↔ 20 A ; 6 mm² ↔ 32 A (logement, cuivre).',
    'Jamais de disjoncteur plus fort que ce que supporte le câble.',
    'Un câble long peut demander une section plus grosse (chute de tension).',
  ],
  exercices: [
    {
      enonce: 'On installe une plaque de cuisson de 7 200 W en monophasé 230 V. Quel calibre de disjoncteur et quelle section de câble ?',
      etapes: [
        'Courant d’emploi : Ib = P ÷ U = 7 200 ÷ 230 ≈ 31,3 A.',
        'Il faut In ≥ Ib : le calibre normalisé juste au-dessus est 32 A.',
        'Pour un 32 A, on utilise du 6 mm² (Iz suffisant dans les conditions habituelles).',
        'On vérifie : 31,3 A ≤ 32 A ≤ Iz du 6 mm².',
      ],
      reponse: 'Disjoncteur 32 A et câble de 6 mm², sous un différentiel 30 mA de type A.',
    },
    {
      enonce: 'Un client veut remplacer le disjoncteur 16 A de son circuit de prises en 1,5 mm² par un 20 A « parce qu’il saute ». Que lui répondre ?',
      etapes: [
        'Règle : In ≤ Iz. Le 1,5 mm² est prévu pour un disjoncteur 16 A au maximum dans le logement.',
        'Avec un 20 A, le câble pourrait laisser passer jusqu’à 20 A sans coupure : il chaufferait.',
        'Solutions : répartir les appareils sur d’autres circuits, ou tirer un nouveau circuit en 2,5 mm² protégé en 20 A.',
      ],
      reponse: 'C’est interdit et dangereux (risque d’incendie). Il faut répartir les appareils ou créer un circuit en 2,5 mm².',
    },
  ],
  quiz: [
    {
      id: 'm6-l5-q1',
      question: 'Que veut dire la règle Ib ≤ In ≤ Iz ?',
      choix: [
        { texte: 'Besoin des appareils ≤ calibre du disjoncteur ≤ ce que supporte le câble', correct: true, explication: 'Oui : le disjoncteur laisse fonctionner les appareils et coupe avant que le câble chauffe.' },
        { texte: 'Tension ≤ courant ≤ puissance', explication: 'Non : ces trois grandeurs n’ont pas la même unité. Ib, In et Iz sont trois courants.' },
        { texte: 'Le câble doit être plus petit que le disjoncteur', explication: 'C’est l’inverse : le câble doit supporter au moins le calibre du disjoncteur.' },
      ],
    },
    {
      id: 'm6-l5-q2',
      question: 'Quel disjoncteur associe-t-on à un circuit en 1,5 mm² dans un logement ?',
      choix: [
        { texte: '16 A', correct: true, explication: 'Oui : 1,5 mm² ↔ 16 A (éclairage, 8 prises au maximum).' },
        { texte: '20 A', explication: '20 A est trop fort pour du 1,5 mm² : le câble pourrait chauffer. 20 A va avec du 2,5 mm².' },
        { texte: '32 A', explication: 'Beaucoup trop fort : 32 A va avec du 6 mm².' },
      ],
    },
    {
      id: 'm6-l5-q3',
      question: 'Quelle section pour un circuit protégé par un disjoncteur 20 A ?',
      choix: [
        { texte: '2,5 mm²', correct: true, explication: 'Oui : 2,5 mm² ↔ 20 A.' },
        { texte: '1,5 mm²', explication: 'Trop fin pour 20 A : il est prévu pour 16 A.' },
        { texte: '0,75 mm²', explication: 'Beaucoup trop fin : c’est une section de cordon d’appareil, pas de circuit.' },
      ],
    },
    {
      id: 'm6-l5-q4',
      question: 'Un appareil de 3 450 W en 230 V : quel courant d’emploi Ib ?',
      choix: [
        { texte: '15 A', correct: true, explication: 'Oui : Ib = 3 450 ÷ 230 = 15 A.' },
        { texte: '793 500 A', explication: 'Il fallait diviser, pas multiplier : I = P ÷ U.' },
        { texte: '0,07 A', explication: 'Le calcul est inversé : I = P ÷ U = 3 450 ÷ 230 = 15 A.' },
      ],
    },
    {
      id: 'm6-l5-q5',
      question: 'Peut-on protéger un câble de 2,5 mm² par un disjoncteur 16 A ?',
      choix: [
        { texte: 'Oui : un calibre plus petit protège encore mieux le câble', correct: true, explication: 'Exact : In ≤ Iz reste vrai. Le circuit supporte simplement moins d’appareils.' },
        { texte: 'Non, c’est interdit', explication: 'C’est permis : le danger, c’est un disjoncteur trop fort, pas trop faible.' },
        { texte: 'Seulement en courbe D', explication: 'La courbe n’a rien à voir ici : un 16 A sur du 2,5 mm² respecte In ≤ Iz.' },
      ],
    },
    {
      id: 'm6-l5-q6',
      question: 'Pourquoi un câble très long peut-il demander une section plus grosse ?',
      choix: [
        { texte: 'À cause de la chute de tension dans le fil', correct: true, explication: 'Oui : plus le fil est long, plus il résiste ; une section plus grosse compense.' },
        { texte: 'Parce que le disjoncteur est plus loin', explication: 'Non : c’est la résistance du fil (longueur) qui fait perdre de la tension.' },
        { texte: 'Parce que le courant va plus vite', explication: 'La vitesse du courant n’intervient pas. C’est la chute de tension.' },
      ],
    },
  ],
}

export default lecon
