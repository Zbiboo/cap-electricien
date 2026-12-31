# Guide projet : CAP Électricien (web app)

Une application web en français pour apprendre l’électricité depuis zéro et préparer le CAP Électricien.
Ce guide explique le projet à quelqu’un qui apprend à coder.

## 1. Où en est le projet

| Étape | Contenu | État |
|---|---|---|
| 0 | Recherche des sources officielles (CAP, NF C 15-100, NF C 18-510), plan validé | ✅ Terminé |
| 1 | Squelette de l’app : React + Vite + TypeScript, navigation, sauvegarde, quiz, glossaire | ✅ Terminé |
| 2 | Module 1 : les bases (6 leçons) | ✅ Terminé |
| 3 | Module 2 : la sécurité (4 leçons) | ✅ Terminé |
| 4 | Module 3 : composants, outils et mesures (5 leçons) | ✅ Terminé |
| 5 | Module 4 : circuits série, parallèle, mixtes, schémas (5 leçons) | ✅ Terminé |
| 6 | Module 5 : circuits de la maison (5 leçons) | ✅ Terminé |
| 7 | Module 6 : protections (5 leçons) | ✅ Terminé |
| 8 | Module 7 : triphasé, moteurs, domotique, dépannage (5 leçons) | ✅ Terminé |
| 9 | Module 8 : révision et examen blanc (fiches, révision par thème, examen blanc) | ✅ Terminé |
| 10 | Bonus : page « Calculs » (calculette + calculateurs guidés) | ✅ Terminé |

Les 8 modules du parcours sont terminés. Suites possibles (à décider ensemble) : ajouter des questions, des leçons, ou relire les encadrés « à vérifier » si la norme devient consultable.

## 2. Comment ça marche, et comment le lancer

### Lancer l’app
Dans un terminal, dans le dossier du projet :

```bash
cd cap-electricien   # le dossier du projet
npm install      # une seule fois : télécharge les bibliothèques
npm run dev      # lance l'app ; ouvrir ensuite http://localhost:5173
```

Autres commandes :
- `npm test` : lance les tests automatiques (396 vérifications).
- `npm run build` : fabrique la version finale dans le dossier `dist/`.
- `npm run typecheck` : vérifie les types TypeScript.
- `python3 scripts/generer_guide.py` : régénère `guide-projet.docx` à partir de ce fichier.

### Organisation des fichiers

```
src/
  contenu/            ← LE CONTENU PÉDAGOGIQUE (séparé du code)
    types.ts          forme d'une leçon, d'une question…
    modules.ts        liste des 8 modules
    module-1/…ts      une leçon par fichier
    module-2/…ts
    module-3/…ts
    module-4/…ts
    module-5/…ts
    module-6/…ts
    module-7/…ts
    glossaire.ts      les mots du glossaire
    sources.ts        sources, épreuves, points à vérifier
  schemas/index.tsx   les schémas dessinés en SVG
  logique/            règles sans affichage (faciles à tester)
    progression.ts    scores, erreurs, sauvegarde navigateur
    outils.ts         mélange, recherche sans accents
    entrainement.ts   tirage, correction et historique des examens blancs
    calculs.ts        calculette et calculateurs (Ohm, énergie, disjoncteur…)
  composants/         morceaux d'interface réutilisables (Quiz, Examen…)
  pages/pages.tsx     les pages : accueil, leçon, quiz, erreurs, révisions…
  pages/calculs.tsx   la page « Calculs »
  App.tsx             menu + choix de la page selon l'adresse
  style.css           la mise en page (clair/sombre, téléphone)
tests/                les tests automatiques
```

### Le chemin d’une leçon jusqu’à l’écran
1. Une leçon est un objet dans `src/contenu/module-X/…ts` (titre, blocs, exercices, quiz).
2. `modules.ts` l’importe et la range dans son module.
3. Quand l’adresse est `#/lecon/m1-l4`, `App.tsx` affiche la page `PageLecon`.
4. `PageLecon` parcourt les blocs et affiche chacun (`BlocVue`) : texte, formule, schéma, encart…
5. À la fin du quiz, `enregistrerQuiz` calcule le nouvel état, qui est sauvé dans le navigateur.

### Ajouter une leçon
Copier un fichier de leçon existant, changer l’`id` (ex. `m3-l1`) et le contenu, l’ajouter dans
`modules.ts`, puis lancer `npm test` : les tests signalent tout oubli (pas de schéma, question sans
bonne réponse, explication manquante…).

## 3. Les notions, étape par étape

### Étape 0 : sources
- **Référentiel** : texte officiel qui décrit un diplôme. Celui du CAP Électricien date de 2018 (arrêté du 8 février 2018), et son règlement d’examen a été modifié en 2019. → `src/contenu/sources.ts`
- **Norme** : document qui fixe des règles techniques. La NF C 15-100 (installations) est devenue une série de 21 parties en 2024. La NF C 18-510 traite de la sécurité (habilitation). Les textes sont payants : l’app ne cite que ce qui est confirmé par des sources publiques et signale le reste « à vérifier ».

### Étape 1 : le squelette de l’app
- **Node.js et npm** : Node exécute du JavaScript en dehors du navigateur ; npm installe les bibliothèques listées dans `package.json` (dans `node_modules/`). → `package.json`
- **Vite** : outil qui lance l’app en développement (rechargement instantané) et fabrique la version finale. → `vite.config.ts`
- **TypeScript** : JavaScript avec des **types**, c’est-à-dire une description de la forme des données. Si une leçon oublie un champ, l’erreur apparaît avant même de lancer l’app. → `src/contenu/types.ts`
- **React** : bibliothèque qui construit l’interface avec des **composants** (fonctions qui renvoient du HTML). → `src/composants/`, `src/pages/`
- **JSX / TSX** : la syntaxe qui permet d’écrire du HTML dans le code : `<h1>{lecon.titre}</h1>`.
- **État (`useState`)** : une donnée qui, quand elle change, met l’écran à jour. Exemple : la question en cours du quiz. → `src/composants/Quiz.tsx`
- **Contexte (`createContext`)** : partager une donnée (la progression) avec toutes les pages sans la passer de main en main. → `src/composants/communs.tsx`
- **Navigation par « hash »** : l’adresse contient `#/lecon/m1-l1`. Ce qui suit le `#` n’est jamais envoyé à un serveur : ça marche **sans serveur**. → `src/App.tsx`
- **localStorage** : petite mémoire du navigateur qui garde des textes même après fermeture. On y range la progression en **JSON** (format texte pour des données). Limites : propre à un navigateur et un appareil, effacé si on vide les données du site. → `src/logique/progression.ts`
- **Fonctions pures** : elles reçoivent un état et en renvoient un nouveau sans rien modifier d’autre. Plus faciles à tester et à comprendre. → `src/logique/progression.ts`
- **try / catch** : « essaie, et si ça plante, fais ceci ». Utilisé pour que l’app ne plante pas si le navigateur bloque la sauvegarde (navigation privée).
- **SVG** : format d’image fait de formes décrites en texte. Les schémas sont nets à toutes les tailles et changent de couleur avec le thème. → `src/schemas/index.tsx`
- **CSS, variables et media queries** : les couleurs sont des variables (`--accent`…), redéfinies pour le mode sombre (`prefers-color-scheme: dark`). Sous 640 px de large, le menu passe en bas de l’écran. → `src/style.css`
- **Mélange de Fisher-Yates** : méthode correcte pour mélanger l’ordre des réponses. → `src/logique/outils.ts`
- **Recherche sans accents** : `normalize('NFD')` sépare les lettres de leurs accents, qu’on supprime ensuite. « électrisation » et « Electrisation » deviennent identiques. → `src/logique/outils.ts`
- **Tests automatiques (Vitest)** : du code qui vérifie le code. Trois fichiers :
  - `tests/contenu.test.ts` : chaque leçon a un exemple, un schéma, au moins 2 exercices et 5 questions ; chaque question a une seule bonne réponse et une explication pour chaque choix.
  - `tests/progression.test.ts` : scores, erreurs, sauvegarde, recherche.
  - `tests/affichage.test.tsx` : chaque page s’affiche sans planter (rendu en texte avec `renderToString`, sans navigateur).
- **Piège rencontré** : dans le HTML produit par React, « Question 1 / 6 » contient des repères invisibles `<!-- -->` entre les morceaux de texte. Le test cherchait le texte exact et échouait. On retire ces repères avant de comparer.
- **python-docx** : paquet Python qui écrit des fichiers Word. Installé avec `pip3 install --user python-docx` (`--user` : seulement pour votre compte, sans toucher au Python du système). Le script `scripts/generer_guide.py` lit `NOTIONS.md` ligne par ligne et transforme titres, listes et tableaux en éléments Word. → `scripts/generer_guide.py`
- **Piège rencontré** : `npm run dev` refuse de démarrer si l’app tourne déjà ailleurs (« Found another Vite dev process »). Il suffit d’utiliser celle qui tourne, ou de l’arrêter avec Ctrl + C avant de relancer.
- **Piège rencontré** : TypeScript 7 (version installée) ; on utilise `tsc --noEmit` (vérifier sans produire de fichiers), car Vite s’occupe de la fabrication.

### Étapes 2 et 3 : modules 1 et 2 (contenu)
- Une leçon est une liste de **blocs** typés (`texte`, `formule`, `exemple`, `schema`, `attention`, `aVerifier`…). On peut ainsi enrichir le contenu sans toucher au code d’affichage. → `src/contenu/types.ts`
- Les **explications d’erreurs** du quiz sont écrites pour chaque mauvaise réponse, en devinant l’erreur probable (par ex. « vous avez multiplié au lieu de diviser »).
- Les encarts **« À vérifier »** signalent honnêtement ce qui n’a pas pu être confirmé (seuils d’effets du courant, cas de MALT-CC en BT, recyclage de l’habilitation…).

### Étape 4 : module 3 (composants, outils, mesures)
- **Ajouter un module** : créer le dossier `src/contenu/module-3/`, une leçon par fichier, les importer dans `modules.ts` et passer le statut à `'disponible'`. Aucun code d’affichage n’a changé : c’est l’intérêt d’avoir séparé contenu et code. → `src/contenu/modules.ts`
- **Composant réutilisable pour les schémas** : `Decodage` dessine des cases avec une explication sous chacune ; `MiniCircuit` dessine un petit circuit avec un voltmètre ou un ampèremètre. On évite ainsi de recopier le même dessin. → `src/schemas/index.tsx`
- **Piège rencontré (CSS et SVG)** : une règle CSS `fill: none` l’emporte sur l’attribut `fill="…"` écrit dans le SVG. Résultat : les fils colorés seraient devenus transparents. Solution : la classe CSS ne règle que le contour (`stroke`), et la couleur reste dans l’attribut. → `src/style.css`
- **Couleurs fixes dans les schémas** : les couleurs réelles des fils (bleu, vert-jaune, marron) sont écrites directement, sans variable de thème, car elles doivent rester les mêmes en mode clair et sombre. Un contour clair rend le fil noir visible en mode sombre.
- **Sources de fabricants** : pour les catégories de mesure (CAT), la source trouvée est un fabricant (Fluke), pas le texte de la norme. C’est indiqué dans la liste des sources.

### Étape 5 : module 4 (circuits et schémas)
- **Petits composants de dessin** : `Pile` et `Lampe` sont dessinés une seule fois et réutilisés dans tous les schémas de circuits. Si on veut changer l’allure d’une lampe, on ne la modifie qu’à un endroit. → `src/schemas/index.tsx`
- **Caractères spéciaux** : les indices (U₁, R₂) sont de vrais caractères Unicode, écrits directement dans le texte. Pas besoin de mise en forme particulière.
- **Vérifier les calculs des exercices** : chaque correction se termine par une vérification (loi des nœuds, loi des mailles, ou recalcul par une autre méthode). C’est aussi une bonne habitude à prendre à l’examen.
- **Piège rencontré** : une explication de quiz réduite à « Oui. » a été refusée par les tests (minimum 10 caractères). C’est voulu : chaque réponse doit expliquer *pourquoi*.
- **Mise en ligne** : à la fin du module, `git push` a mis le site à jour automatiquement.

### Étape 6 : module 5 (circuits de la maison)
- **Vraies couleurs de fils dans les schémas** : les composants `Fil` et `FilTerre` dessinent un conducteur avec sa couleur réelle (rouge pour la phase, bleu pour le neutre, vert et jaune en pointillés pour la terre, orange pour le retour lampe, violet pour les navettes). Les couleurs sont regroupées dans un seul objet `C`, pour les changer à un seul endroit. → `src/schemas/index.tsx`
- **Réutiliser un composant de dessin** : `Etapes`, créé pour la consignation (module 2), sert à nouveau pour les étapes de chantier. Écrire un composant général une fois fait gagner du temps ensuite.
- **Règles de la norme** : les chiffres (8 prises en 1,5 mm² / 16 A, 12 en 2,5 mm² / 20 A, 8 points lumineux) viennent de fabricants (Legrand, Schneider), car le texte de la norme est payant. C’est signalé dans un encadré « à vérifier ».
- **Tests à adapter quand un module ouvre** : le test qui vérifie qu’un module « à venir » n’est pas accessible utilisait le module 5 ; il utilise maintenant le module 6.

### Étape 7 : module 6 (protections)
- **Calculer la position d’un dessin à partir d’une formule** : dans le schéma des courbes B, C, D, une petite fonction `x(k)` place chaque graduation selon le multiple du calibre (`40 + k × 21`). Changer l’échelle ne demande de modifier qu’un seul nombre. → `src/schemas/index.tsx` (`CourbesDisjoncteur`)
- **Générer des éléments répétés avec une boucle** : les cases du tableau électrique et les barres Ib / In / Iz sont décrites dans une liste, puis dessinées avec `.map()`. Moins de copier-coller, moins d’erreurs.
- **Lire une erreur de TypeScript** : j’avais écrit un bloc formule avec un champ `explication` qui n’existe pas (le bon nom est `legende`, une liste). TypeScript l’a signalé avant même de lancer l’app : c’est l’intérêt des types.
- **Sources qui se contredisent** : pour le différentiel de type F et la composition exacte des différentiels (« un AC et un A » ou « au moins un A »), les fabricants ne disent pas la même chose. L’app le signale dans un encadré « à vérifier » plutôt que de choisir au hasard.

### Étape 8 : module 7 (pour aller plus loin)
- **Fonction à l’intérieur d’un composant** : dans le schéma marche-arrêt, une petite fonction `contact(x, y, nf)` dessine un contact ouvert ou fermé au repos selon un simple vrai/faux. On l’appelle quatre fois au lieu de recopier le dessin. → `src/schemas/index.tsx` (`MarcheArret`)
- **Affichage conditionnel** : dans le schéma de la plaque à bornes, `triangle ? (3 barrettes) : (1 barrette)` choisit le dessin à afficher. C’est la même écriture que pour afficher ou non un bloc dans une page.
- **Le test anti-doublon a servi** : j’avais ajouté « Facteur de puissance » au glossaire alors qu’il existait déjà. Le test « sans doublon » a échoué ; j’ai gardé un seul mot, mis à jour. Sans test, l’app aurait affiché deux fois le mot.
- **Couleurs lisibles en mode sombre** : un gris trop foncé pour la phase L3 aurait été invisible sur fond sombre ; j’ai choisi des couleurs moyennes qui se voient sur les deux fonds.

### Étape 9 : module 8 (révision et examen blanc)
- **Un module sans leçons** : le type `Module` accepte maintenant un troisième statut, `'outils'`. L’accueil l’affiche comme les autres, mais il mène à la page des révisions au lieu d’une liste de leçons. Ajouter une valeur à un type « union » oblige TypeScript à vérifier tous les endroits concernés. → `src/contenu/types.ts`
- **Logique séparée de l’affichage** : tirer les questions, corriger, calculer la note et enregistrer l’historique sont des fonctions pures dans `src/logique/entrainement.ts`, testées à part dans `tests/entrainement.test.ts`. Les tests utilisent un « hasard reproductible » (une graine fixe) pour toujours obtenir le même tirage.
- **Répartition équitable** : l’examen prend une question de chaque module à tour de rôle, puis mélange le tout. Résultat : au plus une question d’écart entre deux modules (c’est vérifié par un test).
- **Un chronomètre en React** : `setInterval` dans un `useEffect` met l’heure à jour chaque seconde, et la fonction de nettoyage (`clearInterval`) l’arrête quand on quitte la page. Le temps restant est recalculé à partir de l’heure de départ, pas en comptant les secondes : il reste juste même si le téléphone met l’onglet en veille. → `src/composants/Examen.tsx`
- **`useRef` pour « une seule fois »** : la copie ne doit être ramassée qu’une fois, même si le temps s’écoule pendant qu’on clique sur « Rendre ». Un `useRef` garde un drapeau qui ne déclenche pas de nouvel affichage.
- **Adresses à trois morceaux** : `#/theme/m1+m6/20` = modules 1 et 6, 20 questions. Le routeur lit maintenant un troisième segment. → `src/App.tsx`
- **Ancienne sauvegarde toujours valable** : le champ `examens` est facultatif (`examens?`). Une progression enregistrée avant le module 8 se charge sans problème.
- **Impression** : une feuille de style `@media print` cache le menu et le pied de page ; le bouton « Imprimer » ouvre d’abord tous les modules des fiches.

### Étape bonus : la page « Calculs »
- **Pas de `eval()`** : pour la calculette, on aurait pu faire calculer le texte tapé par JavaScript avec `eval()`. C’est dangereux (ça exécute n’importe quel code) et imprévisible. À la place, un petit **analyseur** lit l’expression caractère par caractère et respecte les priorités : parenthèses, √ et ² d’abord, puis × et ÷, puis + et −. Chaque niveau de priorité est une petite fonction qui appelle la suivante (on appelle ça une « descente récursive »). → `src/logique/calculs.ts` (`calculer`)
- **Nombres à la française** : `lireNombre` accepte « 2,5 » comme « 2.5 » ; `formater` utilise `toLocaleString('fr-FR')` pour afficher « 1 234,5 ».
- **Montrer les étapes** : chaque calculateur renvoie le résultat **et** la liste des étapes du calcul (formule, valeurs, résultat), affichée comme dans les exercices corrigés. Le but est d’apprendre la méthode, pas seulement d’obtenir le chiffre.
- **Ne rien inventer** : le calculateur « disjoncteur et câble » ne propose une section que pour les associations vérifiées au module 6 (16 A → 1,5 mm², 20 A → 2,5 mm², 32 A → 6 mm², 10 A → 1,5 mm²). Pour les autres calibres ou en triphasé, il dit que c’est à vérifier dans la norme.
- **Clavier du téléphone** : `inputMode="decimal"` affiche le pavé numérique sur iPhone ; pour la calculette, `inputMode="none"` évite que le clavier cache les touches dessinées à l’écran.
- **Tests** : `tests/calculs.test.ts` vérifie les priorités de la calculette, toutes les paires de la loi d’Ohm, et reprend les exercices des leçons (plaque 7 200 W → 32 A → 6 mm², radiateur triphasé 9 000 W → 13 A).

### Étape bonus : barres de progression
- **Calculer à partir de l’état existant** : aucune nouvelle donnée n’est enregistrée. Les fonctions `avancementModule` et `avancementGlobal` recalculent tout à partir des scores déjà sauvegardés. Avantage : la progression des personnes qui utilisaient déjà l’app s’affiche tout de suite. → `src/logique/progression.ts`
- **Barre à deux couleurs** : vert = leçons réussies (quiz à 80 % ou plus), orange = leçons ouvertes ou tentées mais pas encore réussies. → `src/composants/communs.tsx`
- **Ordre de l’accueil qui s’adapte** : à la première visite, l’avertissement de sécurité passe en premier ; ensuite, c’est la progression. Ce changement est venu d’un aperçu de l’écran en largeur de téléphone, où le bloc de progression était caché tout en bas.
- **Garder la progression** : `navigator.storage.persist()` demande au navigateur de ne pas effacer les données quand l’appareil manque de place. S’il refuse, rien ne change. → `src/main.tsx`
- **Piège rencontré (zsh)** : une commande `rm -f dossier/fichier*` s’arrête avec « no matches found » si aucun fichier ne correspond, ce qui stoppe toute la suite de commandes. Solution : donner les noms exacts.

### Étape bonus : l’app installable sur téléphone (icône sur l’écran d’accueil)
- **Web app installable (PWA)** : un site qui peut s’ajouter à l’écran d’accueil et s’ouvrir en plein écran, comme une application, sans passer par l’App Store.
- **Manifest** : fichier qui décrit l’app (nom, icônes, couleurs, affichage plein écran). → `public/manifest.webmanifest`
- **Réglages propres à l’iPhone** : l’iPhone lit surtout des balises dans `index.html` : `apple-touch-icon` (l’icône, 180 × 180 px), `apple-mobile-web-app-capable` (plein écran), `apple-mobile-web-app-title` (le nom sous l’icône). → `index.html`
- **Icône** : dessinée en SVG, convertie en PNG avec les outils de macOS (`qlmanage`, `sips`). Elle est **sans transparence**, car l’iPhone remplit les zones transparentes en noir. → `public/icone-*.png`
- **Dossier `public/`** : Vite copie tel quel ce qu’il contient dans le site final, sans le transformer.
- **Service worker** : petit programme qui tourne en arrière-plan et garde une copie des fichiers, pour que l’app s’ouvre **sans connexion**. Pour la page, il essaie d’abord le réseau (pour avoir la dernière version) ; pour les autres fichiers, il sert directement sa copie, car leur nom change à chaque version. Il n’est activé que sur la version en ligne, pas pendant le développement. → `public/sw.js`, `src/main.tsx`
- **Zones de sécurité de l’iPhone** : `viewport-fit=cover` et `env(safe-area-inset-…)` évitent que l’encoche ou la barre du bas cachent le contenu. → `src/style.css`
- **Encadré « Mettre l’app sur l’écran d’accueil »** : affiché sur l’accueil, masqué automatiquement quand l’app est déjà ouverte depuis son icône. → `src/composants/communs.tsx`
- **Piège à connaître** : sur iPhone, l’app installée a **sa propre mémoire**, séparée de Safari. La progression faite dans Safari ne se retrouve pas dans l’app installée (et inversement).

### Mise en ligne : git et GitHub Pages
- **git** : logiciel qui garde l’historique de toutes les versions du projet. Un **commit** est une « photo » du projet à un instant, avec un message qui dit ce qui a changé.
- **GitHub** : site qui héberge des dépôts git en ligne. Le dépôt est **public** : tout le monde peut voir le code.
- **GitHub Pages** : service gratuit de GitHub qui publie un site web à partir du dépôt.
- **GitHub Actions** : des robots qui exécutent des commandes à chaque envoi de code. Le fichier `.github/workflows/deploy.yml` leur demande d’installer, **tester**, construire puis publier. Si un test échoue, le site n’est pas mis à jour : une erreur ne peut pas arriver en ligne par accident. → `.github/workflows/deploy.yml`
- **Pourquoi l’app marche sur GitHub Pages sans réglage** : le site est publié dans un sous-dossier (`/cap-electricien/`). Grâce à `base: './'` dans `vite.config.ts`, les fichiers sont cherchés à côté de la page, quel que soit le dossier. Et la navigation par `#` n’a besoin d’aucun serveur.
- **Mettre à jour le site** : `git add -A`, `git commit -m "message"`, puis `git push`. Le site se met à jour en une à deux minutes.
- **Progression** : chaque personne a sa propre progression, enregistrée dans son navigateur. Rien n’est partagé ni envoyé en ligne.

## 4. Les choix faits, et pourquoi

| Choix | Pourquoi | Mesuré ? |
|---|---|---|
| Contenu en fichiers TypeScript plutôt qu’en JSON | TypeScript vérifie la forme de chaque leçon et signale les oublis pendant la rédaction. | — |
| Navigation par hash, sans bibliothèque de routage | Marche sans serveur et ajoute zéro dépendance. Suffisant pour une dizaine de pages. | — |
| Leçon « réussie » à **80 %** au quiz | Choisi **à la main** : un seuil exigeant mais atteignable. Ce n’est pas une règle officielle. | Non |
| Question retirée de « Mes erreurs » après **une** bonne réponse | Choisi à la main, pour rester simple. On pourrait exiger deux bonnes réponses d’affilée. | Non |
| Ordre des réponses mélangé à chaque quiz | Pour qu’on retienne la réponse, pas sa position. | — |
| Prix du kWh **fictif** (0,25 €) dans les exercices | Le vrai prix change selon l’offre et l’année : on ne l’invente pas. | — |
| Seuils d’effets du courant (0,5 / 10 / 30 / 75 mA / 1 A) | Valeurs couramment enseignées en habilitation. Affichées comme « ordres de grandeur » avec un encart « à vérifier ». | Non vérifié dans la CEI 60479 |
| Schémas dessinés en SVG dans le code | Nets, légers, adaptés au mode sombre, sans fichiers image à gérer. | — |
| Site public sur GitHub Pages | Accès par un simple lien, gratuit, sans rien installer. Le code devient visible par tous (il ne contient rien de personnel). | — |
| Service worker écrit à la main (sans bibliothèque) | Une trentaine de lignes suffisent pour un site aussi simple ; une bibliothèque aurait ajouté une dépendance et de la configuration. | — |
| Score moyen = moyenne des **meilleurs** scores des quiz faits | Montre le niveau atteint, sans pénaliser les premiers essais ratés. Choisi à la main. | Non |
| Menu en bas de l’écran sur téléphone (< 640 px) | Atteignable avec le pouce. Largeur de 640 px choisie à la main. | Non |
| Examen blanc : 1 minute par question (20 q / 20 min, 40 q / 40 min), note arrondie au demi-point, 20 derniers examens gardés | Rythme raisonnable pour des QCM courts. Le vrai CAP n’est pas un QCM : ces réglages sont choisis à la main et ne reproduisent pas l’examen officiel (c’est dit dans l’app). | Non |
| Calculette sans `eval()`, analyseur écrit à la main | Plus sûr, et on contrôle exactement ce qui est accepté (√, ², virgule). | — |
| Calculateur de section : seulement 10/16/20/32 A en monophasé | Ce sont les seules associations recoupées dans nos sources ; mieux vaut « à vérifier » qu’un chiffre faux. | — |
| Module 6 : pas de valeur obligatoire pour le pouvoir de coupure, le nombre de circuits par différentiel ni les sections de terre | Les sources gratuites ne concordent pas et le texte de la norme est payant : mieux vaut ne rien affirmer que donner un chiffre faux. | — |
