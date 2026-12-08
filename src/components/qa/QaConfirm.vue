<script setup>
import { MSG, formatBani } from '../../qa/model.js'
import { shop } from '../../qa/store.js'
</script>

<template>
  <section v-if="shop.lastOrder" class="qa-narrow">
    <h1>{{ MSG.orderOk }}</h1>
    <p class="qa-order-id">Număr: <strong>{{ shop.lastOrder.id }}</strong></p>
    <p class="qa-muted">Cont: {{ shop.lastOrder.username }}</p>
    <div class="qa-panel">
      <article v-for="(line, index) in shop.lastOrder.lines" :key="index" class="qa-line qa-line-quiet">
        <p class="qa-name">{{ line.name }}</p>
        <p>× {{ line.qty }}</p>
        <p class="qa-price">{{ formatBani(line.sub) }}</p>
      </article>
      <p class="qa-total">Total de plată <strong>{{ formatBani(shop.lastOrder.total) }}</strong></p>
    </div>
    <RouterLink class="qa-btn" to="/qa-shop/produse">Înapoi la produse</RouterLink>
  </section>
  <section v-else class="qa-narrow">
    <h1>Nicio comandă</h1>
    <p class="qa-lead">Nu există o comandă de afișat.</p>
    <RouterLink class="qa-back" to="/qa-shop/produse">Înapoi la produse</RouterLink>
  </section>
</template>
