import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { world } from '../../content/world'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { WorldScene } from './WorldScene'

beforeEach(() => {
  window.localStorage.clear()
})

describe('WorldScene', () => {
  it.each([
    ['en-US', 'en'],
    ['pt-BR', 'pt'],
  ] as const)('describes the scene and labels the regions in %s', (browser, lang) => {
    mockBrowserLanguages([browser])
    renderWithProviders(<WorldScene />)
    expect(screen.getByRole('img', { name: world.description[lang] })).toBeInTheDocument()
    for (const region of world.regions) {
      expect(screen.getByText(region.label[lang])).toBeInTheDocument()
    }
  })
})
