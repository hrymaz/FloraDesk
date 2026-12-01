import{toggleForm} from "./toggle.js"

const form = document.querySelector("#plant-form");
const toggleButton = document.querySelector("#toggle-form");
const plantsList = document.querySelector("#plants-list");

toggleButton.addEventListener("click", toggleForm);

let plants = [];

function displayPlant(plant, first = false) {
  const card = document.createElement("div");
  card.classList.add("plant-card");

  const name = document.createElement("h3");
  name.textContent = plant.name;
  card.appendChild(name);

  const scientificName = document.createElement("p");
  scientificName.textContent = `Nom scientifique : ${plant.scientificName}`;
  card.appendChild(scientificName);

  const category = document.createElement("p");
  category.textContent = `Catégorie : ${plant.category}`;
  card.appendChild(category);

  const exposition = document.createElement("p");
  exposition.textContent = `Exposition : ${plant.exposition}`;
  card.appendChild(exposition);

  const quantity = document.createElement("p");
  quantity.textContent = `Quantité : ${plant.quantity}`;
  card.appendChild(quantity);

  const price = document.createElement("p");
  price.textContent = `Prix : ${plant.price} DH`;
  card.appendChild(price);

  const button = document.createElement("button");
  button.textContent = "Supprimer";
  card.appendChild(button)

  button.addEventListener("click", deletePlant);

  const Modifier = document.createElement("button")
  Modifier.textContent = "Modifier"
  Modifier.classList.add("edit-btn")
  card.appendChild(Modifier)

  Modifier.addEventListener("click", editPlant);
  
  if (plant.image) {
    const image = document.createElement("img");
    image.src = plant.image;
    image.alt = plant.name;
    card.prepend(image);
  }

  if (first) {
    plantsList.prepend(card);
  } else {
    plantsList.appendChild(card);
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
    name: name,
    scientificName: scientific,
    category: category,
    exposition: exposure,
    quantity: Number(quantity),
    price: Number(price),
  };

  plants.push(newPlant);
  displayPlant(newPlant, true);
  form.reset();
}

form.addEventListener("submit", addPlant);


fetch("plants.json")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
    plants = data.plants;

    plants.slice(0, 12).forEach((plant) => {
      displayPlant(plant);
    });
  })
  .catch((error) => {
    console.log("Erreur :", error);
  });
