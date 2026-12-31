import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm2-l3',
  titre: 'La consignation',
  objectif: 'Connaître les étapes qui permettent de travailler sur une installation en étant sûr qu’elle est hors tension et qu’elle le restera.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Règle d’or de l’électricien : **on travaille hors tension**. Mais « couper le disjoncteur » ne suffit pas. Et si quelqu’un le remettait pendant que vous travaillez ? Et si vous aviez coupé le mauvais ? La **consignation** est la procédure qui répond à ces risques.' },
    { type: 'exemple', titre: 'Au garage', texte: 'Un mécanicien qui travaille sous une voiture levée ne se contente pas de « ne pas toucher au bouton » : il bloque le pont. La consignation, c’est pareil : on bloque l’installation dans un état sûr.' },
    { type: 'schema', id: 'consignation', legende: 'Les étapes de la consignation. On parle souvent des « 5 étapes » (de séparer à mettre à la terre), précédées de la pré-identification.' },
    { type: 'titre', texte: 'Les étapes en détail' },
    { type: 'liste', items: [
      '**Pré-identifier** : sur les plans et schémas, repérer l’ouvrage sur lequel on va travailler et les appareils qui l’alimentent.',
      '**Séparer** : ouvrir l’appareil de séparation (disjoncteur, sectionneur…) pour couper **tous** les conducteurs actifs (phases **et** neutre) de toutes les sources possibles.',
      '**Condamner** : bloquer cet appareil en position ouverte, par un **cadenas** personnel dont vous gardez la clé, et poser une **pancarte** (« Consignation – ne pas manœuvrer »).',
      '**Identifier** : sur le lieu de travail, s’assurer que l’ouvrage devant soi est bien celui qui a été séparé (étiquettes, repérage des câbles).',
      '**Vérifier l’absence de tension (VAT)** : avec un **vérificateur d’absence de tension** conforme, sur tous les conducteurs, le plus près possible du lieu de travail.',
      '**Mettre à la terre et en court-circuit (MALT-CC)** : relier tous les conducteurs entre eux et à la terre. Si l’installation était remise sous tension par erreur, le court-circuit ferait immédiatement déclencher la protection.',
    ] },
    { type: 'titre', texte: 'Le vérificateur d’absence de tension (VAT)' },
    { type: 'texte', texte: 'C’est un appareil spécial, fait pour cela (norme NF EN 61243-3). On le **teste avant** sur une source connue sous tension (ou avec son testeur intégré), on vérifie l’absence de tension, puis on le **teste après** : on prouve ainsi qu’il fonctionnait pendant la vérification.' },
    { type: 'attention', texte: 'Un multimètre n’est pas un VAT : une erreur de calibre ou de branchement peut afficher 0 V alors que la tension est présente. Ne vérifiez jamais l’absence de tension avec un multimètre ou un tournevis testeur.' },
    { type: 'aVerifier', texte: 'MALT-CC en basse tension : elle est obligatoire en haute tension. En basse tension, elle est exigée quand il existe un risque (tension induite, réalimentation possible, lignes aériennes, condensateurs…). Les cas précis sont définis par la norme NF C 18-510, que nous n’avons pas pu consulter en entier (texte payant). Suivez les consignes de votre formateur.' },
    { type: 'titre', texte: 'Qui consigne ? Et la déconsignation' },
    { type: 'texte', texte: 'La consignation est réalisée par un **chargé de consignation** (habilitation **BC**), qui remet une attestation au chargé de travaux. Un chargé d’intervention générale (**BR**) peut consigner lui-même pour sa propre intervention. La **déconsignation** (remise sous tension) suit les étapes en sens inverse, seulement quand tout le monde a quitté la zone et que le travail est terminé.' },
  ],
  aRetenir: [
    'Couper ne suffit pas : il faut consigner.',
    'Étapes : (pré-identifier) séparer, condamner, identifier, VAT, MALT-CC.',
    'Condamner = cadenas personnel + pancarte.',
    'VAT : avec un vérificateur d’absence de tension, testé avant ET après. Jamais avec un multimètre.',
  ],
  exercices: [
    {
      enonce: 'Vous devez remplacer une prise dans une chambre. Décrivez comment vous mettez le circuit en sécurité.',
      etapes: [
        'Pré-identifier : au tableau, repérer le disjoncteur qui alimente les prises de la chambre (étiquettes).',
        'Séparer : ouvrir ce disjoncteur (il coupe phase et neutre).',
        'Condamner : poser un verrou de condamnation et un cadenas sur le disjoncteur, avec une pancarte.',
        'Identifier : devant la prise, vérifier que c’est bien elle qui dépend de ce circuit.',
        'VAT : tester le VAT, vérifier l’absence de tension sur la prise (entre phase, neutre et terre deux à deux), puis tester à nouveau le VAT.',
        'Seulement ensuite : démonter la prise.',
      ],
      reponse: 'Séparer au tableau, condamner (cadenas + pancarte), identifier sur place, vérifier l’absence de tension avec un VAT testé avant et après.',
    },
    {
      enonce: 'Votre collègue vérifie l’absence de tension avec son multimètre, sur le calibre « ohms ». L’écran affiche « 0 ». Que lui dites-vous ?',
      etapes: [
        'Sur le calibre ohms, un multimètre ne mesure pas de tension : l’affichage ne prouve rien.',
        'De façon générale, un multimètre n’est pas un VAT (risque d’erreur de calibre ou de cordon débranché).',
        'Il faut utiliser un VAT conforme, testé avant et après.',
      ],
      reponse: 'Ce test ne vaut rien : on refait la vérification avec un VAT, testé avant et après.',
    },
  ],
  quiz: [
    {
      id: 'm2-l3-q1',
      question: 'Quel est l’ordre correct des étapes de la consignation ?',
      choix: [
        { texte: 'Séparer, condamner, identifier, VAT, MALT-CC', correct: true, explication: 'Oui (après la pré-identification sur les schémas).' },
        { texte: 'VAT, séparer, condamner, identifier, MALT-CC', explication: 'La vérification d’absence de tension se fait APRÈS avoir séparé : avant, la tension est forcément présente !' },
        { texte: 'Séparer, VAT, condamner, MALT-CC, identifier', explication: 'On condamne juste après avoir séparé (pour que personne ne remette), et on identifie le bon ouvrage avant de vérifier l’absence de tension.' },
      ],
    },
    {
      id: 'm2-l3-q2',
      question: 'À quoi sert l’étape « condamner » ?',
      choix: [
        { texte: 'Empêcher que quelqu’un remette le courant pendant le travail', correct: true, explication: 'Oui : cadenas personnel (vous gardez la clé) + pancarte.' },
        { texte: 'Couper le courant', explication: 'Couper, c’est l’étape « séparer ». Condamner, c’est bloquer la coupure pour qu’elle ne puisse pas être annulée.' },
        { texte: 'Vérifier qu’il n’y a plus de tension', explication: 'Ça, c’est la VAT. Condamner, c’est bloquer l’appareil de coupure en position ouverte.' },
      ],
    },
    {
      id: 'm2-l3-q3',
      question: 'Avec quel appareil vérifie-t-on l’absence de tension ?',
      choix: [
        { texte: 'Un vérificateur d’absence de tension (VAT)', correct: true, explication: 'Oui : un appareil conforme à sa norme, testé avant et après la vérification.' },
        { texte: 'Un multimètre', explication: 'Un multimètre n’est pas fait pour cela : une erreur de calibre ou de branchement peut afficher 0 alors que c’est sous tension.' },
        { texte: 'Un tournevis testeur', explication: 'Le tournevis testeur n’est pas fiable : il dépend de votre contact avec la terre. Il n’est pas autorisé pour la VAT.' },
      ],
    },
    {
      id: 'm2-l3-q4',
      question: 'Pourquoi teste-t-on le VAT avant ET après la vérification ?',
      choix: [
        { texte: 'Pour prouver qu’il fonctionnait au moment de la vérification', correct: true, explication: 'Oui : s’il était en panne, il afficherait « pas de tension » à tort. Le test après prouve qu’il marchait encore.' },
        { texte: 'Pour charger sa pile', explication: 'Le test ne charge rien : il vérifie que l’appareil fonctionne.' },
        { texte: 'C’est inutile si le VAT est neuf', explication: 'Même neuf, un appareil peut tomber en panne. Le test avant/après est systématique.' },
      ],
    },
    {
      id: 'm2-l3-q5',
      question: 'Lors de la séparation, quels conducteurs faut-il couper ?',
      choix: [
        { texte: 'Tous les conducteurs actifs : phase(s) et neutre', correct: true, explication: 'Oui : le neutre peut être porté à une tension dangereuse en cas de défaut. On coupe tous les actifs.' },
        { texte: 'Seulement la phase', explication: 'Le neutre est aussi un conducteur actif et peut présenter une tension dangereuse. On coupe phase(s) ET neutre.' },
        { texte: 'Seulement le conducteur de terre', explication: 'On ne coupe jamais la terre : elle protège. On sépare les conducteurs actifs (phases et neutre).' },
      ],
    },
    {
      id: 'm2-l3-q6',
      question: 'Pourquoi met-on en court-circuit et à la terre ?',
      choix: [
        { texte: 'Si le courant est remis par erreur, la protection déclenche immédiatement et le travailleur est protégé', correct: true, explication: 'Oui : c’est une dernière barrière en cas de réalimentation ou de tension induite.' },
        { texte: 'Pour tester le disjoncteur', explication: 'Ce n’est pas un test : c’est une protection pendant le travail, au cas où la tension reviendrait.' },
        { texte: 'Pour décharger la batterie du VAT', explication: 'Aucun rapport avec le VAT : la MALT-CC protège contre un retour de tension.' },
      ],
    },
  ],
}

export default lecon
