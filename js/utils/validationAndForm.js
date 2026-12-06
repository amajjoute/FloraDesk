import { getPlants, setPlants } from "../storage/state.js";
import { cardsRendering } from "../ui/cardsRender.js";
import { initDashboard } from "../ui/dashboardRender.js";
import { prepareEditForm } from "./modifyCardsfunc.js";
import { prepareDeleteCard } from "./deletecardsfunc.js";

const plantId = document.querySelector("#plant-id");
const plantName = document.querySelector("#plant-name");
const plantScientificName = document.querySelector("#plant-scientific-name");
const plantCategory = document.querySelector("#plant-category");
const plantExposure = document.querySelector("#plant-exposure");
const plantQuantity = document.querySelector("#plant-quantity");
const plantPrice = document.querySelector("#plant-price");
const plantImage = document.querySelector("#plant-image");
const plantForm = document.querySelector("#plant-form");
const plantFormStatus = document.querySelector("#plant-form-status");
const productFormPanel = document.querySelector("#product-form-panel");
const plantFormTitle = document.querySelector("#plant-form-title");
const plantFormSubmit = document.querySelector("#plant-form-submit");
const plantList = document.querySelector("#plant-list");

const plantNameError = document.querySelector("#plant-name-error");
const plantScientificNameError = document.querySelector("#plant-scientific-name-error");
const plantCategoryError = document.querySelector("#plant-category-error");
const plantExposureError = document.querySelector("#plant-exposure-error");
const plantQuantityError = document.querySelector("#plant-quantity-error");
const plantPriceError = document.querySelector("#plant-price-error");
const plantImageError = document.querySelector("#plant-image-error");

const addProductButton = document.querySelector("#add-product-button");
const cancelPlantForm = document.querySelector("#cancel-plant-form");

const plantNameRegex = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ .'-]{1,49}$/;
const plantScientificNameRegex = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ .'-]{1,49}$/;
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

function validatePlantScientificName() {
    if (!plantScientificNameRegex.test(plantScientificName.value.trim())) {
        plantScientificNameError.textContent = "Saisissez un nom scientifique de 2 à 50 caractères : lettres, espaces, apostrophes ou traits d'union.";
        plantScientificNameError.hidden = false;
        plantScientificName.setAttribute("aria-invalid", "true");
        return false;
    }

    plantScientificNameError.textContent = "";
    plantScientificNameError.hidden = true;
    plantScientificName.removeAttribute("aria-invalid");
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
    const scientificNameIsValid = validatePlantScientificName();
    const categoryIsValid = validatePlantCategory();
    const exposureIsValid = validatePlantExposure();
    const quantityIsValid = validatePlantQuantity();
    const priceIsValid = validatePlantPrice();
    const imageIsValid = validatePlantImage();

    if (!nameIsValid || !scientificNameIsValid || !categoryIsValid || !exposureIsValid
        || !quantityIsValid || !priceIsValid || !imageIsValid) {
        return null;
    }

    return {
        id: plantId.value.trim(),
        name: plantName.value.trim(),
        scientificName: plantScientificName.value.trim(),
        category: plantCategory.value,
        exposition: plantExposure.value,
        quantity: Number(plantQuantity.value),
        price: Number(plantPrice.value),
        image: plantImage.value.trim(),
    };
}
function initPlantFormValidation() {
    plantName.addEventListener("input", validatePlantName);
    plantScientificName.addEventListener("input", validatePlantScientificName);
    plantCategory.addEventListener("change", validatePlantCategory);
    plantExposure.addEventListener("change", validatePlantExposure);
    plantQuantity.addEventListener("input", validatePlantQuantity);
    plantPrice.addEventListener("input", validatePlantPrice);
    plantImage.addEventListener("input", validatePlantImage);

    plantForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const plantData = validatePlantForm();

        if (plantData === null) {
            plantFormStatus.textContent = "Vérifiez les champs en rouge.";
            return;
        }

        const currentPlants = getPlants();
        let updatedPlants;
        let successMessage;

        if (plantData.id === "") {
            plantData.id = crypto.randomUUID();
            updatedPlants = [...currentPlants, plantData];
            successMessage = "Produit ajouté.";
        } else {
            updatedPlants = currentPlants.map(function (plant) {
                if (plant.id === plantData.id) {
                    return { ...plant, ...plantData };
                }
                return plant;
            });
            successMessage = "Produit modifié.";
        }

        setPlants(updatedPlants);
        cardsRendering(updatedPlants);
        initDashboard(updatedPlants);
        plantForm.reset();
        plantFormTitle.textContent = "Ajouter votre produit";
        plantFormSubmit.textContent = "Enregistrer";
        productFormPanel.classList.add("hidden");
        plantFormStatus.textContent = successMessage;
    });
}

function manipulateAddButton() {
    addProductButton.addEventListener("click", () => {
        plantForm.reset();
        plantId.value = "";
        plantFormTitle.textContent = "Ajouter votre produit";
        plantFormSubmit.textContent = "Enregistrer";
        productFormPanel.classList.remove("hidden");
        plantName.focus();
    });

    cancelPlantForm.addEventListener("click", () => {
        plantForm.reset();
        plantId.value = "";
        plantFormTitle.textContent = "Ajouter votre produit";
        plantFormSubmit.textContent = "Enregistrer";
        productFormPanel.classList.add("hidden");
    });
}

plantList.addEventListener("click", function (e) {
    const deleteButton = e.target.closest('[data-action="delete"]');

    if (deleteButton) {
        const updateData = getPlants();
        const plantToDelete = prepareDeleteCard(updateData, deleteButton.dataset.plantId);

        if (plantToDelete === -1) return;

        if (window.confirm("Are you sure you want to delete this card!")) {
            updateData.splice(plantToDelete, 1);
            setPlants(updateData);
            cardsRendering(updateData);
            initDashboard(updateData);
        }
        return;
    }

    const editButton = e.target.closest('[data-action="edit"]');
    if (!editButton) return;

    const plantToEdit = prepareEditForm(getPlants(), editButton.dataset.plantId);
    if (!plantToEdit) return;

    plantId.value = plantToEdit.id;
    plantName.value = plantToEdit.name;
    plantScientificName.value = plantToEdit.scientificName || "";
    plantCategory.value = plantToEdit.category;
    plantExposure.value = plantToEdit.exposition;
    plantQuantity.value = plantToEdit.quantity;
    plantPrice.value = plantToEdit.price;
    plantImage.value = plantToEdit.image || "";

    plantFormTitle.textContent = "Modifier votre produit";
    plantFormSubmit.textContent = "Enregistrer les modifications";
    productFormPanel.classList.remove("hidden");
    plantName.focus();
});

export { initPlantFormValidation, manipulateAddButton };
