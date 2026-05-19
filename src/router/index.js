import { createRouter, createWebHistory } from 'vue-router'

import BreedOverview from '../pages/BreedOverview.vue'
import BreedDetail from '../pages/BreedDetail.vue'

const routes = [
  {
    path: '/',
    component: BreedOverview,
  },
  {
    path: '/breed/:name',
    component: BreedDetail,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router