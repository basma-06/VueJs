import 'lazysizes';
import 'lazysizes/plugins/attrchange/ls.attrchange';
/**
 * We'll load the axios HTTP library which allows us to easily issue requests
 * to our Laravel back-end. This library automatically handles sending the
 * CSRF token as a header based on the value of the "XSRF" token cookie.
 */

import axios from 'axios';
import Alpine from 'alpinejs';

import intersect from '@alpinejs/intersect';

window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

window.Alpine = Alpine;

Alpine.plugin(intersect);

Alpine.start();

function isEmpty(value) {
    if (value == null) return true; // vérifie null ou undefined
    if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false; // pour les autres types de valeurs (nombres, booléens, etc.)
}

window.isEmpty = isEmpty;


