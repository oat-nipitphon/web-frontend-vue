import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

import IndexView from '@/views/IndexView.vue'
import HomeView from '@/views/Member/HomeView.vue'

import PostCreateView from '@/views/Posts/PostCreateView.vue'
import PostEditView from '@/views/Posts/PostEditView.vue'
import PostDetailView from '@/views/Posts/PostDetailView.vue'

import DashboardManagerView from '@/views/Manager/DashboardManagerView.vue'
import RewardManagerView from '@/views/Manager/RewardManagerView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '',
      name: 'index',
      component: IndexView,
    },
    {
      path: '/',
      component: () => import('@/layouts/MemberLayout.vue'),
      meta: { auth: true },
      children: [
        {
          path: 'home',
          name: 'home',
          component: HomeView,
        },
        {
          path: 'post/create',
          name: 'post.create',
          component: PostCreateView,
        },
        {
          path: 'post/edit/:id',
          name: 'post.edit',
          component: PostEditView,
        },
        {
          path: 'post/detail/:id',
          name: 'post.detail',
          component: PostDetailView,
        },
      ],
    },
    {
      path: '/manager',
      component: () => import('@/layouts/ManagerLayout.vue'),
      meta: { auth: true, role: '1' },
      children: [
        {
          path: 'dashboard',
          name: 'managerDashboard',
          component: DashboardManagerView,
        },
        {
          path: 'reward',
          name: 'managerReward',
          component: RewardManagerView,
        },
      ],
    },
    {
      path: '/page-not-found',
      name: 'page-not-found',
      component: () => import('@/views/PageNotFoundView.vue'),
    },
  ],
})

router.beforeEach(async (to, from) => {
  const authStore = useAuthStore()

  await authStore.storeAuth()

  const user = authStore.user

  // 1. ตรวจสอบ Login
  if (to.matched.some((route) => route.meta.auth) && !user) {
    return { name: 'index' }
  }

  // 2. ตรวจสอบ Guest
  if (to.matched.some((route) => route.meta.guest) && user) {
    return { name: 'home' }
  }

  // 3. ตรวจสอบสิทธิ์ Manager
  const requiresManager = to.matched.some((route) => route.meta.role === '1')

  if (requiresManager && Number(user?.status_id) !== 1) {
    return { name: 'home' }
  }
})

export default router
