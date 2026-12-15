import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { sectionIds } from '../../content/sections'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { mockIntersectionObserver } from '../../test/intersectionObserver'
import { renderWithProviders } from '../../test/renderWithProviders'
import { SiteHeader } from './SiteHeader'

function renderHeader() {
  const observer = mockIntersectionObserver()
  // The header observes the sections, so they must exist in the document.
  document.body.insertAdjacentHTML(
    'beforeend',
    sectionIds.map((id) => `<section id="${id}"></section>`).join(''),
  )
  renderWithProviders(<SiteHeader />)
  return observer
}

beforeEach(() => {
  window.localStorage.clear()
  window.history.replaceState(null, '', '/')
  mockBrowserLanguages(['en-US'])
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.querySelectorAll('section').forEach((element) => element.remove())
})

describe('SiteHeader', () => {
  it('links to every section from the main navigation', () => {
    renderHeader()
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    const links = within(nav).getAllByRole('link')

    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      sectionIds.map((id) => `#${id}`),
    )
  })

  it('marks the current section with aria-current', () => {
    const observer = renderHeader()

    act(() => observer.enter('projects'))

    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'aria-current',
      'location',
    )
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current')
  })

  it('opens and closes the menu from the button', async () => {
    renderHeader()
    const button = screen.getByRole('button', { name: 'Open menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveAttribute('aria-controls', 'site-menu')

    await userEvent.click(button)
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await userEvent.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('closes the menu after choosing a section', async () => {
    renderHeader()
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    await userEvent.click(screen.getByRole('link', { name: 'Contact' }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument()
  })

  it('closes the menu with Escape and returns focus to the button', async () => {
    renderHeader()
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    await userEvent.keyboard('{Escape}')

    const button = screen.getByRole('button', { name: 'Open menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
  })

  it('includes the language and theme controls', () => {
    renderHeader()
    expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /switch to .* theme/i })).toBeInTheDocument()
  })
})
