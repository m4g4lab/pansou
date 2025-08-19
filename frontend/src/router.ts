import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: () => import('./views/Home.vue')
  },
  {
    path: '/status',
    name: 'Status',
    component: () => import('./views/Status.vue')
  },
  {
    path: '/docs',
    name: 'Docs',
    component: () => import('./views/Docs/index.vue')
  }
]

export default createRouter({
  history: createWebHistory(),
  routes: routes,
})