<script setup>
import ProductArt from './ProductArt.vue'
import { MSG, PRODUCTS, artKind, formatBani } from '../../qa/model.js'
import { addProduct, atCap, shop } from '../../qa/store.js'

function kind(id) {
  return artKind(shop.user, id)
}

function shifted(id) {
  return shop.user === 'buggy_user' && id === 'sticla'
}
</script>

<template>
  <section>
    <h1>{{ shop.user === 'buggy_user' ? 'Produse disponibille' : MSG.catalogTitle }}</h1>
    <p class="qa-lead">Alege un produs. Poți deschide detaliul din nume sau din imagine.</p>
    <div class="qa-grid">
      <article
        v-for="product in PRODUCTS"
        :key="product.id"
        class="qa-card"
        :class="{ 'is-shifted': shifted(product.id) }"
      >
        <RouterLink class="qa-art" :class="`qa-art--${product.id}`" :to="`/qa-shop/produs/${product.id}`">
          <ProductArt :kind="kind(product.id)" :label="product.name" />
        </RouterLink>
        <RouterLink class="qa-name" :to="`/qa-shop/produs/${product.id}`">{{ product.name }}</RouterLink>
        <p class="qa-price">{{ formatBani(product.bani) }}</p>
        <p class="qa-muted">{{ product.blurb }}</p>
        <button class="qa-btn qa-add" type="button" :disabled="atCap(product.id)" @click="addProduct(product.id)">
          Adaugă în coș
        </button>
      </article>
    </div>
  </section>
</template>
