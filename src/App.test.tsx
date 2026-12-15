import { screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { sectionIds } from './content/sections'
import { mockBrowserLanguages } from './test/browserLanguages'
import { mockIntersectionObserver } from './test/intersectionObserver'
import { renderWithProviders } from './test/renderWithProviders'

beforeEach(() => {
  window.localStorage.clear()
  mockBrowserLanguages(['en-US'])
  mockIntersectionObserver()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('App', () => {
  it('renders the name and the professional title', () => {
    renderWithProviders(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Rodrigo Galvão' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('Software Engineer / AI Engineer').length).toBeGreaterThan(0)
  })

  it('has the page landmarks and a skip link to the main content', () => {
    renderWithProviders(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveAttribute('id', 'content')
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#content',
    )
  })

  it('renders every section with a heading that names it', () => {
    renderWithProviders(<App />)
    for (const id of sectionIds) {
      const section = document.getElementById(id)
      expect(section, id).not.toBeNull()
      const headingId = section?.getAttribute('aria-labelledby')
      expect(headingId, id).toBeTruthy()
      expect(document.getElementById(headingId ?? '')?.tagName, id).toBe('H2')
    }
  })

  it('exposes accessible theme and language toggles', () => {
    renderWithProviders(<App />)
    expect(screen.getByRole('button', { name: /switch to .* theme/i })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument()
  })
})
