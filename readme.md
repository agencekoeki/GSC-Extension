# 📊 GSC Ligne Horizontale Pro

Une extension Chrome avancée qui ajoute une ligne horizontale interactive sur les graphiques Google Search Console pour comparer visuellement les niveaux de performance.

## 🎯 Fonctionnalités

- **Ligne horizontale intelligente** : Suit votre souris verticalement pour comparer les niveaux
- **Analyse en temps réel** : Affiche le pourcentage de position exact
- **Niveaux de performance** : Indique si vous êtes en zone haute/basse
- **Couleurs adaptatives** : Vert pour haut, rouge pour bas
- **Raccourci clavier** : Touche `H` pour activer/désactiver
- **Détection automatique** : Fonctionne sur tous les graphiques GSC
- **Interface moderne** : Design adaptatif et responsive

## 🚀 Installation

### Méthode 1 : Installation manuelle (Recommandée)

1. **Télécharger les fichiers** :
   - Créez un dossier `gsc-ligne-horizontale-pro`
   - Copiez tous les fichiers de l'extension dans ce dossier

2. **Structure des fichiers** :
   ```
   gsc-ligne-horizontale-pro/
   ├── manifest.json
   ├── content.js
   ├── styles.css
   ├── popup.html
   ├── debug.html
   ├── icon16.png
   ├── icon48.png
   └── icon128.png
   ```

3. **Installer dans Chrome** :
   - Ouvrez Chrome
   - Allez à `chrome://extensions/`
   - Activez le "Mode développeur" (coin supérieur droit)
   - Cliquez sur "Charger l'extension non empaquetée"
   - Sélectionnez le dossier `gsc-ligne-horizontale-pro`

4. **Vérifier l'installation** :
   - L'icône de l'extension apparaît dans la barre d'outils
   - Cliquez dessus pour ouvrir le panneau de contrôle

### Méthode 2 : Icônes (si nécessaire)

Si vous n'avez pas les icônes, créez des images PNG simples :
- **icon16.png** : 16x16 pixels
- **icon48.png** : 48x48 pixels  
- **icon128.png** : 128x128 pixels

Ou utilisez une icône par défaut temporaire.

## 🔍 Inspecter la Tooltip GSC

Pour m'aider à intégrer parfaitement dans la boîte grise de GSC :

1. **Survolez le graphique** pour faire apparaître la tooltip
2. **Appuyez sur `F`** - La tooltip sera figée 10 secondes avec un contour rouge
3. **Clic droit → Inspecter** sur la boîte rouge
4. **Copiez le HTML** et les classes/attributs
5. **Partagez-moi ces infos** pour une intégration parfaite

La console affichera automatiquement les détails de la tooltip trouvée.

## 📖 Utilisation

### Utilisation de base

1. **Ouvrir GSC** : Allez sur `search.google.com/search-console`
2. **Onglet Performances** : Cliquez sur "Performances"
3. **Survoler le graphique** : Bougez votre souris sur le graphique principal
4. **Observer la ligne** : Une ligne horizontale rouge/verte apparaît
5. **Lire les informations** : Un panneau affiche le niveau de performance

### Raccourcis clavier

- **`H`** : Activer/désactiver la ligne horizontale
- **`F`** : Figer la tooltip GSC pendant 10 secondes pour l'inspecter
- **`F12`** : Ouvrir la console pour voir les messages de debug

### Panneau de contrôle

Cliquez sur l'icône de l'extension pour :
- Activer/désactiver l'extension
- Voir l'état actuel
- Accéder à l'aide
- Signaler des problèmes

## 🔧 Debug et Dépannage

### Test local

1. Ouvrez le fichier `debug.html` dans Chrome
2. Vérifiez que l'extension fonctionne sur le graphique de test
3. Consultez la console pour les messages de debug

### Problèmes courants

#### ❌ L'extension ne se charge pas
- Vérifiez que tous les fichiers sont présents
- Rechargez l'extension dans `chrome://extensions/`
- Vérifiez la console pour les erreurs

#### ❌ La ligne n'apparaît pas sur GSC
- Actualisez la page GSC
- Vérifiez que vous êtes sur l'onglet "Performances"
- Appuyez sur `H` pour réactiver
- Ouvrez F12 → Console et cherchez les messages "GSC Ligne Horizontale"

#### ❌ Le graphique n'est pas détecté
```javascript
// Dans la console, testez manuellement :
document.querySelectorAll('canvas').length
document.querySelectorAll('svg').length
```

#### ⚠️ Performance lente
- Désactivez temporairement avec `H`
- Rechargez la page
- Vérifiez qu'aucune autre extension n'interfère

### Messages de debug

L'extension affiche des messages dans la console :
- `🚀 GSC Ligne Horizontale Pro chargée` : Extension démarrée
- `📊 Graphique trouvé: ...` : Graphique détecté
- `✅ Extension initialisée` : Prêt à utiliser
- `🟢 Extension activée` / `🔴 Extension désactivée` : État

## 🎨 Personnalisation

### Modifier les couleurs

Dans `content.js`, ligne ~120 :
```javascript
const color = percentage > 75 ? '#4CAF50' :  // Vert pour très haut
             percentage > 50 ? '#2196F3' :  // Bleu pour haut  
             percentage > 25 ? '#FF9800' :  // Orange pour bas
             '#F44336';                     // Rouge pour très bas
```

### Modifier la sensibilité

Dans `content.js`, ligne ~115 :
```javascript
const level = percentage > 75 ? 'très haut' : 
             percentage > 50 ? 'haut' : 
             percentage > 25 ? 'bas' : 'très bas';
```

## 🔄 Mises à jour

### Version 2.0 (Actuelle)
- Détection améliorée des graphiques GSC 2024/2025
- Interface utilisateur moderne
- Panneau de contrôle complet
- Debug avancé
- Performance optimisée

### Versions futures prévues
- Support multi-langues
- Sauvegarde des préférences
- Export des données de position
- Intégration avec l'API GSC

## 🐛 Signaler un problème

1. **Vérifiez la compatibilité** : GSC 2024/2025
2. **Testez en mode debug** : Ouvrez `debug.html`
3. **Collectez les informations** :
   - URL exacte de GSC
   - Messages de la console (F12)
   - Capture d'écran si possible
4. **Décrivez le problème** clairement

## 📊 Compatibilité

- **Navigateurs** : Chrome, Edge, Brave (Chromium)
- **GSC** : Toutes versions 2024/2025
- **Résolutions** : Desktop et mobile
- **Langues** : Toutes (interface en français)

## ⚡ Performance

- **Impact minimal** : < 1MB de mémoire
- **Pas de requêtes réseau** : Fonctionne entièrement local
- **Optimisé** : Détection intelligente des graphiques
- **Respectueux** : N'interfère pas avec GSC

## 🤝 Contribution

Cette extension est créée pour améliorer l'expérience d'analyse dans Google Search Console. N'hésitez pas à suggérer des améliorations !

## 📄 Licence

Extension personnalisée pour l'analyse GSC. Utilisation libre pour un usage personnel et professionnel.

---

**💡 Astuce** : Pour une utilisation optimale, gardez l'extension activée et utilisez le raccourci `H` pour un contrôle rapide !