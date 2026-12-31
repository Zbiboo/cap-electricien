import type { Lecon } from '../types'

const lecon: Lecon = {
  id: 'm2-l2',
  titre: 'Réagir face à un accident électrique',
  objectif: 'Connaître la conduite à tenir : se protéger, couper, alerter, secourir.',
  duree: 15,
  blocs: [
    { type: 'texte', texte: 'Face à une personne électrisée, le réflexe naturel est de la saisir pour la tirer. **C’est la pire chose à faire** : si le courant passe encore, vous devenez à votre tour une victime.' },
    { type: 'schema', id: 'premiers-secours', legende: 'La conduite à tenir, dans l’ordre. On ne passe à l’étape suivante que quand la précédente est faite.' },
    { type: 'titre', texte: '1. Protéger : couper le courant' },
    { type: 'liste', items: [
      'Ne touchez **ni la victime ni ce qu’elle touche** tant que le courant n’est pas coupé.',
      'Coupez l’alimentation : disjoncteur général du tableau, interrupteur d’arrêt d’urgence d’une machine, ou débranchez la prise si vous pouvez le faire sans risque.',
      'Si la victime est près d’un **câble tombé au sol** ou d’une **ligne haute tension** : restez loin, empêchez les autres d’approcher, et appelez les secours. Ne tentez rien vous-même.',
    ] },
    { type: 'titre', texte: '2. Alerter' },
    { type: 'liste', items: [
      '**15** : SAMU (urgence médicale)',
      '**18** : sapeurs-pompiers',
      '**112** : numéro d’urgence européen (fonctionne depuis tout téléphone)',
      '**114** : par SMS ou application, pour les personnes sourdes ou qui ne peuvent pas parler',
    ] },
    { type: 'texte', texte: 'Dites : **où** vous êtes (adresse précise), **ce qui s’est passé** (accident électrique, courant coupé ou non), **combien** de victimes, leur **état** (parle ? respire ?) et ce que vous avez déjà fait. Ne raccrochez que quand on vous le dit.' },
    { type: 'titre', texte: '3. Secourir (en attendant les secours)' },
    { type: 'liste', items: [
      'La victime ne répond pas mais **respire** : la mettre sur le côté (**position latérale de sécurité**, PLS) et surveiller.',
      'La victime ne répond pas et **ne respire pas** : commencer le **massage cardiaque** et faire apporter un **défibrillateur** (DAE). En France, tout le monde peut utiliser un DAE : l’appareil explique lui-même quoi faire.',
      '**Brûlures** : les refroidir à l’eau tempérée et suivre les consignes des secours.',
    ] },
    { type: 'attention', texte: 'Même si la victime semble aller bien, elle doit **toujours voir un médecin** : le courant peut provoquer des brûlures internes et des troubles du rythme du cœur qui apparaissent plus tard.' },
    { type: 'exemple', titre: 'Situation', texte: 'Dans un atelier, un collègue est « collé » à une machine et tremble. Vous ne le touchez pas. Vous appuyez sur le bouton d’arrêt d’urgence ou coupez le disjoncteur de la machine. Puis vous appelez le 15 (ou faites appeler) pendant que vous vérifiez s’il respire.' },
    { type: 'aVerifier', texte: 'Cette leçon donne les principes généraux. Les gestes de secours (PLS, massage cardiaque, défibrillateur, brûlures) s’apprennent en pratique, lors d’une formation PSC1 (grand public) ou SST (sauveteur secouriste du travail). Suivez-en une : c’est court et cela sauve des vies.' },
  ],
  aRetenir: [
    'Ne jamais toucher une victime tant que le courant n’est pas coupé.',
    'Ordre : protéger (couper) → alerter (15, 18, 112) → secourir.',
    'Ne respire pas → massage cardiaque + défibrillateur.',
    'Toute personne électrisée doit voir un médecin.',
  ],
  exercices: [
    {
      enonce: 'Vous arrivez dans une cuisine : une personne est allongée au sol, inconsciente, à côté d’une bouilloire renversée dont le fil est abîmé. Remettez les actions dans l’ordre : (a) appeler le 15 ; (b) couper le disjoncteur général ; (c) vérifier si elle respire ; (d) ne pas la toucher.',
      etapes: [
        'D’abord se protéger : on ne la touche pas tant que le courant passe peut-être encore → (d).',
        'On supprime le danger : couper le disjoncteur général → (b).',
        'On alerte (ou on fait alerter par quelqu’un d’autre en même temps) → (a).',
        'On s’approche et on secourt : vérifier la respiration pour choisir le bon geste → (c).',
      ],
      reponse: 'd → b → a → c. (Si quelqu’un d’autre est présent, il appelle le 15 pendant que vous vérifiez la respiration.)',
    },
    {
      enonce: 'Que dites-vous au téléphone au SAMU ? Préparez votre message.',
      etapes: [
        'Où : l’adresse exacte, l’étage, le code d’entrée.',
        'Quoi : accident électrique, courant maintenant coupé.',
        'Qui : une victime, inconsciente, qui respire (ou non).',
        'Ce que j’ai fait : j’ai coupé le courant, je l’ai mise en PLS.',
        'Je reste en ligne et je réponds aux questions.',
      ],
      reponse: 'Exemple : « Je suis au 12 rue des Lilas, 2e étage. Accident électrique, j’ai coupé le courant. Un homme d’environ 40 ans, inconscient, il respire, je l’ai mis sur le côté. »',
    },
  ],
  quiz: [
    {
      id: 'm2-l2-q1',
      question: 'Une personne est en contact avec un appareil sous tension. Que faites-vous en premier ?',
      choix: [
        { texte: 'Couper le courant, sans toucher la personne', correct: true, explication: 'Oui : on supprime le danger d’abord, sinon on risque de devenir une deuxième victime.' },
        { texte: 'La tirer par le bras pour la dégager', explication: 'Danger ! Si le courant passe encore, il vous traversera aussi. On coupe d’abord le courant.' },
        { texte: 'Appeler les secours et attendre sans rien faire', explication: 'Alerter est important, mais chaque seconde de passage du courant aggrave l’état de la victime. Couper le courant vient en premier, si on peut le faire sans danger.' },
      ],
    },
    {
      id: 'm2-l2-q2',
      question: 'Quel est le numéro du SAMU ?',
      choix: [
        { texte: '15', correct: true, explication: 'Oui : le 15 est le SAMU. Le 112 fonctionne aussi partout en Europe.' },
        { texte: '17', explication: 'Le 17, c’est la police ou la gendarmerie. Pour une urgence médicale : 15 (ou 18, 112).' },
        { texte: '115', explication: 'Le 115, c’est le Samu social (hébergement d’urgence). Pour une urgence médicale : le 15.' },
      ],
    },
    {
      id: 'm2-l2-q3',
      question: 'Un câble électrique d’une ligne est tombé au sol près d’une personne inanimée. Que faites-vous ?',
      choix: [
        { texte: 'Rester à distance, éloigner les autres et appeler les secours', correct: true, explication: 'Oui : un câble tombé peut mettre le sol sous tension tout autour. Seuls les secours et le gestionnaire du réseau peuvent intervenir.' },
        { texte: 'Écarter le câble avec un bâton', explication: 'Non : sur un câble de ligne (souvent à haute tension), un bâton ne protège pas, et le sol autour peut être dangereux. Restez à distance.' },
        { texte: 'Courir vers la victime pour la dégager', explication: 'Non : vous risquez d’être électrisé en vous approchant. Restez à distance et alertez.' },
      ],
    },
    {
      id: 'm2-l2-q4',
      question: 'La victime ne répond pas et ne respire pas. Que faire ?',
      choix: [
        { texte: 'Massage cardiaque et défibrillateur (DAE)', correct: true, explication: 'Oui : le cœur s’est probablement arrêté ou fibrille. Le DAE peut le relancer.' },
        { texte: 'La mettre en position latérale de sécurité', explication: 'La PLS est pour une victime qui ne répond pas mais qui RESPIRE. Si elle ne respire pas : massage + DAE.' },
        { texte: 'Lui donner à boire', explication: 'Jamais rien à boire à une victime inconsciente. Si elle ne respire pas : massage + DAE.' },
      ],
    },
    {
      id: 'm2-l2-q5',
      question: 'Après une petite électrisation, la personne dit qu’elle va bien. Faut-il voir un médecin ?',
      choix: [
        { texte: 'Oui, toujours', correct: true, explication: 'Oui : des brûlures internes ou des troubles du rythme cardiaque peuvent apparaître plus tard.' },
        { texte: 'Non, si elle se sent bien', explication: 'Le courant peut causer des dégâts invisibles qui apparaissent plus tard. Une consultation est toujours nécessaire.' },
        { texte: 'Seulement si elle a une brûlure visible', explication: 'Les brûlures électriques peuvent être internes, sans grosse marque sur la peau. Toujours consulter.' },
      ],
    },
    {
      id: 'm2-l2-q6',
      question: 'Qui a le droit d’utiliser un défibrillateur automatisé externe (DAE) en France ?',
      choix: [
        { texte: 'Tout le monde', correct: true, explication: 'Oui : l’appareil guide l’utilisateur par la voix et ne délivre un choc que si c’est nécessaire.' },
        { texte: 'Seulement les médecins', explication: 'Non : en France, toute personne peut utiliser un DAE. Il guide l’utilisateur.' },
        { texte: 'Seulement les pompiers', explication: 'Non : le DAE est fait pour être utilisé par n’importe qui, en attendant les secours.' },
      ],
    },
  ],
}

export default lecon
