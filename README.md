# 🎮 Morpion Néon (Tic-Tac-Toe)

Un jeu de **Morpion** moderne et élégant avec une esthétique "Cyberpunk", réalisé en JavaScript pur , HTML5 et CSS3.

## ✨ Fonctionnalités
- **Détection de Victoire :** Vérification automatique des lignes, colonnes et diagonales.
- **Effets Néon :** Animation de surbrillance et lueurs bleues pour la combinaison gagnante.
- **Logique Anti-Erreur :** Utilisation de classes CSS pour empêcher de cliquer deux fois sur la même case.
- **Réinitialisation :** Bouton "Recommencer" pour vider la grille et relancer une partie instantanément.
- **Interface Réactive :** Transitions fluides et effets de survol (hover) interactifs.

## 🛠️ Technologies Utilisées
- **HTML5 :** Structure de la grille et des contrôles.
- **CSS3 :** Flexbox, animations `glow` et gestion des états visuels.
- **JavaScript (ES6) :** Manipulation du DOM, gestion des tableaux et logique algorithmique.
- **FontAwesome :** Icônes pour les symboles X et O.

## 🚀 Installation
1. Clonez ou téléchargez les fichiers du projet.
2. Ouvrez le fichier `index.html` dans votre navigateur préféré.

## 🕹️ Comment Jouer
1. Le **Joueur 1 (X)** commence la partie.
2. Cliquez sur une case vide pour placer votre pion.
3. Le jeu alterne automatiquement entre **X** et **O**.
4. Le premier à aligner 3 pions gagne !
5. Utilisez le bouton **"Recommencer"** pour vider la grille à tout moment.

## 📂 Organisation du Code
- `index.html` : Contient la grille de 9 boutons et la zone d'affichage du résultat.
- `style.css` : Définit le style néon, les animations et la classe `.winner`.
- `script.js` :
    - `checkerBouton(id)` : Gère le clic, l'insertion des icônes et le changement de tour.
    - `verifierSucces()` : Analyse le tableau `jeux` pour identifier le gagnant.
    - `recommencer()` : Réinitialise l'état global du jeu.

---
*Développé par Abdel avec ❤️*
