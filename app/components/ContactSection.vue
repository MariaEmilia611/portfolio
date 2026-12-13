<script setup lang="ts">
import { contacts, type Contact } from '~/data/portfolio'

// Cor de cada marca. O bloco de contato é sempre escuro, então LinkedIn e Outlook
// usam um azul um pouco mais claro que o oficial para aparecer bem.
const brand: Record<Contact['icon'], string> = {
  gmail: '#ea4335',
  outlook: '#2a8ff0',
  whatsapp: '#25d366',
  linkedin: '#3b8fe6',
  github: '#ffffff',
}
</script>

<template>
  <section id="contato" class="band">
    <div class="wrap">
      <div class="panel reveal">
        <div class="glow" aria-hidden="true" />
        <span class="eyebrow">04 · Contato</span>
        <h2>Vamos <span class="grad-text">conversar?</span></h2>
        <p class="lead">Aberta a oportunidades como desenvolvedora front-end.</p>

        <div class="contacts">
          <a
            v-for="c in contacts"
            :key="c.value"
            :href="c.href"
            :target="c.href?.startsWith('http') ? '_blank' : undefined"
            rel="noopener"
            :style="{ '--c': brand[c.icon] }"
          >
            <span class="ic"><AppIcon :name="c.icon" /></span>
            <span class="txt">
              <small>{{ c.label }}</small>
              <!-- <wbr> deixa o e-mail quebrar antes do @, e não no meio da palavra -->
              <span v-if="c.value.includes('@')">{{ c.value.split('@')[0] }}<wbr />@{{ c.value.split('@')[1] }}</span>
              <span v-else>{{ c.value }}</span>
            </span>
            <AppIcon name="arrow" class="go" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border-radius: calc(var(--radius) + 12px);
  padding: clamp(32px, 6vw, 72px);
  background: #0e1114;
  color: #eef0f3;
  border: 1px solid rgb(255 255 255 / 0.08);
}
.glow {
  position: absolute;
  z-index: -1;
  inset: auto -20% -60% auto;
  width: 700px;
  aspect-ratio: 1;
  background: radial-gradient(circle, rgb(255 90 79 / 0.35), transparent 60%);
  filter: blur(10px);
}
.panel .eyebrow {
  color: #ff7a70;
}
h2 {
  font-size: clamp(40px, 7vw, 80px);
}
.lead {
  color: #a3acb7;
}
.contacts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 12px;
}
a {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 0.1);
  background: rgb(255 255 255 / 0.04);
  text-decoration: none;
  transition:
    background-color 0.25s,
    border-color 0.25s,
    transform 0.25s;
}
a:hover {
  background: color-mix(in srgb, var(--c) 9%, rgb(255 255 255 / 0.04));
  border-color: color-mix(in srgb, var(--c) 55%, transparent);
  box-shadow: 0 12px 28px -16px var(--c);
  transform: translateY(-3px);
}
.ic {
  flex: none;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 16%, transparent);
  transition: transform 0.25s cubic-bezier(0.2, 0.7, 0.2, 1);
}
a:hover .ic {
  transform: scale(1.08) rotate(-6deg);
}
.ic svg {
  width: 20px;
  height: 20px;
}
.txt {
  flex: 1;
}
small {
  display: block;
  font: 500 11px var(--mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #8b95a3;
  margin-bottom: 2px;
}
.txt span {
  font-weight: 600;
  font-size: 15px;
  overflow-wrap: anywhere;
}
.go {
  flex: none;
  width: 18px;
  height: 18px;
  color: #8b95a3;
  transition:
    transform 0.25s,
    color 0.25s;
}
a:hover .go {
  color: var(--c);
  transform: translate(2px, -2px);
}
</style>
