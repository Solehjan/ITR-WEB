import { createRouter, createWebHistory } from 'vue-router'
import Main from '../pages/Main.vue'
import Catalog from '../pages/Catalog.vue'
import Product from '../pages/Product.vue'
//импорты новых страниц
import Cart from '../pages/Cart.vue'
import Registration from '../pages/Registration.vue'

const routes = [
  { path: '/', component: Main },
  { path: '/catalog', component: Catalog },
  { path: '/product', component: Product },
  // Добавляем новые пути
  { path: '/cart', component: Cart },
  { path: '/registration', component: Registration }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router