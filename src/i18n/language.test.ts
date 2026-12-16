import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockBrowserLanguages } from '../test/browserLanguages'
import {
  LANGUAGE_STORAGE_KEY,
  applyLanguage,
  detectBrowserLanguage,
  readStoredLanguage,
  storeLanguage,
} from './language'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.lang = ''
  mockBrowserLanguages(['en-US'])
})

describe('detectBrowserLanguage', () => {
  it.each([
    [['pt-BR', 'en'], 'pt'],
    [['pt'], 'pt'],
    [['en-US'], 'en'],
    [['fr-FR', 'pt-PT', 'en'], 'pt'],
    [['fr-FR', 'en-GB', 'pt-BR'], 'en'],
  ])('picks the first supported language of %j: %s', (languages, expected) => {
    mockBrowserLanguages(languages as string[])
    expect(detectBrowserLanguage()).toBe(expected)
  })

  it('falls back to English when nothing is supported or the list is empty', () => {
    mockBrowserLanguages(['fr-FR', 'de'])
    expect(detectBrowserLanguage()).toBe('en')
    mockBrowserLanguages([])
    expect(detectBrowserLanguage()).toBe('en')
  })
})

describe('stored language', () => {
  it('round-trips a valid language', () => {
    storeLanguage('pt')
    expect(readStoredLanguage()).toBe('pt')
  })

  it('ignores invalid stored values', () => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, 'es')
    expect(readStoredLanguage()).toBeNull()
  })

  it('does not throw when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(readStoredLanguage()).toBeNull()
    expect(() => storeLanguage('pt')).not.toThrow()
    vi.restoreAllMocks()
  })
})

describe('applyLanguage', () => {
  it('writes the BCP 47 tag to <html lang>', () => {
    applyLanguage('pt')
    expect(document.documentElement.lang).toBe('pt-BR')
    applyLanguage('en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('keeps the tab title and meta description in the chosen language', () => {
    const description = document.createElement('meta')
    description.name = 'description'
    document.head.append(description)

    applyLanguage('pt')
    expect(document.title).toBe('Rodrigo Galvão · Engenheiro de Software / Engenheiro de IA')
    expect(description.content).toContain('Desenvolvedor full-stack')

    applyLanguage('en')
    expect(document.title).toBe('Rodrigo Galvão · Software Engineer / AI Engineer')
    expect(description.content).toContain('Full-stack developer')
    description.remove()
  })
})
