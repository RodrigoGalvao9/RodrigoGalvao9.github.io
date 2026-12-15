import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockIntersectionObserver } from '../test/intersectionObserver'
import { useActiveSection } from './useActiveSection'

const ids = ['about', 'stack', 'projects'] as const

beforeEach(() => {
  document.body.innerHTML = ids.map((id) => `<section id="${id}"></section>`).join('')
  window.history.replaceState(null, '', '/')
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useActiveSection', () => {
  it('starts without an active section', () => {
    mockIntersectionObserver()
    const { result } = renderHook(() => useActiveSection(ids))
    expect(result.current).toBeNull()
  })

  it('starts from the URL hash when it names a section', () => {
    mockIntersectionObserver()
    window.history.replaceState(null, '', '/#projects')
    const { result } = renderHook(() => useActiveSection(ids))
    expect(result.current).toBe('projects')
  })

  it('follows the section crossing the viewport band', () => {
    const observer = mockIntersectionObserver()
    const { result } = renderHook(() => useActiveSection(ids))

    act(() => observer.enter('about'))
    expect(result.current).toBe('about')

    act(() => observer.leave('about', -300))
    act(() => observer.enter('stack'))
    expect(result.current).toBe('stack')
  })

  it('clears the active section when scrolling back above the first one', () => {
    const observer = mockIntersectionObserver()
    const { result } = renderHook(() => useActiveSection(ids))

    act(() => observer.enter('about'))
    act(() => observer.leave('about', 200))

    expect(result.current).toBeNull()
  })

  it('does nothing when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    const { result } = renderHook(() => useActiveSection(ids))
    expect(result.current).toBeNull()
  })
})
