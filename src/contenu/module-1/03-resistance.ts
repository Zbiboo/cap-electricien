import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm1-l3',
  titre: 'La résistance',
  objectif: 'Comprendre ce qui freine le courant, distinguer conducteurs et isolants, et savoir de quoi dépend la résistance d’un fil.',
  duree: 15,
  blocs: [
    { type: 'texte', texte: 'La **résistance** est la capacité d’un objet à **freiner** le passage du courant. Plus la résistance est grande, plus il est difficile pour le courant de passer.' },
    { type: 'exemple', titre: 'Une paille fine ou un gros tuyau', texte: 'Essayez de souffler dans une paille très fine : c’est dur, peu d’air passe. Dans un gros tuyau, l’air passe facilement. La paille fine a une grande « résistance ».' },
    { type: 'titre', texte: 'L’unité : l’ohm' },
    { type: 'texte', texte: 'La résistance se mesure en **ohms**, symbole **Ω** (la lettre grecque oméga). Dans les formules, on la note **R**. Multiples : **1 kΩ** = 1 000 Ω ; **1 MΩ** (mégohm) = 1 000 000 Ω.' },
    { type: 'schema', id: 'resistance-fil', legende: 'En haut, le symbole normalisé d’une résistance (un rectangle). En bas : un fil court et gros freine moins le courant qu’un fil long et fin.' },
    { type: 'titre', texte: 'Conducteurs et isolants' },
    { type: 'liste', items: [
      '**Conducteurs** (laissent bien passer le courant, résistance très faible) : cuivre, aluminium, la plupart des métaux… et aussi l’eau du robinet et le corps humain, qui conduisent assez pour être dangereux.',
      '**Isolants** (bloquent presque totalement le courant, résistance énorme) : plastique (PVC), caoutchouc, verre, céramique, bois sec, air sec.',
    ] },
    { type: 'texte', texte: 'Un câble électrique utilise les deux : une **âme** en cuivre (conducteur) pour faire passer le courant, entourée d’une **gaine** en plastique (isolant) pour protéger les personnes.' },
    { type: 'titre', texte: 'De quoi dépend la résistance d’un fil ?' },
    { type: 'liste', items: [
      'De sa **longueur** : plus il est long, plus il résiste.',
      'De sa **section** (l’épaisseur de l’âme, en mm²) : plus il est gros, moins il résiste.',
      'De la **matière** : le cuivre conduit mieux que l’aluminium.',
    ] },
    { type: 'texte', texte: 'C’est pour cela qu’on choisit une section de câble plus grosse pour les appareils qui consomment beaucoup (four, plaque de cuisson) : on verra les sections imposées par la norme au module 6.' },
    { type: 'attention', texte: 'Un fil trop fin pour le courant qui le traverse **chauffe** : c’est une cause d’incendie. Ne remplacez jamais un câble par un câble plus fin.' },
  ],
  aRetenir: [
    'La résistance (R) freine le courant. Elle se mesure en ohms (Ω).',
    'Conducteurs : métaux, eau, corps humain. Isolants : plastique, caoutchouc, verre.',
    'Un fil long et fin résiste plus qu’un fil court et gros.',
    'Un fil trop fin chauffe : risque d’incendie.',
  ],
  exercices: [
    {
      enonce: 'Convertissez 4,7 kΩ en ohms.',
      etapes: ['« k » = mille : 1 kΩ = 1 000 Ω.', 'On multiplie : 4,7 × 1 000 = 4 700.'],
      reponse: '4,7 kΩ = 4 700 Ω.',
    },
    {
      enonce: 'On a deux câbles en cuivre de même longueur : l’un de section 1,5 mm², l’autre de 2,5 mm². Lequel a la plus petite résistance ? Lequel chauffera le moins pour un même courant ?',
      etapes: [
        'Même matière (cuivre), même longueur : seule la section change.',
        'Plus la section est grande, plus la résistance est petite.',
        '2,5 mm² est plus gros que 1,5 mm².',
        'Moins de résistance = moins de chaleur produite pour un même courant.',
      ],
      reponse: 'Le câble de 2,5 mm² a la plus petite résistance et chauffe le moins.',
    },
  ],
  quiz: [
    {
      id: 'm1-l3-q1',
      question: 'Quelle est l’unité de la résistance ?',
      choix: [
        { texte: 'L’ohm (Ω)', correct: true, explication: 'Oui : la résistance se mesure en ohms, symbole Ω, et se note R.' },
        { texte: 'L’ampère (A)', explication: 'L’ampère mesure le courant. La résistance se mesure en ohms.' },
        { texte: 'Le volt (V)', explication: 'Le volt mesure la tension. La résistance se mesure en ohms.' },
      ],
    },
    {
      id: 'm1-l3-q2',
      question: 'Lequel de ces matériaux est un isolant ?',
      choix: [
        { texte: 'Le caoutchouc', correct: true, explication: 'Oui : le caoutchouc bloque presque totalement le courant. On en fait des gants isolants.' },
        { texte: 'Le cuivre', explication: 'Le cuivre est un excellent conducteur : c’est lui qu’on met au cœur des câbles.' },
        { texte: 'L’eau du robinet', explication: 'Piège fréquent : l’eau du robinet contient des sels minéraux et conduit le courant. C’est pour ça que l’eau et l’électricité sont un mélange dangereux.' },
        { texte: 'L’aluminium', explication: 'L’aluminium est un métal, donc un conducteur (utilisé dans les lignes aériennes).' },
      ],
    },
    {
      id: 'm1-l3-q3',
      question: 'Si on double la longueur d’un fil (même matière, même section), sa résistance…',
      choix: [
        { texte: 'augmente', correct: true, explication: 'Oui : plus le chemin est long, plus le courant est freiné. (Elle double, en fait.)' },
        { texte: 'diminue', explication: 'C’est l’inverse : un fil plus long freine davantage le courant.' },
        { texte: 'ne change pas', explication: 'La longueur compte : plus un fil est long, plus sa résistance est grande.' },
      ],
    },
    {
      id: 'm1-l3-q4',
      question: 'Pourquoi un câble trop fin est-il dangereux ?',
      choix: [
        { texte: 'Il a trop de résistance pour le courant demandé et il chauffe', correct: true, explication: 'Oui : la résistance transforme une partie de l’énergie en chaleur. Trop fin = trop chaud = risque d’incendie.' },
        { texte: 'Il laisse passer trop de courant', explication: 'Le danger n’est pas qu’il laisse « trop » passer : c’est qu’il résiste trop au courant demandé par l’appareil, et donc qu’il chauffe.' },
        { texte: 'Il n’est pas dangereux, il est juste moins solide', explication: 'Si, il est dangereux : il chauffe et peut provoquer un incendie.' },
      ],
    },
    {
      id: 'm1-l3-q5',
      question: 'Le corps humain est…',
      choix: [
        { texte: 'Conducteur : le courant peut le traverser', correct: true, explication: 'Oui : le corps contient beaucoup d’eau salée, il conduit. C’est pour ça que l’électricité est dangereuse pour nous.' },
        { texte: 'Isolant : le courant ne peut pas le traverser', explication: 'Faux et dangereux : le corps humain conduit le courant. Il peut fermer une boucle et être traversé.' },
        { texte: 'Isolant seulement si on porte des chaussures', explication: 'Le corps reste conducteur. Des chaussures peuvent ajouter de la résistance, mais ce n’est pas une protection fiable.' },
      ],
    },
    {
      id: 'm1-l3-q6',
      question: 'Dans un câble, quel est le rôle de la gaine en plastique ?',
      choix: [
        { texte: 'Isoler : empêcher le courant de sortir et protéger les personnes', correct: true, explication: 'Oui : le plastique est un isolant. Le courant reste dans l’âme en cuivre.' },
        { texte: 'Conduire le courant', explication: 'C’est l’âme en cuivre qui conduit. Le plastique est un isolant.' },
        { texte: 'Diminuer la résistance du cuivre', explication: 'La gaine n’a pas d’effet sur la résistance du cuivre : elle sert à isoler.' },
      ],
    },
  ],
}

export default lecon
