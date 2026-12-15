import indexHtml from '../../index.html?raw'
import { beforeEach, describe, expect, it } from 'vitest'
import { THEME_STORAGE_KEY } from './theme'
import { mockSystemTheme } from '../test/matchMedia'

// Runs the exact script shipped in index.html, so it cannot drift from the
// React side (same storage key, same fallback).
function runInlineScript() {
  const match = /<script>([\s\S]*?)<\/script>/.exec(indexHtml)
  if (!match?.[1]) throw new Error('Inline theme script not found in index.html')
  new Function(match[1])()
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
