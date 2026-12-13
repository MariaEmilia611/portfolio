<script setup lang="ts">
import { profile } from '~/data/portfolio'

const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="wrap row">
      <span>© {{ year }} {{ profile.name }} · {{ profile.city }}</span>
      <span class="made">Feito com Nuxt e Vue</span>
      <a href="#topo" class="top">Voltar ao topo ↑</a>
    </div>
  </footer>
</template>

<style scoped>
footer {
  font-size: 14px;
  color: var(--soft);
  padding: 0 max(5vw, 18px) 40px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}
.made {
  margin-right: auto;
  font-family: var(--mono);
  font-size: 12px;
}
.top {
  text-decoration: none;
  font-weight: 600;
  color: var(--ink);
}
.top:hover {
  color: var(--accent);
}
</style>
