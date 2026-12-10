import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductView from '../views/ProductView.vue'
import CartView from '../views/CartView.vue'
import ShopLoginView from '../views/ShopLoginView.vue'
import OrderView from '../views/OrderView.vue'
import RegisterView from '../views/RegisterView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/shop-login',
    name: 'shop-login',
    component: ShopLoginView
  },

  {
    path: '/register',
    name: 'register',
    component: RegisterView
  },

  {
    path: '',
    name: 'toolbar',
    component: () => import('../views/ToolbarView.vue'),
    children: [
      {
        path: '/me',
        name: 'me',
        component: () => import('../views/MeView.vue')
      },
      {
        path: '/product',
        name: 'product',
        component: ProductView
      },
      {
        path: '/cart',
        name: 'cart',
        component: CartView
      },
      {
        path: '/orders',
        name: 'orders',
        component: OrderView
      },
      {
        path: '/grade',
        name: 'grade',
        component: () => import('../views/GradeView.vue')
      },
      {
        path: '/login',
        name: 'login',
        component: () => import('../views/LoginView.vue')
      },
      {
        path: '/apicon',
        name: 'apicon',
        component: () => import('../views/Apicon.vue')
      },
      {
        path: '/',
        name: 'home',
        component: HomeView
      },
      {
        path: '/about',
        name: 'about',
        component: () => import('../views/AboutView.vue')
      }
    ]
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  const publicPages = ['/shop-login', '/register']
  const isPublicPage = publicPages.includes(to.path)

  if (!isPublicPage && !token) {
    next('/shop-login')
  } else if (isPublicPage && token) {
    next('/')
  } else {
    next()
  }
})

export default router