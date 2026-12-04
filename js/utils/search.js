import { getPlants } from "../storage/state.js";
import { cardsRendering } from "../ui/cardsRender.js";
const plantSearch = document.querySelector("#plant-search");
const inventoryEmpty = document.querySelector("#inventory-empty");

function searchPlants() {
    plantSearch.addEventListener("input", () => {
        const searchText = plantSearch.value.trim().toLowerCase();
        const plants = getPlants();
        const filteredPlants = plants.filter((plant) => {
            const plantName = (plant.name).toLowerCase();
            const scientificName = (plant.scientificName).toLowerCase();

            return plantName.includes(searchText) || scientificName.includes(searchText);
        });

        if (filteredPlants.length === 0) {
            inventoryEmpty.textContent = "Aucune plante ne correspond à votre recherche.";
        }
        cardsRendering(filteredPlants);
    });
}

export { searchPlants };
