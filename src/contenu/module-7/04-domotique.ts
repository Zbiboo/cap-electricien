import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm7-l4',
  titre: 'Domotique et gestion de l’énergie',
  objectif: 'Connaître les appareils qui automatisent et économisent l’énergie : contacteur heures creuses, programmateur, délesteur, détecteur, domotique.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'La **domotique** regroupe tout ce qui **automatise** la maison : lumières qui s’allument seules, volets qui se ferment à heure fixe, chauffage qui baisse la nuit. Beaucoup de ces automatismes servent aussi à **économiser l’énergie**.' },
    { type: 'exemple', titre: 'Le majordome', texte: 'Imaginez un majordome qui ferme les volets au coucher du soleil, lance le chauffe-eau quand l’électricité coûte moins cher et éteint les lumières des pièces vides. La domotique, c’est ce majordome, en version électrique.' },
    { type: 'titre', texte: 'Le contacteur heures creuses' },
    { type: 'texte', texte: 'Avec un abonnement « heures pleines / heures creuses », l’électricité coûte moins cher à certaines heures (souvent la nuit). Le **contacteur heures creuses** (ou contacteur jour/nuit) met en marche le **chauffe-eau** seulement pendant ces heures. Le compteur lui envoie un signal ; sa bobine ferme alors le contact de puissance.' },
    { type: 'schema', id: 'contacteur-hc', legende: 'Comme pour le moteur : un circuit de commande (signal du compteur → bobine) et un circuit de puissance (disjoncteur → contact → chauffe-eau).' },
    { type: 'liste', items: [
      'Il a un **sélecteur à 3 positions** : **0** (arrêt), **AUTO** (heures creuses seulement), **I** (marche forcée, par exemple si l’eau chaude manque).',
      'Il ne **protège pas** : il faut un disjoncteur en amont, sur le circuit de puissance.',
    ] },
    { type: 'titre', texte: 'Les autres appareils' },
    { type: 'liste', items: [
      '**L’interrupteur horaire (programmateur)** : il allume et éteint un circuit à des heures programmées (éclairage extérieur, ventilation).',
      '**Le délesteur** : il surveille la consommation totale. Si elle approche de la limite de l’abonnement, il coupe **momentanément** des circuits non prioritaires (chauffage par exemple) pour éviter que le disjoncteur de branchement ne coupe toute la maison.',
      '**Le détecteur de présence ou de mouvement** : il allume l’éclairage quand quelqu’un passe et l’éteint ensuite (couloirs, garages, extérieurs).',
      '**Le gestionnaire d’énergie et le thermostat programmable** : ils pilotent le chauffage pièce par pièce (confort la journée, réduit la nuit).',
    ] },
    { type: 'titre', texte: 'La domotique « connectée »' },
    { type: 'texte', texte: 'Les appareils peuvent communiquer entre eux par un **bus filaire** (un câble dédié qui relie tous les appareils, comme le standard **KNX**), ou par **radio** (sans fil). Un smartphone ou une box permet alors de tout piloter et de créer des **scénarios** (« je pars » : tout s’éteint, les volets se ferment).' },
    { type: 'attention', texte: 'Un appareil commandé à distance peut se mettre en route sans prévenir. Avant d’intervenir sur un circuit automatisé (chauffe-eau, volet, éclairage programmé), on consigne au tableau : couper la commande ne suffit pas.' },
    { type: 'aVerifier', texte: 'Les calibres souvent cités pour le chauffe-eau (circuit de puissance en 2,5 mm² protégé par 20 A, commande protégée par un disjoncteur 2 A) viennent de guides de fournisseurs d’énergie, pas du texte de la norme. Le câblage du signal heures creuses dépend du compteur (bornes C1/C2 sur le Linky). Le choix d’un système domotique dépend du projet : il n’y a pas de standard unique.' },
  ],
  aRetenir: [
    'Contacteur heures creuses : lance le chauffe-eau aux heures creuses ; sélecteur 0 / AUTO / I ; ne protège pas.',
    'Interrupteur horaire : allume et éteint aux heures programmées.',
    'Délesteur : coupe des circuits non prioritaires pour éviter de dépasser l’abonnement.',
    'Détecteur : allume quand quelqu’un passe.',
    'Domotique : bus filaire (KNX) ou radio, pilotage et scénarios.',
  ],
  exercices: [
    {
      enonce: 'Un client se plaint de ne plus avoir d’eau chaude le matin. Le chauffe-eau est sur un contacteur heures creuses. Quelles vérifications simples faire en premier ?',
      etapes: [
        'Regarder la position du sélecteur : sur 0, le chauffe-eau n’est jamais alimenté.',
        'Vérifier le disjoncteur du chauffe-eau au tableau : s’il a déclenché, chercher pourquoi.',
        'Vérifier que l’abonnement comporte bien des heures creuses (sinon, pas de signal en AUTO).',
        'Essai : passer sur I (marche forcée). Si le chauffe-eau chauffe, le problème vient de la commande (signal, bobine) ; sinon, du circuit de puissance ou du chauffe-eau lui-même.',
      ],
      reponse: 'Sélecteur, disjoncteur, abonnement, puis essai en marche forcée pour séparer commande et puissance.',
    },
    {
      enonce: 'Un logement a un abonnement de 6 kVA (environ 26 A). Le chauffage consomme 4 000 W, le four démarre (2 500 W). Que fait un délesteur ?',
      etapes: [
        'Consommation totale : 4 000 + 2 500 = 6 500 W, au-dessus des 6 000 VA environ autorisés.',
        'Sans délesteur, le disjoncteur de branchement risque de couper toute la maison.',
        'Le délesteur coupe momentanément le chauffage (non prioritaire), puis le remet quand le four a fini de chauffer.',
      ],
      reponse: 'Il coupe le chauffage quelques instants pour que le disjoncteur de branchement ne déclenche pas.',
    },
  ],
  quiz: [
    {
      id: 'm7-l4-q1',
      question: 'À quoi sert le contacteur heures creuses ?',
      choix: [
        { texte: 'À faire chauffer l’eau quand l’électricité coûte moins cher', correct: true, explication: 'Oui : il alimente le chauffe-eau pendant les heures creuses.' },
        { texte: 'À protéger le chauffe-eau contre le court-circuit', explication: 'Non : il ne protège pas, il faut un disjoncteur.' },
        { texte: 'À mesurer la consommation', explication: 'C’est le rôle du compteur. Le contacteur commande le chauffe-eau.' },
      ],
    },
    {
      id: 'm7-l4-q2',
      question: 'Sur un contacteur heures creuses, que veut dire la position « I » ?',
      choix: [
        { texte: 'Marche forcée', correct: true, explication: 'Oui : le chauffe-eau est alimenté en permanence, même en heures pleines.' },
        { texte: 'Arrêt', explication: 'L’arrêt, c’est la position 0.' },
        { texte: 'Automatique', explication: 'Le fonctionnement automatique, c’est AUTO.' },
      ],
    },
    {
      id: 'm7-l4-q3',
      question: 'Que fait un délesteur ?',
      choix: [
        { texte: 'Il coupe momentanément des circuits non prioritaires pour ne pas dépasser l’abonnement', correct: true, explication: 'Oui : il évite que le disjoncteur de branchement coupe toute la maison.' },
        { texte: 'Il augmente la puissance de l’abonnement', explication: 'Non : seul le fournisseur change l’abonnement. Le délesteur gère la consommation.' },
        { texte: 'Il détecte les fuites de courant', explication: 'Ça, c’est le différentiel.' },
      ],
    },
    {
      id: 'm7-l4-q4',
      question: 'Qu’est-ce que KNX ?',
      choix: [
        { texte: 'Un standard de domotique par bus filaire', correct: true, explication: 'Oui : un câble dédié relie les appareils, qui échangent des ordres.' },
        { texte: 'Un type de disjoncteur', explication: 'Non : c’est un système de communication entre appareils domotiques.' },
        { texte: 'Une section de câble', explication: 'Non : KNX est un standard de domotique.' },
      ],
    },
    {
      id: 'm7-l4-q5',
      question: 'Quel appareil allume l’éclairage d’un couloir quand quelqu’un passe ?',
      choix: [
        { texte: 'Un détecteur de présence ou de mouvement', correct: true, explication: 'Oui : il éteint aussi tout seul après un délai.' },
        { texte: 'Un délesteur', explication: 'Le délesteur gère la consommation, il ne détecte pas les personnes.' },
        { texte: 'Un relais thermique', explication: 'Le relais thermique protège un moteur.' },
      ],
    },
    {
      id: 'm7-l4-q6',
      question: 'Avant d’intervenir sur un volet roulant programmé, que faut-il faire ?',
      choix: [
        { texte: 'Consigner le circuit au tableau', correct: true, explication: 'Oui : un automatisme peut se déclencher à tout moment.' },
        { texte: 'Désactiver le scénario sur le smartphone suffit', explication: 'Non : couper la commande ne coupe pas le courant. Il faut consigner.' },
        { texte: 'Attendre la nuit', explication: 'L’heure ne change rien : on consigne toujours.' },
      ],
    },
  ],
}

export default lecon
