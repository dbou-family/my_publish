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

## Lecture vocale Piper (activation dans le site)

Dans une fiche recette, le bouton « Activer la voix Piper » télécharge le moteur WebAssembly et la voix française fr_FR-upmc-medium (voix Jessica) au premier usage. L’opération se fait depuis le navigateur, sans Python, compte ni abonnement. La voix (environ 77 Mo) est conservée dans le cache du navigateur. Les recettes sont ensuite synthétisées sur l’appareil et ne sont pas envoyées à un service de voix en ligne. Une connexion Internet est nécessaire au premier téléchargement.

La lecture peut aussi démarrer directement avec « Lire la recette » ; le carnet prépare alors Piper à la demande. Le débit est réglable, avec pause et arrêt. Si Piper ne peut pas être chargé, la voix intégrée au navigateur prend le relais. Il faut ouvrir le carnet depuis son site HTTPS ; l’ouverture directe du fichier HTML peut bloquer le moteur WebAssembly.

Le navigateur télécharge le runtime depuis [piper-tts.github.io](https://github.com/piper-tts/piper-tts.github.io) et le modèle vocal depuis Hugging Face au premier clic. Le modèle UPMC propose deux voix ; le carnet sélectionne Jessica (speaker 0). Les données vocales sont sous CC-BY-SA 4.0 (voir la [fiche du modèle UPMC](https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/upmc/medium)).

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
