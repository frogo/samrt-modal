import { createRouter, createWebHistory } from 'vue-router'
// import SmartModalDemo from '../views/index.vue'
import Intro from '../views/intro.vue'
import { BASE_PATH } from '../config'

const router = createRouter({
  history: createWebHistory(BASE_PATH),
  routes: [
    {
      redirect: '/intro'
    },
    // {
    //   path: '/demo',
    //   name: 'demo',
    //   component: SmartModalDemo
    // },
    {
      path: '/intro',
      name: 'Intro',
      component: Intro
    }
  ]
})

export default router 