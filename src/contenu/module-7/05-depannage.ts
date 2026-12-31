import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm7-l5',
  titre: 'Le dépannage',
  objectif: 'Suivre une méthode de dépannage en 5 étapes et savoir quelles mesures faire, en sécurité, pour trouver une panne.',
  duree: 30,
  blocs: [
    { type: 'texte', texte: 'Dépanner, ce n’est pas changer des pièces au hasard : c’est **raisonner**. Un bon dépanneur suit une **méthode**, élimine les causes une par une, et prouve chaque hypothèse par une mesure.' },
    { type: 'exemple', titre: 'Le médecin', texte: 'Un médecin écoute le patient (les symptômes), réfléchit aux maladies possibles, fait des examens pour vérifier, soigne, puis contrôle que tout va mieux. Le dépanneur fait exactement pareil avec une installation.' },
    { type: 'schema', id: 'demarche-depannage', legende: 'La méthode en 5 étapes : constater, réfléchir, vérifier, réparer, contrôler.' },
    { type: 'titre', texte: 'Les cinq étapes' },
    { type: 'liste', items: [
      '**1. Constater** : poser des questions au client (depuis quand ? après quoi ? tout le temps ou parfois ?), observer (odeur de brûlé, trace noire, disjoncteur déclenché), essayer soi-même.',
      '**2. Réfléchir** : lire le schéma, repérer le circuit concerné, lister les **causes possibles**, de la plus probable à la moins probable.',
      '**3. Vérifier** : consigner, puis **tester chaque hypothèse** par une mesure : VAT pour l’absence ou la présence de tension (selon les règles de l’habilitation), ohmmètre pour la continuité d’un fil ou d’un interrupteur, hors tension.',
      '**4. Réparer** : remplacer l’élément défectueux ou refaire la connexion.',
      '**5. Contrôler** : remettre sous tension, essayer, puis **expliquer** au client ce qui s’est passé.',
    ] },
    { type: 'titre', texte: 'Les pannes les plus fréquentes' },
    { type: 'liste', items: [
      '**Le disjoncteur coupe tout de suite** quand on le remonte : court-circuit probable (fil écrasé, appareil en défaut). On débranche les appareils un par un pour trouver le coupable.',
      '**Le différentiel coupe** : fuite à la terre (appareil humide, défaut d’isolement). Même méthode : on isole les circuits, puis les appareils.',
      '**Une lampe ne s’allume pas** : ampoule, interrupteur, connexion desserrée, fil coupé. On teste du plus simple au plus compliqué.',
      '**Une prise ne marche pas** : disjoncteur, connexion au repiquage, fil desserré dans une boîte.',
    ] },
    { type: 'texte', texte: 'Une astuce classique : la **méthode par moitié**. Sur une chaîne de prises repiquées, on teste au milieu : si c’est bon, la panne est après ; sinon, avant. On divise ainsi la zone de recherche par deux à chaque mesure.' },
    { type: 'attention', texte: 'Pour un apprenti, le dépannage se fait toujours avec un formateur et en respectant son niveau d’habilitation. Les mesures de recherche de panne sous tension sont réservées aux personnes habilitées pour cela (par exemple BR). En formation, on s’entraîne sur des maquettes, jamais sur une installation sous tension sans encadrement.' },
    { type: 'aVerifier', texte: 'Les opérations autorisées selon l’habilitation (BR, BS, B1V…) sont fixées par la norme NF C 18-510, présentée au module 2. Vérifiez les limites exactes de votre habilitation avec votre formateur ou votre employeur.' },
  ],
  aRetenir: [
    'Méthode : constater, réfléchir, vérifier, réparer, contrôler.',
    'Toujours lire le schéma et lister les causes avant de mesurer.',
    'Hors tension : ohmmètre pour la continuité. Tension : VAT, selon l’habilitation.',
    'Disjoncteur qui coupe aussitôt : court-circuit. Différentiel : fuite à la terre.',
    'Méthode par moitié pour trouver vite une coupure dans une chaîne.',
  ],
  exercices: [
    {
      enonce: 'Dans un salon, 5 prises sont repiquées les unes après les autres (P1 à P5) depuis le tableau. P3, P4 et P5 ne fonctionnent plus ; P1 et P2 marchent. Où chercher ?',
      etapes: [
        'Constater : P1 et P2 marchent, donc le disjoncteur et le début du circuit sont bons.',
        'Réfléchir : la panne est entre la sortie de P2 et l’entrée de P3 : connexion desserrée dans les bornes de repiquage de P2 ou de P3, ou fil coupé entre les deux.',
        'Vérifier : consigner le circuit, démonter P2 et P3, contrôler le serrage des fils et la continuité du câble P2-P3 à l’ohmmètre.',
        'Réparer : resserrer ou refaire la connexion défectueuse.',
        'Contrôler : remettre sous tension, tester les 5 prises.',
      ],
      reponse: 'Entre P2 et P3 : connexion de repiquage desserrée ou fil coupé.',
    },
    {
      enonce: 'Le différentiel d’une rangée coupe chaque fois qu’il pleut fort. Quelle démarche proposer ?',
      etapes: [
        'Constater : la panne est liée à la pluie, donc probablement à l’humidité.',
        'Réfléchir : circuits ou appareils exposés : prises et éclairages extérieurs, boîte de dérivation dans un mur humide.',
        'Vérifier : ouvrir un à un les disjoncteurs de la rangée pour voir lequel provoque la coupure ; inspecter ses appareils extérieurs (eau dans une prise, un luminaire).',
        'Réparer : remplacer l’appareil abîmé, refaire l’étanchéité.',
        'Contrôler : tester le différentiel (bouton T), essayer par temps humide.',
      ],
      reponse: 'Chercher une fuite due à l’eau sur un circuit extérieur, en isolant les circuits un par un.',
    },
  ],
  quiz: [
    {
      id: 'm7-l5-q1',
      question: 'Quelle est la première étape d’un dépannage ?',
      choix: [
        { texte: 'Constater : questionner, observer, essayer', correct: true, explication: 'Oui : on commence par bien comprendre la panne.' },
        { texte: 'Remplacer le disjoncteur', explication: 'Non : on ne change pas une pièce sans avoir trouvé la cause.' },
        { texte: 'Démonter toutes les prises', explication: 'Inutile et long : il faut d’abord constater et réfléchir.' },
      ],
    },
    {
      id: 'm7-l5-q2',
      question: 'Un disjoncteur recoupe immédiatement quand on le remonte. Cause la plus probable ?',
      choix: [
        { texte: 'Un court-circuit', correct: true, explication: 'Oui : un courant énorme fait réagir aussitôt le déclencheur magnétique.' },
        { texte: 'Une ampoule grillée', explication: 'Une ampoule grillée ne fait rien couper : le circuit est juste ouvert.' },
        { texte: 'Un abonnement trop faible', explication: 'Dans ce cas, c’est le disjoncteur de branchement qui couperait, pas un disjoncteur de circuit à chaque remontée.' },
      ],
    },
    {
      id: 'm7-l5-q3',
      question: 'Pour vérifier la continuité d’un fil, on utilise…',
      choix: [
        { texte: 'L’ohmmètre, hors tension', correct: true, explication: 'Oui : un fil en bon état a une résistance presque nulle.' },
        { texte: 'Le VAT, sous tension', explication: 'Le VAT sert à vérifier l’absence de tension, pas la continuité.' },
        { texte: 'La pince ampèremétrique, hors tension', explication: 'Hors tension, aucun courant ne passe : la pince n’indique rien.' },
      ],
    },
    {
      id: 'm7-l5-q4',
      question: 'Qu’est-ce que la méthode par moitié ?',
      choix: [
        { texte: 'Tester au milieu d’une chaîne pour diviser la zone de recherche par deux', correct: true, explication: 'Oui : on trouve la panne en très peu de mesures.' },
        { texte: 'Réparer seulement la moitié des prises', explication: 'Non : c’est une méthode de recherche.' },
        { texte: 'Travailler à moitié sous tension', explication: 'Jamais : on travaille hors tension.' },
      ],
    },
    {
      id: 'm7-l5-q5',
      question: 'Le différentiel coupe quand on branche un lave-linge. Que soupçonner ?',
      choix: [
        { texte: 'Une fuite de courant à la terre dans le lave-linge', correct: true, explication: 'Oui : défaut d’isolement dans l’appareil (souvent la résistance de chauffe).' },
        { texte: 'Un câble trop gros', explication: 'Un câble trop gros ne fait pas couper un différentiel.' },
        { texte: 'Une ampoule grillée', explication: 'Rien à voir : le différentiel détecte une fuite.' },
      ],
    },
    {
      id: 'm7-l5-q6',
      question: 'Quelle est la dernière étape du dépannage ?',
      choix: [
        { texte: 'Contrôler le bon fonctionnement et expliquer au client', correct: true, explication: 'Oui : on vérifie que tout marche et on informe le client.' },
        { texte: 'Partir dès que la pièce est changée', explication: 'Non : il faut essayer et contrôler avant de partir.' },
        { texte: 'Laisser l’installation hors tension', explication: 'Non : on remet sous tension et on vérifie que tout fonctionne.' },
      ],
    },
  ],
}

export default lecon
