import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { profile } from '../../content/profile'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { About } from './About'

beforeEach(() => {
  window.localStorage.clear()
})

describe('About', () => {
  it.each([
    ['en-US', 'en', 'About'],
    ['pt-BR', 'pt', 'Sobre'],
  ] as const)('shows every paragraph and the location in %s', (browser, lang, heading) => {
    mockBrowserLanguages([browser])
    renderWithProviders(<About />)
    expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument()
    for (const paragraph of profile.about[lang]) {
      expect(screen.getByText(paragraph)).toBeInTheDocument()
    }
    expect(screen.getByText(profile.location[lang])).toBeInTheDocument()
  })
})
