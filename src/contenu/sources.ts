/*
 * SOURCES utilisées pour rédiger le contenu, et informations sur l'examen.
 * Mettre à jour la date de consultation quand on revérifie une source.
 */
import type { Source } from './types'

export const SOURCES_CAP: Source[] = [
  {
    titre: 'France Compétences – Fiche RNCP 38401 « CAP Électricien »',
    url: 'https://www.francecompetences.fr/recherche/rncp/38401/',
    apport: 'Fiche officielle du diplôme au répertoire national des certifications.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Bulletin officiel n°23 du 6 juin 2019 – arrêté du 19 avril 2019',
    url: 'https://www.education.gouv.fr/bo/19/Hebdo23/MENE1911947A.htm',
    apport: 'Règlement d’examen du CAP Électricien : épreuves EP1, EP2, EP3 et coefficients. Modifie l’arrêté du 8 février 2018 créant le diplôme.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Éduscol STI – Repères pour la formation, CAP Électricien',
    url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/textes/cap/cap-electricien/11950-repere-pour-la-formation-cap-electricien.pdf',
    apport: 'Document d’accompagnement du ministère : objectifs de la rénovation du diplôme.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Intercariforef – CAP électricien',
    url: 'https://www.intercariforef.org/formations/certification-100739.html',
    apport: 'Description du diplôme et liste des textes officiels (dont un arrêté du 28 août 2025 modifiant celui de 2018).',
    consulte: '31/12/2026',
  },
  {
    titre: 'Éduscol STI – Référentiel de prévention du risque électrique (PRE), 2020',
    url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/textes//17050-12428-referentiel-pre-avec-annexes-30-juillet-2020-risques-electriques.pdf',
    apport: 'Formation à la prévention du risque électrique dans les diplômes de l’Éducation nationale.',
    consulte: '31/12/2026',
  },
]

export const SOURCES_NORMES: Source[] = [
  {
    titre: 'AFNOR – Parution de la série NF C 15-100',
    url: 'https://www.afnor.org/en/news/low-voltage-electrical-installations-nf-c15-100-parue',
    apport: 'La NF C 15-100 est devenue une série de 21 normes, publiée le 23 août 2024.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Legrand – Révision de la norme NF C 15-100',
    url: 'https://www.legrand.fr/pro/actualites/revision-de-la-norme-nf-c-15-100-quest-ce-qui-change',
    apport: 'Période de transition : l’ancienne version restait applicable jusqu’au 23 août 2025.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Consuel – La nouvelle norme NF C 15-100 (2025)',
    url: 'https://actualites.consuel.com/wp-content/uploads/2025/04/10-NOUVELLE-NORME-NF-C-15-100.pdf',
    apport: 'Calendrier d’application par le Consuel (rénovation : septembre 2025 ; neuf : avril 2026).',
    consulte: '31/12/2026',
  },
  {
    titre: 'Consuel – Sécurité électrique au travail (NF C 18-510)',
    url: 'https://actualites.consuel.com/wp-content/uploads/2025/04/11-SECURITE-ELECTRIQUE-AU-TRAVAIL.pdf',
    apport: 'NF C 18-510 applicable avec ses amendements A1 (2020) et A2 (2023).',
    consulte: '31/12/2026',
  },
  {
    titre: 'AFNOR – NF C 18-510 version compilée (COMPIL 2, juin 2023)',
    url: 'https://www.boutique.afnor.org/fr-fr/norme/nf-c18510-compil-2/fa207914/347189',
    apport: 'Texte de la norme d’habilitation (payant).',
    consulte: '31/12/2026',
  },
  {
    titre: 'Legrand – À quoi servent les différents fils électriques ?',
    url: 'https://www.legrand.fr/questions-frequentes/a-quoi-servent-les-differents-fils-electriques',
    apport: 'Code des couleurs des conducteurs : vert-jaune pour la terre, bleu pour le neutre.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Prysmian – Dénomination symbolique des câbles (2018)',
    url: 'https://fr.prysmian.com/sites/fr.prysmian.com/files/media/documents/FT_NT_Denomination_symbolique_des_cables_Janvier_2018.pdf',
    apport: 'Lecture des désignations harmonisées (H07V-U, H07V-K) et nationales (U-1000 R2V).',
    consulte: '31/12/2026',
  },
  {
    titre: 'Fluke – Catégories IEC : utiliser l’instrument adapté',
    url: 'https://www.fluke.com/fr-fr/learn/blog/safety/iec-category-ratings-use-the-right-tools-for-the-job',
    apport: 'Catégories de mesure CAT II, III et IV des appareils de mesure (norme CEI/NF EN 61010). Source de fabricant.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Legrand – Combien de prises de courant par disjoncteur ?',
    url: 'https://www.legrand.fr/questions-frequentes/combien-de-prises-de-courant-par-disjoncteur',
    apport: 'Circuits de prises : 8 prises en 1,5 mm² / 16 A, 12 prises en 2,5 mm² / 20 A.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Legrand – Norme NF C 15-100 : les lumières',
    url: 'https://www.legrand.fr/actualites/norme-nfc-15-100-les-lumieres',
    apport: 'Circuits d’éclairage : 1,5 mm², 16 A maximum, 8 points lumineux par circuit, DCL.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Schneider Electric – Sous-main NF C 15-100 (2024)',
    url: 'https://download.schneider-electric.com/doc/ZZ8078/ZZ8078_Sous-main_NFC15-100_FR_2024.pdf',
    apport: 'Résumé des principales règles et des nouveautés de la version 2024 de la norme.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Legrand – Combien d’interrupteurs différentiels dans une maison ?',
    url: 'https://www.legrand.fr/questions-frequentes/combien-faut-il-mettre-dinterrupteurs-differentiels-dans-une-maison',
    apport: 'Au moins deux interrupteurs différentiels 30 mA par logement, dont un de type A ; usages du type A.',
    consulte: '31/12/2026',
  },
  {
    titre: '123elec – Norme de la protection différentielle 30 mA',
    url: 'https://www.123elec.com/norme_protection_differentielle',
    apport: 'Présentation des types AC, A et F, et du type F dans la version 2024 (source commerciale, à recouper).',
    consulte: '31/12/2026',
  },
  {
    titre: 'Éduscol STI – Résistance de terre et NF C 15-100',
    url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/9930/9930-resistance-de-terre-nfc-15100-2018-05-13.pdf',
    apport: 'Relation entre résistance de terre et sensibilité du différentiel (R × IΔn ≤ 50 V).',
    consulte: '31/12/2026',
  },
  {
    titre: 'Schneider Electric – Courbes de déclenchement B, C, D (FAQ)',
    url: 'https://www.se.com/be/fr/faqs/FAQ000266514',
    apport: 'Plages de déclenchement magnétique des courbes B, C et D.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Legrand – Norme du tableau électrique dans une maison',
    url: 'https://www.legrand.fr/questions-frequentes/quelle-est-la-norme-pour-un-tableau-electrique-dans-une-maison-individuelle-en-2026',
    apport: 'Réserve d’au moins 20 % de places libres, organisation des rangées.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Enedis – Disjoncteur de branchement',
    url: 'https://enedis.fr/media/2226/download',
    apport: 'Disjoncteur de branchement différentiel, type S pour les raccordements neufs.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Travail-Industrie – Couplage étoile-triangle, plaque à bornes',
    url: 'https://travail-industrie.com/blog/article-titre/couplage-etoile-triangle-moteur-asynchrone-plaque-boite-a-bornes',
    apport: 'Lecture de la plaque 230 Δ / 400 Y, choix du couplage selon le réseau, placement des barrettes.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Éduscol STI – Sujet d’examen (ressources techniques, moteur asynchrone)',
    url: 'https://eduscol.education.fr/sti/sites/eduscol.education.fr.sti/files/concours-examens/6871/6871-20150924techniquesressources-e42-session2015.pdf',
    apport: 'Exemple officiel : enroulements sous 230 V, couplage étoile sur réseau 400 V.',
    consulte: '31/12/2026',
  },
  {
    titre: 'Selectra – Contacteur jour/nuit et Linky',
    url: 'https://selectra.info/energie/guides/compteurs/linky/contacteur-jour-nuit',
    apport: 'Branchement du contacteur heures creuses (C1/C2), calibres couramment cités (commande 2 A, puissance 20 A).',
    consulte: '31/12/2026',
  },
  {
    titre: 'Legrand – Disjoncteur ou contacteur ?',
    url: 'https://www.legrand.fr/questions-frequentes/dans-quel-cas-utiliser-un-disjoncteur-ou-contacteur',
    apport: 'Différence entre protection (disjoncteur) et commande (contacteur).',
    consulte: '31/12/2026',
  },
]

/** Épreuves professionnelles, d'après le BO de 2019 (voir la source). */
export const EPREUVES = [
  { code: 'EP1', nom: 'Réalisation d’une installation', coef: '7 (dont 1 pour la prévention-santé-environnement)' },
  { code: 'EP2', nom: 'Mise en service d’une installation', coef: '4' },
  { code: 'EP3', nom: 'Maintenance d’une installation', coef: '2' },
]

/** Points que nous n'avons pas pu confirmer : affichés tels quels dans l'app. */
export const POINTS_A_VERIFIER = [
  'Un arrêté du 28 août 2025 modifie l’arrêté de 2018 qui crée le CAP Électricien. Nous n’avons pas pu lire son contenu : vérifiez auprès de votre centre de formation que les épreuves et coefficients n’ont pas changé.',
  'Coefficients : le coefficient 7 de l’EP1 inclut la prévention-santé-environnement (PSE) d’après le tableau du BO, que nous n’avons lu que partiellement.',
  'NF C 15-100 : les sources ne donnent pas toutes les mêmes dates d’application. La version à appliquer dépend de la date du projet (marché signé, permis de construire). Le texte complet de la norme est payant : l’application ne cite que des règles confirmées par des sources publiques.',
  'NF C 18-510 : un amendement lié aux installations photovoltaïques était annoncé. Nous n’avons pas pu confirmer s’il a été publié.',
]
