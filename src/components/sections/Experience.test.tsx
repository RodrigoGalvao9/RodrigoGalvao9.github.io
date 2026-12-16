import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { certifications, education, experience, spokenLanguages } from '../../content/experience'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { Experience } from './Experience'

beforeEach(() => {
  window.localStorage.clear()
})

function timelineHeadings() {
  return screen
    .getAllByRole('heading', { level: 3 })
    .filter((heading) => heading.id.startsWith('timeline-'))
}

describe('Experience', () => {
  it('orders the timeline from the most recent start to the oldest', () => {
    mockBrowserLanguages(['en-US'])
    renderWithProviders(<Experience />)
    expect(timelineHeadings().map((heading) => heading.id)).toEqual([
      'timeline-atos-capital',
      'timeline-ufrpe',
      'timeline-porto-digital',
    ])
  })

  it('shows the current job as back-end work, with its period and highlights', () => {
    mockBrowserLanguages(['en-US'])
    renderWithProviders(<Experience />)
    const job = experience[0]
    expect(screen.getByRole('heading', { name: /Back-end Developer/ })).toBeInTheDocument()
    expect(screen.getByText(/Aug 2024 – present/)).toBeInTheDocument()
    for (const highlight of job?.highlights.en ?? []) {
      expect(screen.getByText(highlight)).toBeInTheDocument()
    }
  })

  it('marks the degree in progress', () => {
    mockBrowserLanguages(['pt-BR'])
    renderWithProviders(<Experience />)
    expect(screen.getByText(/2024 – 2028 \(em andamento\)/)).toBeInTheDocument()
    expect(screen.getByText(education[0]?.degree.pt ?? '')).toBeInTheDocument()
  })

  it.each([
    ['en-US', 'en'],
    ['pt-BR', 'pt'],
  ] as const)('lists certifications and languages in %s', (browser, lang) => {
    mockBrowserLanguages([browser])
    renderWithProviders(<Experience />)
    for (const certification of certifications) {
      expect(screen.getByText(certification.name[lang])).toBeInTheDocument()
    }
    for (const spoken of spokenLanguages) {
      expect(screen.getByText(spoken.name[lang])).toBeInTheDocument()
      expect(screen.getAllByText(spoken.level[lang]).length).toBeGreaterThan(0)
    }
  })
})
