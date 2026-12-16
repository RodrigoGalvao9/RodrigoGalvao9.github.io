import { describe, expect, it } from 'vitest'
import { LANGUAGES } from '../types/content'
import { certifications, education, experience, spokenLanguages } from './experience'
import { profile } from './profile'
import { world } from './world'
import { projects } from './projects'
import { stack } from './stack'

type Json = unknown

function isLocalized(value: Json): value is Record<string, Json> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const keys = Object.keys(value)
  return keys.length === LANGUAGES.length && LANGUAGES.every((lang) => keys.includes(lang))
}

function isBlank(value: Json): boolean {
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0 || value.some(isBlank)
  if (typeof value === 'object' && value !== null) {
    return Object.values(value).some(isBlank)
  }
  return false
}

/** Paths of every localized value that is missing text in some language. */
function findBlankTranslations(value: Json, path = ''): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => findBlankTranslations(item, `${path}[${i}]`))
  }
  if (typeof value !== 'object' || value === null) return []
  if (isLocalized(value)) {
    return LANGUAGES.filter((lang) => isBlank(value[lang])).map((lang) => `${path}.${lang}`)
  }
  return Object.entries(value).flatMap(([key, child]) =>
    findBlankTranslations(child, path ? `${path}.${key}` : key),
  )
}

/** Structure of a localized array must match between languages (same item count). */
function findMismatchedLists(value: Json, path = ''): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => findMismatchedLists(item, `${path}[${i}]`))
  }
  if (typeof value !== 'object' || value === null) return []
  if (isLocalized(value)) {
    const lengths = LANGUAGES.map((lang) => {
      const entry = value[lang]
      return Array.isArray(entry) ? entry.length : null
    })
    return new Set(lengths).size > 1 ? [path] : []
  }
  return Object.entries(value).flatMap(([key, child]) =>
    findMismatchedLists(child, path ? `${path}.${key}` : key),
  )
}

const content = { profile, world, stack, projects, experience, education, certifications, spokenLanguages }

function isValidUrl(url: string): boolean {
  try {
    return new URL(url).protocol === 'https:'
  } catch {
    return false
  }
}

describe('content data', () => {
  it('has text in every language for every localized value', () => {
    expect(findBlankTranslations(content)).toEqual([])
  })

  it('has the same number of list items in every language', () => {
    expect(findMismatchedLists(content)).toEqual([])
  })

  it('has no placeholder text', () => {
    const text = JSON.stringify(content)
    // Uppercase only: "todo" is an ordinary Portuguese word.
    expect(text).not.toMatch(/\b(TODO|FIXME|PLACEHOLDER|PROVISIONAL|PROVISÓRIO)\b/)
    expect(text).not.toMatch(/lorem ipsum/i)
  })
})

describe('profile', () => {
  it('has valid https profile links', () => {
    expect(isValidUrl(profile.links.github)).toBe(true)
    expect(isValidUrl(profile.links.linkedin)).toBe(true)
  })

  it('has a well-formed e-mail when one is provided', () => {
    if (profile.links.email) {
      expect(profile.links.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    }
  })
})

describe('stack', () => {
  it('has unique group ids and unique, non-empty items', () => {
    const ids = stack.map((group) => group.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const group of stack) {
      expect(group.items.length, group.id).toBeGreaterThan(0)
      expect(new Set(group.items).size, group.id).toBe(group.items.length)
    }
  })
})

describe('projects', () => {
  it('has unique ids', () => {
    const ids = projects.map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has featured projects', () => {
    expect(projects.filter((project) => project.featured).length).toBeGreaterThanOrEqual(3)
  })

  it.each(projects.map((project) => [project.id, project] as const))(
    '%s has technologies, details and valid links',
    (_, project) => {
      expect(project.tech.length).toBeGreaterThan(0)
      expect(project.repositories.length).toBeGreaterThan(0)
      for (const repo of project.repositories) {
        expect(isValidUrl(repo.url), repo.url).toBe(true)
        expect(repo.label.trim()).not.toBe('')
      }
      if (project.demo) expect(isValidUrl(project.demo)).toBe(true)
      for (const lang of LANGUAGES) {
        expect(project.facets[lang].length, `${project.id}:${lang}`).toBeGreaterThan(0)
      }
    },
  )
})

describe('periods', () => {
  const periods = [
    ...experience.map((entry) => [entry.id, entry.period] as const),
    ...education.map((entry) => [entry.id, entry.period] as const),
  ]

  it.each(periods)('%s has a valid period', (_, period) => {
    expect(period.start).toMatch(/^\d{4}(-(0[1-9]|1[0-2]))?$/)
    if (period.end !== null) {
      expect(period.end).toMatch(/^\d{4}(-(0[1-9]|1[0-2]))?$/)
      expect(period.end >= period.start).toBe(true)
    }
  })

  it('has unique ids', () => {
    const ids = [...experience, ...education, ...certifications, ...spokenLanguages].map(
      (entry) => entry.id,
    )
    expect(new Set(ids).size).toBe(ids.length)
  })
})
