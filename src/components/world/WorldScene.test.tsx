import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { world } from '../../content/world'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { WorldScene } from './WorldScene'

beforeEach(() => {
  window.localStorage.clear()
})

function region(id: string) {
  const found = world.regions.find((r) => r.id === id)
  if (!found) throw new Error(`Missing region ${id}`)
  return found
}

describe('WorldScene', () => {
  it.each([
    ['en-US', 'en'],
    ['pt-BR', 'pt'],
  ] as const)('describes the scene and labels the regions in %s', (browser, lang) => {
    mockBrowserLanguages([browser])
    renderWithProviders(<WorldScene />)
    expect(screen.getByRole('img', { name: world.description[lang] })).toBeInTheDocument()
    for (const region of world.regions) {
      expect(screen.getByRole('button', { name: region.label[lang] })).toBeInTheDocument()
    }
  })

  it('shows a region text on press, toggles it off and closes with Escape', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    const library = region('library')
    const button = screen.getByRole('button', { name: library.label.en })

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(library.text.en)).toBeInTheDocument()

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(screen.queryByText(library.text.en)).not.toBeInTheDocument()

    await user.click(button)
    await user.keyboard('{Escape}')
    expect(screen.queryByText(library.text.en)).not.toBeInTheDocument()
  })

  it('is reachable and operable with the keyboard', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    await user.tab()
    expect(screen.getByRole('button', { name: region('library').label.en })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByText(region('library').text.en)).toBeInTheDocument()
  })
})
