<script setup>
import { watch, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

function applyBodyClass(name) {
  document.body.classList.toggle('is-trainer', name === 'trainer' || name === 'lab')
}

function applyTitle(name) {
  if (name === 'trainer') document.title = 'Klerr — SQL Trainer'
  else if (name === 'lab') document.title = 'Klerr — Transformers Lab'
  else if (typeof name === 'string' && name.startsWith('qa-')) document.title = 'Magazin QA — klerr.dev'
  else document.title = 'Klerr — Magazin QA'
}

watch(() => route.name, (name) => {
  applyBodyClass(name)
  applyTitle(name)
}, { immediate: true })
onUnmounted(() => document.body.classList.remove('is-trainer'))
</script>

<template>
  <RouterView v-slot="{ Component }">
    <component :is="Component" />
  </RouterView>
</template>
