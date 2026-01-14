import { createRouter, createWebHashHistory } from 'vue-router'
import DemoView from '@renderer/views/DemoView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: DemoView,
    },
  ],
})

export default router
