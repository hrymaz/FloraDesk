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

function updateDashboard() {
    updateTotalPlants(plants);
    updateTotalQuantity(plants);
    updateStockValue(plants);
}

function displayPlant(plant, first = false) {
    const card = document.createElement("div");
    card.classList.add("plant-card");
    card.id = plant.id;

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

    if (plant.image) {
        const image = document.createElement("img");
        image.src = plant.image;
        image.alt = plant.name;
        card.prepend(image);
    }

    if (first) {
        plantsList.prepend(card);
    } else {
        plantsList.append(card);
    }
}

function deletePlant(event) {
    const card = event.currentTarget.closest(".plant-card");

    if (!card) return;

    const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");

    if (confirmation) {
        plants = plants.filter((plant) => String(plant.id) !== card.id);
        card.remove();
        updateDashboard();
    }
}

function addPlant(event) {
    event.preventDefault();

    const name = document.querySelector("#plant-name").value.trim();
    const scientific = document.querySelector("#scientific-name").value.trim();
    const category = document.querySelector("#plant-category").value;
    const exposure = document.querySelector("#plant-exposure").value;
    const quantity = document.querySelector("#plant-quantity").value;
    const price = document.querySelector("#plant-price").value;

    if (validation(name, scientific, quantity, price) === false) {
        alert("Vérifiez les informations");
        return;
    }

    const newPlant = {
        id: Date.now(),
        name: name,
        scientificName: scientific,
        category: category,
        exposition: exposure,
        quantity: Number(quantity),
        price: Number(price)
    };

    if (cardToEdit) {
        const plantId = String(cardToEdit.id);
        const index = plants.findIndex((plant) => String(plant.id) === plantId);

        if (index !== -1) {
            plants[index] = {
                ...plants[index],
                name: name,
                scientificName: scientific,
                category: category,
                exposition: exposure,
                quantity: Number(quantity),
                price: Number(price)
            };
        }

        const elements = cardToEdit.children;

        elements[0].textContent = name;
        elements[1].textContent = "Nom scientifique : " + scientific;
        elements[2].textContent = "Catégorie : " + category;
        elements[3].textContent = "Exposition : " + exposure;
        elements[4].textContent = "Quantité : " + quantity;
        elements[5].textContent = "Prix : " + price + " DH";

        const oldBadge = cardToEdit.querySelector(".stock-badge");
        const newBadge = createStockBadge(quantity);

        if (oldBadge) {
            oldBadge.replaceWith(newBadge);
        }

        cardToEdit = null;
    } else {
        plants.push(newPlant);
        displayPlant(newPlant, true);
    }

    updateDashboard();
    form.reset();
}

form.addEventListener("submit", addPlant);

const searchInput = document.querySelector("#search");

searchInput.addEventListener("input", () => {
    searchPlants(plants, searchInput.value, displayPlant, plantsList);
});

fetch("plants.json")
    .then((response) => response.json())
    .then((data) => {
        plants = data.plants;

        plants.slice(0, 50).forEach((plant) => {
            displayPlant(plant);
        });

        updateDashboard();
    })
    .catch((error) => {
        console.log("Erreur :", error);
    });