# Promocode Modal Plugin

Ce dossier contient le plugin WordPress généré précédemment. Voici comment l'ajouter et l'utiliser sur votre site :

## Installation
1. **Créer l'archive ZIP** : compressez le dossier `wordpress-promocode-plugin` (le dossier qui contient `promocode-modal.php`, `css/`, `js/`). Le nom de l'archive n'a pas d'importance.
2. **Téléversement dans WordPress** :
   - Dans l'administration, allez dans **Extensions → Ajouter** puis cliquez sur **Téléverser une extension**.
   - Sélectionnez l'archive ZIP créée à l'étape 1, lancez l'installation puis cliquez sur **Activer l’extension**.
   - Alternative : déposer le dossier non compressé directement dans `wp-content/plugins/` via FTP ou SSH, puis activer le plugin dans **Extensions**.

## Utilisation sur une page
1. Éditez la page ou l’article où vous voulez le bouton/popup.
2. Ajoutez le shortcode suivant dans le contenu (bloc « Code court » / « Shortcode ») :

   ```
   [promocode_modal]
   ```

3. Mettez à jour ou publiez la page. Le bouton « J'ai un code promo » apparaît et ouvre la popup.

## Fonctionnement
- Le formulaire envoie une requête POST vers `https://api.passtime.dev/v3/promocodes/lookup` avec le code saisi.
- Si le code est valide, l’utilisateur choisit la zone (si plusieurs) puis est redirigé automatiquement vers l’URL retournée par l’API.
- Si le code est invalide ou expiré, le message d’erreur fourni par l’API s’affiche dans la popup.

Aucune configuration supplémentaire n’est requise tant que l’API est accessible depuis votre site WordPress.
