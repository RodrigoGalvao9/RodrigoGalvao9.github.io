import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { profile } from '../../content/profile'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { Contact } from './Contact'

beforeEach(() => {
  window.localStorage.clear()
  mockBrowserLanguages(['en-US'])
})

describe('Contact', () => {
  it('uses only the links that come from the profile data', () => {
    renderWithProviders(<Contact />)
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', profile.links.github)
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      profile.links.linkedin,
    )
    const email = profile.links.email ?? ''
    expect(screen.getByRole('link', { name: email })).toHaveAttribute('href', `mailto:${email}`)

    // The résumé download only exists when a file is in src/assets/resume, so
    // it is left out here and covered by ResumeDownload.test.tsx.
    const links = screen.getAllByRole('link').filter((link) => !link.hasAttribute('download'))
    expect(links).toHaveLength(3)
  })

  it('shows the pitch and has no form', () => {
    renderWithProviders(<Contact />)
    expect(screen.getByText(profile.contact.pitch.en)).toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })
})
