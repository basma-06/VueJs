import './bootstrap';
import { createApp } from 'vue';
import HomeSearch from './Vue/HomeSearch.vue';
import { i18nVue } from 'laravel-vue-i18n';

const app = createApp();

app.use(i18nVue, {
    resolve: (lang) => import(`../lang/${lang}/search.json`),
});

app.component('home-search-component', HomeSearch);

app.mount('#app-home-search');
