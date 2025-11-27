import { createRouter, createWebHistory } from 'vue-router'

import AddOrderView from '../views/AddOrderView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
   
    { path: '/add-order', name: 'AddOrder', component: AddOrderView },
    {
      path: '/realtime',
      name: 'RealTimeOrders',
      component: () => import('../views/RealTimeOrdersView.vue')
    }

  ],
})

export default router
