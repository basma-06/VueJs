import './bootstrap';
import { createApp } from 'vue'
import Quotation from "./Vue/Quotation.vue";
import { i18nVue } from 'laravel-vue-i18n';

window.quotation = createApp();

window.quotation.use(i18nVue, {
    resolve: (lang) => import(`../lang/${lang}/search.json`),
});

window.quotation.component('quotation', Quotation);

window.quotation.mount('#quotation');
