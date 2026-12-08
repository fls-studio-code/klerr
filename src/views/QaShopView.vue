<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import '../styles/qa-shop.css'
import KlerrMark from '../components/KlerrMark.vue'
import { shop, signOut } from '../qa/store.js'

const route = useRoute()
const router = useRouter()

const onProducts = computed(() =>
  route.path === '/qa-shop/produse' || route.path.startsWith('/qa-shop/produs/'),
)

function exit() {
  signOut()
  router.push('/qa-shop')
}
</script>

<template>
  <div class="qa-root" lang="ro">
    <header class="qa-top">
      <RouterLink class="qa-brand" to="/qa-shop">
        <span class="qa-mark" aria-hidden="true"><KlerrMark /></span>
        <span>Magazin QA</span>
      </RouterLink>
      <nav class="qa-nav" aria-label="Magazin">
        <RouterLink v-if="shop.user" to="/qa-shop/produse" :class="{ 'is-on': onProducts }">Produse</RouterLink>
        <RouterLink v-if="shop.user" to="/qa-shop/cos" class="qa-cartlink">
          Coș
          <span v-if="shop.badge > 0" class="qa-badge">{{ shop.badge }}</span>
        </RouterLink>
        <RouterLink to="/qa-shop/specificatie">Specificație</RouterLink>
        <RouterLink to="/qa-shop/test-case">Test case</RouterLink>
        <template v-if="shop.user">
          <span class="qa-who">{{ shop.user }}</span>
          <button type="button" @click="exit">Ieșire</button>
        </template>
      </nav>
    </header>
    <main class="qa-main">
      <RouterView />
    </main>
    <footer class="qa-foot">
      <RouterLink to="/">klerr.dev</RouterLink>
      <span>Impact IT · lecția 2</span>
    </footer>
  </div>
</template>
