<script setup>
import { ref } from 'vue'
import {
  STATUSES,
  blankCase,
  blankTemplate,
  casesToCsv,
  exampleCase,
  formatCase,
} from '../../qa/cases.js'
import { deleteCase, saveCase, shop } from '../../qa/store.js'

const draft = ref(blankCase())
const error = ref('')
const notice = ref('')
const copied = ref('')

function fresh() {
  draft.value = blankCase()
  error.value = ''
  notice.value = ''
}

function load(uid) {
  const found = shop.cases.find(item => item.uid === uid)
  if (!found) return
  draft.value = JSON.parse(JSON.stringify(found))
  error.value = ''
  notice.value = ''
}

function addStep() {
  draft.value.steps.push({ action: '', expected: '' })
}

function removeStep(index) {
  if (draft.value.steps.length === 1) return
  draft.value.steps.splice(index, 1)
}

function save() {
  const result = saveCase(draft.value)
  if (!result.ok) {
    error.value = result.message
    notice.value = ''
    return
  }
  draft.value.uid = result.uid
  error.value = ''
  notice.value = 'Salvat în acest browser.'
}

function remove() {
  if (!draft.value.uid) {
    fresh()
    return
  }
  deleteCase(draft.value.uid)
  fresh()
}

async function copy(key, text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.left = '-9999px'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    area.remove()
  }
  copied.value = key
  window.setTimeout(() => {
    if (copied.value === key) copied.value = ''
  }, 1600)
}

function downloadCsv() {
  if (!shop.cases.length) {
    error.value = 'Nu ai salvat niciun test case.'
    notice.value = ''
    return
  }
  const blob = new Blob([casesToCsv(shop.cases)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'test-cases.csv'
  link.click()
  URL.revokeObjectURL(url)
  error.value = ''
}
</script>

<template>
  <article class="qa-doc">
    <h1>Exemplu de test case</h1>
    <p class="qa-lead">
      Această pagină este materialul lecției, nu magazinul pe care îl testezi.
      Titlul spune condiția și rezultatul așteptat. Prioritatea este un număr: 1 este cea mai mare.
      Fiecare pas are propriul rezultat așteptat. History spune cine a scris test case-ul și când.
      Test data adună dovezile: conturi, capturi, notițe.
    </p>

    <h2>Statusuri</h2>
    <ul class="qa-status-list">
      <li v-for="status in STATUSES" :key="status.id">
        <strong>{{ status.id }}</strong>
        <span>{{ status.text }}</span>
      </li>
    </ul>

    <h2>Exemplu rezolvat</h2>
    <p class="qa-muted">Login reușit cu standard_user. Statusul de mai jos este al unei rulări deja făcute.</p>
    <div class="qa-case">
      <dl>
        <div><dt>ID</dt><dd>{{ exampleCase.id }}</dd></div>
        <div><dt>Titlu</dt><dd>{{ exampleCase.title }}</dd></div>
        <div><dt>Prioritate</dt><dd>{{ exampleCase.priority }}</dd></div>
        <div><dt>Precondiții</dt><dd>{{ exampleCase.preconditions }}</dd></div>
        <div><dt>Status</dt><dd>{{ exampleCase.status }}</dd></div>
        <div><dt>History</dt><dd>{{ exampleCase.history }}</dd></div>
        <div><dt>Test data</dt><dd>{{ exampleCase.testData }}</dd></div>
      </dl>
      <ol class="qa-steps">
        <li v-for="(step, index) in exampleCase.steps" :key="index">
          <p>{{ step.action }}</p>
          <p class="qa-expected"><strong>Rezultat așteptat:</strong> {{ step.expected }}</p>
        </li>
      </ol>
      <p><strong>Rezultat actual:</strong> {{ exampleCase.actual }}</p>
      <button class="qa-btn alt" type="button" @click="copy('example', formatCase(exampleCase))">
        {{ copied === 'example' ? 'Copiat' : 'Copiază exemplul' }}
      </button>
    </div>

    <h2>Șablon gol</h2>
    <pre>{{ blankTemplate }}</pre>
    <button class="qa-btn alt" type="button" @click="copy('template', blankTemplate)">
      {{ copied === 'template' ? 'Copiat' : 'Copiază șablonul' }}
    </button>

    <h2>Editor</h2>
    <p class="qa-muted">Test case-urile salvate rămân în acest browser. Exportul CSV se deschide în Excel.</p>
    <div class="qa-editor">
      <aside class="qa-saved">
        <button class="qa-btn alt" type="button" @click="fresh">Test case nou</button>
        <p v-if="!shop.cases.length" class="qa-muted">Nu ai salvat niciun test case încă.</p>
        <button
          v-for="item in shop.cases"
          :key="item.uid"
          type="button"
          class="qa-saved-item"
          :class="{ 'is-on': item.uid === draft.uid }"
          @click="load(item.uid)"
        >
          <span>{{ item.id || 'fără ID' }}</span>
          <strong>{{ item.title }}</strong>
          <em>{{ item.status }}</em>
        </button>
      </aside>

      <form class="qa-panel" @submit.prevent="save">
        <div class="qa-form-grid">
          <label class="qa-field">
            <span>ID</span>
            <input v-model="draft.id" placeholder="TC-02">
          </label>
          <label class="qa-field">
            <span>Prioritate</span>
            <input v-model="draft.priority" inputmode="numeric">
          </label>
        </div>
        <label class="qa-field">
          <span>Titlu</span>
          <input v-model="draft.title" placeholder="Condiția testată și rezultatul așteptat">
        </label>
        <label class="qa-field">
          <span>Precondiții</span>
          <textarea v-model="draft.preconditions" rows="2" />
        </label>

        <div class="qa-step-head">
          <h3>Pași</h3>
          <button class="qa-btn alt" type="button" @click="addStep">Adaugă pas</button>
        </div>
        <div v-for="(step, index) in draft.steps" :key="index" class="qa-step-edit">
          <p>Pasul {{ index + 1 }}</p>
          <label class="qa-field">
            <span>Acțiune</span>
            <textarea v-model="step.action" rows="2" />
          </label>
          <label class="qa-field">
            <span>Rezultat așteptat</span>
            <textarea v-model="step.expected" rows="2" />
          </label>
          <button v-if="draft.steps.length > 1" class="qa-text" type="button" @click="removeStep(index)">Șterge pasul</button>
        </div>

        <label class="qa-field">
          <span>Rezultat actual</span>
          <textarea v-model="draft.actual" rows="2" />
        </label>
        <label class="qa-field">
          <span>Status</span>
          <select v-model="draft.status">
            <option v-for="status in STATUSES" :key="status.id" :value="status.id">{{ status.id }}</option>
          </select>
        </label>
        <label class="qa-field">
          <span>History</span>
          <textarea v-model="draft.history" rows="2" placeholder="Cine și când" />
        </label>
        <label class="qa-field">
          <span>Test data</span>
          <textarea v-model="draft.testData" rows="2" placeholder="Conturi, capturi, notițe" />
        </label>

        <p v-if="error" class="qa-err" role="alert">{{ error }}</p>
        <p v-if="notice" class="qa-ok" role="status">{{ notice }}</p>
        <div class="qa-actions">
          <button class="qa-btn" type="submit">Salvează</button>
          <button class="qa-btn alt" type="button" @click="copy('draft', formatCase(draft))">
            {{ copied === 'draft' ? 'Copiat' : 'Copiază textul' }}
          </button>
          <button class="qa-btn alt" type="button" @click="downloadCsv">Exportă CSV</button>
          <button class="qa-text" type="button" @click="remove">Șterge</button>
        </div>
      </form>
    </div>
  </article>
</template>
