<script setup>
defineProps({
  kind: { type: String, required: true },
  label: { type: String, default: '' },
})
</script>

<template>
  <svg viewBox="0 0 80 80" role="img" :aria-label="label">
    <g v-if="kind === 'caiet'">
      <rect x="16" y="12" width="48" height="56" rx="4" fill="#fff7e8" stroke="#c4a15a" stroke-width="2" />
      <path d="M28 12v56" stroke="#e07a7a" stroke-width="2" />
      <path d="M34 28h22M34 36h22M34 44h16" stroke="#b9a88a" stroke-width="2" stroke-linecap="round" />
    </g>
    <g v-else-if="kind === 'pix'" transform="rotate(-38 40 40)">
      <rect x="34" y="14" width="12" height="38" rx="3" fill="#2f6fed" />
      <rect x="34" y="14" width="12" height="8" rx="2" fill="#17356f" />
      <path d="M34 52h12l-6 12z" fill="#9dc0ff" />
    </g>
    <g v-else-if="kind === 'rucsac'">
      <path d="M30 32c0-8 5-14 10-14s10 6 10 14" fill="none" stroke="#175e46" stroke-width="3" />
      <rect x="20" y="30" width="40" height="36" rx="10" fill="#1f7a5c" />
      <rect x="30" y="42" width="20" height="14" rx="3" fill="#f6f4ef" />
      <path d="M24 34c-7 2-10 8-10 16" fill="none" stroke="#175e46" stroke-width="3" stroke-linecap="round" />
      <path d="M56 34c7 2 10 8 10 16" fill="none" stroke="#175e46" stroke-width="3" stroke-linecap="round" />
    </g>
    <g v-else-if="kind === 'stickere'">
      <rect x="14" y="18" width="52" height="44" rx="6" fill="#fff" stroke="#e7b4cc" stroke-width="2" />
      <circle cx="32" cy="36" r="8" fill="#f2a1c4" />
      <path d="M50 28l2.2 4.6 5 .5-3.8 3.4 1.1 5-4.5-2.6-4.5 2.6 1.1-5-3.8-3.4 5-.5z" fill="#e2a423" />
      <rect x="42" y="48" width="16" height="8" rx="2" fill="#6ec4a4" transform="rotate(-8 50 52)" />
    </g>
    <g v-else-if="kind === 'casti'">
      <path d="M22 42v-6a18 18 0 0 1 36 0v6" fill="none" stroke="#3d3558" stroke-width="4" stroke-linecap="round" />
      <rect x="14" y="38" width="12" height="20" rx="4" fill="#6d5bd0" />
      <rect x="54" y="38" width="12" height="20" rx="4" fill="#6d5bd0" />
    </g>
    <g v-else-if="kind === 'sticla'">
      <rect x="34" y="10" width="12" height="8" rx="2" fill="#7ec8d4" />
      <path d="M30 22h20l4 38a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8l4-38z" fill="#e7f8fb" stroke="#3aa0b5" stroke-width="2" />
      <path d="M27 44h26" stroke="#3aa0b5" stroke-width="2" />
    </g>
  </svg>
</template>
