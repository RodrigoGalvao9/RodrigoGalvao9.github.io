import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { stack } from '../../content/stack'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { Stack } from './Stack'

beforeEach(() => {
  window.localStorage.clear()
})

describe('Stack', () => {
  it.each([
    ['en-US', 'en'],
    ['pt-BR', 'pt'],
  ] as const)('lists every group with all of its items in %s', (browser, lang) => {
    mockBrowserLanguages([browser])
    renderWithProviders(<Stack />)
    for (const group of stack) {
      const list = screen.getByRole('list', { name: group.title[lang] })
      const items = within(list).getAllByRole('listitem')
      expect(items.map((item) => item.textContent)).toEqual([...group.items])
    }
  })
})
