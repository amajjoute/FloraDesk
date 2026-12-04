import { getPlants } from "../storage/state.js";
import { cardsRendering } from "../ui/cardsRender.js";

const plantSearch = document.querySelector("#plant-search");
const inventoryEmpty = document.querySelector("#inventory-empty");
const categoryFilter = document.querySelector("#category-filter");
const inventorySort = document.querySelector("#inventory-sort");

function applyPlantFilters() {
    const searchText = plantSearch.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedInventorySort = inventorySort.value;
    const plants = getPlants();

    const filteredPlants = plants.filter((plant) => {
        const plantName = plant.name.toLowerCase();
        const scientificName = plant.scientificName.toLowerCase();
        const matchesSearch = plantName.includes(searchText) || scientificName.includes(searchText);
        const matchesCategory = selectedCategory === "" || plant.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    filteredPlants.sort((a, b) => {
        switch (selectedInventorySort) {
            case "name-asc":
                return a.name.localeCompare(b.name, "fr");
            case "name-desc":
                return b.name.localeCompare(a.name, "fr");
            case "price-asc":
                return a.price - b.price;
            case "price-desc":
                return b.price - a.price;
            case "quantity-asc":
                return a.quantity - b.quantity;
            default:
                return 0;
        }
    });

    if (filteredPlants.length === 0) {
        inventoryEmpty.textContent = "Aucune plante ne correspond à votre recherche.";
    }

    cardsRendering(filteredPlants);
}

function initPlantFilters() {
    plantSearch.addEventListener("input", applyPlantFilters);
    categoryFilter.addEventListener("change", applyPlantFilters);
    inventorySort.addEventListener("change", applyPlantFilters);
    applyPlantFilters();
}

export { initPlantFilters };
