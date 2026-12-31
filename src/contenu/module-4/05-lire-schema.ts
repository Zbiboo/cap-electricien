import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm4-l5',
  titre: 'Lire un schéma électrique',
  objectif: 'Connaître les différents types de schémas et savoir suivre le chemin du courant dans un schéma développé.',
  duree: 20,
  blocs: [
    { type: 'texte', texte: 'Une même installation peut être dessinée de plusieurs façons, selon ce qu’on veut montrer : **comment ça marche**, **comment c’est câblé**, ou **où c’est placé** dans le bâtiment.' },
    { type: 'schema', id: 'types-schemas', legende: 'Le même simple allumage, dessiné de deux façons. À gauche, le schéma développé montre le fonctionnement. À droite, le plan montre où sont l’interrupteur et la lampe dans la pièce. Le pointillé indique quel interrupteur commande quelle lampe.' },
    { type: 'titre', texte: 'Les quatre types de schémas' },
    { type: 'liste', items: [
      '**Schéma développé** : on dessine la phase en haut, le neutre en bas, et chaque circuit comme une branche verticale entre les deux. On ne tient pas compte de l’emplacement réel des appareils. C’est le plus facile pour **comprendre** et pour **dépanner**.',
      '**Schéma multifilaire** : chaque conducteur est dessiné par un trait. Il montre **comment câbler**, fil par fil.',
      '**Schéma unifilaire** : un seul trait représente plusieurs conducteurs. Le nombre de conducteurs est indiqué par de petits traits obliques (par exemple /// = 3 conducteurs) ou par un chiffre. Il est souvent utilisé pour les **tableaux électriques**.',
      '**Plan (schéma architectural)** : les symboles sont placés sur le plan du logement, vu de dessus. Il montre **où** poser les prises, interrupteurs et points lumineux.',
    ] },
    { type: 'exemple', titre: 'Le plan d’une maison', texte: 'Quand on fait construire, l’électricien et le client discutent sur le plan : « une prise ici, près du lit ; un interrupteur à l’entrée de la chambre ». Ce plan architectural sert ensuite à préparer le chantier. Pour câbler et dépanner, on utilisera plutôt le schéma développé.' },
    { type: 'titre', texte: 'Lire un schéma développé : la méthode' },
    { type: 'liste', items: [
      '1. Repérer la **phase** (L) et le **neutre** (N).',
      '2. Partir de la phase et **suivre le chemin** avec le doigt, branche par branche.',
      '3. À chaque contact, se demander : est-il ouvert ou fermé ? (Rappel : au repos sur le dessin.)',
      '4. Si on peut aller de la phase au neutre **en traversant un récepteur** (lampe, moteur…) avec tous les contacts fermés, ce récepteur fonctionne.',
      '5. Se méfier d’un chemin de la phase au neutre **sans aucun récepteur** : c’est un court-circuit.',
    ] },
    { type: 'attention', texte: 'Lire un schéma ne remplace pas la vérification sur place. Une installation peut avoir été modifiée sans mise à jour du schéma. Avant d’intervenir : consignation et VAT.' },
  ],
  aRetenir: [
    'Développé = comment ça marche. Multifilaire = comment câbler fil par fil. Unifilaire = un trait pour plusieurs fils. Plan = où c’est placé.',
    'Développé : phase en haut, neutre en bas, circuits en branches verticales.',
    'Lire = suivre le chemin de la phase au neutre à travers un récepteur.',
    'Phase → neutre sans récepteur = court-circuit.',
  ],
  exercices: [
    {
      enonce: 'Sur le schéma développé de la leçon, décrivez ce qui se passe quand on ferme l’interrupteur.',
      etapes: [
        'On part de la phase L, en haut.',
        'On descend dans la branche : on rencontre l’interrupteur. Il est maintenant fermé, le chemin continue.',
        'On traverse la lampe (un récepteur).',
        'On arrive au neutre N, en bas : la boucle est complète.',
      ],
      reponse: 'Le courant va de la phase au neutre en traversant l’interrupteur fermé puis la lampe : la lampe s’allume.',
    },
    {
      enonce: 'Sur un schéma unifilaire, un trait porte trois petits traits obliques. Combien de conducteurs y a-t-il ? Et si l’on voit « /5 » ?',
      etapes: [
        'Chaque petit trait oblique représente un conducteur.',
        'Trois traits → trois conducteurs (par exemple phase, neutre et terre).',
        'Quand il y en a beaucoup, on dessine un seul trait oblique et on écrit le nombre à côté.',
      ],
      reponse: '3 conducteurs. « /5 » signifie 5 conducteurs.',
    },
  ],
  quiz: [
    {
      id: 'm4-l5-q1',
      question: 'Quel type de schéma est le plus pratique pour comprendre le fonctionnement et dépanner ?',
      choix: [
        { texte: 'Le schéma développé', correct: true, explication: 'Oui : chaque circuit y est une branche claire entre phase et neutre.' },
        { texte: 'Le plan architectural', explication: 'Le plan montre où sont les appareils, pas comment ils fonctionnent. Pour comprendre : le schéma développé.' },
        { texte: 'Le schéma unifilaire', explication: 'L’unifilaire regroupe les fils en un trait : pratique pour un tableau, moins pour comprendre un circuit. Le développé est le plus clair.' },
      ],
    },
    {
      id: 'm4-l5-q2',
      question: 'Que montre un plan (schéma architectural) ?',
      choix: [
        { texte: 'L’emplacement des appareils dans le logement', correct: true, explication: 'Oui : les symboles sont placés sur le plan vu de dessus.' },
        { texte: 'Le chemin de chaque fil, conducteur par conducteur', explication: 'Ça, c’est le schéma multifilaire. Le plan montre où sont les appareils.' },
        { texte: 'Le fonctionnement du circuit', explication: 'Le fonctionnement se lit sur le schéma développé. Le plan montre l’emplacement.' },
      ],
    },
    {
      id: 'm4-l5-q3',
      question: 'Dans un schéma développé, où dessine-t-on habituellement la phase et le neutre ?',
      choix: [
        { texte: 'La phase en haut, le neutre en bas', correct: true, explication: 'Oui : les circuits sont des branches verticales entre les deux.' },
        { texte: 'Les deux côte à côte au milieu', explication: 'Par convention, la phase est en haut et le neutre en bas.' },
        { texte: 'Peu importe, il n’y a pas de règle', explication: 'Il y a une convention : phase en haut, neutre en bas.' },
      ],
    },
    {
      id: 'm4-l5-q4',
      question: 'Dans un schéma unifilaire, que signifient quatre petits traits obliques sur un trait ?',
      choix: [
        { texte: 'Quatre conducteurs', correct: true, explication: 'Oui : un petit trait oblique par conducteur.' },
        { texte: 'Quatre lampes', explication: 'Les traits obliques comptent les conducteurs, pas les appareils.' },
        { texte: 'Une section de 4 mm²', explication: 'La section s’écrit en mm². Les traits obliques comptent les conducteurs : 4.' },
      ],
    },
    {
      id: 'm4-l5-q5',
      question: 'En suivant un schéma, on trouve un chemin direct de la phase au neutre sans aucun récepteur. C’est…',
      choix: [
        { texte: 'Un court-circuit', correct: true, explication: 'Oui : sans récepteur, presque aucune résistance, donc un courant énorme.' },
        { texte: 'Un circuit normal', explication: 'Un circuit normal traverse un récepteur. Sans récepteur, c’est un court-circuit.' },
        { texte: 'Un circuit en série', explication: 'Le problème n’est pas série ou parallèle : un chemin phase-neutre sans récepteur est un court-circuit.' },
      ],
    },
    {
      id: 'm4-l5-q6',
      question: 'Le schéma d’une vieille installation semble clair. Peut-on intervenir sans vérifier sur place ?',
      choix: [
        { texte: 'Non : l’installation a pu être modifiée, on consigne et on vérifie', correct: true, explication: 'Oui : le schéma aide, mais seule la vérification (VAT) protège.' },
        { texte: 'Oui, si le schéma est signé', explication: 'Une signature ne garantit pas que rien n’a changé depuis. On consigne et on vérifie.' },
        { texte: 'Oui, le schéma suffit toujours', explication: 'Non : un schéma peut être faux ou dépassé. On vérifie toujours l’absence de tension.' },
      ],
    },
  ],
}

export default lecon
