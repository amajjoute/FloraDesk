let plants = [];

function setPlants(newPlants) {
    plants = [...newPlants];
}

function getPlants() {
    return plants;
}

export { setPlants, getPlants };