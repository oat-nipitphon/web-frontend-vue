import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import IndexView from '@/views/IndexView.vue'
import HomeView from '@/views/HomeView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => IndexView,
    },
    {
      path: '/home',
      name: 'home',
      component: () => HomeView,
      meta: { auth: true },
    },
    {
      path: '/page-not-found',
      name: 'page-not-found',
      component: () => import('@/views/PageNotFoundView.vue'),
    },
  ],
})

router.beforeEach(async (to, form) => {
  const authStore = useAuthStore()
  await authStore.storeAuth()
  if (!authStore.user && to.meta.auth) {
    return { name: 'index' }
  }
  if (authStore.user && to.meta.guest) {
    return { name: 'home' }
  }
})

export default router
