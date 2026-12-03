import { getPlants, setPlants } from "../storage/state.js";
import { cardsRendering } from "../ui/cardsRender.js";
import { initDashboard } from "../ui/dashboardRender.js";
import { prepareEditForm } from "./modifyCardsfunc.js";

const plantId = document.querySelector("#plant-id");
const plantName = document.querySelector("#plant-name");
const plantCategory = document.querySelector("#plant-category");
const plantExposure = document.querySelector("#plant-exposure");
const plantQuantity = document.querySelector("#plant-quantity");
const plantPrice = document.querySelector("#plant-price");
const plantImage = document.querySelector("#plant-image");
const plantForm = document.querySelector("#plant-form");
const plantFormStatus = document.querySelector("#plant-form-status");
const productFormPanel = document.querySelector("#product-form-panel");
const plantList = document.querySelector("#plant-list");

const plantNameError = document.querySelector("#plant-name-error");
const plantCategoryError = document.querySelector("#plant-category-error");
const plantExposureError = document.querySelector("#plant-exposure-error");
const plantQuantityError = document.querySelector("#plant-quantity-error");
const plantPriceError = document.querySelector("#plant-price-error");
const plantImageError = document.querySelector("#plant-image-error");

const addProductButton = document.querySelector("#add-product-button");
const cancelPlantForm = document.querySelector("#cancel-plant-form");

const plantNameRegex = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ .'-]{1,49}$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(\.\d{1,2})?$/;
const imageUrlRegex = /^https?:\/\/[^\s]+\.[^\s]+$/i;

function validatePlantName() {
    if (!plantNameRegex.test(plantName.value.trim())) {
        plantNameError.textContent = "Saisissez un nom de 2 à 50 caractères.";
        plantNameError.hidden = false;
        plantName.setAttribute("aria-invalid", "true");
        return false;
    }

    plantNameError.textContent = "";
    plantNameError.hidden = true;
    plantName.removeAttribute("aria-invalid");
    return true;
}

function validatePlantCategory() {
    if (plantCategory.value === "") {
        plantCategoryError.textContent = "Choisissez une catégorie.";
        plantCategoryError.hidden = false;
        plantCategory.setAttribute("aria-invalid", "true");
        return false;
    }

    plantCategoryError.textContent = "";
    plantCategoryError.hidden = true;
    plantCategory.removeAttribute("aria-invalid");
    return true;
}

function validatePlantExposure() {
    if (plantExposure.value === "") {
        plantExposureError.textContent = "Choisissez une exposition.";
        plantExposureError.hidden = false;
        plantExposure.setAttribute("aria-invalid", "true");
        return false;
    }

    plantExposureError.textContent = "";
    plantExposureError.hidden = true;
    plantExposure.removeAttribute("aria-invalid");
    return true;
}

function validatePlantQuantity() {
    const value = plantQuantity.value.trim();

    if (!quantityRegex.test(value)) {
        plantQuantityError.textContent = "Saisissez un nombre entier égal ou supérieur à zéro.";
        plantQuantityError.hidden = false;
        plantQuantity.setAttribute("aria-invalid", "true");
        return false;
    }

    plantQuantityError.textContent = "";
    plantQuantityError.hidden = true;
    plantQuantity.removeAttribute("aria-invalid");
    return true;
}

function validatePlantPrice() {
    const value = plantPrice.value.trim();

    if (!priceRegex.test(value) || Number(value) <= 0) {
        plantPriceError.textContent = "Saisissez un prix supérieur à zéro.";
        plantPriceError.hidden = false;
        plantPrice.setAttribute("aria-invalid", "true");
        return false;
    }

    plantPriceError.textContent = "";
    plantPriceError.hidden = true;
    plantPrice.removeAttribute("aria-invalid");
    return true;
}

function validatePlantImage() {
    const value = plantImage.value.trim();

    if (value !== "" && !imageUrlRegex.test(value)) {
        plantImageError.textContent = "Saisissez une URL qui commence par http:// ou https://.";
        plantImageError.hidden = false;
        plantImage.setAttribute("aria-invalid", "true");
        return false;
    }

    plantImageError.textContent = "";
    plantImageError.hidden = true;
    plantImage.removeAttribute("aria-invalid");
    return true;
}

function validatePlantForm() {
    const nameIsValid = validatePlantName();
    const categoryIsValid = validatePlantCategory();
    const exposureIsValid = validatePlantExposure();
    const quantityIsValid = validatePlantQuantity();
    const priceIsValid = validatePlantPrice();
    const imageIsValid = validatePlantImage();

    if (!nameIsValid || !categoryIsValid || !exposureIsValid
        || !quantityIsValid || !priceIsValid || !imageIsValid) {
        return null;
    }

    return {
        id: plantId.value.trim(),
        name: plantName.value.trim(),
        category: plantCategory.value,
        exposition: plantExposure.value,
        quantity: Number(plantQuantity.value),
        price: Number(plantPrice.value),
        image: plantImage.value.trim(),
    };
}
function initPlantFormValidation() {
    plantName.addEventListener("input", validatePlantName);
    plantCategory.addEventListener("change", validatePlantCategory);
    plantExposure.addEventListener("change", validatePlantExposure);
    plantQuantity.addEventListener("input", validatePlantQuantity);
    plantPrice.addEventListener("input", validatePlantPrice);
    plantImage.addEventListener("input", validatePlantImage);

    plantForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const plantData = validatePlantForm();

        if (plantData !== null) {
            if (plantData.id === "") {
                plantData.id = crypto.randomUUID();
            }
            const updatedPlants = [...getPlants(), plantData];

            setPlants(updatedPlants);
            cardsRendering(updatedPlants);
            initDashboard(updatedPlants);
            plantForm.reset();

            plantFormStatus.textContent = "Les champs sont valides.";
        } else {
            plantFormStatus.textContent = "Vérifiez les champs en rouge.";
        }
    });
}

function manipulateAddButton() {
    addProductButton.addEventListener("click", () => {
        productFormPanel.classList.remove("hidden");
    });

    cancelPlantForm.addEventListener("click", (e) => {
        e.preventDefault();

        productFormPanel.classList.add("hidden");
    });
}

export { initPlantFormValidation, manipulateAddButton };
