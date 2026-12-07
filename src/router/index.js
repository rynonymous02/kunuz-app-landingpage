import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import SupportView from '@/views/SupportView.vue'
import PrivacyPolicyView from '@/views/PrivacyPolicyView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Kunuz App — Kitab Digital Kunuzus Sa\'adah' }
    },
    {
      path: '/tentang',
      name: 'about',
      component: AboutView,
      meta: { title: 'Tentang Kami — Kunuz App' }
    },
    {
      path: '/dukungan',
      name: 'support',
      component: SupportView,
      meta: { title: 'Dukung Kami — Kunuz App' }
    },
    {
      path: '/kebijakan-privasi',
      name: 'privacy',
      component: PrivacyPolicyView,
      meta: { title: 'Kebijakan Privasi — Kunuz App' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
