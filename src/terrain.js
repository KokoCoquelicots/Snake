const CELL_SIZE = 20;
const GRID_SIZE = 20;

class Terrain {
    constructor() {
        this.rocks = this.generateRocks();
    }
    // Méthode pour générer un tableau de 10 rochers placés à des positions aléatoires
    generateRocks() {
        let rocks = [];
        for (let i = 0; i < 10; i++) {
            let x = Math.floor(Math.random() * GRID_SIZE);
            let y = Math.floor(Math.random() * GRID_SIZE);
            rocks.push({ x, y });
        }
        return rocks;
    }

    isRock(i, j) {
        return this.rocks.some(rock => rock.x === i && rock.y === j);
    }

    draw(ctx) {
        ctx.fillStyle = "gray";
        this.rocks.forEach(rock => {
            ctx.fillRect(rock.x * CELL_SIZE, rock.y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        });
    }
}

export { Terrain };
