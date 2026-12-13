<script setup lang="ts">
import { steps } from '~/data/portfolio'
</script>

<template>
  <section id="trajetoria" class="band">
    <div class="wrap layout">
      <div class="head">
        <span class="eyebrow">02 · Trajetória</span>
        <h2>Do administrativo ao código</h2>
        <p class="lead">Sempre perto de quem usa o sistema.</p>
      </div>

      <ol class="route">
        <li v-for="(s, i) in steps" :key="s.title" class="reveal" :class="{ now: s.current }">
          <div class="dot">
            <span>{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <div class="card">
            <div class="top">
              <h3>{{ s.title }}</h3>
              <span v-if="s.current" class="badge">Atual</span>
            </div>
            <div class="where">{{ s.where }}</div>
            <p>{{ s.description }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
section {
  background: var(--surface);
  border-block: 1px solid var(--line);
}
.layout {
  display: grid;
  gap: 24px;
}
@media (min-width: 960px) {
  .layout {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 64px;
    align-items: start;
  }
  .head {
    position: sticky;
    top: 120px;
  }
}
.route {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 16px;
  position: relative;
}
.route li {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 18px;
  position: relative;
}
.route li:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 23px;
  top: 52px;
  bottom: -16px;
  width: 2px;
  background: linear-gradient(var(--line), var(--line));
}
.route li.now::before,
.route li:has(+ .now)::before {
  background: linear-gradient(var(--line), var(--accent));
}
.dot {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--bg);
  display: grid;
  place-items: center;
  font: 500 13px var(--mono);
  color: var(--soft);
  position: relative;
}
.now .dot {
  background: var(--grad);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 0 0 6px var(--accent-soft);
}
.card {
  padding: 22px 24px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--bg);
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.card:hover {
  transform: translateX(4px);
  border-color: color-mix(in srgb, var(--accent) 35%, var(--line));
}
.now .card {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--line));
}
.top {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
h3 {
  font-size: 21px;
}
.badge {
  font: 500 11px/1 var(--mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 5px 9px;
  border-radius: 999px;
  color: var(--accent);
  background: var(--accent-soft);
}
.where {
  font-weight: 600;
  font-size: 15px;
  margin: 6px 0 8px;
}
p {
  margin: 0;
  color: var(--soft);
}
</style>
