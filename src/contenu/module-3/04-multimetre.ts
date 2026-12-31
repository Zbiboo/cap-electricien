import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm3-l4',
  titre: 'Le multimètre',
  objectif: 'Savoir mesurer une tension, un courant et une résistance avec un multimètre, et éviter les erreurs dangereuses.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Le **multimètre** est un appareil qui regroupe plusieurs appareils de mesure : un **voltmètre** (tension), un **ampèremètre** (courant) et un **ohmmètre** (résistance). La plupart savent aussi tester la **continuité** : ils sonnent si le courant peut passer d’un point à un autre.' },
    { type: 'titre', texte: 'Le sélecteur et les bornes' },
    { type: 'liste', items: [
      '**V~** : tension alternative. **V⎓** (trait plein et pointillés) : tension continue.',
      '**A** : courant. **Ω** : résistance. Symbole de haut-parleur : test de continuité.',
      'Borne **COM** : on y branche toujours le cordon **noir**.',
      'Borne **V Ω** : le cordon **rouge** pour mesurer une tension ou une résistance.',
      'Borne **A** (ou 10 A) : le cordon rouge, **seulement** pour mesurer un courant. Elle est protégée par un fusible.',
    ] },
    { type: 'texte', texte: 'Le **calibre** est la valeur maximale que l’appareil peut mesurer sur cette position. Si on ne connaît pas la valeur à mesurer, on commence par le calibre le plus grand. Beaucoup d’appareils choisissent le calibre tout seuls (« autorange »).' },
    { type: 'schema', id: 'multimetre-branchement', legende: 'Le voltmètre se branche en parallèle : une pointe de chaque côté du composant, sans rien débrancher. L’ampèremètre se branche en série : on ouvre le circuit et le courant doit passer à travers l’appareil.' },
    { type: 'titre', texte: 'Les trois mesures' },
    { type: 'liste', items: [
      '**Tension** : sélecteur sur V, cordons sur COM et V. On pose les pointes **de part et d’autre** du composant (en parallèle).',
      '**Courant** : sélecteur sur A, cordon rouge sur la borne A. On **ouvre** le circuit et on y insère l’appareil (en série). Sur une installation, on préfère la pince ampèremétrique (leçon suivante).',
      '**Résistance** : sélecteur sur Ω, **circuit hors tension**, composant de préférence débranché. Sous tension, la mesure est fausse et l’appareil peut être abîmé.',
    ] },
    { type: 'exemple', titre: 'Sur une pile', texte: 'Pour savoir si une pile de 9 V est encore bonne : sélecteur sur V⎓, noir sur COM, rouge sur V. On pose le rouge sur le + et le noir sur le −. L’écran affiche par exemple 9,3 V : la pile est bonne. Si on inverse les pointes, l’écran affiche −9,3 V : pas de danger, c’est juste le signe qui change.' },
    { type: 'attention', texte: 'L’erreur la plus dangereuse : laisser le cordon rouge dans la borne **A** puis mesurer une tension. L’ampèremètre ayant une résistance presque nulle, cela fait un **court-circuit** à travers l’appareil : fusible grillé, ou arc électrique. Vérifiez toujours la borne et le sélecteur **avant** de poser les pointes.' },
    { type: 'titre', texte: 'Les catégories de mesure (CAT)' },
    { type: 'schema', id: 'categories-mesure', legende: 'Plus on est près de l’origine de l’installation, plus les surtensions possibles sont fortes. Un appareil « CAT III 600 V » peut être utilisé jusqu’à la catégorie III et jusqu’à 600 V, pas en CAT IV.' },
    { type: 'texte', texte: 'Sur l’appareil et sur les cordons, on lit une **catégorie** (CAT II, III ou IV) et une tension, par exemple « CAT III 600 V ». Elle indique où l’appareil peut être utilisé sans danger en cas de surtension (norme NF EN 61010).' },
    { type: 'attention', texte: 'Mesurer une tension sur le secteur est une opération **sous tension** : elle demande une habilitation (par exemple BR ou BE Mesurage). Pour vous entraîner, mesurez uniquement des piles et des circuits de très basse tension.' },
  ],
  aRetenir: [
    'Noir sur COM. Rouge sur V Ω (tension, résistance) ou sur A (courant seulement).',
    'Tension : en parallèle. Courant : en série. Résistance : hors tension.',
    'Calibre inconnu → on commence par le plus grand.',
    'Ne jamais mesurer une tension avec le cordon sur la borne A.',
    'Choisir un appareil de la bonne catégorie (CAT).',
  ],
  exercices: [
    {
      enonce: 'Vous voulez mesurer la tension aux bornes d’une petite lampe alimentée par une pile de 4,5 V. Donnez la position du sélecteur, des cordons et des pointes.',
      etapes: [
        'Pile = tension continue → sélecteur sur V⎓, calibre supérieur à 4,5 V (par exemple 20 V).',
        'Cordon noir sur COM, cordon rouge sur V Ω.',
        'Tension → en parallèle : une pointe de chaque côté de la lampe, sans rien débrancher.',
      ],
      reponse: 'V⎓ (calibre 20 V ou auto), noir sur COM, rouge sur V, pointes de part et d’autre de la lampe.',
    },
    {
      enonce: 'Avec l’ohmmètre, vous mesurez une résistance hors tension : l’écran affiche 47. Le sélecteur est sur le calibre 200 Ω. Puis vous mesurez une autre résistance sur le calibre 20 kΩ : l’écran affiche 2,2. Quelles sont les deux valeurs en ohms ?',
      etapes: [
        'Sur le calibre 200 Ω, l’affichage est en ohms → 47 Ω.',
        'Sur le calibre 20 kΩ, l’affichage est en kilo-ohms → 2,2 kΩ.',
        '2,2 kΩ = 2,2 × 1 000 = 2 200 Ω.',
      ],
      reponse: '47 Ω et 2 200 Ω. (Regardez toujours l’unité affichée ou le calibre choisi.)',
    },
  ],
  quiz: [
    {
      id: 'm3-l4-q1',
      question: 'Comment branche-t-on un voltmètre ?',
      choix: [
        { texte: 'En parallèle, une pointe de chaque côté du composant', correct: true, explication: 'Oui : la tension se mesure entre deux points, sans rien débrancher.' },
        { texte: 'En série, en ouvrant le circuit', explication: 'C’est l’ampèremètre qui se branche en série. Le voltmètre se branche en parallèle.' },
        { texte: 'Sur un seul fil', explication: 'Une tension se mesure toujours entre deux points : une pointe de chaque côté.' },
      ],
    },
    {
      id: 'm3-l4-q2',
      question: 'Comment branche-t-on un ampèremètre ?',
      choix: [
        { texte: 'En série : on ouvre le circuit et le courant traverse l’appareil', correct: true, explication: 'Oui : pour compter le courant, il faut qu’il passe à travers l’appareil.' },
        { texte: 'En parallèle, comme le voltmètre', explication: 'Danger : un ampèremètre en parallèle fait un court-circuit. Il se branche en série.' },
        { texte: 'Entre la phase et la terre', explication: 'Cela ferait un court-circuit à travers l’appareil. L’ampèremètre se branche en série dans le circuit.' },
      ],
    },
    {
      id: 'm3-l4-q3',
      question: 'Dans quelle borne branche-t-on toujours le cordon noir ?',
      choix: [
        { texte: 'COM', correct: true, explication: 'Oui : COM (commun) reçoit toujours le cordon noir.' },
        { texte: 'A', explication: 'La borne A reçoit le cordon rouge, pour mesurer un courant. Le noir va sur COM.' },
        { texte: 'V Ω', explication: 'La borne V Ω reçoit le cordon rouge. Le noir va sur COM.' },
      ],
    },
    {
      id: 'm3-l4-q4',
      question: 'Pour mesurer une résistance, le circuit doit être…',
      choix: [
        { texte: 'Hors tension', correct: true, explication: 'Oui : l’ohmmètre envoie son propre petit courant. Une tension extérieure fausse la mesure et peut abîmer l’appareil.' },
        { texte: 'Sous tension', explication: 'Non : on mesure une résistance hors tension, sinon la mesure est fausse et l’appareil risque d’être abîmé.' },
        { texte: 'Peu importe', explication: 'Ça compte : une résistance se mesure hors tension.' },
      ],
    },
    {
      id: 'm3-l4-q5',
      question: 'Le cordon rouge est resté dans la borne A, et on mesure la tension d’une prise. Que se passe-t-il ?',
      choix: [
        { texte: 'Un court-circuit dans l’appareil : fusible grillé ou arc électrique', correct: true, explication: 'Oui : sur la borne A, l’appareil a une résistance presque nulle. C’est l’erreur la plus dangereuse.' },
        { texte: 'L’appareil affiche 230 V normalement', explication: 'Non : sur la borne A, l’appareil se comporte comme un fil. C’est un court-circuit.' },
        { texte: 'L’écran affiche une erreur, sans danger', explication: 'C’est dangereux : court-circuit, fusible grillé, voire arc électrique au visage.' },
      ],
    },
    {
      id: 'm3-l4-q6',
      question: 'On ne connaît pas la valeur de la tension à mesurer. Quel calibre choisir en premier ?',
      choix: [
        { texte: 'Le plus grand', correct: true, explication: 'Oui : puis on descend si besoin pour avoir plus de précision.' },
        { texte: 'Le plus petit', explication: 'Avec le plus petit calibre, on risque de dépasser ce que l’appareil peut mesurer. On commence par le plus grand.' },
        { texte: 'Celui du milieu', explication: 'Par prudence, on commence par le plus grand calibre.' },
      ],
    },
  ],
}

export default lecon
