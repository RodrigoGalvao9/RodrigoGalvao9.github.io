import { vi } from 'vitest'

type Listener = () => void

/**
 * Replaces window.matchMedia with a mock that only answers
 * `prefers-reduced-motion`. Returns `emit` to simulate the setting changing.
 */
export function mockReducedMotion(initial: boolean) {
  let reduce = initial
  const listeners = new Set<Listener>()

  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    get matches() {
      return query.includes('prefers-reduced-motion: reduce') ? reduce : false
    },
    media: query,
    addEventListener: (_: string, listener: Listener) => listeners.add(listener),
    removeEventListener: (_: string, listener: Listener) => listeners.delete(listener),
  }))

  return {
    emit(next: boolean) {
      reduce = next
      listeners.forEach((listener) => listener())
    },
  }
}
