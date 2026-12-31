import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm2-l1',
  titre: 'Les dangers de l’électricité',
  objectif: 'Connaître les effets du courant sur le corps, les types de contact dangereux et les domaines de tension.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'L’électricité ne se voit pas, ne s’entend pas et ne se sent pas… jusqu’à l’accident. Connaître les dangers est la première compétence d’un électricien.' },
    { type: 'titre', texte: 'Électrisation et électrocution' },
    { type: 'liste', items: [
      '**Électrisation** : un courant traverse le corps. On peut s’en sortir avec une simple secousse… ou avec des blessures graves.',
      '**Électrocution** : électrisation qui entraîne la **mort**.',
    ] },
    { type: 'texte', texte: 'Ce qui fait les dégâts, c’est le **courant** (en ampères) qui traverse le corps. Il dépend de la tension touchée et de la résistance du corps (loi d’Ohm, I = U ÷ R). Une peau mouillée résiste beaucoup moins : le courant est alors plus fort.' },
    { type: 'schema', id: 'effets-courant', legende: 'Effets du courant alternatif sur le corps humain. Quelques dizaines de milliampères suffisent à tuer. Retenez 30 mA : c’est la sensibilité des « différentiels » qui protègent les personnes dans un logement.' },
    { type: 'aVerifier', texte: 'Ces seuils (0,5 / 10 / 30 / 75 mA / 1 A) sont les ordres de grandeur couramment enseignés en formation à l’habilitation. Les valeurs précises dépendent de la durée du passage du courant, de son trajet dans le corps et de la personne (elles sont étudiées dans la norme internationale CEI 60479). Ne les prenez pas pour des limites « sûres ».' },
    { type: 'titre', texte: 'Ce qui aggrave le danger' },
    { type: 'liste', items: [
      'L’**intensité** du courant et la **durée** du contact.',
      'Le **trajet** : main-main ou main-pieds, le courant traverse le cœur.',
      'L’**humidité** : peau mouillée, sol mouillé, salle de bains.',
      'Les **effets secondaires** : une secousse peut faire tomber d’une échelle.',
    ] },
    { type: 'titre', texte: 'Les autres dangers' },
    { type: 'liste', items: [
      '**Brûlures** : par le passage du courant (y compris à l’intérieur du corps) ou par un **arc électrique**.',
      '**Arc électrique** : un éclair très chaud et très lumineux lors d’un court-circuit. Il brûle la peau, abîme les yeux (rayons ultraviolets) et projette du métal fondu.',
      '**Incendie** : un câble qui chauffe, une mauvaise connexion.',
    ] },
    { type: 'titre', texte: 'Contact direct et contact indirect' },
    { type: 'liste', items: [
      '**Contact direct** : toucher une partie normalement sous tension. Exemple : un fil dénudé, les alvéoles d’une prise.',
      '**Contact indirect** : toucher une **masse** (la carcasse métallique d’un appareil) qui s’est retrouvée sous tension à cause d’un défaut. Exemple : la carrosserie d’une machine à laver, quand un fil abîmé touche l’intérieur. On ne peut pas le prévoir : c’est la terre et le différentiel qui protègent (module 6).',
    ] },
    { type: 'exemple', titre: 'Dans la maison', texte: 'Un enfant qui met une fourchette dans une prise : contact direct (les « éclipses » des prises modernes l’empêchent). Un lave-linge dont la carcasse « picote » quand on la touche : contact indirect, il y a un défaut, il faut couper et faire réparer.' },
    { type: 'titre', texte: 'Les domaines de tension' },
    { type: 'texte', texte: 'La réglementation classe les tensions par « domaines ». Plus le domaine est élevé, plus les règles de sécurité sont strictes.' },
    { type: 'schema', id: 'domaines-tension', legende: 'Domaines de tension en courant alternatif. En courant continu, les limites sont différentes : TBT jusqu’à 120 V, BT de 120 V à 1 500 V.' },
    { type: 'attention', texte: 'Ne travaillez jamais sous tension pour vous entraîner. Pour toute manipulation sur une installation : couper, condamner, vérifier l’absence de tension (leçon « consignation »). Et ne vous approchez jamais d’une ligne aérienne ou d’un câble tombé au sol.' },
  ],
  aRetenir: [
    'Électrisation = le courant traverse le corps. Électrocution = électrisation mortelle.',
    'C’est le courant qui tue : quelques dizaines de mA suffisent.',
    '30 mA = sensibilité du différentiel qui protège les personnes.',
    'Contact direct : partie sous tension. Contact indirect : masse mise sous tension par un défaut.',
    'Domaines en alternatif : TBT ≤ 50 V, BT ≤ 1 000 V, HTA ≤ 50 kV, HTB au-delà.',
  ],
  exercices: [
    {
      enonce: 'Une personne aux mains mouillées touche un fil à 230 V. On estime la résistance de son corps à 1 000 Ω (ordre de grandeur pour une peau humide). Quel courant la traverse ? Est-ce dangereux ?',
      etapes: [
        'Loi d’Ohm : I = U ÷ R.',
        'I = 230 ÷ 1 000 = 0,23 A.',
        'En milliampères : 0,23 × 1 000 = 230 mA.',
        'On compare au schéma : 230 mA est bien au-dessus de 75 mA (fibrillation du cœur).',
      ],
      reponse: 'Environ 230 mA : très probablement mortel. (La valeur de 1 000 Ω est une hypothèse d’exercice : la résistance réelle du corps varie beaucoup.)',
    },
    {
      enonce: 'Classez dans le bon domaine de tension (alternatif) : une ligne de 20 000 V ; une prise de 230 V ; un éclairage de jardin en 12 V ; un réseau de 400 V triphasé.',
      etapes: [
        'TBT : jusqu’à 50 V → 12 V.',
        'BT : de 50 V à 1 000 V → 230 V et 400 V.',
        'HTA : de 1 000 V à 50 000 V → 20 000 V (= 20 kV).',
      ],
      reponse: '12 V : TBT. 230 V et 400 V : BT. 20 000 V : HTA.',
    },
  ],
  quiz: [
    {
      id: 'm2-l1-q1',
      question: 'Quelle est la différence entre électrisation et électrocution ?',
      choix: [
        { texte: 'L’électrocution est une électrisation qui entraîne la mort', correct: true, explication: 'Oui : électrisation = passage du courant dans le corps ; électrocution = électrisation mortelle.' },
        { texte: 'C’est la même chose', explication: 'Non : on peut survivre à une électrisation. L’électrocution désigne l’issue mortelle.' },
        { texte: 'L’électrisation concerne la haute tension, l’électrocution la basse tension', explication: 'Les deux mots ne dépendent pas de la tension, mais de la conséquence : la mort pour l’électrocution.' },
      ],
    },
    {
      id: 'm2-l1-q2',
      question: 'À partir de quelle intensité (ordre de grandeur) la respiration peut-elle être paralysée ?',
      choix: [
        { texte: '30 mA', correct: true, explication: 'Oui : c’est pour ça que les différentiels qui protègent les personnes ont une sensibilité de 30 mA.' },
        { texte: '30 A', explication: '30 A, c’est mille fois plus ! Le corps humain est touché dès quelques dizaines de milliampères (mA).' },
        { texte: '0,5 mA', explication: '0,5 mA, c’est le seuil où l’on commence à sentir un picotement. La paralysie respiratoire arrive vers 30 mA.' },
      ],
    },
    {
      id: 'm2-l1-q3',
      question: 'Toucher la carcasse métallique d’un lave-linge en défaut, qui est passée sous tension, c’est un…',
      choix: [
        { texte: 'Contact indirect', correct: true, explication: 'Oui : on touche une masse qui ne devrait pas être sous tension, mais qui l’est à cause d’un défaut.' },
        { texte: 'Contact direct', explication: 'Le contact direct, c’est toucher une partie normalement sous tension (un fil nu). La carcasse est une masse : contact indirect.' },
        { texte: 'Ce n’est pas dangereux, c’est du métal', explication: 'Très dangereux : le métal conduit. C’est le rôle de la prise de terre et du différentiel de protéger contre ce défaut.' },
      ],
    },
    {
      id: 'm2-l1-q4',
      question: 'Dans quel domaine de tension se trouve une prise de 230 V alternatif ?',
      choix: [
        { texte: 'BT (basse tension)', correct: true, explication: 'Oui : en alternatif, la BT va de 50 V à 1 000 V.' },
        { texte: 'TBT (très basse tension)', explication: 'La TBT s’arrête à 50 V en alternatif. 230 V est en BT.' },
        { texte: 'HTA', explication: 'La HTA commence au-dessus de 1 000 V. 230 V est en BT.' },
      ],
    },
    {
      id: 'm2-l1-q5',
      question: 'Pourquoi est-ce plus dangereux d’avoir les mains mouillées ?',
      choix: [
        { texte: 'La peau mouillée résiste moins, donc un courant plus fort traverse le corps', correct: true, explication: 'Oui : I = U ÷ R. Si R diminue, I augmente pour une même tension.' },
        { texte: 'L’eau augmente la tension', explication: 'L’eau ne change pas la tension. Elle diminue la résistance du corps, ce qui augmente le courant.' },
        { texte: 'Ce n’est pas plus dangereux', explication: 'Si : la résistance de la peau baisse beaucoup quand elle est mouillée, le courant est donc plus fort.' },
      ],
    },
    {
      id: 'm2-l1-q6',
      question: 'Quel danger provoque un arc électrique ?',
      choix: [
        { texte: 'Des brûlures, des lésions des yeux et des projections de métal fondu', correct: true, explication: 'Oui : l’arc est un éclair très chaud et riche en ultraviolets. D’où l’écran facial et les vêtements adaptés.' },
        { texte: 'Aucun, s’il n’y a pas de contact avec le corps', explication: 'L’arc blesse à distance : chaleur, lumière intense et projections. Pas besoin de toucher.' },
        { texte: 'Seulement un bruit fort', explication: 'Le bruit est le moins grave : l’arc brûle et abîme les yeux.' },
      ],
    },
  ],
}

export default lecon
