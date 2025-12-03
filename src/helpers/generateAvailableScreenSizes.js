// function generateAvailableScreenSizes(tv) {
//
//     let output = '';
//
//     for (let i = 0; i < tv.availableSizes.length; i++) {
//         const currentSizeInch = tv.availableSizes[i];
//         const currentSizeCm = Math.round( tv.availableSizes[i] * 2.54);
//
//         output = output + `${currentSizeInch} inch (${currentSizeCm} cm)`;
//
//         if (i < tv.availableSizes.length - 1) {
//             output = `${output} | `;
//         }
//     }
//     return output;
// }
//
// Hieronder een korte versie met map en join.

function generateAvailableScreenSizes(tvObject) {
    return tvObject.availableSizes
        .map(size => `${size} inch (${Math.round(size * 2.54)} cm)`)
        .join(' | ');
}

export default generateAvailableScreenSizes;