function searchPlants(plants, valeur, displayPlant, plantsList) {
    const recherche = valeur.trim().toLowerCase();

    const resultats = plants.filter(plant =>
        plant.name.toLowerCase().includes(recherche) ||
        plant.scientificName.toLowerCase().includes(recherche)
    );

    plantsList.textContent = "";

    resultats.forEach(plant => {
        displayPlant(plant);
    });
}


