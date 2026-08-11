import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/images-to-pdf',
      name: 'images-to-pdf',
      component: () => import('@/views/FunctionImagesToPdf.vue'),
    },
    {
      path: '/web-address',
      name: 'web-address',
      component: () => import('@/views/FunctionWebAddress.vue'),
    },
  ],
})

export default router
