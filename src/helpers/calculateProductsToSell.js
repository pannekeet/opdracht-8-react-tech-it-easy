import calculateInitStock from "./calculateInitStock.js";
import calculateSoldProducts from "./calculateSoldProducts.js";

function calculateProductsToSell(productArray) {
    return calculateInitStock(productArray) - calculateSoldProducts(productArray);
}

export default calculateProductsToSell;