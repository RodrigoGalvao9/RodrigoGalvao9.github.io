import type { Localized } from '../types/content'

export interface UiStrings {
  skipToContent: string
  nav: {
    label: string
    about: string
    stack: string
    projects: string
    experience: string
    contact: string
    openMenu: string
    closeMenu: string
  }
  cta: {
    viewProjects: string
  }
  themeToggle: {
    switchToLight: string
    switchToDark: string
  }
  languageToggle: {
    label: string
  }
  world: {
    hint: string
  }
  experience: {
    work: string
    education: string
    present: string
    inProgress: string
    certifications: string
    languages: string
  }
  contact: {
    email: string
    github: string
    linkedin: string
    links: string
  }
  resume: {
    title: string
    download: string
    onlyEnglish: string
    onlyPortuguese: string
  }
  projects: {
    screenshotSoon: string
    technologies: string
    links: string
    others: string
    demo: string
  }
}

export const ui: Localized<UiStrings> = {
  en: {
    skipToContent: 'Skip to content',
    nav: {
      label: 'Main navigation',
      about: 'About',
      stack: 'Tech stack',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    cta: {
      viewProjects: 'View projects',
    },
    themeToggle: {
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
    },
    languageToggle: {
      label: 'Language',
    },
    world: {
      hint: 'Pick a place in the scene to learn more about it.',
    },
    experience: {
      work: 'Work',
      education: 'Education',
      present: 'present',
      inProgress: 'in progress',
      certifications: 'Certifications',
      languages: 'Languages',
    },
    contact: {
      email: 'Email',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      links: 'Contact links',
    },
    resume: {
      title: 'Résumé',
      download: 'Download résumé',
      onlyEnglish: 'Available in English only.',
      onlyPortuguese: 'Available in Portuguese only.',
    },
    projects: {
      screenshotSoon: 'Screenshot coming soon',
      technologies: 'Technologies',
      links: 'Links',
      others: 'Other projects',
      demo: 'Live demo',
    },
  },
  pt: {
    skipToContent: 'Pular para o conteúdo',
    nav: {
      label: 'Navegação principal',
      about: 'Sobre',
      stack: 'Stack',
      projects: 'Projetos',
      experience: 'Trajetória',
      contact: 'Contato',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
    },
    cta: {
      viewProjects: 'Ver projetos',
    },
    themeToggle: {
      switchToLight: 'Mudar para o tema claro',
      switchToDark: 'Mudar para o tema escuro',
    },
    languageToggle: {
      label: 'Idioma',
    },
    world: {
      hint: 'Escolha um lugar da cena para saber mais.',
    },
    experience: {
      work: 'Trabalho',
      education: 'Formação',
      present: 'atual',
      inProgress: 'em andamento',
      certifications: 'Certificações',
      languages: 'Idiomas',
    },
    contact: {
      email: 'E-mail',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      links: 'Links de contato',
    },
    resume: {
      title: 'Currículo',
      download: 'Baixar currículo',
      onlyEnglish: 'Disponível apenas em inglês.',
      onlyPortuguese: 'Disponível apenas em português.',
    },
    projects: {
      screenshotSoon: 'Screenshot em breve',
      technologies: 'Tecnologias',
      links: 'Links',
      others: 'Outros projetos',
      demo: 'Demonstração',
    },
  },
}
