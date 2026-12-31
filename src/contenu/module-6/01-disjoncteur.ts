import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm6-l1',
  titre: 'Le disjoncteur',
  objectif: 'Comprendre contre quoi protège un disjoncteur (surcharge et court-circuit), lire son calibre et sa courbe.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Un **disjoncteur** est un interrupteur automatique placé dans le tableau électrique, en tête de chaque circuit. Son rôle : **protéger les câbles** (et donc le logement) contre un courant trop fort, qui ferait chauffer les fils jusqu’à l’incendie. Quand il a coupé, on peut le **réarmer** (le remonter) une fois le problème réglé.' },
    { type: 'exemple', titre: 'Le fusible de la voiture… en mieux', texte: 'Un fusible fond quand le courant est trop fort : il faut le remplacer. Le disjoncteur fait le même travail, mais il suffit de remonter sa manette : il ne s’use pas à chaque coupure.' },
    { type: 'titre', texte: 'Deux dangers, deux mécanismes' },
    { type: 'liste', items: [
      '**La surcharge** : on demande un peu trop de courant pendant longtemps (radiateur + bouilloire + aspirateur sur la même multiprise). Le câble chauffe lentement. Le **déclencheur thermique** (une lame de métal qui se tord en chauffant) coupe au bout de quelques secondes à quelques minutes.',
      '**Le court-circuit** : la phase touche le neutre (ou la terre). Le courant devient énorme d’un coup. Le **déclencheur magnétique** (un électroaimant) coupe **instantanément**, en quelques millisecondes.',
    ] },
    { type: 'titre', texte: 'Ce qui est écrit dessus' },
    { type: 'liste', items: [
      '**Le calibre, noté In** (courant nominal) : par exemple **16 A** ou **20 A**. C’est le courant que le disjoncteur laisse passer en permanence sans couper. Au-dessus, il finit par couper.',
      '**La courbe** (lettre B, C ou D devant le calibre, ex. **C16**) : elle dit à partir de combien de fois le calibre il coupe **instantanément**.',
      '**Le pouvoir de coupure** (en A ou en kA, ex. 4500 A ou 6 kA) : le plus gros courant de court-circuit que l’appareil sait couper sans être détruit.',
    ] },
    { type: 'schema', id: 'courbes-disjoncteur', legende: 'Les courbes B, C et D indiquent à partir de combien de fois le calibre (In) le disjoncteur coupe instantanément, sur court-circuit.' },
    { type: 'liste', items: [
      '**Courbe B** (3 à 5 × In) : coupe tôt. Pour les grandes longueurs de câble.',
      '**Courbe C** (5 à 10 × In) : la plus courante, utilisée dans les logements.',
      '**Courbe D** (10 à 14 × In) : pour les appareils qui demandent un gros courant au démarrage (moteurs, transformateurs, postes à souder), afin d’éviter qu’il coupe à chaque mise en route.',
    ] },
    { type: 'texte', texte: 'Un disjoncteur ne coupe que la **phase** et le **neutre**. Il ne protège pas les personnes contre l’électrocution : pour cela, il faut un **différentiel** (leçon suivante).' },
    { type: 'attention', texte: 'Un disjoncteur qui « saute » signale un problème : ne le forcez jamais (ne le bloquez pas, ne le remplacez pas par un plus gros calibre). Cherchez la cause : appareil défectueux, trop d’appareils sur le circuit…' },
    { type: 'aVerifier', texte: 'Les plages des courbes (3–5, 5–10, 10–14 × In) sont celles de la norme des disjoncteurs domestiques (NF EN 60898), données par les fabricants. Les disjoncteurs industriels suivent une autre norme avec des plages un peu différentes. Le pouvoir de coupure minimal exigé dans un logement dépend du réseau : nous ne donnons pas de valeur obligatoire ici.' },
  ],
  aRetenir: [
    'Le disjoncteur protège les câbles contre la surcharge (thermique, lent) et le court-circuit (magnétique, instantané).',
    'Calibre In = courant supporté en permanence (16 A, 20 A, 32 A…).',
    'Courbe B, C ou D = à combien de fois In il coupe instantanément. C dans le logement.',
    'Il ne protège pas les personnes : c’est le rôle du différentiel.',
  ],
  exercices: [
    {
      enonce: 'Sur un circuit protégé par un disjoncteur C16, on branche un radiateur de 2 000 W et un fer à repasser de 2 300 W (tension 230 V). Le disjoncteur va-t-il finir par couper ?',
      etapes: [
        'Puissance totale : 2 000 + 2 300 = 4 300 W.',
        'Courant : I = P ÷ U = 4 300 ÷ 230 ≈ 18,7 A.',
        'Le calibre est 16 A : 18,7 A est au-dessus. C’est une surcharge.',
        'Le déclencheur thermique va chauffer et couper au bout d’un certain temps (pas instantanément).',
      ],
      reponse: 'Oui : environ 18,7 A pour un calibre de 16 A. Il coupera après un moment (surcharge, déclencheur thermique).',
    },
    {
      enonce: 'Un disjoncteur C16 : entre quelles valeurs de courant coupe-t-il instantanément en cas de court-circuit ?',
      etapes: [
        'Courbe C : coupure instantanée entre 5 et 10 fois le calibre.',
        '5 × 16 = 80 A.',
        '10 × 16 = 160 A.',
      ],
      reponse: 'Entre 80 A et 160 A.',
    },
  ],
  quiz: [
    {
      id: 'm6-l1-q1',
      question: 'Que protège d’abord un disjoncteur ?',
      choix: [
        { texte: 'Les câbles, contre un courant trop fort', correct: true, explication: 'Oui : il évite que les fils chauffent jusqu’à l’incendie.' },
        { texte: 'Les personnes, contre l’électrocution', explication: 'Non : un disjoncteur seul ne détecte pas une fuite à travers une personne. C’est le rôle du différentiel.' },
        { texte: 'Les appareils, contre les orages', explication: 'Non : contre la foudre, on utilise un parafoudre. Le disjoncteur protège les câbles.' },
      ],
    },
    {
      id: 'm6-l1-q2',
      question: 'Quel déclencheur réagit à un court-circuit ?',
      choix: [
        { texte: 'Le déclencheur magnétique, instantanément', correct: true, explication: 'Oui : l’électroaimant réagit en quelques millisecondes au courant énorme.' },
        { texte: 'Le déclencheur thermique, après quelques minutes', explication: 'Le thermique sert pour la surcharge (lente). Un court-circuit doit être coupé tout de suite.' },
        { texte: 'Le bouton test', explication: 'Le bouton test existe sur les différentiels, pas pour couper un court-circuit.' },
      ],
    },
    {
      id: 'm6-l1-q3',
      question: 'Que signifie « C20 » sur un disjoncteur ?',
      choix: [
        { texte: 'Courbe C, calibre 20 A', correct: true, explication: 'Oui : la lettre est la courbe, le nombre est le calibre en ampères.' },
        { texte: 'Câble de 20 mm²', explication: 'Non : la section du câble n’est pas écrite sur le disjoncteur. 20 est le calibre en ampères.' },
        { texte: 'Coupure en 20 secondes', explication: 'Non : C est la courbe de déclenchement et 20 le calibre (20 A).' },
      ],
    },
    {
      id: 'm6-l1-q4',
      question: 'Pour un moteur qui demande un gros courant au démarrage, quelle courbe choisit-on ?',
      choix: [
        { texte: 'La courbe D', correct: true, explication: 'Oui : elle coupe seulement au-delà de 10 à 14 × In, ce qui laisse passer le pic de démarrage.' },
        { texte: 'La courbe B', explication: 'La courbe B coupe tôt (3 à 5 × In) : elle risquerait de couper à chaque démarrage.' },
        { texte: 'Peu importe la courbe', explication: 'La courbe compte : avec B ou C, le pic de démarrage d’un moteur peut faire couper.' },
      ],
    },
    {
      id: 'm6-l1-q5',
      question: 'Trop d’appareils branchés sur une multiprise font chauffer le câble lentement. Comment s’appelle ce défaut ?',
      choix: [
        { texte: 'Une surcharge', correct: true, explication: 'Oui : un courant un peu trop fort pendant longtemps. Le thermique coupe.' },
        { texte: 'Un court-circuit', explication: 'Un court-circuit est un contact direct phase-neutre avec un courant énorme et immédiat.' },
        { texte: 'Un défaut d’isolement', explication: 'Un défaut d’isolement est une fuite de courant (vers la masse ou la terre). Ici, c’est juste trop de consommation.' },
      ],
    },
    {
      id: 'm6-l1-q6',
      question: 'Le disjoncteur d’un circuit saute souvent. Que faire ?',
      choix: [
        { texte: 'Chercher la cause (appareil en défaut, trop d’appareils…)', correct: true, explication: 'Oui : le disjoncteur signale un problème réel qu’il faut trouver.' },
        { texte: 'Le remplacer par un calibre plus fort', explication: 'Dangereux : le câble ne serait plus protégé et pourrait chauffer jusqu’à l’incendie.' },
        { texte: 'Le bloquer en position fermée', explication: 'Très dangereux : plus aucune protection. Il faut trouver la cause.' },
      ],
    },
  ],
}

export default lecon
