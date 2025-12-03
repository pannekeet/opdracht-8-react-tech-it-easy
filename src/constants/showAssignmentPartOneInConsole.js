import calculateSoldProducts from "../helpers/calculateSoldProducts.js";
import calculateInitStock from "../helpers/calculateInitStock.js";
import {bestSellingTv, inventory} from "./inventory.js";
import generateProductName from "../helpers/generateProductName.js";
import calculateProductsToSell from "../helpers/calculateProductsToSell.js";
import generateProductPrice from "../helpers/generateProductPrice.js";
import generateAvailableScreenSizes from "../helpers/generateAvailableScreenSizes.js";
import paragraphSpacer from "../helpers/paragraphSpacer.js";

function showAssignmentPartOneInConsole() {
    console.log("--- deel 1 - Opdracht 1a ---");
    console.log(`aantal verkochte producten: ${calculateSoldProducts(inventory)} ${paragraphSpacer()}`);

    console.log("--- deel 1 - Opdracht 1c ---");
    console.log(`aantal ingekochte producten: ${calculateInitStock(inventory)} ${paragraphSpacer()}`);

    console.log("--- deel 1 - Opdracht 1e ---");
    console.log(`aantal te  verkopen producten: ${calculateProductsToSell(inventory)} ${paragraphSpacer()}`);

    console.log("--- deel 1 - Opdracht 2a ---");
    // hieronder 3-tal voorbeelden om de werking aan te tonen
    console.log(`"inventory" index #0: ` + generateProductName(inventory[0]));
    console.log(`"inventory" index #3: ` + generateProductName(inventory[3]));
    console.log(`"bestSellingTV": ${generateProductName(bestSellingTv)} ${paragraphSpacer()}`);

    console.log("--- deel 1 - Opdracht 2b ---");
    // hieronder 3-tal voorbeelden om de werking aan te tonen
    console.log(`"inventory" index #0: ` + generateProductPrice(inventory[0]));
    console.log(`"inventory" index #4: ` + generateProductPrice(inventory[4]));
    console.log(`"bestSellingTV": ${generateProductPrice(bestSellingTv)} ${paragraphSpacer()}`);

    console.log("--- deel 1 - Opdracht 2c ---");
    // hieronder 3-tal voorbeelden om de werking aan te tonen
    console.log(`"bestSellingTV": ` + generateAvailableScreenSizes(bestSellingTv));
    console.log(`"inventory" index #1: ` + generateAvailableScreenSizes(inventory[1]));
    console.log(`"inventory" index #2: ${generateAvailableScreenSizes(inventory[2])} ${paragraphSpacer()}`);
}

export default showAssignmentPartOneInConsole;