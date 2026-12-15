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
  },
}
