<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { MSG, formatBani } from '../../qa/model.js'
import { cartLines, cartTotal, placeOrder, shop } from '../../qa/store.js'

const router = useRouter()
const form = reactive({ name: '', phone: '', email: '', address: '' })
const errors = ref({})

function submit() {
  const result = placeOrder(form)
  errors.value = result.errors
  if (result.ok) router.push('/qa-shop/confirmare')
}
</script>

<template>
  <section v-if="!shop.items.length" class="qa-narrow">
    <h1>Comandă</h1>
    <p class="qa-lead">{{ MSG.emptyCart }}</p>
    <RouterLink class="qa-back" to="/qa-shop/cos">Înapoi la coș</RouterLink>
  </section>
  <section v-else class="qa-split">
    <div>
      <h1>Comandă</h1>
      <p class="qa-lead">Completează datele. Toate câmpurile sunt obligatorii.</p>
      <form class="qa-panel" novalidate @submit.prevent="submit">
        <label class="qa-field">
          <span>Nume complet</span>
          <input v-model="form.name" name="name" autocomplete="name" :class="{ 'is-bad': errors.name }">
          <p v-if="errors.name" class="qa-err" role="alert">{{ errors.name }}</p>
        </label>
        <label class="qa-field">
          <span>Telefon</span>
          <input v-model="form.phone" name="phone" inputmode="tel" autocomplete="tel" :class="{ 'is-bad': errors.phone }">
          <p v-if="errors.phone" class="qa-err" role="alert">{{ errors.phone }}</p>
        </label>
        <label class="qa-field">
          <span>Email</span>
          <input v-model="form.email" name="email" inputmode="email" autocomplete="email" :class="{ 'is-bad': errors.email }">
          <p v-if="errors.email" class="qa-err" role="alert">{{ errors.email }}</p>
        </label>
        <label class="qa-field">
          <span>Adresă</span>
          <textarea v-model="form.address" name="address" rows="3" autocomplete="street-address" :class="{ 'is-bad': errors.address }" />
          <p v-if="errors.address" class="qa-err" role="alert">{{ errors.address }}</p>
        </label>
        <p v-if="errors.form" class="qa-err" role="alert">{{ errors.form }}</p>
        <button class="qa-btn" type="submit">Trimite comanda</button>
      </form>
    </div>
    <aside class="qa-panel">
      <h2>În coș</h2>
      <ul class="qa-summary">
        <li v-for="line in cartLines()" :key="line.id">
          <span>{{ line.name }} × {{ line.qty }}</span>
          <span>{{ formatBani(line.sub) }}</span>
        </li>
      </ul>
      <p class="qa-total">Total de plată <strong>{{ formatBani(cartTotal()) }}</strong></p>
      <RouterLink class="qa-back" to="/qa-shop/cos">Înapoi la coș</RouterLink>
    </aside>
  </section>
</template>
