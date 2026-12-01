import { fetchPlants } from "../services/fetchPlants.js";
import { getPlants } from "../storage/state.js";
import { references, totalUnites, valeurInventaire, stockCritique } from "../utils/calculations.js";

const kpiReferences = document.querySelector("#kpi-references");
const kpiQuantity = document.querySelector("#kpi-quantity");
const kpiValue = document.querySelector("#kpi-value");
const kpiCriticalStock = document.querySelector("#kpi-critical-stock");

await fetchPlants();
const arr = getPlants();

const kpiValueHandle = valeurInventaire(arr);

export function initDashboard() {
    kpiReferences.textContent = references(arr);
    kpiQuantity.textContent = totalUnites(arr);
    kpiValue.textContent = `${kpiValueHandle} DH`;
    kpiCriticalStock.textContent = stockCritique(arr);
}