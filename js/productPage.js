export let  scProductPageManager = {} ;

scProductPageManager.domSelectDepartures = '';
scProductPageManager.domSelectCategories = '';

/**
 * pre-rempli le formulaire devis avec la date de départ selectionnée
 * pre-rempli le formulaire devis avec la categorie cabine selectionnée
 * @param category
 * @param departure
 */
scProductPageManager.setDataToCalculateForm = function(category, departure) {
    "use strict";
    scProductPageManager.domSelectDepartures = document.getElementById('sc-calculateQuoteDeparture');
    scProductPageManager.domSelectCategories = document.getElementById('sc-calculateQuoteCategory');
    if (scProductPageManager.domSelectDepartures !== null) {
        scProductPageManager.setDeparture(departure);
    }
    if (scProductPageManager.domSelectCategories !== null) {
        scProductPageManager.setCategory(category);
    }
};

/**
 * pre-selectionne la date dans le formulaire de devis
 * @param departure
 */
scProductPageManager.setDeparture = function(departure) {
    let departures = scProductPageManager.domSelectDepartures;
    let newOption = document.createElement('option');
    let optionText = document.createTextNode(departure);
    let exist = false;
    newOption.setAttribute('value', departure);
    newOption.appendChild(optionText);

    for (let i=0; i<departures.options.length;i++) {
        if (departures.options[i].value === departure) {
            departures.selectedIndex = i;
            exist = true;
        }
    }
    if (!exist) {
        departures.appendChild(newOption);
        for (let i=0; i<departures.options.length;i++) {
            if (departures.options[i].value === departure) {
                departures.selectedIndex = i;
            }
        }
    }
};

/**
 * pre-selectionne la categorie dans le formulaire de devis
 * @param category
 */
scProductPageManager.setCategory = function(category) {
    "use strict";
    let categories = scProductPageManager.domSelectCategories;
    for (let i=0; i<categories.options.length; i++) {
        if (categories.options[i].value === category) {
            categories.selectedIndex = i;
        }
    }
};
