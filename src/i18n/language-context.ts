import { createContext } from 'react'
import type { UiStrings } from '../content/ui'
import type { Language, Localized } from '../types/content'

export interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  /** Picks the current language from a localized value. */
  t: <T>(value: Localized<T>) => T
  /** Interface strings for the current language. */
  ui: UiStrings
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
