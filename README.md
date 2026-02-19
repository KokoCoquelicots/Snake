
# Snake

Ce projet est un jeu vidéo simple développé en JavaScript, où deux serpents s'affrontent sur un terrain pour manger des pommes et grandir. Le but est d'éviter les collisions avec les murs, l'autre serpent et soi-même, tout en essayant de survivre le plus longtemps possible et de devenir le plus grand serpent.

## Fonctionnalités
- 1 serpent controlé par le joueur, un serpent controlé par l'IA
- Apparition aléatoire de pommes sur le terrain
- Gestion des collisions (murs, serpents, soi-même)
- Interface graphique en HTML/CSS/JS
- Système de score basé sur la taille du serpent

## Installation
1. Clonez ce dépôt :
   ```bash
   git clone https://github.com/KokoCoquelicots/Snake.git
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Lancez :
   ```bash
   npm run dev
   ```
 dans votre terminal pour jouer.

## Structure du projet

- `src/` : Contient les fichiers JavaScript principaux du jeu :
   - `main.js` : Point d'entrée du jeu, gestion de la boucle principale et de l'initialisation.
   - `serpent.js` : Définition de la classe Serpent (joueur et IA), gestion des déplacements et collisions.
   - `pomme.js` : Gestion de la génération et de l'affichage des pommes.
   - `terrain.js` : Gestion du terrain de jeu, obstacles éventuels et affichage du décor.
   - `anneau.js` : Gestion des anneaux (éléments du corps du serpent).
   - `utils.js` : Fonctions utilitaires diverses utilisées dans le projet.
   - `style.css` : Styles spécifiques à l'affichage du jeu
- `index.html` : Page principale du jeu.
- `package.json` : Dépendances et scripts npm.

## Utilisation
Lancez le jeu dans votre navigateur et contrôlez votre serpent à l'aide des touches directionnelles. Essayez de manger un maximum de pommes sans entrer en collision avec les rochers, sois même ou le serpent controlé par l'IA !

## Auteur
- Marine Gruber

