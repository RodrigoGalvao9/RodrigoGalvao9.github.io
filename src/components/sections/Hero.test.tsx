import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { profile } from '../../content/profile'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { mockReducedMotion } from '../../test/reducedMotion'
import { renderWithProviders } from '../../test/renderWithProviders'
import { Hero } from './Hero'

beforeEach(() => {
  window.localStorage.clear()
  mockBrowserLanguages(['en-US'])
  mockReducedMotion(true)
})

describe('Hero', () => {
  it('presents the name as the page heading, with the title and summary', () => {
    renderWithProviders(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument()
    expect(screen.getByText(profile.title)).toBeInTheDocument()
    expect(screen.getByText(profile.hero.summary.en)).toBeInTheDocument()
  })

  it('links to the projects, GitHub, LinkedIn and the contact section', () => {
    renderWithProviders(<Hero />)
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', profile.links.github)
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      profile.links.linkedin,
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact')
  })
})
