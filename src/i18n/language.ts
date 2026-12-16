import { siteDescription, siteTitle } from '../content/site'
import { LANGUAGES, type Language } from '../types/content'

export const LANGUAGE_STORAGE_KEY = 'lang'
const FALLBACK_LANGUAGE: Language = 'en'

// BCP 47 tags written to <html lang>. The Portuguese content is Brazilian.
const HTML_LANG: Record<Language, string> = { pt: 'pt-BR', en: 'en' }

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.includes(value as Language)
}

export function readStoredLanguage(): Language | null {
  try {
    const value = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return isLanguage(value) ? value : null
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
    return null
  }
}

export function storeLanguage(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // The choice just won't persist.
  }
}

/** First supported language in the browser's preference order, else English. */
export function detectBrowserLanguage(): Language {
  const preferred = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]

  for (const tag of preferred) {
    const base = tag?.toLowerCase().split('-')[0]
    if (isLanguage(base)) return base
  }
  return FALLBACK_LANGUAGE
}

export function applyLanguage(language: Language): void {
  document.documentElement.lang = HTML_LANG[language]
  // index.html carries the English text for crawlers; keep the tab in step.
  document.title = siteTitle[language]
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', siteDescription[language])
}
