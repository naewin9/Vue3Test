import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RegisterView from '../views/RegisterView.vue'
import ToolbarView from '../views/ToolbarView.vue'
import LoginView from '../views/LoginView.vue'
import AboutMeView from '../views/AboutMeView.vue'
import GradeView from '../views/GradeView.vue'
import ProductView from '../views/ProductView.vue'
import CartView from '../views/CartView.vue'
import OrderView from '../views/OrderView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: ToolbarView,
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
        },
        {
          path: 'aboutme',
          name: 'aboutme',
          component: AboutMeView,
        },
        {
        path: 'grade',
        name: 'grade',
        component: GradeView,
        },
        {
          path: 'product',
          name: 'product',
          component: ProductView,
        },
        {
          path: 'cart',
          name: 'cart',
          component: CartView,
        },
        {
          path: 'orders',
          name: 'orders',
          component: OrderView,
        }
      ],
    },

    {
      path: '/register',
      name: 'register',
      component: RegisterView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    
  ],
})

export default router