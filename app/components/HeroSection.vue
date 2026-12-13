<script setup lang="ts">
import { profile, steps, skills } from '~/data/portfolio'

// "Maria Emilia" em destaque, o resto do nome mais discreto
const lastName = profile.name.replace(profile.shortName, '').trim()

const current = steps.find((s) => s.current) ?? steps[steps.length - 1]!
const stack = ['Vue.js', 'Nuxt', 'TypeScript', 'Pinia'].filter((t) =>
  skills.some((g) => g.items.includes(t)),
)
</script>

<template>
  <header id="topo" class="hero band">
    <div class="glow" aria-hidden="true" />
    <div class="grid-bg" aria-hidden="true" />

    <div class="wrap inner">
      <div class="copy">
        <span class="status"><i />Aberta a oportunidades</span>

        <h1>
          {{ profile.shortName }}
          <span class="last">{{ lastName }}</span>
        </h1>

        <p class="role">
          Desenvolvedora <span class="grad-text">front-end</span> · Vue.js e Nuxt
        </p>
        <p class="intro">{{ profile.intro }}</p>

        <div class="btns">
          <a class="btn primary" href="#projetos">
            Ver projetos
            <AppIcon name="arrow-down" />
          </a>
          <a class="btn" href="#contato">Fale comigo</a>
          <a class="btn icon" :href="profile.github" target="_blank" rel="noopener" aria-label="GitHub">
            <AppIcon name="github" />
          </a>
          <a class="btn icon" :href="profile.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
            <AppIcon name="linkedin" />
          </a>
        </div>

        <p class="where"><AppIcon name="pin" />{{ profile.city }}</p>
      </div>

      <div class="visual" aria-hidden="true">
        <div class="code">
          <div class="bar">
            <span /><span /><span />
            <b>sobre-mim.ts</b>
          </div>
          <pre><code><i class="c">// quem está do outro lado da tela</i>
<i class="k">const</i> <i class="v">maria</i> = {
  cargo: <i class="s">'{{ current.title }}'</i>,
  empresa: <i class="s">'{{ current.where }}'</i>,
  stack: [<template v-for="(t, i) in stack" :key="t"><i class="s">'{{ t }}'</i><template v-if="i < stack.length - 1">, </template></template>],
  foco: <i class="s">'quem usa a tela'</i>,
}

<i class="k">export default</i> <i class="v">maria</i><span class="caret" /></code></pre>
        </div>

        <div class="chip chip-a"><b>{{ steps.length }}</b> etapas na trajetória</div>
        <div class="chip chip-b"><i class="dot" /> Em produção na {{ current.where }}</div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-top: clamp(48px, 8vw, 110px);
  padding-bottom: clamp(24px, 4vw, 48px);
  isolation: isolate;
}
.glow {
  position: absolute;
  z-index: -1;
  width: min(900px, 120vw);
  aspect-ratio: 1;
  top: -35%;
  right: -20%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%);
  filter: blur(20px);
}
.grid-bg {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image:
    linear-gradient(var(--line) 1px, transparent 1px),
    linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 75%);
  opacity: 0.6;
}
.inner {
  display: grid;
  gap: clamp(48px, 6vw, 72px);
  align-items: center;
}
.copy {
  display: flex;
  flex-direction: column;
  gap: 22px;
  animation: rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
.status {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px 7px 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  font-size: 13px;
  font-weight: 600;
  box-shadow: var(--shadow);
}
.status i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 0 var(--ok);
  animation: pulse 2s infinite;
}
h1 {
  font-size: clamp(48px, 8.4vw, 104px);
  letter-spacing: -0.045em;
  line-height: 0.95;
}
.last {
  display: block;
  color: var(--soft);
  opacity: 0.55;
  font-weight: 700;
}
.role {
  margin: 0;
  font-size: clamp(19px, 2vw, 24px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.intro {
  margin: 0;
  max-width: 54ch;
  color: var(--soft);
  font-size: 17px;
}
.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
}
.btn.icon {
  width: 48px;
  padding: 0;
  justify-content: center;
}
.where {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 14px;
  color: var(--soft);
}
.where svg {
  width: 16px;
  height: 16px;
}

/* ---------- Janela de código ---------- */
.visual {
  position: relative;
  padding: 28px 8px;
  animation: rise 0.9s 0.15s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
.code {
  position: relative;
  border-radius: var(--radius);
  background: #0f1217;
  color: #d5dae1;
  border: 1px solid rgb(255 255 255 / 0.08);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  transform: perspective(1200px) rotateY(-6deg) rotateX(3deg);
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.visual:hover .code {
  transform: none;
}
.bar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 14px 16px;
  border-bottom: 1px solid rgb(255 255 255 / 0.07);
  background: rgb(255 255 255 / 0.03);
}
.bar span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #ff5f57;
}
.bar span:nth-child(2) {
  background: #febc2e;
}
.bar span:nth-child(3) {
  background: #28c840;
}
.bar b {
  margin-left: 10px;
  font: 500 12px var(--mono);
  color: #8b95a3;
}
pre {
  margin: 0;
  padding: 22px 22px 26px;
  font: 400 clamp(12.5px, 1.25vw, 14.5px) / 1.85 var(--mono);
  overflow-x: auto;
}
pre i {
  font-style: normal;
}
.c {
  color: #6b7686;
}
.k {
  color: #ff7b72;
}
.v {
  color: #79c0ff;
}
.s {
  color: #a5d6a7;
}
.caret {
  display: inline-block;
  width: 8px;
  height: 1.1em;
  margin-left: 3px;
  vertical-align: -0.2em;
  background: var(--accent-2);
  animation: blink 1.1s steps(1) infinite;
}
.chip {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-lg);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  animation: float 6s ease-in-out infinite;
}
.chip b {
  font-size: 20px;
  line-height: 1;
}
.chip-a {
  top: 0;
  right: 0;
}
.chip-b {
  bottom: 0;
  left: 0;
  animation-delay: -3s;
}
.chip .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
}

@media (min-width: 960px) {
  .inner {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  }
  .visual {
    padding: 36px 0 36px 24px;
  }
  .chip-a {
    right: -12px;
  }
  .chip-b {
    left: -8px;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}
@keyframes pulse {
  70% {
    box-shadow: 0 0 0 8px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}
@keyframes float {
  50% {
    transform: translateY(-8px);
  }
}
</style>
