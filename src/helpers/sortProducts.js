import {inventory} from "../constants/inventory.js";

export function sortBestSellers() {
    inventory.sort((a, b) => {
        return b.sold - a.sold;
    });

    console.log('Meest verkocht eerst', inventory);
}

export function sortCheapest() {
    inventory.sort((a, b) => {
        return a.price - b.price;
    });

    console.log('Goedkoopste eerst', inventory);
}

export function sortSport() {
    inventory.sort((a, b) => {
        return b.refreshRate - a.refreshRate;
    });

    console.log('Meest geschikt voor sport eerst', inventory);
}

{/*deel 2 - bonus opdracht 1*/}
export function sortScreenSize() {
    inventory.sort((a, b) => {
        const largestScreenSizeA = a.availableSizes[a.availableSizes.length - 1];
        const largestScreenSizeB = b.availableSizes[b.availableSizes.length - 1];
        return largestScreenSizeB - largestScreenSizeA;
    });

    console.log('Grootste TVs eerst', inventory);
}