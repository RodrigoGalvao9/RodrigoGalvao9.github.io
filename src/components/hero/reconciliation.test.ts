import { describe, expect, it } from 'vitest'
import { difference, entries, formatAmount, isResolved, receivedAmount } from './reconciliation'

describe('reconciliation scene logic', () => {
  it('starts with a gap that comes only from the divergent entry', () => {
    expect(difference(entries, 0)).toBe(36)
  })

  it('keeps the gap until the divergent entry is resolved, then reaches zero', () => {
    expect(difference(entries, 1)).toBe(36)
    expect(difference(entries, 2)).toBe(36)
    expect(difference(entries, 3)).toBe(0)
    expect(difference(entries, entries.length)).toBe(0)
  })

  it('resolves an entry once the step moves past it', () => {
    expect(isResolved(0, 0)).toBe(false)
    expect(isResolved(0, 1)).toBe(true)
    expect(isResolved(3, 3)).toBe(false)
    expect(isResolved(3, 4)).toBe(true)
  })

  it('shows the corrected amount only after the entry is resolved', () => {
    const divergent = entries[2]!
    expect(receivedAmount(divergent, false)).toBe(11804)
    expect(receivedAmount(divergent, true)).toBe(11840)
  })

  it('formats amounts for each language', () => {
    expect(formatAmount(11840, 'en')).toBe('118.40')
    expect(formatAmount(11840, 'pt')).toBe('118,40')
    expect(formatAmount(0, 'pt')).toBe('0,00')
    expect(formatAmount(25000, 'en')).toBe('250.00')
  })
})
