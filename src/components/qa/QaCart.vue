<script setup>
import { useRouter } from 'vue-router'
import { MSG, formatBani } from '../../qa/model.js'
import {
  canDecrease,
  canIncrease,
  cartLines,
  cartTotal,
  changeQty,
  removeProduct,
  shop,
} from '../../qa/store.js'

const router = useRouter()

function goOn() {
  router.push(shop.user === 'buggy_user' ? '/qa-shop/produs/caiet' : '/qa-shop/produse')
}

function goPay() {
  if (!shop.items.length) return
  router.push('/qa-shop/comanda')
}
</script>

<template>
  <section>
    <h1>Coș</h1>
    <p v-if="!shop.items.length" class="qa-lead">{{ MSG.emptyCart }}</p>
    <div v-else class="qa-panel">
      <article v-for="line in cartLines()" :key="line.id" class="qa-line">
        <div>
          <p class="qa-name">{{ line.name }}</p>
          <p class="qa-muted">{{ formatBani(line.unit) }} / buc</p>
        </div>
        <div class="qa-qty">
          <button type="button" :disabled="!canDecrease(line.id)" aria-label="Micșorează cantitatea" @click="changeQty(line.id, -1)">−</button>
          <span>{{ line.qty }}</span>
          <button type="button" :disabled="!canIncrease(line.id)" aria-label="Mărește cantitatea" @click="changeQty(line.id, 1)">+</button>
        </div>
        <p class="qa-price">{{ formatBani(line.sub) }}</p>
        <button class="qa-text" type="button" @click="removeProduct(line.id)">Șterge</button>
      </article>
      <p class="qa-total">Total de plată <strong>{{ formatBani(cartTotal()) }}</strong></p>
    </div>
    <div class="qa-actions">
      <button class="qa-btn alt" type="button" @click="goOn">Continuă cumpărăturile</button>
      <button class="qa-btn" type="button" :disabled="!shop.items.length" @click="goPay">Finalizează comanda</button>
    </div>
  </section>
</template>
