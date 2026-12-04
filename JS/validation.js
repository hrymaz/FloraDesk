function validation(name, scientific, quantity, price) {
    const nameRegex = /^[\p{L}\s'-]+$/u;
    const scientificRegex = /^[\p{L}\s.'×-]+$/u;

    if (!nameRegex.test(name.trim()) || !scientificRegex.test(scientific.trim())) {
        return false;
    }

    if (quantity === "" || isNaN(Number(quantity)) || Number(quantity) < 0) {
        return false;
    }

    if (price === "" || isNaN(Number(price)) || Number(price) < 0) {
        return false;
    }

    return true;
}