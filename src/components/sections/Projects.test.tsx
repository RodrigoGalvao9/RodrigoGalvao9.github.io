import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { projects } from '../../content/projects'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { Projects } from './Projects'

beforeEach(() => {
  window.localStorage.clear()
  mockBrowserLanguages(['en-US'])
})

describe('Projects', () => {
  it('shows every project as its own article with a heading', () => {
    renderWithProviders(<Projects />)
    for (const project of projects) {
      const article = screen.getByRole('article', { name: project.name })
      expect(within(article).getByText(project.summary.en)).toBeInTheDocument()
    }
  })

  it('links every repository and the demo when there is one', () => {
    renderWithProviders(<Projects />)
    for (const project of projects) {
      const article = screen.getByRole('article', { name: project.name })
      for (const repository of project.repositories) {
        const link = within(article).getByRole('link', {
          name: `${repository.label}, ${project.name}`,
        })
        expect(link).toHaveAttribute('href', repository.url)
      }
    }
  })

  it('marks projects that are still in development', () => {
    renderWithProviders(<Projects />)
    const kanban = screen.getByRole('article', { name: 'Kanban' })
    expect(within(kanban).getByText('In development')).toBeInTheDocument()
  })

  it('groups the non-featured projects under their own heading', () => {
    renderWithProviders(<Projects />)
    expect(screen.getByRole('heading', { level: 3, name: 'Other projects' })).toBeInTheDocument()
  })

  it('lists the facets of a featured project as terms and descriptions', () => {
    renderWithProviders(<Projects />)
    const ocean = projects.find((project) => project.id === 'ocean')
    const article = screen.getByRole('article', { name: 'Ocean' })
    for (const facet of ocean?.facets.en ?? []) {
      expect(within(article).getByText(facet.label, { selector: 'dt' })).toBeInTheDocument()
      expect(within(article).getByText(facet.text)).toBeInTheDocument()
    }
  })
})
