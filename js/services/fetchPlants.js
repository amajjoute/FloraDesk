import { setPlants } from "../storage/state.js";

export async function fetchPlants() {
    const response = await fetch("./data/plants.json");

    if (!response.ok) {
        throw new Error(`Impossible de charger les plantes: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data.plants)) {
        throw new Error("Le fichier JSON doit contenir un tableau « plants ».");
    }

    setPlants(data.plants);
}