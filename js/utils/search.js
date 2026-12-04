import { getPlants } from "../storage/state.js";
import { cardsRendering } from "../ui/cardsRender.js";

const plantSearch = document.querySelector("#plant-search");
const inventoryEmpty = document.querySelector("#inventory-empty");
const categoryFilter = document.querySelector("#category-filter");

function applyPlantFilters() {
    const searchText = plantSearch.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const plants = getPlants();

    const filteredPlants = plants.filter((plant) => {
        const plantName = plant.name.toLowerCase();
        const scientificName = plant.scientificName.toLowerCase();
        const matchesSearch = plantName.includes(searchText)
            || scientificName.includes(searchText);
        const matchesCategory = selectedCategory === ""
            || plant.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredPlants.length === 0) {
        inventoryEmpty.textContent = "Aucune plante ne correspond à votre recherche.";
    }

    cardsRendering(filteredPlants);
}

function initPlantFilters() {
    plantSearch.addEventListener("input", applyPlantFilters);
    categoryFilter.addEventListener("change", applyPlantFilters);
}

export { initPlantFilters };
