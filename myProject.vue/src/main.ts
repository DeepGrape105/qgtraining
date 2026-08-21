import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'  // 1. 导入
import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import App from './App.vue'

const pinia = createPinia()          // 2. 创建
const app = createApp(App)

// 配置路由
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/login', name: 'Login', component: LoginView }]
})

app.use(pinia)                       // 3. 挂载
app.use(router)
app.mount('#app')