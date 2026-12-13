<script setup lang="ts">
import { profile } from '~/data/portfolio'

const links = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contato', label: 'Contato' },
]

function toggleTheme() {
  const root = document.documentElement
  const current =
    root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = current === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {}
}
</script>

<template>
  <div class="nav-shell">
    <nav class="nav" aria-label="Principal">
      <a class="brand" href="#topo" :aria-label="`${profile.shortName}, voltar ao topo`">
        <svg class="mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <rect width="64" height="64" rx="14" fill="#13242e" />
          <text x="32" y="44" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="30" fill="#fbfbf2">ME</text>
          <circle cx="51" cy="44" r="4" fill="#d62828" />
        </svg>
        <span class="name">{{ profile.shortName }}</span>
      </a>
      <div class="links">
        <a v-for="l in links" :key="l.href" :href="l.href">{{ l.label }}</a>
      </div>
      <button class="theme" type="button" aria-label="Alternar tema claro ou escuro" @click="toggleTheme">
        <AppIcon name="moon" class="icon-moon" />
        <AppIcon name="sun" class="icon-sun" />
      </button>
    </nav>
  </div>
</template>

<style scoped>
.nav-shell {
  position: sticky;
  top: 0;
  z-index: 20;
  padding: 14px max(3vw, 12px) 0;
}
.nav {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 10px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--line) 80%, transparent);
  background: color-mix(in srgb, var(--surface) 72%, transparent);
  backdrop-filter: blur(16px) saturate(1.6);
  -webkit-backdrop-filter: blur(16px) saturate(1.6);
  box-shadow: var(--shadow);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  text-decoration: none;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.mark {
  flex: none;
  display: block;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  box-shadow: 0 0 0 1px var(--line);
}
.links {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
}
.links a {
  flex: none;
  text-decoration: none;
  color: var(--soft);
  font-weight: 600;
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 999px;
  transition:
    color 0.2s,
    background-color 0.2s;
}
.links a:hover {
  color: var(--ink);
  background: var(--surface-2);
}
.theme {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
  transition: transform 0.3s ease;
}
.theme:hover {
  transform: rotate(-20deg);
}
.theme svg {
  width: 18px;
  height: 18px;
}
@media (max-width: 640px) {
  .name {
    display: none;
  }
  .links {
    gap: 0;
  }
  .links a {
    padding: 8px 7px;
    font-size: 13px;
  }
}
</style>
