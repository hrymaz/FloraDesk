const totalPlants = document.querySelector("#total-plants") 
const totalQuantity = document.querySelector("#total-quantity")
const stockValue = document.querySelector("#stock-value")

export function updateTotalPlants(plants) {
    totalPlants.textContent = plants.length ; 
}
export function updateTotalQuantity(plants) {
    const total = plants.reduce((sum , plant) => {
            return sum + Number(plant.quantity) 
    }, 0) ; 
    totalQuantity.textContent = total ; 
}

export function updateStockValue(plants) {
    const total = plants.reduce((sum , plant) => {
         return sum + Number(plant.quantity) * Number(plant.price)
    }, 0) ;
    stockValue.textContent = total + "DH" ;
}

export  function getStockStatus(quantity) {
    if(quantity === 0 ){
        return {label: "Rupture de stock", color: "red"}
    }if (quantity <= 5 ) {
        return {label: "Stock critique", color: "yellow"}
    } else {
         return { label: "Stock disponible", color: "green" };
    }
    
}

export function createStockBadge(quantity) {
    const status = getStockStatus(Number(quantity));

    const badge = document.createElement("span");
    badge.classList.add("stock-badge", `stock-${status.color}`);
    badge.title = status.label;

    return badge;
}