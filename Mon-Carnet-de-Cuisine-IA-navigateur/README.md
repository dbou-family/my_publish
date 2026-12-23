# Mon Carnet de Cuisine

Prototype web interactif en français pour organiser, consulter et enrichir ses recettes.

## Consulter le prototype

Ouvrez `index.html` pour parcourir le carnet. Les fonctions classiques sont disponibles sans installation. Pour utiliser l’IA, le prototype doit être servi depuis une adresse HTTPS (par exemple GitHub Pages) : les navigateurs bloquent les modules et modèles distants depuis un fichier local. Aucun serveur à installer n’est nécessaire.

## Fonctions

- Recherche, filtres par catégorie et par durée, et favoris.
- Fiches détaillées avec portions, ingrédients et étapes.
- Ajout, édition et suppression de recettes.
- Extraction de texte visible sur une photo ou de texte de recette fourni.
- Recherche d’image Openverse quand une recette est enregistrée sans photo, avec crédit et licence quand disponibles.

## Lecture vocale Piper (locale, sans compte)

Le bouton « Lire la recette » utilise Piper local lorsqu’il est démarré. La première installation nécessite Python 3 et Internet pour installer le moteur et télécharger la voix française `fr_FR-siwis-medium`. Aucun compte ni abonnement n’est requis. Les recettes sont ensuite synthétisées sur cet ordinateur et ne sont pas envoyées à un service distant. La voix et le moteur sont installés dans `%LOCALAPPDATA%\MonCarnetCuisine\Piper`, en dehors du dépôt.

1. Installez Python 3 depuis [python.org](https://www.python.org/downloads/windows/) si nécessaire, en cochant **Add Python to PATH**.
2. Double-cliquez sur `installer-piper.bat` et attendez la fin du téléchargement de la voix.
3. Lancez `demarrer-piper.bat` et laissez la fenêtre ouverte pendant la lecture.
4. Ouvrez le carnet dans un navigateur, ouvrez une recette et appuyez sur **Lire la recette**. Le curseur règle le débit.

Le carnet revient à la voix intégrée du navigateur si Piper n’est pas démarré. Le service local écoute uniquement sur `127.0.0.1:8765` et ne reçoit le texte qu’au moment où l’utilisateur demande la lecture. Piper est distribué sous GPL-3.0-or-later ; les données de la voix siwis sont sous CC-BY 4.0 (voir sa [fiche de licence](https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/siwis/medium)).

Par défaut, les recettes et favoris sont conservés dans le stockage local du navigateur sur cet appareil. Le bouton **Synchroniser** partage le carnet entre plusieurs ordinateurs avec le dépôt GitHub `dbou-family/my_publish`. La synchronisation passe par la fonction Cloudflare `functions/api/recipes.js`, qui lit le secret `GITHUB_TOKEN` côté serveur. Aucun jeton n’est demandé ni stocké dans le navigateur. Dans Cloudflare Pages, ajoutez `GITHUB_TOKEN` comme variable secrète avec l’accès `Contents: Read and write` au dépôt.

La base partagée est enregistrée dans `base de donnée des recettes/recettes.json`, sur la branche `recipes-data` du dépôt `dbou-family/my_publish`. La branche est créée automatiquement à partir de `main` lors de la première synchronisation. Les modifications de recettes ne changent donc plus `main` et ne relancent pas la publication lorsque celle-ci suit `main`. Le dépôt GitHub est public : les recettes qui y sont synchronisées sont visibles publiquement. L’application conserve aussi les recettes localement pour rester utilisable si la synchronisation est indisponible.

## IA sans clé API ni installation

Au premier clic sur le bouton grisé « Préparer l’IA », l’application explique le téléchargement depuis jsDelivr et Hugging Face et demande l’accord de l’utilisateur. Sans accord, rien n’est téléchargé et le bouton reste grisé. Après acceptation, une barre indique la progression du chargement de Transformers.js et du modèle vision SmolVLM-256M, dans un worker du navigateur. À la fin, une confirmation s’affiche et le bouton « Générer avec l’IA » devient disponible. Le navigateur conserve le moteur et le modèle en cache.

L’inférence se fait sur l’appareil. WebGPU est utilisé lorsqu’un adaptateur GPU est disponible ; sinon l’application bascule sur le processeur via WebAssembly, ce qui peut être plus lent. Une connexion Internet est nécessaire au premier chargement. Les performances et la qualité, notamment en français, peuvent varier selon l’ordinateur et le navigateur.

Depuis l’onglet Photo, le modèle observe un plat et propose une recette plausible (ingrédients, quantités, étapes, durée et portions). Les ingrédients cachés et la préparation réelle ne sont pas vérifiables depuis l’image : la proposition les signale comme incertains. Relisez et adaptez toujours la fiche avant de cuisiner. L’onglet Texte permet de coller une recette à extraire fidèlement.

Pour un site ou une vidéo TikTok, indiquez le lien comme référence et collez le texte de la recette, la transcription ou les sous-titres. Les navigateurs empêchent généralement une page locale de lire le contenu d’un autre site ; l’application n’essaie donc pas de contourner ces protections. Aucun contenu TikTok n’est transcrit automatiquement.

## Modifier les recettes de démonstration

Les exemples sont définis dans `app.js`, au début du fichier, dans `seedRecipes`. Un objet recette contient `id`, `name`, `category`, `time` (minutes), `servings`, `difficulty`, `image` (URL), `description`, `ingredients` (tableaux `[nom, quantité]`), `steps` (liste de textes) et `favorite` (booléen), ainsi que `weekend` (booléen, vrai quand la recette porte le tag « week-end »). Ce champ est enregistré avec la recette et transmis au dépôt lors de la synchronisation. Pour réinitialiser les exemples, effacez la donnée `mon-carnet-recettes-v1` dans le stockage local du navigateur.

## Structure

- `index.html` : page et structure des vues.
- `styles.css` : présentation responsive.
- `app.js` : carnet, recettes et stockage local.
- `ai.js` : interface IA et recherche d’images Openverse.
- `model-worker.js` : chargement et exécution du modèle dans le navigateur.
