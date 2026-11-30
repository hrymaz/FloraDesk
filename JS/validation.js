function validation(name, scientific, quantity, price) {
   if (name === "" || scientific === "") {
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