import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { ProjectMedia } from './ProjectMedia'

beforeEach(() => {
  window.localStorage.clear()
})

describe('ProjectMedia', () => {
  it.each([
    ['en-US', 'Screenshot coming soon'],
    ['pt-BR', 'Screenshot em breve'],
  ])('shows a neutral frame without an image in %s', (browser, text) => {
    mockBrowserLanguages([browser as string])
    renderWithProviders(<ProjectMedia />)
    expect(screen.getByText(text)).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('shows the image with its localized alt text once one is provided', () => {
    mockBrowserLanguages(['pt-BR'])
    renderWithProviders(
      <ProjectMedia image={{ src: '/shot.png', alt: { en: 'The board', pt: 'O quadro' } }} />,
    )
    expect(screen.getByRole('img', { name: 'O quadro' })).toHaveAttribute('src', '/shot.png')
    expect(screen.queryByText('Screenshot em breve')).not.toBeInTheDocument()
  })
})
