import { createRouter, createWebHistory } from 'vue-router'
import store from '../router&store/StoreUNIT'

import Login from '@/pages/UserLogin.vue'
import Dashboard from '@/pages/DashBoard.vue'
import Personnel from '@/pages/PersonnelConfig.vue'
import Admin from '@/pages/AdminHub.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import MainLayout from '@/layouts/MainLayout.vue'


const routes = [
  {
    path: '/',
    component: AuthLayout,
    children: [
      { path: '', redirect: '/login' },
      { path: 'login', component: Login },
    ]
  },
  {
    path: '/',
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'personnel', component: Personnel },
      { path: 'admin', component: Admin },
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ✅ ป้องกันคนเข้าหน้า dashboard โดยไม่ login
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !store.state.user) {
    return '/login'
  }
})

export default router
