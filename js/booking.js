import './bootstrap';
import { createApp } from 'vue';
import Booking from './Vue/Booking.vue';
import { i18nVue } from 'laravel-vue-i18n';

const app = createApp({});

app.use(i18nVue, {
    resolve: (lang) => import(`../lang/${lang}/booking.json`),
});

app.component('booking-component', Booking);

app.mount('#app-booking');
