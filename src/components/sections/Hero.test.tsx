import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { profile } from '../../content/profile'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { Hero } from './Hero'

beforeEach(() => {
  window.localStorage.clear()
  mockBrowserLanguages(['en-US'])
})

describe('Hero', () => {
  it('presents the name as the page heading, with the title and summary', () => {
    renderWithProviders(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument()
    expect(screen.getByText(profile.title)).toBeInTheDocument()
    expect(screen.getByText(profile.hero.summary.en)).toBeInTheDocument()
  })

  it('shows the tagline and the quote, and the illustrated world', () => {
    renderWithProviders(<Hero />)
    expect(screen.getByText(profile.hero.tagline.en)).toBeInTheDocument()
    expect(screen.getByText(profile.hero.quote.en)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /pixel-art world/i })).toBeInTheDocument()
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
