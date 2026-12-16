import { describe, expect, it } from 'vitest'
import { byStartDescending, formatMoment, formatPeriod } from './period'

describe('formatMoment', () => {
  it('formats a month in each language and keeps a bare year', () => {
    expect(formatMoment('2024-08', 'en')).toMatch(/Aug.*2024/)
    expect(formatMoment('2024-08', 'pt')).toMatch(/ago.*2024/i)
    expect(formatMoment('2028', 'pt')).toBe('2028')
  })
})

describe('formatPeriod', () => {
  it('uses the given label for an open period', () => {
    expect(formatPeriod({ start: '2024-08', end: null }, 'en', 'present')).toMatch(/2024 – present$/)
  })

  it('joins start and end', () => {
    expect(formatPeriod({ start: '2020', end: '2023' }, 'pt', 'atual')).toBe('2020 – 2023')
  })
})

describe('byStartDescending', () => {
  it('puts the most recent start first', () => {
    const items = [
      { id: 'a', period: { start: '2020', end: '2023' } },
      { id: 'b', period: { start: '2024-08', end: null } },
      { id: 'c', period: { start: '2024', end: '2028' } },
    ]
    expect(items.sort(byStartDescending).map((item) => item.id)).toEqual(['b', 'c', 'a'])
  })
})
