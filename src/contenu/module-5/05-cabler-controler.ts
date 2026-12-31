import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm5-l5',
  titre: 'Du schéma au câblage : méthode et contrôles',
  objectif: 'Connaître les étapes pour réaliser un circuit proprement et en sécurité, et les contrôles à faire avant la mise sous tension.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Savoir comment marche un va-et-vient ne suffit pas : il faut savoir le **réaliser** proprement, en sécurité, et **vérifier** son travail. C’est exactement ce qu’évaluent les épreuves pratiques du CAP : **EP1** (réalisation), **EP2** (mise en service) et **EP3** (maintenance).' },
    { type: 'schema', id: 'etapes-chantier', legende: 'Les cinq grandes étapes. La mise en service se fait en dernier, et seulement par une personne habilitée.' },
    { type: 'exemple', titre: 'Le meuble en kit', texte: 'Pour monter un meuble, on lit la notice, on vérifie qu’on a toutes les pièces, on assemble dans l’ordre, puis on vérifie que tout est bien serré avant de mettre la vaisselle dedans. Un circuit électrique, c’est pareil, sauf qu’une erreur peut provoquer un incendie ou une électrisation.' },
    { type: 'titre', texte: '1. Préparer' },
    { type: 'liste', items: [
      'Lire le **schéma** et le **plan** : quels appareils, où, quels circuits.',
      'Faire la liste du matériel : câbles (sections, couleurs), appareillage, boîtes, bornes.',
      'Repérer les circuits et les fils (étiquettes), pour s’y retrouver plus tard.',
    ] },
    { type: 'titre', texte: '2. Consigner' },
    { type: 'texte', texte: 'Sur une installation existante : séparer, condamner, identifier, vérifier l’absence de tension (module 2). On ne commence **jamais** à câbler sans cette étape.' },
    { type: 'titre', texte: '3. Câbler' },
    { type: 'liste', items: [
      'Respecter les **couleurs** : vert-jaune pour la terre, bleu pour le neutre.',
      'Respecter les **sections** : 1,5 mm² pour l’éclairage, 1,5 ou 2,5 mm² pour les prises selon le disjoncteur.',
      'Dénuder à la bonne longueur, **sans entailler** l’âme ; aucun cuivre ne dépasse des bornes.',
      'Laisser un peu de longueur de fil dans les boîtes, ranger proprement.',
      'Les connexions restent **accessibles** (dans des boîtes).',
    ] },
    { type: 'titre', texte: '4. Contrôler hors tension' },
    { type: 'liste', items: [
      '**Contrôle visuel** : bonnes couleurs, pas de cuivre apparent, bornes bien choisies.',
      '**Serrage** : tirer légèrement sur chaque fil pour vérifier qu’il tient.',
      '**Continuité** (multimètre) : par exemple, interrupteur fermé, il y a continuité entre la phase et le retour lampe ; interrupteur ouvert, il n’y en a plus.',
      'Vérifier qu’il n’y a **pas de court-circuit** entre phase, neutre et terre.',
    ] },
    { type: 'aVerifier', texte: 'Avant une mise en service, les professionnels font aussi une **mesure d’isolement** avec un appareil spécial (le mégohmmètre), et d’autres mesures prévues par la norme. Elles seront présentées dans un prochain module, avec leurs valeurs et leurs sources.' },
    { type: 'titre', texte: '5. Mettre en service' },
    { type: 'texte', texte: 'La mise sous tension et les essais (est-ce que la lampe s’allume depuis les deux va-et-vient ?) se font par une **personne habilitée**. En formation, c’est sous la responsabilité du formateur.' },
    { type: 'attention', texte: 'Pour vous entraîner chez vous : uniquement des montages en très basse tension (piles, alimentation 12 V), jamais sur le secteur. Cette application ne remplace ni la formation pratique ni l’habilitation.' },
  ],
  aRetenir: [
    'Préparer → consigner → câbler → contrôler hors tension → mettre en service.',
    'Couleurs et sections respectées, pas de cuivre apparent, connexions accessibles.',
    'Contrôles hors tension : visuel, serrage, continuité, absence de court-circuit.',
    'La mise sous tension se fait par une personne habilitée.',
  ],
  exercices: [
    {
      enonce: 'Vous venez de câbler un simple allumage, hors tension. Décrivez comment vérifier avec le multimètre (en position continuité) que l’interrupteur fonctionne bien.',
      etapes: [
        'Installation toujours consignée, hors tension.',
        'Multimètre en position continuité (symbole de haut-parleur).',
        'Pointes sur la phase (arrivée de l’interrupteur) et sur le retour lampe.',
        'Interrupteur fermé : l’appareil sonne (continuité).',
        'Interrupteur ouvert : il ne sonne plus.',
      ],
      reponse: 'Il doit sonner interrupteur fermé et ne plus sonner interrupteur ouvert. Sinon, il y a une erreur de câblage ou un appareil défectueux.',
    },
    {
      enonce: 'En contrôlant un circuit de prises hors tension, le multimètre en continuité sonne entre la phase et le neutre, alors qu’aucun appareil n’est branché. Que faut-il en conclure ?',
      etapes: [
        'Sans appareil branché, il ne devrait y avoir aucun chemin entre phase et neutre.',
        'Si ça sonne, c’est qu’ils se touchent quelque part.',
        'C’est un court-circuit : à la mise sous tension, le disjoncteur couperait immédiatement (avec risque d’arc).',
        'On cherche le défaut (fil mal placé, cuivre qui dépasse, fil pincé) avant toute mise sous tension.',
      ],
      reponse: 'Il y a un court-circuit. On cherche et on corrige le défaut avant toute mise sous tension.',
    },
  ],
  quiz: [
    {
      id: 'm5-l5-q1',
      question: 'Quelle est la bonne suite d’étapes ?',
      choix: [
        { texte: 'Préparer, consigner, câbler, contrôler hors tension, mettre en service', correct: true, explication: 'Oui : les contrôles se font avant la mise sous tension.' },
        { texte: 'Câbler, mettre sous tension, contrôler', explication: 'Mettre sous tension avant de contrôler, c’est risquer un court-circuit ou une électrisation. On contrôle hors tension d’abord.' },
        { texte: 'Consigner, mettre en service, câbler', explication: 'On câble hors tension, puis on contrôle, et seulement à la fin on met en service.' },
      ],
    },
    {
      id: 'm5-l5-q2',
      question: 'Comment vérifier qu’un fil est bien serré dans sa borne ?',
      choix: [
        { texte: 'Tirer légèrement dessus', correct: true, explication: 'Oui : un fil mal serré peut chauffer ou se débrancher.' },
        { texte: 'Le mettre sous tension et attendre', explication: 'Non : un mauvais serrage peut chauffer et causer un incendie. On vérifie hors tension, en tirant légèrement.' },
        { texte: 'Regarder sa couleur', explication: 'La couleur ne dit rien du serrage. On tire légèrement sur le fil.' },
      ],
    },
    {
      id: 'm5-l5-q3',
      question: 'Hors tension, sans appareil branché, le multimètre sonne entre phase et neutre d’un circuit de prises. C’est…',
      choix: [
        { texte: 'Un court-circuit à corriger avant la mise sous tension', correct: true, explication: 'Oui : phase et neutre se touchent quelque part.' },
        { texte: 'Normal', explication: 'Sans appareil branché, il ne doit y avoir aucun chemin entre phase et neutre. C’est un court-circuit.' },
        { texte: 'Le signe que le circuit fonctionne bien', explication: 'Au contraire : c’est un court-circuit, qui ferait sauter le disjoncteur à la mise sous tension.' },
      ],
    },
    {
      id: 'm5-l5-q4',
      question: 'Qui peut mettre l’installation sous tension pour les essais ?',
      choix: [
        { texte: 'Une personne habilitée (en formation : sous la responsabilité du formateur)', correct: true, explication: 'Oui : c’est une opération qui demande une habilitation.' },
        { texte: 'N’importe qui, une fois le câblage fini', explication: 'Non : la mise sous tension et les essais demandent une habilitation.' },
        { texte: 'Le client', explication: 'Le client n’est pas habilité. C’est une personne habilitée qui met en service.' },
      ],
    },
    {
      id: 'm5-l5-q5',
      question: 'Quelle épreuve du CAP évalue la mise en service d’une installation ?',
      choix: [
        { texte: 'EP2', correct: true, explication: 'Oui : EP1 = réalisation, EP2 = mise en service, EP3 = maintenance.' },
        { texte: 'EP1', explication: 'EP1, c’est la réalisation de l’installation. La mise en service, c’est l’EP2.' },
        { texte: 'EP3', explication: 'EP3, c’est la maintenance. La mise en service, c’est l’EP2.' },
      ],
    },
    {
      id: 'm5-l5-q6',
      question: 'Pourquoi laisser les connexions accessibles dans des boîtes ?',
      choix: [
        { texte: 'Pour pouvoir les vérifier et les réparer plus tard', correct: true, explication: 'Oui : une connexion cachée dans un mur ne peut ni être contrôlée ni être réparée.' },
        { texte: 'Pour que ce soit plus joli', explication: 'C’est une règle de sécurité et de maintenance, pas d’esthétique.' },
        { texte: 'Ce n’est pas obligatoire', explication: 'Si : les connexions doivent rester accessibles, pour les contrôles et les réparations.' },
      ],
    },
  ],
}

export default lecon
