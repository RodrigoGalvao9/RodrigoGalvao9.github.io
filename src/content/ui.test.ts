import { describe, expect, it } from 'vitest'
import { LANGUAGES } from '../types/content'
import { ui } from './ui'

function flatten(value: unknown, prefix = ''): [string, unknown][] {
  if (typeof value !== 'object' || value === null) return [[prefix, value]]
  return Object.entries(value).flatMap(([key, child]) =>
    flatten(child, prefix ? `${prefix}.${key}` : key),
  )
}

describe('ui strings', () => {
  it('have the same keys in every language', () => {
    const [first, ...rest] = LANGUAGES.map((lang) =>
      flatten(ui[lang]).map(([key]) => key).sort(),
    )
    for (const keys of rest) expect(keys).toEqual(first)
  })

  it('have no empty strings', () => {
    for (const lang of LANGUAGES) {
      for (const [key, value] of flatten(ui[lang])) {
        expect(value, `${lang}:${key}`).toEqual(expect.any(String))
        expect((value as string).trim(), `${lang}:${key}`).not.toBe('')
      }
    }
  })
})
