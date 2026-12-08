<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ACCOUNTS } from '../../qa/model.js'
import { signIn } from '../../qa/store.js'

const router = useRouter()
const form = reactive({ username: '', password: '' })
const error = ref('')

function applyAccount(account) {
  form.username = account.username
  form.password = account.password
  error.value = ''
}

function submit() {
  error.value = signIn(form.username, form.password)
  if (!error.value) router.push('/qa-shop/produse')
}
</script>

<template>
  <section class="qa-narrow">
    <h1>Autentificare</h1>
    <p class="qa-lead">
      Magazin de exersat pentru lecția despre test case-uri.
      Specificația spune cum trebuie să funcționeze magazinul.
      Contul <strong>standard_user</strong> este referința.
    </p>

    <form class="qa-panel" @submit.prevent="submit">
      <label class="qa-field">
        <span>Utilizator</span>
        <input v-model="form.username" name="username" autocomplete="off" spellcheck="false" autofocus>
      </label>
      <label class="qa-field">
        <span>Parolă</span>
        <input v-model="form.password" name="password" type="password" autocomplete="off">
      </label>
      <p v-if="error" class="qa-err" role="alert">{{ error }}</p>
      <button class="qa-btn" type="submit">Intră în magazin</button>
    </form>

    <h2>Conturi de test</h2>
    <div class="qa-accounts">
      <article v-for="account in ACCOUNTS" :key="account.username" class="qa-account">
        <p class="qa-account-name">{{ account.username }}</p>
        <p class="qa-account-pass">{{ account.password }}</p>
        <p class="qa-muted">{{ account.note }}</p>
        <button class="qa-btn alt" type="button" @click="applyAccount(account)">Completează</button>
      </article>
    </div>

    <p class="qa-side">
      <RouterLink to="/qa-shop/specificatie">Citește specificația</RouterLink>
      <RouterLink to="/qa-shop/test-case">Exemplu de test case</RouterLink>
    </p>
  </section>
</template>
