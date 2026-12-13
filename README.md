# Portfólio · Maria Emilia Duarte Ferreira

Site pessoal feito com **Nuxt 4**, **Vue 3** e **TypeScript**, gerado como site estático e publicado no **GitHub Pages**.

## Rodar no computador

Precisa do Node.js 20 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Onde mudar as coisas

| O quê | Arquivo |
| --- | --- |
| Textos, projetos, trajetória, habilidades, contatos | `app/data/portfolio.ts` |
| Cores e fontes (tema claro e escuro) | `app/assets/css/main.css` (variáveis no `:root`) |
| Título e descrição para o Google | `nuxt.config.ts` → `app.head` |
| Cada seção da página | `app/components/` |
| Ilustrações dos projetos | `app/components/shots/` |
| Logos e cores das tecnologias (Habilidades) | `app/data/techIcons.ts` |

Para trocar uma ilustração por um print real, coloque a imagem em `public/` (ex.: `public/login.png`) e use `<img src="/login.png" alt="...">` no lugar do componente.

## Estrutura

```
app/
  app.vue                 monta a página
  data/portfolio.ts       todo o conteúdo
  assets/css/main.css     variáveis de cor e estilos globais
  components/
    SiteNav.vue
    HeroSection.vue       topo com nome, apresentação e janela de código
    AppIcon.vue           ícones em SVG
    ProjectsSection.vue
    ProjectCard.vue
    TrajectorySection.vue
    SkillsSection.vue
    ContactSection.vue
    SiteFooter.vue
    shots/                ilustrações em SVG das telas
public/                   arquivos servidos como estão (favicon, CNAME)
.github/workflows/        publicação automática no GitHub Pages
```
## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm run generate` | gera o site estático em `.output/public` |
| `npm run preview` | visualiza o build localmente |
