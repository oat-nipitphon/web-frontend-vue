import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

import IndexView from '@/views/IndexView.vue'

import HomeView from '@/views/Member/HomeView.vue'

import DashboardManagerView from '@/views/Manager/DashboardManagerView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => IndexView,
    },
    {
      path: '',
      component: () => import('@/layouts/MemberLayout.vue'),
      children: [
          {
            path: '/home',
            name: 'home',
            component: () => HomeView,
            meta: { auth: true },
          },
      ]
    },
    {
      path: '/manager',
      component: () => import('@/layouts/ManagerLayout.vue'),
      meta: { auth: true, role: "admin" },
      children: [
        {
          path: '/dashboard',
          name: 'manager.dasboard',
          component: () => DashboardManagerView,
          meta: { auth: true }
        },
      ]
    },
    {
      path: '/page-not-found',
      name: 'page-not-found',
      component: () => import('@/views/PageNotFoundView.vue'),
    },
  ],
})

router.beforeEach(async (to, from) => {

  const authStore = useAuthStore();

  await authStore.storeAuth();

  // 1. ตรวจสอบ Login
  if (!authStore.user && to.meta.auth) {
    return { name: "IndexView" };
  }

  // 2. ตรวจสอบ Guest
  if (authStore.user && to.meta.guest) {
    return { name: "HomeView" };
  }

  // 3. ตรวจสอบสิทธิ์ Admin
  if (to.meta.role === "admin") {

    if (authStore.user?.role !== "admin") {
      return { name: "HomeView" };
    }

  }

});

export default router
