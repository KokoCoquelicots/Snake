//------------- Fonctions utiles -------------

// Fonction générant des nombres pseudo-aléatoires entiers
// entre 0 et max (max non compris)
function getRandomInt(max) {
	return Math.floor(Math.random() * max);
}

// Fonction générant une couleur aléatoire
function getRandomColor() {
    return `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
}

// Fonction assombrissant une couleur de base
function darkenColor(hex, amount = 40) {
    let col = hex.substring(1); // Enlève le "#" du code hexadécimal
    // Extrait les composantes Rouge (r), Vert (g) et Bleu (b) au format décimal
    let r = parseInt(col.substring(0, 2), 16);
    let g = parseInt(col.substring(2, 4), 16);
    let b = parseInt(col.substring(4, 6), 16);

    // Réduit chaque composante de la couleur en s'assurant qu'elle ne descende pas sous 0
    // Rend la couleur plus sombre en diminuant chaque composante
    r = Math.max(0, r - amount);
    g = Math.max(0, g - amount);
    b = Math.max(0, b - amount);

    // Reconstruit la couleur hexadécimale en ajoutant un "#" au début
    // Utilise toString(16) pour repasser au format hex, et padStart pour forcer 2 chiffres
    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

export { getRandomInt, getRandomColor, darkenColor};
