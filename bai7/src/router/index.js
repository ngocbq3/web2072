import MainLayout from '@/layouts/MainLayout.vue'
import AboutView from '@/views/AboutView.vue'
import CategoryView from '@/views/CategoryView.vue'
import DashboardView from '@/views/DashboardView.vue'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import PostView from '@/views/PostView.vue'
import ProductView from '@/views/ProductView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  // Nhóm các router có cùng layout
  {
    path: '/',
    component: MainLayout,
    children: [
      {path: '', name: 'home', component: HomeView},
      {path: 'about', name: 'about', component: AboutView},
      {path: 'categories/:slug', name:'categories', component: CategoryView},
      {path: 'posts/:slug', name:'post-detail', component: PostView},
      {path: 'products/:id', name: 'product-detail', component: ProductView}
    ]
  },
  {path: '/login', name: 'login', component: LoginView},
  {path: '/dashboard', name: 'dashboard', component: DashboardView}
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
