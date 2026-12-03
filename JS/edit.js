export function editPlant(event) {
  const card = event.target.parentElement;

  const name = card.querySelector("h3").textContent;
  const information = card.querySelectorAll("p");
  console.log(information);
  document.querySelector("#plant-name").value = name;
  document.querySelector("#scientific-name").value = information[0].textContent.replace("Nom scientifique : ", "").trim();
  document.querySelector("#plant-category").value = information[1].textContent.replace("Catégorie : ", "").trim();
  document.querySelector("#plant-exposure").value = information[2].textContent.replace("Exposition : ", "").trim();
  document.querySelector("#plant-quantity").value = information[3].textContent.replace("Quantité : ", "").trim();
  document.querySelector("#plant-price").value = information[4].textContent.replace("Prix : ", "").replace(" DH", "").trim();
  return card;
}