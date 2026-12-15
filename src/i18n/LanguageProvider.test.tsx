import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { LanguageToggle } from '../components/ui/LanguageToggle'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { mockBrowserLanguages } from '../test/browserLanguages'
import { renderWithProviders } from '../test/renderWithProviders'
import { LANGUAGE_STORAGE_KEY } from './language'

function renderToggles() {
  return renderWithProviders(
    <>
      <LanguageToggle />
      <ThemeToggle />
    </>,
  )
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.lang = ''
  mockBrowserLanguages(['en-US'])
})

describe('LanguageProvider', () => {
  it('uses the browser language on the first visit', () => {
    mockBrowserLanguages(['pt-BR', 'en'])
    renderToggles()
    expect(document.documentElement.lang).toBe('pt-BR')
    expect(
      screen.getByRole('button', { name: 'Mudar para o tema claro' }),
    ).toBeInTheDocument()
  })

  it('falls back to English for unsupported browser languages', () => {
    mockBrowserLanguages(['fr-FR'])
    renderToggles()
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument()
  })

  it('prefers the stored choice over the browser language', () => {
    mockBrowserLanguages(['pt-BR'])
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, 'en')
    renderToggles()
    expect(document.documentElement.lang).toBe('en')
  })

  it('switches the interface language, persists it and updates <html lang>', async () => {
    renderToggles()
    expect(screen.getByRole('button', { name: 'EN, English' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await userEvent.click(screen.getByRole('button', { name: 'PT, Português' }))

    expect(document.documentElement.lang).toBe('pt-BR')
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('pt')
    expect(screen.getByRole('group', { name: 'Idioma' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'PT, Português' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('does not persist the detected language until the user chooses one', () => {
    mockBrowserLanguages(['pt-BR'])
    renderToggles()
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBeNull()
  })
})
