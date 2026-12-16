import { fireEvent, render } from '@testing-library/react'
import { useRef } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useParallax } from './useParallax'

function mockMedia(reduced: boolean, fine: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('no-preference') ? !reduced : query.includes('pointer: fine') ? fine : false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
}

function Stage() {
  const ref = useRef<HTMLDivElement>(null)
  useParallax(ref)
  return <div ref={ref} data-testid="stage" />
}

function setup() {
  const view = render(<Stage />)
  const stage = view.getByTestId('stage')
  stage.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0 }) as DOMRect
  return stage
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] })
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useParallax', () => {
  it('shifts opposite to the pointer, in whole pixels, and resets on leave', () => {
    mockMedia(false, true)
    const stage = setup()
    fireEvent.pointerMove(stage, { clientX: 200, clientY: 50 })
    vi.advanceTimersToNextFrame()
    expect(stage.style.getPropertyValue('--px')).toBe('-3')
    expect(stage.style.getPropertyValue('--py')).toBe('0')

    fireEvent.pointerLeave(stage)
    vi.advanceTimersToNextFrame()
    expect(stage.style.getPropertyValue('--px')).toBe('0')
  })

  it('does nothing with reduced motion', () => {
    mockMedia(true, true)
    const stage = setup()
    fireEvent.pointerMove(stage, { clientX: 200, clientY: 50 })
    vi.advanceTimersToNextFrame()
    expect(stage.style.getPropertyValue('--px')).toBe('')
  })

  it('does nothing without a fine pointer', () => {
    mockMedia(false, false)
    const stage = setup()
    fireEvent.pointerMove(stage, { clientX: 200, clientY: 50 })
    vi.advanceTimersToNextFrame()
    expect(stage.style.getPropertyValue('--px')).toBe('')
  })
})
