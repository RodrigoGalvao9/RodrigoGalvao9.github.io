export type Theme = 'light' | 'dark'

// Also used by the inline script in index.html.
export const THEME_STORAGE_KEY = 'theme'
const TRANSITION_CLASS = 'theme-transition'
const TRANSITION_MS = 350

let transitionTimer: ReturnType<typeof setTimeout> | undefined

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

export function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
    return null
  }
}

export function storeTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // The choice just won't persist.
  }
}

export function getSystemTheme(): Theme {
  const prefersLight =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches
  return prefersLight ? 'light' : 'dark'
}

/** Theme already on the document (set by the inline script), if valid. */
export function readAppliedTheme(): Theme | null {
  const value = document.documentElement.dataset.theme
  return isTheme(value) ? value : null
}

export function applyTheme(theme: Theme, options: { animate?: boolean } = {}): void {
  const root = document.documentElement
  if (options.animate) {
    root.classList.add(TRANSITION_CLASS)
    clearTimeout(transitionTimer)
    transitionTimer = setTimeout(() => {
      root.classList.remove(TRANSITION_CLASS)
    }, TRANSITION_MS)
  }
  root.dataset.theme = theme
}
