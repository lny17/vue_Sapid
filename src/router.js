import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/Home.vue';
import HabitDetail from './views/HabitDetail.vue';
import Statistics from './views/Statistics.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/habit/:id', component: HabitDetail, props: true },
  { path: '/statistics', component: Statistics },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL), 
  routes,
});

export default router;
