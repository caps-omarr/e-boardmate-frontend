import { createRouter, createWebHistory } from 'vue-router';

import HomePage from '../pages/HomePage.vue';
import MapPage from '../pages/MapPage.vue';
import TrackReservation from '../pages/TrackReservation.vue';
import OwnerDashboard from '../pages/OwnerDashboard.vue';
import AdminDashboard from '../pages/AdminDashboard.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/map',
    name: 'map',
    component: MapPage,
  },
  {
    path: '/track-reservation',
    name: 'track-reservation',
    component: TrackReservation,
  },
  {
    path: '/owner-dashboard',
    name: 'owner-dashboard',
    component: OwnerDashboard,
  },
  {
    path: '/admin-dashboard',
    name: 'admin-dashboard',
    component: AdminDashboard,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return {
      top: 0,
      behavior: 'smooth',
    };
  },
});

export default router;