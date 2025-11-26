import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/login.vue'
import Menu1 from '../views/menu1.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'login',
      component: Login,
    },
    {
      path: '/menu1',
      name: 'menu1',
      component: Menu1,
    },
  ],
})

export default router
