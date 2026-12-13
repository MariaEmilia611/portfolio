<script setup lang="ts">
// 6 caixas do código; as 4 primeiras já "digitadas"
const boxes = Array.from({ length: 6 }, (_, i) => ({ x: 55 + i * 36, filled: i < 4 }))
</script>

<template>
  <svg viewBox="0 0 320 200" aria-hidden="true">
    <rect width="320" height="200" rx="10" fill="#f6f6f3" />
    <g font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="12" text-anchor="middle">
      <circle cx="90" cy="34" r="12" fill="#15191f" />
      <text x="90" y="38" fill="#fff">✓</text>
      <line x1="104" y1="34" x2="146" y2="34" stroke="#dc2f26" stroke-width="3" />
      <circle cx="160" cy="34" r="12" fill="#dc2f26" />
      <text x="160" y="38" fill="#fff">2</text>
      <line x1="174" y1="34" x2="216" y2="34" stroke="#e3e3dd" stroke-width="3" />
      <circle cx="230" cy="34" r="12" fill="#fff" stroke="#15191f" stroke-width="2" />
      <text x="230" y="38" fill="#15191f">3</text>
    </g>
    <rect x="90" y="64" width="140" height="9" rx="4" fill="#15191f" />
    <g v-for="b in boxes" :key="b.x">
      <rect :x="b.x" y="92" width="28" height="36" rx="6" fill="#fff" :stroke="b.filled ? '#dc2f26' : '#b9c0c8'" stroke-width="2" />
      <circle v-if="b.filled" :cx="b.x + 14" cy="110" r="4" fill="#15191f" />
    </g>
    <rect x="100" y="150" width="120" height="24" rx="12" fill="#dc2f26" />
  </svg>
</template>
