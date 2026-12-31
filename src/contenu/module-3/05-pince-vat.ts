import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm3-l5',
  titre: 'La pince ampèremétrique et le VAT en pratique',
  objectif: 'Mesurer un courant sans couper le circuit, et réaliser une vérification d’absence de tension complète.',
  duree: 20,
  blocs: [
    { type: 'titre', texte: 'La pince ampèremétrique' },
    { type: 'texte', texte: 'Un courant qui passe dans un fil crée autour de lui un **champ magnétique** (une force invisible, comme celle d’un aimant). La **pince ampèremétrique** mesure ce champ et en déduit le courant. Avantage : **pas besoin d’ouvrir le circuit**, on referme simplement les mâchoires autour du fil.' },
    { type: 'schema', id: 'pince-ampere', legende: 'À gauche, la pince entoure un seul conducteur : elle mesure le courant. À droite, elle entoure la phase et le neutre : les deux courants vont en sens inverse, leurs effets s’annulent, la pince affiche 0.' },
    { type: 'liste', items: [
      'On entoure **un seul conducteur** (la phase, ou le neutre), jamais un câble entier.',
      'Certaines pinces ne mesurent que le courant alternatif ; d’autres mesurent aussi le continu (pinces « AC/DC »).',
      'Beaucoup de pinces font aussi multimètre (cordons pour tension et résistance).',
    ] },
    { type: 'exemple', titre: 'Le disjoncteur qui saute', texte: 'Le disjoncteur des prises de la cuisine coupe souvent. L’électricien referme sa pince sur la phase de ce circuit, au tableau, pendant que les appareils fonctionnent. Elle affiche 18 A sur un circuit protégé à 16 A : trop d’appareils sont branchés en même temps.' },
    { type: 'titre', texte: 'Le VAT pas à pas' },
    { type: 'texte', texte: 'Le **vérificateur d’absence de tension** (VAT) sert à une seule chose : prouver qu’il n’y a **plus de tension** avant de toucher. On l’utilise après avoir séparé, condamné et identifié (leçon sur la consignation).' },
    { type: 'schema', id: 'vat-points', legende: 'En monophasé, on vérifie entre les conducteurs pris deux à deux : phase-neutre, phase-terre, neutre-terre.' },
    { type: 'liste', items: [
      '1. **Tester le VAT** sur une source connue (ou avec son dispositif de test) : il doit indiquer la présence de tension.',
      '2. **Vérifier** entre tous les conducteurs, pris deux à deux : phases entre elles, chaque phase et le neutre, chaque conducteur et la terre.',
      '3. **Tester de nouveau le VAT** : il doit toujours fonctionner. Sinon, la vérification ne vaut rien et on recommence avec un autre VAT.',
      'Vérifier le plus près possible de l’endroit où l’on va travailler.',
    ] },
    { type: 'attention', texte: 'Le « détecteur de tension sans contact » (en forme de stylo, qui bipe près d’un fil) et le tournevis testeur **ne sont pas des VAT**. Ils peuvent ne rien indiquer alors qu’il y a une tension. Ils ne servent jamais à vérifier l’absence de tension.' },
    { type: 'titre', texte: 'Le test de continuité' },
    { type: 'texte', texte: 'Hors tension, le multimètre en position « continuité » (symbole de haut-parleur) sonne si deux points sont reliés. Utile pour repérer les deux extrémités d’un même fil, ou vérifier qu’un fil n’est pas coupé.' },
  ],
  aRetenir: [
    'Pince ampèremétrique : mesure le courant sans ouvrir le circuit.',
    'Toujours entourer un seul conducteur, sinon elle affiche 0.',
    'VAT : tester → vérifier entre tous les conducteurs deux à deux → retester.',
    'Le détecteur sans contact et le tournevis testeur ne sont pas des VAT.',
  ],
  exercices: [
    {
      enonce: 'Un apprenti referme la pince autour du câble entier d’un radiateur (phase et neutre dans la même gaine). Elle affiche 0 A alors que le radiateur chauffe. Expliquez et corrigez.',
      etapes: [
        'Le courant va vers le radiateur par la phase et revient par le neutre.',
        'Les deux courants sont égaux et de sens opposé : leurs champs magnétiques s’annulent.',
        'Il faut entourer un seul conducteur : là où phase et neutre sont séparés (au tableau, ou dans une boîte).',
      ],
      reponse: 'Les courants de la phase et du neutre s’annulent. On mesure sur un seul conducteur.',
    },
    {
      enonce: 'Combien de vérifications faut-il avec le VAT sur un circuit triphasé avec neutre et terre (L1, L2, L3, N, PE) ?',
      etapes: [
        'On vérifie entre tous les conducteurs pris deux à deux.',
        'L1 avec : L2, L3, N, PE → 4.',
        'L2 avec : L3, N, PE → 3 (L1-L2 est déjà fait).',
        'L3 avec : N, PE → 2.',
        'N avec : PE → 1.',
        'Total : 4 + 3 + 2 + 1 = 10.',
      ],
      reponse: '10 vérifications (plus le test du VAT avant et après).',
    },
  ],
  quiz: [
    {
      id: 'm3-l5-q1',
      question: 'Quel est l’avantage principal de la pince ampèremétrique ?',
      choix: [
        { texte: 'Mesurer le courant sans ouvrir le circuit', correct: true, explication: 'Oui : elle mesure le champ magnétique autour du fil.' },
        { texte: 'Vérifier l’absence de tension', explication: 'Non : seul un VAT sert à vérifier l’absence de tension.' },
        { texte: 'Mesurer le courant de tout un câble d’un coup', explication: 'Autour d’un câble entier (phase + neutre), elle affiche 0. On entoure un seul conducteur.' },
      ],
    },
    {
      id: 'm3-l5-q2',
      question: 'La pince entoure la phase et le neutre d’un même circuit. Qu’affiche-t-elle ?',
      choix: [
        { texte: 'Environ 0 A', correct: true, explication: 'Oui : les deux courants sont opposés, leurs effets s’annulent.' },
        { texte: 'Le double du courant', explication: 'Les courants vont en sens inverse : ils s’annulent au lieu de s’additionner.' },
        { texte: 'Le courant normal', explication: 'Non : phase et neutre ensemble s’annulent. La pince affiche environ 0.' },
      ],
    },
    {
      id: 'm3-l5-q3',
      question: 'Quelle est la bonne procédure avec un VAT ?',
      choix: [
        { texte: 'Tester le VAT, vérifier, puis retester le VAT', correct: true, explication: 'Oui : on prouve que le VAT marchait avant et après la vérification.' },
        { texte: 'Vérifier, c’est tout', explication: 'Sans test avant et après, rien ne prouve que le VAT fonctionnait.' },
        { texte: 'Tester le VAT une fois par an', explication: 'Le test se fait à chaque utilisation, avant et après la vérification.' },
      ],
    },
    {
      id: 'm3-l5-q4',
      question: 'En monophasé, entre quels conducteurs vérifie-t-on l’absence de tension ?',
      choix: [
        { texte: 'Phase-neutre, phase-terre et neutre-terre', correct: true, explication: 'Oui : tous les conducteurs pris deux à deux.' },
        { texte: 'Seulement phase-neutre', explication: 'Il faut aussi vérifier chaque conducteur par rapport à la terre : 3 vérifications.' },
        { texte: 'Seulement phase-terre', explication: 'Il faut tous les couples : phase-neutre, phase-terre, neutre-terre.' },
      ],
    },
    {
      id: 'm3-l5-q5',
      question: 'Le détecteur de tension sans contact (le « stylo » qui bipe) peut-il servir de VAT ?',
      choix: [
        { texte: 'Non, jamais', correct: true, explication: 'Oui : il peut ne rien détecter alors qu’une tension est présente.' },
        { texte: 'Oui, s’il ne bipe pas', explication: 'Justement : s’il ne bipe pas, cela ne prouve rien. Seul un VAT conforme peut vérifier l’absence de tension.' },
        { texte: 'Oui, en basse tension', explication: 'Non : ce n’est pas un VAT, quel que soit le domaine de tension.' },
      ],
    },
    {
      id: 'm3-l5-q6',
      question: 'À quoi sert le test de continuité ?',
      choix: [
        { texte: 'Vérifier, hors tension, que deux points sont bien reliés', correct: true, explication: 'Oui : l’appareil sonne si le courant peut passer.' },
        { texte: 'Vérifier l’absence de tension', explication: 'Non : c’est le rôle du VAT. La continuité se teste hors tension, pour vérifier qu’un fil relie bien deux points.' },
        { texte: 'Mesurer le courant', explication: 'Le courant se mesure avec un ampèremètre ou une pince. La continuité vérifie qu’un chemin existe.' },
      ],
    },
  ],
}

export default lecon
