import { createRouter, createWebHistory } from 'vue-router'
import LandingView from './views/LandingView.vue'
import { shop } from './qa/store.js'

// Тренажёр грузится лениво: sql.js + wasm весят заметно, лендингу они не нужны.
const TrainerView = () => import('./views/TrainerView.vue')
// Лаборатория Transformers: интерпретатор мини-Python и модели (урок 11 курса Data Science).
const LabView = () => import('./views/LabView.vue')
const QaShopView = () => import('./views/QaShopView.vue')
const QaLogin = () => import('./components/qa/QaLogin.vue')
const QaCatalog = () => import('./components/qa/QaCatalog.vue')
const QaProduct = () => import('./components/qa/QaProduct.vue')
const QaCart = () => import('./components/qa/QaCart.vue')
const QaCheckout = () => import('./components/qa/QaCheckout.vue')
const QaConfirm = () => import('./components/qa/QaConfirm.vue')
const QaSpec = () => import('./components/qa/QaSpec.vue')
const QaCases = () => import('./components/qa/QaCases.vue')

export const router = createRouter({
  history: createWebHistory('/'),
  routes: [
    { path: '/', name: 'landing', component: LandingView },
    { path: '/sql-trainer', name: 'trainer', component: TrainerView },
    { path: '/transformers-lab', name: 'lab', component: LabView },
    {
      path: '/qa-shop',
      component: QaShopView,
      children: [
        { path: '', name: 'qa-login', component: QaLogin },
        { path: 'produse', name: 'qa-products', component: QaCatalog },
        { path: 'produs/:id', name: 'qa-product', component: QaProduct },
        { path: 'cos', name: 'qa-cart', component: QaCart },
        { path: 'comanda', name: 'qa-checkout', component: QaCheckout },
        { path: 'confirmare', name: 'qa-confirm', component: QaConfirm },
        { path: 'specificatie', name: 'qa-spec', component: QaSpec },
        { path: 'test-case', name: 'qa-cases', component: QaCases },
      ],
    },
    // Старая ссылка из закладок и из поиска — переводим на чистый адрес.
    { path: '/sql-trainer.html', redirect: { name: 'trainer' } },
    { path: '/:pathMatch(.*)*', redirect: { name: 'landing' } },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

const QA_OPEN = new Set(['qa-login', 'qa-spec', 'qa-cases'])

router.beforeEach((to) => {
  if (!to.matched.some(record => record.path === '/qa-shop')) return
  if (to.name === 'qa-login' && shop.user) return { name: 'qa-products' }
  if (!QA_OPEN.has(to.name) && !shop.user) return { name: 'qa-login' }
})
