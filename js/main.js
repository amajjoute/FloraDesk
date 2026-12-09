// import { fetchPlants } from "./services/fetchPlants.js";
// import { getPlants } from "./storage/state.js";
// import { initDashboard } from "./ui/dashboardRender.js";
// import { initPlantFormValidation, manipulateAddButton } from "./utils/validationAndForm.js";
// import { initPlantFilters } from "./utils/search.js";
// import { initMeteo } from "./ui/meteoRendering.js";

// async function initializeApp() {
//     try {
//         await fetchPlants();
//         const plants = getPlants();

//         initDashboard(plants);
//         initPlantFilters();
//     } catch (error) {
//         console.error("Impossible de charger l’application :", error);

//         const inventoryEmpty = document.querySelector("#inventory-empty");
//         if (inventoryEmpty) {
//             inventoryEmpty.hidden = false;
//             inventoryEmpty.textContent = "Impossible de charger l’inventaire. Vérifiez le serveur puis réessayez.";
//         }
//     }
// }

// initializeApp();
// initPlantFormValidation();
// manipulateAddButton();
// initMeteo();

function getPlant(category, plants) {
    let plant = plants.filter(plant => plant.category === category)
    if (plant.includes("a")) {
    console.log(plant)
    }
}