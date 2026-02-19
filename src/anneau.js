const CELL_SIZE = 20;
const GRID_SIZE = 20;

class Anneau {
    constructor(i, j, color) {
        this.i = i;  // Position horizontale (colonne) sur la grille
        this.j = j; // Position verticale (ligne) sur la grille
        this.color = color;
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.i * CELL_SIZE, this.j * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    }

    move(direction) {
        switch (direction) {
            case 0: this.j = (this.j - 1 + GRID_SIZE) % GRID_SIZE; break; // Haut
            case 1: this.i = (this.i + 1) % GRID_SIZE; break; // Droite
            case 2: this.j = (this.j + 1) % GRID_SIZE; break; // Bas
            case 3: this.i = (this.i - 1 + GRID_SIZE) % GRID_SIZE; break; // Gauche
        }
    }

    copy(a) {
        this.i = a.i;
        this.j = a.j;
    }
}

export { Anneau };
