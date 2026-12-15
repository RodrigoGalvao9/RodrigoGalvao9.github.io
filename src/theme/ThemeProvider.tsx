import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ThemeContext, type ThemeContextValue } from './theme-context'
import {
  applyTheme,
  getSystemTheme,
  readAppliedTheme,
  readStoredTheme,
  storeTheme,
  type Theme,
} from './theme'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(
    () => readStoredTheme() ?? readAppliedTheme() ?? getSystemTheme(),
  )
  // Until the user picks a theme, the system preference keeps driving it.
  const [hasChoice, setHasChoice] = useState(() => readStoredTheme() !== null)

  // Make sure the document matches the state (the inline script may not have run).
  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    if (hasChoice || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => {
      const next = getSystemTheme()
      applyTheme(next, { animate: true })
      setThemeState(next)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [hasChoice])

  const setTheme = useCallback((next: Theme) => {
    storeTheme(next)
    setHasChoice(true)
    applyTheme(next, { animate: true })
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(
    () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    [setTheme, theme],
  )

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
