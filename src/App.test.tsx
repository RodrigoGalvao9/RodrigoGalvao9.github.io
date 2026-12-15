import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { mockBrowserLanguages } from './test/browserLanguages'
import { renderWithProviders } from './test/renderWithProviders'

beforeEach(() => {
  window.localStorage.clear()
  mockBrowserLanguages(['en-US'])
})

describe('App', () => {
  it('renders the name and the professional title', () => {
    renderWithProviders(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Rodrigo Galvão' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Software Engineer / AI Engineer')).toBeInTheDocument()
  })

  it('exposes accessible theme and language toggles', () => {
    renderWithProviders(<App />)
    expect(screen.getByRole('button', { name: /switch to .* theme/i })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument()
  })
})
