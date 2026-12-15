import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { mockBrowserLanguages } from '../test/browserLanguages'
import { mockSystemTheme } from '../test/matchMedia'
import { renderWithProviders } from '../test/renderWithProviders'
import { THEME_STORAGE_KEY } from './theme'

function renderToggle() {
  return renderWithProviders(<ThemeToggle />)
}

const root = document.documentElement

beforeEach(() => {
  mockBrowserLanguages(['en-US'])
  window.localStorage.clear()
  root.removeAttribute('data-theme')
  root.className = ''
})

describe('ThemeProvider', () => {
  it('uses the system preference on the first visit', () => {
    mockSystemTheme('light')
    renderToggle()
    expect(root.dataset.theme).toBe('light')
  })

  it('prefers the stored choice over the system preference', () => {
    mockSystemTheme('light')
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    renderToggle()
    expect(root.dataset.theme).toBe('dark')
  })

  it('toggles the theme and persists the choice', async () => {
    mockSystemTheme('dark')
    renderToggle()

    await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))

    expect(root.dataset.theme).toBe('light')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    ).toBeInTheDocument()
  })

  it('follows system changes while the user has not chosen a theme', () => {
    const system = mockSystemTheme('dark')
    renderToggle()

    act(() => system.emit('light'))

    expect(root.dataset.theme).toBe('light')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()
  })

  it('ignores system changes after the user has chosen a theme', async () => {
    const system = mockSystemTheme('dark')
    renderToggle()
    await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))

    act(() => system.emit('dark'))

    expect(root.dataset.theme).toBe('light')
  })
})
