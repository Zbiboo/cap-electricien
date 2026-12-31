import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm6-l3',
  titre: 'La mise à la terre',
  objectif: 'Comprendre le rôle de la prise de terre, ses éléments, et pourquoi elle fonctionne avec le différentiel.',
  duree: 25,
  blocs: [
    { type: 'texte', texte: 'Si un fil de phase abîmé touche la carcasse métallique d’un lave-linge, cette carcasse (la **masse**) se retrouve sous tension. La personne qui la touche serait traversée par le courant. La **mise à la terre** offre au courant un chemin **plus facile** vers le sol : le courant de défaut part par le fil de terre, et le **différentiel** le détecte et coupe.' },
    { type: 'exemple', titre: 'Le trop-plein du lavabo', texte: 'Le petit trou en haut du lavabo évacue l’eau avant qu’elle déborde. Le fil de terre est ce trop-plein : il évacue le courant de défaut avant qu’il passe par vous.' },
    { type: 'schema', id: 'terre-installation', legende: 'Le piquet planté dans le sol est relié par le conducteur de terre à la borne principale de terre. De là partent les conducteurs de protection (vert et jaune) vers le tableau, les prises, et les canalisations métalliques.' },
    { type: 'titre', texte: 'Les éléments de la mise à la terre' },
    { type: 'liste', items: [
      '**La prise de terre** : un piquet métallique enfoncé dans le sol, ou un câble nu enterré en fond de fouille sous les fondations (dans les constructions neuves).',
      '**Le conducteur de terre** : il relie la prise de terre à la borne principale.',
      '**La borne principale de terre** (ou barrette de terre) : le point de rassemblement. On peut l’ouvrir pour **mesurer** la résistance de la prise de terre.',
      '**Les conducteurs de protection (PE)**, vert et jaune : ils amènent la terre au tableau, puis à chaque prise et chaque appareil.',
      '**La liaison équipotentielle principale** : elle relie à la terre les canalisations métalliques qui entrent dans le bâtiment (eau, gaz, chauffage), pour qu’elles soient toutes au même potentiel.',
    ] },
    { type: 'titre', texte: 'La résistance de terre et le différentiel' },
    { type: 'texte', texte: 'La terre n’est pas un conducteur parfait : elle a une **résistance**, notée **R** (en ohms). Le courant de défaut qui la traverse fait apparaître une tension sur la masse : **U = R × I** (loi d’Ohm, module 1). On veut que cette tension reste **sous 50 V** (tension limite de sécurité dans un local sec). Comme le différentiel coupe dès que la fuite atteint sa sensibilité **IΔn**, il faut :' },
    { type: 'formule', formule: 'R × IΔn ≤ 50 V', legende: ['R : résistance de la prise de terre, en ohms (Ω)', 'IΔn : sensibilité du différentiel, en ampères (A)', '50 V : tension limite de sécurité (local sec)'] },
    { type: 'liste', items: [
      'Avec un différentiel 500 mA (disjoncteur de branchement) : R ≤ 50 ÷ 0,5 = **100 Ω**.',
      'Avec un différentiel 30 mA : R ≤ 50 ÷ 0,03 ≈ **1 667 Ω**.',
      'En pratique, le chiffre souvent retenu pour un logement est **100 Ω au maximum**.',
    ] },
    { type: 'attention', texte: 'Ne jamais couper, débrancher ou « supprimer » un fil de terre, même s’il fait sauter le différentiel : c’est le signe d’un défaut à chercher. Une prise sans terre n’offre plus de protection pour les appareils à carcasse métallique.' },
    { type: 'aVerifier', texte: 'La règle R × IΔn ≤ 50 V et la valeur de 100 Ω sont données par des documents pédagogiques (Éduscol) et des guides de fabricants. Nous n’avons pas lu le texte de la norme. La tension limite est plus basse dans les locaux mouillés. Les sections des conducteurs de terre et de liaison équipotentielle diffèrent selon les sources : nous ne les donnons pas ici. La mesure de la résistance de terre se fait avec un appareil spécial (telluromètre ou contrôleur d’installation), par une personne habilitée.' },
  ],
  aRetenir: [
    'La terre évacue le courant de défaut des masses métalliques vers le sol.',
    'Prise de terre → conducteur de terre → borne principale → conducteurs de protection vert/jaune.',
    'Liaison équipotentielle principale : les canalisations métalliques sont reliées à la terre.',
    'Terre + différentiel travaillent ensemble : R × IΔn ≤ 50 V. Valeur courante retenue : 100 Ω max.',
  ],
  exercices: [
    {
      enonce: 'Un logement a une prise de terre de 80 Ω. Un défaut met une masse en contact avec la phase. Le courant de fuite atteint 30 mA : quelle tension apparaît sur la masse à ce moment, et le différentiel 30 mA coupe-t-il ?',
      etapes: [
        'Loi d’Ohm : U = R × I.',
        'U = 80 × 0,030 = 2,4 V.',
        '2,4 V est bien en dessous de 50 V.',
        'La fuite atteint la sensibilité de 30 mA : le différentiel coupe.',
      ],
      reponse: 'Environ 2,4 V, sans danger, et le différentiel coupe.',
    },
    {
      enonce: 'Quelle résistance de terre maximale peut-on accepter avec un différentiel de 300 mA (tension limite 50 V) ?',
      etapes: [
        'Règle : R × IΔn ≤ 50 V, donc R ≤ 50 ÷ IΔn.',
        'IΔn = 300 mA = 0,3 A.',
        'R ≤ 50 ÷ 0,3 ≈ 166 Ω.',
      ],
      reponse: 'Environ 166 Ω au maximum.',
    },
  ],
  quiz: [
    {
      id: 'm6-l3-q1',
      question: 'À quoi sert la mise à la terre ?',
      choix: [
        { texte: 'À évacuer vers le sol le courant de défaut d’une masse', correct: true, explication: 'Oui : le courant passe par le fil de terre plutôt que par une personne, et le différentiel coupe.' },
        { texte: 'À faire baisser la facture d’électricité', explication: 'Non : la terre est une protection, elle n’a pas de rôle dans la consommation.' },
        { texte: 'À remplacer le neutre', explication: 'Non : le neutre fait partie du circuit normal. La terre ne sert qu’en cas de défaut.' },
      ],
    },
    {
      id: 'm6-l3-q2',
      question: 'De quelle couleur est le conducteur de protection ?',
      choix: [
        { texte: 'Vert et jaune', correct: true, explication: 'Oui : cette couleur est réservée à la terre.' },
        { texte: 'Bleu', explication: 'Le bleu est réservé au neutre.' },
        { texte: 'Rouge', explication: 'Le rouge est une couleur utilisée pour la phase.' },
      ],
    },
    {
      id: 'm6-l3-q3',
      question: 'Que relie la liaison équipotentielle principale ?',
      choix: [
        { texte: 'Les canalisations métalliques du bâtiment (eau, gaz…) à la terre', correct: true, explication: 'Oui : elles sont mises au même potentiel que la terre.' },
        { texte: 'La phase au neutre', explication: 'Relier phase et neutre provoquerait un court-circuit !' },
        { texte: 'Le compteur au tableau', explication: 'Non : c’est le rôle du câble d’alimentation du tableau.' },
      ],
    },
    {
      id: 'm6-l3-q4',
      question: 'Avec un différentiel 500 mA et une tension limite de 50 V, quelle résistance de terre maximale ?',
      choix: [
        { texte: '100 Ω', correct: true, explication: 'Oui : R ≤ 50 ÷ 0,5 = 100 Ω.' },
        { texte: '25 000 Ω', explication: 'Attention aux unités : 500 mA = 0,5 A. 50 ÷ 0,5 = 100 Ω.' },
        { texte: '10 Ω', explication: 'Calcul à revoir : R ≤ 50 ÷ 0,5 = 100 Ω.' },
      ],
    },
    {
      id: 'm6-l3-q5',
      question: 'Pourquoi peut-on ouvrir la borne principale de terre ?',
      choix: [
        { texte: 'Pour mesurer la résistance de la prise de terre', correct: true, explication: 'Oui : on isole la prise de terre pour la mesurer, puis on referme.' },
        { texte: 'Pour couper la terre quand le différentiel saute', explication: 'Jamais : un différentiel qui saute signale un défaut à chercher.' },
        { texte: 'Pour brancher un appareil de plus', explication: 'Non : elle sert de point de rassemblement et de mesure.' },
      ],
    },
    {
      id: 'm6-l3-q6',
      question: 'Le différentiel suffit-il, sans prise de terre ?',
      choix: [
        { texte: 'Non : les deux travaillent ensemble', correct: true, explication: 'Exact : la terre évacue le défaut, le différentiel le détecte et coupe.' },
        { texte: 'Oui, avec un 30 mA la terre est inutile', explication: 'Non : sans terre, le courant de défaut n’a pas de chemin et la masse reste sous tension jusqu’à ce que quelqu’un la touche.' },
        { texte: 'Oui, si les disjoncteurs sont en courbe C', explication: 'La courbe des disjoncteurs ne remplace pas la terre.' },
      ],
    },
  ],
}

export default lecon
