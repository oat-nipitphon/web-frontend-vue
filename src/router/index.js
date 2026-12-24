import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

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
      meta: { auth: true }
    },
    {
      path: '/page-not-found',
      name: 'page-not-found',
      component: () => import('@/views/PageNotFoundView.vue'),
    },
  ],
});

router.beforeEach(async (to, form) => {
  const authStore = useAuthStore();
  await authStore.storeAuth();
  if (!authStore.user && to.meta.auth) {
    return { name: 'index' };
  }
  if (authStore.user && to.meta.guest) {
    return { name: 'home' };
  }
});

export default router
