import { Anneau } from "./anneau.js";

class Serpent {
    constructor(longueur, i, j, direction, couleurCorps = "green", couleurTete = "red") {
        this.anneaux = [];
        this.direction = direction;
        this.nouvelleDirection = direction;
        this.isControlled = false;
        this.dead = false;

        // Stocker les couleurs sélectionnées
        this.couleurCorps = couleurCorps;
        this.couleurTete = couleurTete;

        // Création des segments du serpent
        for (let k = 0; k < longueur; k++) {
            // Si c’est le premier anneau (k === 0), on lui donne la couleur de la tête.
            // Sinon, on utilise la couleur du corps.
            let couleur = k === 0 ? this.couleurTete : this.couleurCorps;
            // On crée un nouvel anneau à la position (i, j) avec la couleur déterminée
            // puis on l’ajoute au tableau des anneaux du serpent
            this.anneaux.push(new Anneau(i, j, couleur));
        }
    }

    // Méthode pour dessiner le serpent sur le canvas
    draw(ctx) {
        this.anneaux.forEach(anneau => anneau.draw(ctx));
    }

    // Méthode de déplacement du serpent
    move(terrain, autreSerpent = null) {
        const head = this.anneaux[0];
        // Fonction pour obtenir les coordonnées de la prochaine case selon une direction
        const getNextCoords = (dir) => {
            let i = head.i;
            let j = head.j;
            switch (dir) {
                case 0: j--; break;
                case 1: i++; break;
                case 2: j++; break;
                case 3: i--; break;
            }
            return { i, j };
        };

         // Si le serpent est contrôlé par l’ordinateur (IA)
        if (!this.isControlled) {
            let safeDirections = [];

            // On vérifie chaque direction possible
            for (let dir = 0; dir < 4; dir++) {
                if (!this.directionValide(dir)) continue;  // On évite les demi-tours
                const { i, j } = getNextCoords(dir);

                // Détection des dangers
                const isRock = terrain.isRock(i, j);
                const isBody = this.anneaux.some(a => a.i === i && a.j === j);
                const isOtherSnake = autreSerpent && autreSerpent.anneaux.some(a => a.i === i && a.j === j);
                // Si pas de danger, on ajoute cette direction comme possible
                if (!isRock && !isBody && !isOtherSnake) {
                    safeDirections.push(dir);
                }
            }
            // On choisit une direction sûre au hasard
            if (safeDirections.length > 0) {
                this.nouvelleDirection = safeDirections[Math.floor(Math.random() * safeDirections.length)];
            }
        }

        if (this.directionValide(this.nouvelleDirection)) {
            this.direction = this.nouvelleDirection;
        }

        const { i: nextI, j: nextJ } = getNextCoords(this.direction);

        if (terrain.isRock(nextI, nextJ) || this.anneaux.some(a => a.i === nextI && a.j === nextJ)) {
            this.dead = true;
            return;
        }

        for (let k = this.anneaux.length - 1; k > 0; k--) {
            this.anneaux[k].copy(this.anneaux[k - 1]);
        }

        this.anneaux[0].move(this.direction);
    }   

    changeDirection(direction) {
        this.isControlled = true;
        if (this.directionValide(direction)) {
            this.nouvelleDirection = direction;
        }
    }

    directionValide(nouvelleDirection) {
        return !(
            (this.direction === 0 && nouvelleDirection === 2) ||
            (this.direction === 2 && nouvelleDirection === 0) ||
            (this.direction === 1 && nouvelleDirection === 3) ||
            (this.direction === 3 && nouvelleDirection === 1)
        );
    }

    // Méthode pour allonger le serpent (ex: quand il mange un fruit)
    extend() {
        const lastSegment = this.anneaux[this.anneaux.length - 1];
        this.anneaux.push(new Anneau(
            lastSegment.i,
            lastSegment.j,
            this.couleurCorps 
        ));
    }

    // Méthode pour changer les couleurs du serpent
    setColors(couleurCorps, couleurTete) {
        this.couleurCorps = couleurCorps;
        this.couleurTete = couleurTete;

        this.anneaux.forEach((anneau, index) => {
            anneau.couleur = index === 0 ? couleurTete : couleurCorps;
        });
    }
}

export { Serpent };
