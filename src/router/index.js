import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('@/views/indexView.vue'),
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('@/views/homeView.vue'),
    },
  ],
})

export default router
