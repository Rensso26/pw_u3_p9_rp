import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HolaMundo from '../components/HolaMundo.vue'
import PreguntaView from '@/views/PreguntaView.vue'
//Toda la configuracion del router, 
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/hola/:id',
    name: 'hola',
    component: HolaMundo
  },
  {
    path: '/pregunta',
    name: 'pregunta',
    component: PreguntaView
  },
  {
    path: '/pokemon',
    name: 'pokemon',
    component: () => import('../views/PokemonView.vue')
  },
  //carga eager, carga siempre use o no use la pagina
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
  // carga bajo demanda, carga perezosa, carga cuando se solicita.
  //no necesariamente uno es mejor que el otro, siempre depende del contexto de su uso.
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
