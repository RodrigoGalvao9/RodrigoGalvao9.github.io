import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ui } from '../content/ui'
import type { Language, Localized } from '../types/content'
import { LanguageContext, type LanguageContextValue } from './language-context'
import {
  applyLanguage,
  detectBrowserLanguage,
  readStoredLanguage,
  storeLanguage,
} from './language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Stored choice first, then the browser preference, then English.
  const [language, setLanguageState] = useState<Language>(
    () => readStoredLanguage() ?? detectBrowserLanguage(),
  )

  useEffect(() => {
    applyLanguage(language)
  }, [language])

  const setLanguage = useCallback((next: Language) => {
    storeLanguage(next)
    setLanguageState(next)
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: <T,>(localized: Localized<T>) => localized[language],
      ui: ui[language],
    }),
    [language, setLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
