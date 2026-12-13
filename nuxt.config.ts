// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  app: {
    // Para um repositório chamado MariaEmilia611.github.io ou com domínio próprio, a base é "/".
    // Se o repositório tiver outro nome (ex.: "portfolio"), o workflow define NUXT_APP_BASE_URL=/portfolio/
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Maria Emilia · Desenvolvedora Front-end',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Portfólio de Maria Emilia Duarte Ferreira, desenvolvedora front-end em Ribeirão Preto – SP. Vue.js, Nuxt, TypeScript e Pinia.',
        },
        { property: 'og:title', content: 'Maria Emilia · Desenvolvedora Front-end' },
        {
          property: 'og:description',
          content: 'Projetos, trajetória e contato de Maria Emilia Duarte Ferreira.',
        },
        { property: 'og:type', content: 'website' },
        { name: 'theme-color', content: '#0a0c0f' },
      ],
      script: [
        {
          // Aplica o tema salvo (claro/escuro) antes da página aparecer, para não piscar
          innerHTML:
            "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}",
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: 'favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },

  // Gera HTML estático para o GitHub Pages
  nitro: {
    preset: 'github_pages',
  },
})
