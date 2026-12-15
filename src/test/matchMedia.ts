import { vi } from 'vitest'

type Scheme = 'light' | 'dark'
type Listener = () => void

/**
 * Replaces window.matchMedia with a controllable `prefers-color-scheme` mock.
 * Returns `emit` to simulate the user changing the system theme.
 */
export function mockSystemTheme(initial: Scheme) {
  let scheme = initial
  const listeners = new Set<Listener>()

  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    get matches() {
      return query.includes('prefers-color-scheme: light')
        ? scheme === 'light'
        : false
    },
    media: query,
    addEventListener: (_: string, listener: Listener) => listeners.add(listener),
    removeEventListener: (_: string, listener: Listener) =>
      listeners.delete(listener),
  }))

  return {
    emit(next: Scheme) {
      scheme = next
      listeners.forEach((listener) => listener())
    },
  }
}
