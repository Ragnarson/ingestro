import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/scope-3-6',
    },
    {
      path: '/scope-3-6',
      name: 'Scope36',
      component: () => import('@/views/Scope36.vue'),
    },
    {
      path: '/scope-3-4-3-9',
      name: 'Scope3439',
      component: () => import('@/views/Scope3439.vue'),
    },
  ],
})

export default router
