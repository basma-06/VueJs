import './bootstrap';
import { createApp } from 'vue'
import Search from './Vue/Search.vue'
import Glide from "@glidejs/glide";
import { i18nVue } from 'laravel-vue-i18n';

const app = createApp({})

app.use(i18nVue, {
    resolve: (lang) => import(`../lang/${lang}/search.json`),
});

app.component('search', Search);

app.mount('#search');
