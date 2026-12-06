
import { editPlant } from "./edit.js";
import { toggleForm } from "./toggle.js";
import {
    updateTotalPlants,
    updateTotalQuantity,
    updateStockValue,
    createStockBadge
} from "./dashboard.js";

const form = document.querySelector("#plant-form");
const toggleButton = document.querySelector("#toggle-form");
const plantsList = document.querySelector("#plants-list");

toggleButton.addEventListener("click", toggleForm);

let plants = [];
let cardToEdit = null;

function updateDashboard(plantsToDisplay = plants) {
    updateTotalPlants(plantsToDisplay);
    updateTotalQuantity(plantsToDisplay);
    updateStockValue(plantsToDisplay);
}

function displayPlant(plant, first = false) {
    const card = document.createElement("div");
    card.classList.add("plant-card");
    card.id = plant.id;

    const image = document.createElement("img");
    image.src = plant.image || "https://placehold.co/600x400?text=No+Image";
    image.alt = plant.name;
    image.classList.add("plant-image");

    const name = document.createElement("h3");
    name.textContent = plant.name;

    const scientificName = document.createElement("p");
    scientificName.textContent = "Nom scientifique : " + plant.scientificName;

    const category = document.createElement("p");
    category.textContent = "Catégorie : " + plant.category;

    const exposition = document.createElement("p");
    exposition.textContent = "Exposition : " + plant.exposition;

    const quantity = document.createElement("p");
    quantity.textContent = "Quantité : " + plant.quantity;

    const price = document.createElement("p");
    price.textContent = "Prix : " + plant.price + " DH";

    const badge = createStockBadge(plant.quantity);

    const button = document.createElement("button");
    button.textContent = "Supprimer";
    button.addEventListener("click", deletePlant);

    const modifier = document.createElement("button");
    modifier.textContent = "Modifier";
    modifier.classList.add("edit-btn");

    modifier.addEventListener("click", (event) => {
        cardToEdit = editPlant(event);
    });

    card.append(
        image,
        name,
        scientificName,
        category,
        exposition,
        quantity,
        price,
        badge,
        button,
        modifier
    );

    if (first) {
        plantsList.prepend(card);
    } else {
        plantsList.append(card);
    }
}

function deletePlant(event) {
    const card = event.currentTarget.closest(".plant-card");

    if (!card) return;

    const confirmation = confirm(
        "Voulez-vous vraiment supprimer cette plante ?"
    );

    if (confirmation) {
        plants = plants.filter(
            (plant) => String(plant.id) !== card.id
        );

        card.remove();
        updateDashboard();
    }
}

function addPlant(event) {
    event.preventDefault();

    const name = document.querySelector("#plant-name").value;
    const scientific = document.querySelector("#scientific-name").value;
    const category = document.querySelector("#plant-category").value;
    const exposure = document.querySelector("#plant-exposure").value;
    const quantity = document.querySelector("#plant-quantity").value;
    const price = document.querySelector("#plant-price").value;

    if (cardToEdit) {
        const plant = plants.find(item => item.id == cardToEdit.id);

        plant.name = name;
        plant.scientificName = scientific;
        plant.category = category;
        plant.exposition = exposure;
        plant.quantity = Number(quantity);
        plant.price = Number(price);

        cardToEdit = null;

    } else {
        const newPlant = {
            id: Date.now(),
            name,
            scientificName: scientific,
            category,
            exposition: exposure,
            quantity: Number(quantity),
            price: Number(price)
        };

        plants.unshift(newPlant);
    }

    plantsList.textContent = "";

    plants.slice(0, 8).forEach(plant => displayPlant(plant));

    updateDashboard();
    form.reset();
}

form.addEventListener("submit", addPlant);

const searchInput = document.querySelector("#search");

searchInput.addEventListener("input", () => {
    searchPlants(
        plants,
        searchInput.value,
        displayPlant,
        plantsList,
        updateDashboard
    );
});

const category = document.querySelector("#category-filter");

category.addEventListener("change", () => {
    filterPlants(
        plants,
        category.value,
        plantsList,
        displayPlant,
        updateDashboard
    );
});

const sortFilter = document.querySelector("#sort-filter");

sortFilter.addEventListener("change", () => {
    const resultats = sortPlants(plants, sortFilter.value);

    plantsList.textContent = "";

    resultats.forEach(plant => {
        displayPlant(plant);
    });
});

fetch("plants.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

        return response.json();
    })
    .then(data => {
        plants = data.plants;

        plants.slice(0, 8).forEach(plant => {
            displayPlant(plant);
        });

        updateDashboard();
    })
    .catch(error => {
        console.log("Erreur :", error);
    });
