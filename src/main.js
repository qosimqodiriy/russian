import './styles/main.css'
import App from './App.vue'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import WordsPage from './views/WordsPage.vue'
import SentencesPage from './views/SentencesPage.vue'
import TopicView from './views/TopicView.vue'
import TestPage from './views/TestPage.vue'
import LearnedPage from './views/LearnedPage.vue'
import SettingsPage from './views/SettingsPage.vue'

const routes = [
  { path: '/', redirect: '/words' },
  { path: '/words', component: WordsPage, meta: { tab: true } },
  { path: '/sentences', component: SentencesPage, meta: { tab: true } },
  { path: '/learned', component: LearnedPage, meta: { tab: true } },
  { path: '/settings', component: SettingsPage, meta: { tab: true } },
  { path: '/topic/:type(words|sentences)/:id', component: TopicView },
  { path: '/test/learned', component: TestPage },
  { path: '/test/:type(words|sentences)/:id', component: TestPage },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHistory(), routes })

const app = createApp(App)
app.use(router)
app.mount('#app')

// Service Worker faqat production build'da (dev rejimida kesh HMR'ni buzadi)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((e) => console.warn('SW ro\'yxatdan o\'tmadi:', e))
  })
}
