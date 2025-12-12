import './bootstrap';
import {createApp} from 'vue';
import Quote from './Vue/components/CalculateQuote.vue';
import { Form } from 'vform';
import { HasError, AlertError } from 'vform/src/components/bootstrap5';
import VueTelInput from 'vue-tel-input';
import { i18nVue } from 'laravel-vue-i18n';
//import 'vue-tel-input/dist/vue-tel-input.css';

const myApp = createApp({});

myApp.use(VueTelInput);
myApp.use(i18nVue, {
    resolve: (lang) => import(`../lang/${lang}/calculate-quote.json`),
});
myApp.component('v-form', Form);
window.Form = Form;
myApp.component(HasError.name, HasError);
myApp.component(AlertError.name, AlertError);
myApp.component('calculate-quote-component', Quote);
myApp.mount('#app');



