import {inventory} from './inventory.js';
import paragraphSpacer from "../helpers/paragraphSpacer.js";

function showAssignmentPartTwoInConsole() {
    console.log("--- deel 2 - Opdracht 1a ---");
    const productTypes = inventory.map((tv) => {
        return tv.type;
    })
    console.log(productTypes);


    console.log(`${paragraphSpacer()}--- deel 2 - Opdracht 1b ---`);
    const outOfStock = inventory.filter((tv) => {
        return tv.originalStock === tv.sold;
    })
    console.log(outOfStock);


    console.log(`${paragraphSpacer()}--- deel 2 - Opdracht 1c ---`);
    const searchTvType = inventory.find((tv) => {
        return tv.type === 'NH3216SMART';
    })
    console.log(searchTvType);


    console.log(`${paragraphSpacer()}--- deel 2 - Opdracht 1d ---`);
    const suitableForSports = inventory.map((tv) => {
        return {name: `${tv.brand} ${tv.name}`, suitable: tv.refreshRate >= 100};
    })
    console.log(suitableForSports);

    console.log(`${paragraphSpacer()}--- deel 2 - Opdracht 1e ---`);
    const largeTvs = inventory.filter((tv) => {
        return tv.availableSizes.find((size) => size >= 65);
    })
    console.log(largeTvs);

    console.log(`${paragraphSpacer()}--- deel 2 - Opdracht 1f ---`);
    const ambiLightTvs = inventory.filter((tv) => {
        const optionAmbiLight = tv.options.find((option) => {
            return option.name === "ambiLight";
        });
        return optionAmbiLight.applicable === true;
    });
    console.log(ambiLightTvs);
}

export default showAssignmentPartTwoInConsole;