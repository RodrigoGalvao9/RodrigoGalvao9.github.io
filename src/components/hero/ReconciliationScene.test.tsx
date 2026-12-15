import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LanguageToggle } from '../ui/LanguageToggle'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { mockReducedMotion } from '../../test/reducedMotion'
import { renderWithProviders } from '../../test/renderWithProviders'
import { ReconciliationScene } from './ReconciliationScene'

beforeEach(() => {
  window.localStorage.clear()
  mockBrowserLanguages(['en-US'])
})

afterEach(() => {
  vi.useRealTimers()
})

describe('ReconciliationScene', () => {
  it('is exposed as a single described image', () => {
    mockReducedMotion(false)
    renderWithProviders(<ReconciliationScene />)
    expect(
      screen.getByRole('img', { name: /two columns of entries being matched/i }),
    ).toBeInTheDocument()
  })

  it('starts open and settles to zero after playing once', () => {
    vi.useFakeTimers()
    mockReducedMotion(false)
    renderWithProviders(<ReconciliationScene />)

    expect(screen.getByText('0.36')).toBeInTheDocument()
    expect(screen.getByText('118.04')).toBeInTheDocument()
    expect(screen.queryByText('0.00')).not.toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(6000)
    })

    expect(screen.getByText('0.00')).toBeInTheDocument()
    expect(screen.queryByText('0.36')).not.toBeInTheDocument()
    expect(screen.queryByText('118.04')).not.toBeInTheDocument()
    // Recorded and corrected received amounts are both 118.40.
    expect(screen.getAllByText('118.40')).toHaveLength(2)
  })

  it('resolves entries progressively, not all at once', () => {
    vi.useFakeTimers()
    mockReducedMotion(false)
    renderWithProviders(<ReconciliationScene />)

    act(() => {
      vi.advanceTimersByTime(1500) // first two entries resolved
    })

    expect(screen.getByText('0.36')).toBeInTheDocument()
  })

  it('shows the final state immediately with reduced motion', () => {
    mockReducedMotion(true)
    renderWithProviders(<ReconciliationScene />)

    expect(screen.getByText('0.00')).toBeInTheDocument()
    expect(screen.queryByText('118.04')).not.toBeInTheDocument()
  })

  it('does not replay when the language changes', async () => {
    mockReducedMotion(true)
    renderWithProviders(
      <>
        <LanguageToggle />
        <ReconciliationScene />
      </>,
    )

    await userEvent.click(screen.getByRole('button', { name: 'PT, Português' }))

    expect(screen.getByText('0,00')).toBeInTheDocument()
    expect(screen.getByText('Diferença')).toBeInTheDocument()
  })
})
