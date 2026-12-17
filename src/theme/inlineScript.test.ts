import { beforeEach, describe, expect, it } from 'vitest'
import { THEME_STORAGE_KEY } from './theme'
import { indexDocument } from '../test/indexDocument'
import { mockSystemTheme } from '../test/matchMedia'

// Runs the exact script shipped in index.html, so it cannot drift from the
// React side (same storage key, same fallback).
function runInlineScript() {
  const source = indexDocument.querySelector('script:not([src]):not([type])')?.textContent
  if (!source) throw new Error('Inline theme script not found in index.html')
  new Function(source)()
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

describe('inline theme script', () => {
  it('uses the stored theme', () => {
    mockSystemTheme('dark')
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light')
    runInlineScript()
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('falls back to the system preference', () => {
    mockSystemTheme('light')
    runInlineScript()
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('defaults to dark and ignores invalid stored values', () => {
    mockSystemTheme('dark')
    window.localStorage.setItem(THEME_STORAGE_KEY, 'sepia')
    runInlineScript()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
