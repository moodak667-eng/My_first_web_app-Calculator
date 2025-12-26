# Calculatrice Scientifique - JavaScript

Une calculatrice moderne et complète avec fonctions scientifiques, historique et thème sombre.

## Fonctionnalités

- **Opérations de base** : Addition, soustraction, multiplication, division
- **Fonctions scientifiques** : Sinus, cosinus, tangente, logarithmes, racine carrée
- **Constantes mathématiques** : π (pi) et e (nombre d'Euler)
- **Historique des calculs** : Stockage automatique des 10 dernières opérations
- **Thème sombre/clair** : Basculement entre les thèmes avec sauvegarde
- **Support clavier** : Utilisation du clavier physique
- **Design responsive** : S'adapte aux mobiles et tablettes
- **Animations fluides** : Effets visuels modernes

## Technologies utilisées

- HTML5
- CSS3 avec Flexbox et Grid
- JavaScript ES6+ (Classes)
- LocalStorage pour la persistance des données

## Structure du projet

```
calculator/
├── index.html          # Structure HTML
├── style.css           # Styles et thème
├── script.js           # Logique de la calculatrice
└── README.md           # Documentation
```

## Comment utiliser

1. Ouvrez `index.html` dans votre navigateur
2. Utilisez les boutons ou votre clavier pour effectuer des calculs
3. Basculez entre thème clair/sombre avec le switch
4. Consultez l'historique des calculs sur le côté droit
5. Cliquez sur une entrée d'historique pour la réutiliser

## Fonctions disponibles

### Opérations de base
- `+` : Addition
- `-` : Soustraction
- `×` : Multiplication
- `÷` : Division
- `%` : Modulo

### Fonctions scientifiques
- `sin` : Sinus (en degrés)
- `cos` : Cosinus (en degrés)
- `tan` : Tangente (en degrés)
- `log` : Logarithme décimal
- `ln` : Logarithme naturel
- `√` : Racine carrée
- `x²` : Carré
- `x³` : Cube
- `π` : Nombre π (3.14159...)
- `e` : Nombre d'Euler (2.71828...)

### Contrôles
- `C` : Effacer tout
- `⌫` : Supprimer le dernier caractère
- `=` : Calculer le résultat

## Support clavier

La calculatrice supporte les raccourcis suivants :
- `0-9` : Chiffres
- `.` : Point décimal
- `+`, `-`, `*`, `/` : Opérateurs
- `Enter` ou `=` : Calculer
- `Backspace` : Supprimer
- `Escape` : Effacer tout

## Fonctionnalités avancées

### Historique
- Stockage automatique des calculs
- Maximum 10 entrées conservées
- Persistence dans le LocalStorage
- Clic pour réutiliser un résultat

### Thème
- Basculement clair/sombre
- Sauvegarde automatique de la préférence
- Adaptation automatique au chargement

### Interface
- Design moderne et intuitif
- Animations fluides
- Feedback visuel sur les interactions
- Responsive pour tous les appareils

## Personnalisation

### Ajouter de nouvelles fonctions
Dans `script.js`, ajoutez des cas dans la méthode `scientificFunction()` :

```javascript
case 'nouvelle-fonction':
    result = // votre calcul
    break;
```

### Modifier les couleurs
Dans `style.css`, ajustez les variables CSS :

```css
:root {
    --calculator-bg: #votre-couleur;
    --button-bg: #votre-couleur;
    --operator-bg: #votre-couleur;
}
```

### Thème sombre
Les classes `.dark-theme` permettent de personnaliser le thème sombre.

## Limitations

- Pas de support des parenthèses complexes
- Calculs trigonométriques en degrés seulement
- Pas de calculs en chaîne complexes
- Interface limitée aux fonctions de base et scientifiques

## Déploiement

Ce projet peut être déployé sur :
- GitHub Pages
- Netlify
- Vercel
- Tout serveur web statique

## Compatibilité

- Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- Support du LocalStorage requis
- JavaScript activé obligatoire

## Licence

Ce projet est libre d'utilisation pour vos propres besoins.
