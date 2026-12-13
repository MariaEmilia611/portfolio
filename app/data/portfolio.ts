// Todo o conteúdo do site fica aqui. Para atualizar textos, links ou projetos, edite só este arquivo.

export interface Project {
  title: string
  description: string
  shot: 'login' | 'alert' | 'password'
  tags: string[]
}

export interface Step {
  title: string
  where: string
  description: string
  current?: boolean
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Contact {
  label: string
  value: string
  href?: string
  icon: 'gmail' | 'outlook' | 'whatsapp' | 'linkedin' | 'github'
}

export const profile = {
  name: 'Maria Emilia Duarte Ferreira',
  shortName: 'Maria Emilia',
  role: 'Desenvolvedora front-end · Vue.js e Nuxt',
  city: 'Ribeirão Preto – SP',
  intro:
    'Construo interfaces em produção na plataforma Atendas, de telas configuradas pela API a fluxos completos de autenticação. Comecei no suporte da mesma empresa, então penso primeiro em quem vai usar a tela.',
  github: 'https://github.com/MariaEmilia611',
  linkedin: 'https://www.linkedin.com/in/maria-emilia-duarte-ferreira-278b50286/',
}

export const projects: Project[] = [
  {
    title: 'Tela de login dinâmica',
    description:
      'A aparência da tela de login vem da API: fundo em gradiente, cor sólida, imagem ou vídeo, e carrosséis que aparecem conforme a configuração. Carrega de forma assíncrona e, se a configuração falhar, o login continua funcionando.',
    shot: 'login',
    tags: ['Nuxt', 'useFetch', 'Vue', 'TypeScript'],
  },
  {
    title: 'Sistema de avisos e alertas',
    description:
      'Banners e avisos exibidos para os usuários da plataforma. Montei a store, o componente orquestrador, os componentes de banner e de conteúdo e a documentação de integração com os layouts, antes de o backend estar pronto.',
    shot: 'alert',
    tags: ['Pinia', 'Vue', 'Componentização'],
  },
  {
    title: 'Recuperação de senha',
    description:
      'Fluxo em três etapas: o usuário informa o e-mail, digita o código de 6 dígitos recebido e cria a nova senha.',
    shot: 'password',
    tags: ['Vue', 'Formulários', 'TypeScript'],
  },
]

export const steps: Step[] = [
  {
    title: 'Jovem aprendiz',
    where: 'Hospital das Clínicas de Ribeirão Preto',
    description: 'Serviços administrativos na Secretaria de Anestesiologia.',
  },
  {
    title: 'Estagiária de suporte',
    where: 'Atendas',
    description:
      'Atendimento aos clientes da plataforma. Foi aqui que conheci o produto pelo lado de quem usa.',
  },
  {
    title: 'Trainee front-end',
    where: 'Atendas',
    description:
      'Desenvolvimento de funcionalidades em Nuxt e Vue, com revisão de código em pull requests e Git Flow.',
    current: true,
  },
]

export const skills: SkillGroup[] = [
  { group: 'Front-end', items: ['Vue.js', 'Nuxt', 'JavaScript', 'TypeScript', 'CSS', 'Bootstrap'] },
  { group: 'Estado e testes', items: ['Pinia', 'Vitest'] },
  { group: 'Back-end', items: ['Node.js'] },
  { group: 'Versionamento', items: ['Git', 'GitHub', 'Git Flow'] },
]

export const education = {
  course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
  school: 'Centro Universitário Moura Lacerda · Ribeirão Preto',
  start: '2024',
  end: '2026',
}

export const contacts: Contact[] = [
  { label: 'E-mail', value: 'maria945duarteferreira@gmail.com', href: 'mailto:maria945duarteferreira@gmail.com', icon: 'gmail' },
  { label: 'E-mail', value: 'maria945duarteferreira@outlook.com', href: 'mailto:maria945duarteferreira@outlook.com', icon: 'outlook' },
  { label: 'Telefone / WhatsApp', value: '(16) 98219-7067', href: 'https://wa.me/5516982197067', icon: 'whatsapp' },
  { label: 'LinkedIn', value: 'maria-emilia-duarte-ferreira', href: profile.linkedin, icon: 'linkedin' },
  { label: 'GitHub', value: 'MariaEmilia611', href: profile.github, icon: 'github' },
]
