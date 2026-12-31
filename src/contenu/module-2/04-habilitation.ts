import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm2-l4',
  titre: 'L’habilitation électrique et les équipements de protection',
  objectif: 'Lire un symbole d’habilitation (B1V, BR, BC…) et connaître les équipements de protection de l’électricien.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'L’**habilitation électrique** est l’autorisation, donnée par **l’employeur**, de réaliser certaines opérations électriques en sécurité. Elle est délivrée après une **formation** et figure sur un document : le **titre d’habilitation**, signé par l’employeur et le salarié.' },
    { type: 'exemple', titre: 'Comme un permis', texte: 'Le permis B vous autorise à conduire une voiture, pas un camion. L’habilitation, c’est pareil : B1V vous autorise certains travaux, pas tous. Et ce n’est pas un diplôme : réussir le CAP ne donne pas automatiquement une habilitation.' },
    { type: 'texte', texte: 'L’obligation vient du **Code du travail**. La façon de faire est décrite dans la norme **NF C 18-510** (édition 2012, avec ses amendements A1 de 2020 et A2 de 2023).' },
    { type: 'schema', id: 'habilitation-symbole', legende: 'Un symbole d’habilitation se lit comme un code : la 1ʳᵉ lettre donne le domaine de tension, le 2ᵉ caractère le rôle, la 3ᵉ lettre (s’il y en a une) un attribut.' },
    { type: 'titre', texte: 'Le 2ᵉ caractère : le rôle' },
    { type: 'liste', items: [
      '**0** : travaux d’ordre **non électrique** (peintre, maçon qui travaille dans un local électrique). Ex. B0.',
      '**1** : **exécutant** de travaux électriques (il travaille sous les ordres d’un chargé de travaux). Ex. B1, B1V.',
      '**2** : **chargé de travaux** (il dirige les travaux et en assure la sécurité). Ex. B2, B2V.',
      '**C** : **chargé de consignation**. Ex. BC.',
      '**R** : **chargé d’intervention générale** : dépannage, raccordement, mesures… Ex. BR.',
      '**S** : **chargé d’intervention élémentaire** : remplacement à l’identique (fusible, lampe, prise…), pour des non-électriciens. Ex. BS.',
      '**E** : **opérations spécifiques** : essais, mesurages, vérifications, manœuvres. Ex. BE Manœuvre.',
      '**P** : opérations sur les **installations photovoltaïques** (panneaux solaires). Ex. BP.',
    ] },
    { type: 'titre', texte: 'La 3ᵉ lettre : l’attribut' },
    { type: 'liste', items: [
      '**V** : travail **au voisinage** de pièces nues sous tension.',
      '**T** : travail **sous tension** (formation spéciale).',
      '**N** : nettoyage sous tension. **X** : opérations spéciales.',
    ] },
    { type: 'aVerifier', texte: 'Le recyclage (formation de mise à jour) est recommandé tous les 3 ans environ par la norme ; l’employeur peut fixer une autre durée. Pendant le CAP, les élèves suivent une formation à la prévention du risque électrique (référentiel « PRE » publié par Éduscol) : les symboles visés sont fixés par ce référentiel et par l’établissement. À vérifier auprès de votre centre de formation.' },
    { type: 'titre', texte: 'Les équipements de protection individuelle (EPI)' },
    { type: 'liste', items: [
      '**Gants isolants** : classés selon la tension (classe 00 jusqu’à 500 V, classe 0 jusqu’à 1 000 V en alternatif). On les vérifie avant chaque usage (en les gonflant d’air pour voir s’ils sont percés).',
      '**Écran facial** anti-UV : protège le visage et les yeux de l’arc électrique.',
      '**Casque isolant**, **vêtements** couvrants qui ne propagent pas la flamme, **chaussures** de sécurité.',
      '**Outils isolés** (marqués 1 000 V, avec un double triangle) et **tapis isolant**.',
    ] },
    { type: 'attention', texte: 'Ces équipements réduisent le risque, ils ne le suppriment pas. Ils ne remplacent jamais la consignation. Et cette application ne remplace ni une formation pratique ni une habilitation.' },
  ],
  aRetenir: [
    'L’habilitation est donnée par l’employeur après une formation. Ce n’est pas un diplôme.',
    '1ʳᵉ lettre : B (BT et TBT) ou H (HT). 2ᵉ : 0, 1, 2, C, R, S, E, P. 3ᵉ : V, T, N, X.',
    'B1V : exécutant BT au voisinage. BR : intervention générale BT. BC : consignation BT.',
    'EPI : gants isolants, écran facial, casque, vêtements adaptés, outils isolés.',
  ],
  exercices: [
    {
      enonce: 'Décodez le symbole « H2V ».',
      etapes: [
        '1ʳᵉ lettre H : domaine haute tension.',
        '2ᵉ caractère 2 : chargé de travaux.',
        '3ᵉ lettre V : au voisinage de pièces nues sous tension.',
      ],
      reponse: 'Chargé de travaux en haute tension, autorisé au voisinage.',
    },
    {
      enonce: 'Un peintre doit repeindre le mur d’un local qui contient un tableau électrique basse tension. Quelle habilitation est adaptée ?',
      etapes: [
        'Domaine : basse tension → B.',
        'Travaux : peinture, donc d’ordre non électrique → 0.',
      ],
      reponse: 'B0 (non-électricien, travaux d’ordre non électrique en basse tension).',
    },
  ],
  quiz: [
    {
      id: 'm2-l4-q1',
      question: 'Qui délivre l’habilitation électrique ?',
      choix: [
        { texte: 'L’employeur, après une formation', correct: true, explication: 'Oui : l’employeur signe le titre d’habilitation, après formation et en jugeant le salarié capable.' },
        { texte: 'Le centre de formation, automatiquement', explication: 'Le centre forme et délivre un avis, mais c’est l’employeur qui habilite.' },
        { texte: 'Le CAP Électricien la donne automatiquement', explication: 'Le CAP est un diplôme. L’habilitation est une autorisation donnée par l’employeur, pour un travail précis.' },
      ],
    },
    {
      id: 'm2-l4-q2',
      question: 'Dans « BR », que signifie le R ?',
      choix: [
        { texte: 'Chargé d’intervention générale (dépannage, raccordement, mesures)', correct: true, explication: 'Oui : BR, c’est l’habilitation typique du dépanneur en basse tension.' },
        { texte: 'Remplacement à l’identique', explication: 'Le remplacement à l’identique (lampe, fusible), c’est le S (intervention élémentaire).' },
        { texte: 'Risque', explication: 'Non : R veut dire « intervention générale ».' },
      ],
    },
    {
      id: 'm2-l4-q3',
      question: 'Que veut dire la lettre V dans « B1V » ?',
      choix: [
        { texte: 'Voisinage de pièces nues sous tension', correct: true, explication: 'Oui : la personne peut travailler à proximité de parties sous tension, en respectant des règles précises.' },
        { texte: 'Vérification', explication: 'La vérification fait partie des opérations « E » (BE Vérification). V = voisinage.' },
        { texte: 'Volt', explication: 'Ce n’est pas une unité ici : V est l’attribut « voisinage ».' },
      ],
    },
    {
      id: 'm2-l4-q4',
      question: 'Quelle lettre désigne la haute tension dans un symbole d’habilitation ?',
      choix: [
        { texte: 'H', correct: true, explication: 'Oui : H pour haute tension, B pour basse tension (et très basse tension).' },
        { texte: 'B', explication: 'B désigne la basse tension (et la TBT). La haute tension, c’est H.' },
        { texte: 'T', explication: 'T est un attribut (travaux sous tension). La haute tension, c’est H.' },
      ],
    },
    {
      id: 'm2-l4-q5',
      question: 'Qui fait la consignation (habilitation BC) ?',
      choix: [
        { texte: 'Le chargé de consignation', correct: true, explication: 'Oui : C = consignation. Il remet ensuite une attestation de consignation.' },
        { texte: 'N’importe quel exécutant B1', explication: 'Un exécutant B1 n’est pas habilité à consigner. C’est le rôle du chargé de consignation (BC), ou du BR pour son propre compte.' },
        { texte: 'Le peintre B0', explication: 'B0 est une habilitation de non-électricien. Il ne consigne jamais.' },
      ],
    },
    {
      id: 'm2-l4-q6',
      question: 'Qu’est-ce qui protège le visage et les yeux contre un arc électrique ?',
      choix: [
        { texte: 'Un écran facial anti-UV', correct: true, explication: 'Oui : l’arc émet une lumière intense et des ultraviolets, avec des projections.' },
        { texte: 'Des lunettes de soleil', explication: 'Elles ne sont pas faites pour cela : il faut un écran facial adapté à l’arc électrique.' },
        { texte: 'Les gants isolants', explication: 'Les gants protègent les mains du contact. Pour le visage : écran facial.' },
      ],
    },
  ],
}

export default lecon
