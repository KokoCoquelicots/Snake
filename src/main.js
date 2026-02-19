import "./style.css";
import { getRandomColor } from "./utils.js";
import { Serpent } from "./serpent.js";
import { Terrain } from "./terrain.js";
import { Pomme } from "./pomme.js";
import { darkenColor } from "./utils.js"

let canvas = document.getElementById("terrain");
let ctx = canvas.getContext("2d");


canvas.width = 400;
canvas.height = 400;

let selectedBodyColor = "#98FB98"; // couleur par défaut
let selectedHeadColor = darkenColor(selectedBodyColor);
let terrain = new Terrain();
let serpent = new Serpent(5, 5, 5, 1, selectedBodyColor, selectedHeadColor);
let pomme = new Pomme();
let ennemi = new Serpent(5, 15, 15, 3, "red", "darkred");
let score = 0;
let gameOver = false;
let isPlaying = false;
let isPaused = false;
let lastRenderTime = 0; // Pour calculer le temps écoulé entre deux frames
let gameSpeed = 200;
let isDemo = true;
let loopId = null; 
const playButton = document.getElementById("play");
const pauseButton = document.getElementById("pause");

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowUp": serpent.changeDirection(0); break;
        case "ArrowRight": serpent.changeDirection(1); break;
        case "ArrowDown": serpent.changeDirection(2); break;
        case "ArrowLeft": serpent.changeDirection(3); break;
    }
});

function afficherGameOver() {
    gameOver = true;
    document.getElementById("game-over").style.display = "block";
    playButton.textContent = "Recommencer"; // <- Change le texte
    playButton.style.display = "inline";
    pauseButton.style.display = "none";
}


function gameLoop(currentTime) {
    if ((!isPlaying && !isDemo) || isPaused || gameOver) return;

    // Limite la fréquence de mise à jour du jeu à une valeur constante
    const deltaTime = currentTime - lastRenderTime;

    // Si ce n’est pas encore le moment de mettre à jour (selon gameSpeed), on attend la prochaine frame
    if (deltaTime < gameSpeed) {
        loopId = requestAnimationFrame(gameLoop); 
        return;
    }

    lastRenderTime = currentTime;

    ctx.clearRect(0, 0, canvas.width, canvas.height); // Efface le canvas

    serpent.move(terrain, isDemo ? ennemi : null);
    ennemi.move(terrain, isDemo ? serpent : null);

    // Vérifie collision entre les deux serpents (tête contre tête ou tête contre corps)
    let head = serpent.anneaux[0];
    let ennemiTete = ennemi.anneaux[0];

    // Collision tête contre tête
    if (head.i === ennemiTete.i && head.j === ennemiTete.j) {
        afficherGameOver();
        return;
    }

    // Collision avec le corps de l'ennemi
    if (ennemi.anneaux.some(a => a.i === head.i && a.j === head.j)) {
        afficherGameOver();
        return;
    }

    if (serpent.dead) {
        afficherGameOver();
        return;
    }
    // Vérifie si le serpent mange la pomme
    if (!isDemo && serpent.anneaux[0].i === pomme.i && serpent.anneaux[0].j === pomme.j) {
        serpent.extend();
        pomme.reposition(serpent, terrain);
        score++;

        let scoreElement = document.getElementById("score");
        scoreElement.textContent = score;

        if (score % 5 === 0) {
            scoreElement.style.color = getRandomColor(); // Couleur aléatoire tous les 5 points
        }
    }

    terrain.draw(ctx);
    pomme.draw(ctx);
    serpent.draw(ctx);
    ennemi.draw(ctx);

    loopId = requestAnimationFrame(gameLoop); // Store loopId // Relance une nouvelle frame
}

gameLoop(0);

// Le reste du code pour les boutons et autres fonctionnalités
playButton.addEventListener("click", () => {
    if (gameOver) {
        // Réinitialiser les variables du jeu
        gameOver = false;
        isPlaying = true;
        isPaused = false;
        isDemo = false;
        score = 0;

        // Réinitialiser le serpent et la pomme
        serpent = new Serpent(5, 5, 5, 1, selectedBodyColor, selectedHeadColor);
        ennemi = new Serpent(5, 10, 10, 0, "red", "darkred");
        pomme.reposition(serpent, terrain);

        // Réinitialiser l'affichage
        document.getElementById("score").textContent = score;
        document.getElementById("game-over").style.display = "none";

        // Redémarrer la boucle du jeu
        lastRenderTime = 0;
        gameLoop(0);

        playButton.textContent = "Jouer";
        playButton.style.display = "none";
        pauseButton.style.display = "inline";
        return;
    }

    if (isDemo) {
        isDemo = false;
        serpent.isControlled = true;
        score = 0;
        document.getElementById("score").textContent = score;
        pomme.reposition(serpent, terrain);
    }

    isPlaying = true;
    isPaused = false;
    gameLoop(0);
    playButton.style.display = "none";
    pauseButton.style.display = "inline";
});

pauseButton.addEventListener("click", () => {
    isPaused = true;
    playButton.style.display = "inline";
    pauseButton.style.display = "none";
});

document.querySelectorAll(".color").forEach(div => {
    div.addEventListener("click", () => {
        selectedBodyColor = div.getAttribute("data-color");
        selectedHeadColor = darkenColor(selectedBodyColor);

        // Mise à jour du serpent si le jeu est en cours
        if (isPlaying && !gameOver) {
            serpent.setColors(selectedBodyColor, selectedHeadColor);
        }
    });
});