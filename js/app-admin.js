import 'alpinejs';
import 'bootstrap';

import datepicker from 'js-datepicker';
import {scShipPageManager} from "./admin/shipPage";
import {scPortPageManager} from "./admin/portPage";


window.initShipPage = function() {

    let objDate = {
        formatter: (input, date) => {
            const value = date.toLocaleDateString();
            input.value = value;
        }
    };

    if (scShipPageManager.domStartDate !== null) {
        datepicker('.start_date', objDate);
    }

    if (scShipPageManager.domEndDate !== null) {
        datepicker('.end_date', objDate);
    }

    if (scShipPageManager.domCruiseStartDate !== null) {
        datepicker('.cruise_start_date', objDate);
    }

    if (scShipPageManager.domCruiseEndDate !== null) {
        datepicker('.cruise_end_date', objDate);
    }

    window.scShipPageManager = scShipPageManager;
};

window.initPortPage = function() {
    'use strict';
    window.scPortPageManager = scPortPageManager;
};
