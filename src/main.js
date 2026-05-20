import { createApp } from 'vue';

import App from './App.vue';
import router from './router';

// Bootstrap CSS and JavaScript
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Leaflet CSS
import 'leaflet/dist/leaflet.css';

// Custom E-BoardMate CSS
import './assets/css/main.css';

createApp(App).use(router).mount('#app');