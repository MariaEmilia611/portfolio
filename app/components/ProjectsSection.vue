<script setup lang="ts">
import { projects } from '~/data/portfolio'
</script>

<template>
  <section id="projetos" class="band">
    <div class="wrap">
      <span class="eyebrow">01 · Projetos</span>
      <h2>O que eu construí</h2>
      <p class="lead">Funcionalidades que desenvolvi na plataforma Atendas, com Nuxt, Vue, TypeScript e Pinia.</p>
      <div class="grid">
        <ProjectCard
          v-for="(p, i) in projects"
          :key="p.title"
          :project="p"
          :index="i + 1"
          :featured="i === 0"
          class="reveal"
        />
      </div>
      <p class="note">As imagens são ilustrações das telas. O código é da empresa e não é público.</p>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 20px;
}
@media (min-width: 760px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .grid > :first-child {
    grid-column: 1 / -1;
  }
}
.note {
  font-size: 14px;
  color: var(--soft);
  margin: 24px 0 0;
}
</style>
