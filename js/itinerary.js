import './bootstrap';
import { createApp } from 'vue'
import Itineray from './Vue/Itinerary.vue'
import Glide from "@glidejs/glide";

const app = createApp()

app.component('itinerary', Itineray);

app.mount('#itinerary');
