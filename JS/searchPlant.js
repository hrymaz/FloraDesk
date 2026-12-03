function searchPlants(plants, valeur, displayPlant, plantsList) {
    try {
        const recherche = valeur.trim().toLowerCase();
    
        const resultats = plants.filter(plant =>
        plant.name.toLowerCase().includes(recherche) ||
        plant.scientificName.toLowerCase().includes(recherche)
    );

    plantsList.textContent = "";
    if (resultats.length === 0 ) {
        plantsList.textContent = "Aucune plante trouvée."; 
        return 
    }
      
    resultats.forEach(plant => {
        displayPlant(plant);
    });
    } catch (error) {
        console.error("Erreur lors de la recherche :", error) ; 
        plantsList.textContent = "Une erreur est survenue lors de la recherche."; 
    }
    
}


