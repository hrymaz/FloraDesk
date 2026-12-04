
function searchPlants(plants, valeur, displayPlant, plantsList, updateDashboard) {
    try {
        const recherche = valeur.trim().toLowerCase();

        const resultats = plants.filter(plant =>
            plant.name.toLowerCase().includes(recherche) ||
            plant.scientificName.toLowerCase().includes(recherche)
        );

        plantsList.textContent = "";

        updateDashboard(resultats);

        if (resultats.length === 0) {
            plantsList.textContent = "Aucune plante trouvée.";
            return;
        }

        resultats.forEach(plant => {
            displayPlant(plant);
        });

    } catch (error) {
        console.error("Erreur lors de la recherche :", error);
        plantsList.textContent = "Une erreur est survenue lors de la recherche.";
    }
}


function filterPlants(plants, category, plantsList, displayPlant, updateDashboard) {
    try {
        const resultats = plants.filter(plant =>
            category === "" || plant.category === category
        );

        plantsList.textContent = "";

        updateDashboard(resultats);

        if (resultats.length === 0) {
            plantsList.textContent = "Aucune plante trouvée.";
            return;
        }

        resultats.forEach(plant => {
            displayPlant(plant);
        });

    } catch (error) {
        console.error("Erreur lors du filtrage :", error);
        plantsList.textContent = "Une erreur est survenue lors du filtrage.";
    }
}


function sortPlants(plants, sortType) {
      const resalet = [...plants];

      switch (sortType) {
        case "name-asc":
            resalet.sort((a,b) => 
             a.name.localeCompare(b.name)
            )
            break;
        case "name-desc" : 
            resalet.sort((a ,b) => 
             b.name.localeCompare(a.name)
             )
            break; 
        case "price-asc" :
            resalet.sort((a,b) => 
                Number(a.price) - Number(b.price)
            )
            break; 
        case "price-desc" :
            resalet.sort((a ,b) => 
                Number(b.price) - Number(a.price)
            )
            break;
        case "quantity-asc" : 
            resalet.sort((a ,b) => 
                Number(a.quantity) - Number(b.quantity)
            )
            break; 
        case "quantity-desc" :
            resalet.sort((a ,b) =>
            Number(b.quantity) - Number(a.quantity)
            )
            break ; 
      }
      return resalet;
} 