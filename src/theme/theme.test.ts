import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockSystemTheme } from '../test/matchMedia'
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getSystemTheme,
  readStoredTheme,
  storeTheme,
} from './theme'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.className = ''
})

afterEach(() => {
  vi.useRealTimers()
})

describe('readStoredTheme', () => {
  it('returns the stored theme when it is valid', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light')
    expect(readStoredTheme()).toBe('light')
  })

  it('ignores missing and invalid values', () => {
    expect(readStoredTheme()).toBeNull()
    window.localStorage.setItem(THEME_STORAGE_KEY, 'sepia')
    expect(readStoredTheme()).toBeNull()
  })

  it('does not throw when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(readStoredTheme()).toBeNull()
    vi.restoreAllMocks()
  })
})

describe('storeTheme', () => {
  it('persists the theme', () => {
    storeTheme('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('does not throw when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(() => storeTheme('dark')).not.toThrow()
    vi.restoreAllMocks()
  })
})

describe('getSystemTheme', () => {
  it('follows prefers-color-scheme', () => {
    mockSystemTheme('light')
    expect(getSystemTheme()).toBe('light')
    mockSystemTheme('dark')
    expect(getSystemTheme()).toBe('dark')
  })
})

describe('applyTheme', () => {
  it('sets the data-theme attribute', () => {
    applyTheme('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('adds the transition class only temporarily', () => {
    vi.useFakeTimers()
    applyTheme('dark', { animate: true })
    expect(document.documentElement).toHaveClass('theme-transition')
    vi.advanceTimersByTime(500)
    expect(document.documentElement).not.toHaveClass('theme-transition')
  })

  it('does not add the transition class by default', () => {
    applyTheme('dark')
    expect(document.documentElement).not.toHaveClass('theme-transition')
  })
})
