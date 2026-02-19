const CELL_SIZE = 20;
const GRID_SIZE = 20;

class Pomme {
    constructor() {
        this.i = Math.floor(Math.random() * GRID_SIZE); // Position aléatoire en x
        this.j = Math.floor(Math.random() * GRID_SIZE); // Position aléatoire en y
    }

    draw(ctx) {
        ctx.fillStyle = "orange";
        ctx.fillRect(this.i * CELL_SIZE, this.j * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    }

    reposition(serpent, terrain) {
        let validPosition = false;

        while (!validPosition) {
            this.i = Math.floor(Math.random() * GRID_SIZE); // Nouvelle position aléatoire en x
            this.j = Math.floor(Math.random() * GRID_SIZE); // Nouvelle position aléatoire en y

            let isOnSerpent = serpent.anneaux.some(a => a.i === this.i && a.j === this.j);
            let isOnRock = terrain.isRock(this.i, this.j);

            if (!isOnSerpent && !isOnRock) {
                validPosition = true; // Position valide si la pomme n'est ni sur le serpent ni sur un rocher
            }
        }
    }
}

export { Pomme };
