function references(arr) {
    return arr.length;
}

const initialValue = 0;

function totalUnites(arr) {
    return arr.reduce(
        (accumulator, plant) => accumulator + plant.quantity,
        initialValue,
    );
}

function valeurInventaire(arr) {
    return arr.reduce(
        (accumulator, plant) => accumulator + plant.price * plant.quantity,
        initialValue,
    );
}

export { references, totalUnites, valeurInventaire };