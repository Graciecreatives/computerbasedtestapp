import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CBTQuestion from '@/views/CBTQuestion.vue'
import Questty from '@/views/questty.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/cbtquestion',
      name: 'cbtquestion',
      component: CBTQuestion

    },
    {
      path:'/questty',
      name:'questty',
      component: Questty
    }
  ],
})

export default router
