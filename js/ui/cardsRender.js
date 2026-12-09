import { getPlants } from "../storage/state.js";

function createElement(tagName, classNames = "", text = "") {
    const element = document.createElement(tagName);
    element.className = classNames;
    element.textContent = text;
    return element;
}

function createPlantCard(plant) {
    const card = createElement(
        "article",
        "group overflow-hidden rounded-2xl bg-surface shadow-card transition-shadow hover:shadow-form",
    );
    card.dataset.previewCard = "";
    card.dataset.plantId = plant.id;

    const image = document.createElement("img");
    image.src = plant.image || "assets/img/plant_icon.jpg";
    image.alt = plant.name ? `Photo de ${plant.name}` : "Photo de plante";
    image.loading = "lazy";
    image.className = "h-48 w-full object-cover";

    const content = createElement("div", "p-5");
    const headingRow = createElement("div", "flex items-start justify-between gap-3");
    const details = createElement("div");
    const category = createElement(
        "p",
        "text-xs font-semibold uppercase tracking-wide text-neutral",
        plant.category || "Catégorie non précisée",
    );
    const name = createElement("h3", "name mt-1 text-xl font-bold", plant.name || "Plante sans nom");
    const scientificName = createElement("p", "mt-1 text-sm italic text-muted", plant.scientificName || "");
    details.append(category, name, scientificName);

    const badges = createElement("div", "flex shrink-0 flex-col items-end gap-2");
    const exposure = createElement(
        "span",
        "rounded-full bg-page px-3 py-1 text-xs font-medium text-muted",
        plant.exposition || "Exposition non précisée",
    );
    badges.append(exposure);

    if (Number(plant.quantity) <= 5) {
        badges.append(createElement(
            "span",
            "rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800",
            "Stock critique",
        ));
    }

    headingRow.append(details, badges);

    const stockAndPrice = createElement(
        "div",
        "mt-5 flex items-end justify-between border-t border-border pt-4",
    );
    const stock = createElement("p", "text-sm text-muted", "Stock ");
    const quantity = createElement(
        "span",
        Number(plant.quantity) <= 5 ? "stock font-semibold text-amber-800" : "stock font-semibold text-ink",
        String(plant.quantity ?? 0),
    );
    stock.append(quantity);

    const price = createElement("p", "price text-lg font-bold text-primary");
    const formattedPrice = new Intl.NumberFormat("fr-MA", {
        maximumFractionDigits: 2,
    }).format(Number(plant.price) || 0);
    price.append(
        document.createTextNode(`${formattedPrice} DH `),
        createElement("span", "text-xs font-normal text-muted", "/ unité"),
    );
    stockAndPrice.append(stock, price);

    const actions = createElement("div", "mt-4 flex gap-2 border-t border-border pt-4");
    const editButton = createElement(
        "button",
        "flex-1 cursor-pointer rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white",
        "Modifier",
    );
    editButton.type = "button";
    editButton.dataset.action = "edit";
    editButton.dataset.plantId = plant.id;
    editButton.setAttribute("aria-label", `Modifier ${plant.name}`);

    const deleteButton = createElement(
        "button",
        "flex-1 cursor-pointer rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-600 hover:text-white",
        "Supprimer",
    );
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.plantId = plant.id;
    deleteButton.setAttribute("aria-label", `Supprimer ${plant.name}`);

    actions.append(editButton, deleteButton);
    content.append(headingRow, stockAndPrice, actions);
    card.append(image, content);

    return card;
}

function cardsRendering(plants = getPlants()) {
    const plantList = document.querySelector("#plant-list");
    const inventoryEmpty = document.querySelector("#inventory-empty");

    if (!plantList || !inventoryEmpty) return;

    plantList.replaceChildren(inventoryEmpty);
    inventoryEmpty.hidden = plants.length > 0;

    if (plants.length === 0) return;

    plants.forEach((plant) => {
        plantList.append(createPlantCard(plant));
    });
}

export { cardsRendering };