<script setup lang="ts">
import type { Project } from '~/data/portfolio'
import ShotLogin from './shots/ShotLogin.vue'
import ShotAlert from './shots/ShotAlert.vue'
import ShotPassword from './shots/ShotPassword.vue'

const props = defineProps<{ project: Project; index: number; featured?: boolean }>()

const shots = {
  login: ShotLogin,
  alert: ShotAlert,
  password: ShotPassword,
} as const

const shot = computed(() => shots[props.project.shot])
const number = computed(() => String(props.index).padStart(2, '0'))
</script>

<template>
  <article class="proj" :class="{ featured }">
    <div class="shot">
      <div class="frame">
        <component :is="shot" />
      </div>
    </div>
    <div class="body">
      <span class="num">{{ number }}</span>
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>
      <div class="tags">
        <span v-for="t in project.tags" :key="t">{{ t }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.proj {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease;
}
.proj:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-color: color-mix(in srgb, var(--accent) 35%, var(--line));
}
.shot {
  position: relative;
  aspect-ratio: 16 / 10;
  display: grid;
  place-items: center;
  padding: clamp(20px, 4vw, 40px);
  background:
    radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 55%),
    radial-gradient(circle at 80% 90%, color-mix(in srgb, var(--accent-2) 14%, transparent), transparent 50%),
    var(--surface-2);
  overflow: hidden;
}
.shot::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(color-mix(in srgb, var(--soft) 30%, transparent) 1px, transparent 1px);
  background-size: 18px 18px;
  mask-image: linear-gradient(to bottom, #000, transparent);
}
.frame {
  position: relative;
  width: 100%;
  max-width: 520px;
  border-radius: 12px;
  box-shadow: 0 24px 48px -18px rgb(0 0 0 / 0.45);
  transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.proj:hover .frame {
  transform: scale(1.04) rotate(-0.6deg);
}
.frame :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
}
.body {
  padding: clamp(22px, 3vw, 32px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}
.num {
  font: 500 13px var(--mono);
  color: var(--accent);
}
h3 {
  font-size: clamp(22px, 2.2vw, 28px);
}
p {
  margin: 0;
  color: var(--soft);
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 10px;
}
.tags span {
  font: 500 12px var(--mono);
  padding: 6px 11px;
  border-radius: 999px;
  background: var(--surface-2);
  border: 1px solid var(--line);
}

@media (min-width: 960px) {
  .featured {
    flex-direction: row;
  }
  .featured .shot {
    flex: 1.25;
    aspect-ratio: auto;
    min-height: 400px;
  }
  .featured .body {
    flex: 1;
    justify-content: center;
    padding: 48px;
  }
  .featured h3 {
    font-size: 36px;
  }
  .featured p {
    font-size: 17px;
  }
  .featured .tags {
    margin-top: 8px;
  }
}
</style>
