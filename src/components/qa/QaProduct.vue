<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProductArt from './ProductArt.vue'
import { artKind, formatBani, productById } from '../../qa/model.js'
import { addProduct, atCap, shop } from '../../qa/store.js'

const route = useRoute()
const product = computed(() => {
  const id = route.params.id
  return productById(typeof id === 'string' ? id : '')
})
</script>

<template>
  <section class="qa-detail" v-if="product">
    <RouterLink class="qa-back" to="/qa-shop/produse">Înapoi la produse</RouterLink>
    <div class="qa-detail-grid">
      <div class="qa-art qa-art-lg" :class="`qa-art--${product.id}`">
        <ProductArt :kind="artKind(shop.user, product.id)" :label="product.name" />
      </div>
      <div>
        <h1>{{ product.name }}</h1>
        <p class="qa-price qa-price-lg">{{ formatBani(product.bani) }}</p>
        <p>{{ product.blurb }}</p>
        <button class="qa-btn" type="button" :disabled="atCap(product.id)" @click="addProduct(product.id)">
          Adaugă în coș
        </button>
      </div>
    </div>
  </section>
  <section v-else class="qa-narrow">
    <h1>Produsul nu există</h1>
    <RouterLink class="qa-back" to="/qa-shop/produse">Înapoi la produse</RouterLink>
  </section>
</template>
