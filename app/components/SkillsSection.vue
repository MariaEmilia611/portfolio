<script setup lang="ts">
import { skills, education } from '~/data/portfolio'
import { techIcons } from '~/data/techIcons'

// cor da tecnologia, trocando sozinha entre tema claro e escuro
const colorOf = (item: string) => {
  const t = techIcons[item]
  return t ? { '--c': `light-dark(${t.light}, ${t.dark})` } : undefined
}
</script>

<template>
  <section id="habilidades" class="band">
    <div class="wrap">
      <span class="eyebrow">03 · Habilidades</span>
      <h2>Ferramentas do dia a dia</h2>
      <p class="lead">O que uso para tirar as telas do papel e colocar em produção.</p>

      <div class="bento">
        <div v-for="(s, i) in skills" :key="s.group" class="cell reveal" :class="{ wide: i % 3 === 0 }">
          <h3>{{ s.group }}</h3>
          <ul>
            <li v-for="item in s.items" :key="item" :style="colorOf(item)">
              <span v-if="techIcons[item]" class="logo">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    v-if="techIcons[item]!.stroke"
                    :d="techIcons[item]!.path"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                  <path v-else :d="techIcons[item]!.path" fill="currentColor" />
                </svg>
              </span>
              {{ item }}
            </li>
          </ul>
        </div>

        <div class="cell edu reveal">
          <div class="edu-icon"><AppIcon name="cap" /></div>
          <div class="edu-text">
            <span class="yr">{{ education.start }} — {{ education.end }}</span>
            <h3>{{ education.course }}</h3>
            <p>{{ education.school }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bento {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 16px;
}
@media (min-width: 900px) {
  .bento {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .wide {
    grid-column: span 2;
  }
  .edu {
    grid-column: 1 / -1;
  }
}
.cell {
  padding: 26px;
  border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid var(--line);
  transition:
    border-color 0.3s,
    box-shadow 0.3s;
}
.cell:hover {
  border-color: color-mix(in srgb, var(--accent) 35%, var(--line));
  box-shadow: var(--shadow);
}
.cell h3 {
  font: 500 13px/1 var(--mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--soft);
  margin-bottom: 18px;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
li {
  --c: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-weight: 600;
  font-size: 15px;
  padding: 6px 14px 6px 6px;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid transparent;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
}
li:not(:has(.logo)) {
  padding-left: 14px;
}
.logo {
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 14%, var(--surface));
  transition: transform 0.25s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.logo svg {
  width: 17px;
  height: 17px;
}
li:hover {
  background: color-mix(in srgb, var(--c) 10%, var(--surface));
  border-color: color-mix(in srgb, var(--c) 45%, transparent);
  box-shadow: 0 8px 20px -12px var(--c);
  transform: translateY(-2px);
}
li:hover .logo {
  transform: scale(1.1) rotate(-6deg);
}

.edu {
  display: flex;
  align-items: center;
  gap: 22px;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 100% 0%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 55%),
    var(--surface);
}
.edu-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 18px;
  background: var(--grad);
  color: #fff;
}
.edu-icon svg {
  width: 28px;
  height: 28px;
}
.yr {
  font: 500 13px var(--mono);
  color: var(--accent);
}
.edu h3 {
  font: 800 clamp(19px, 2vw, 23px) / 1.2 var(--font);
  letter-spacing: -0.02em;
  text-transform: none;
  color: var(--ink);
  margin: 6px 0 4px;
}
.edu p {
  margin: 0;
  color: var(--soft);
}
@media (max-width: 520px) {
  .edu {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
