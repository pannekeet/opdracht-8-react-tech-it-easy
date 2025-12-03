// Deze functie is ontstaan om lege alinea's te kunnen toepassen in de console.log en dit centraal
// te kunnen aanpassen. In deze opdracht is het vooral handig om de console leesbaar te houden
// Zie `./paragraphSpacerConfig.js` om het aantal alinea's in te stellen.
// Toepassingsvoorbeeld: `console.log("Eerste alinea" ${paragraphSpacer()} "Tweede alinea's");`.

import paragraphSpacerConfig from "./paragraphSpacerConfig.js";

function paragraphSpacer() {
    return `\n`.repeat(paragraphSpacerConfig.paragraphSpacing +1);
}

export default paragraphSpacer;
