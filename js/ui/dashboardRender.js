import { getPlants } from "../storage/state.js";
import { references, totalUnites, valeurInventaire, stockCritique } from "../utils/calculations.js";

function initDashboard(plants = getPlants()) {
    const kpiReferences = document.querySelector("#kpi-references");
    const kpiQuantity = document.querySelector("#kpi-quantity");
    const kpiValue = document.querySelector("#kpi-value");
    const kpiCriticalStock = document.querySelector("#kpi-critical-stock");

    if (kpiReferences) kpiReferences.textContent = references(plants);
    if (kpiQuantity) kpiQuantity.textContent = totalUnites(plants);
    if (kpiValue) kpiValue.textContent = `${valeurInventaire(plants)} DH`;
    if (kpiCriticalStock) kpiCriticalStock.textContent = stockCritique(plants);
}

export { initDashboard };