import { vi } from 'vitest'

type Callback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void

interface FakeObserver {
  callback: Callback
  elements: Set<Element>
}

/** Replaces IntersectionObserver with one the test can drive by hand. */
export function mockIntersectionObserver() {
  const observers: FakeObserver[] = []

  class MockIntersectionObserver {
    private readonly state: FakeObserver
    constructor(callback: Callback) {
      this.state = { callback, elements: new Set() }
      observers.push(this.state)
    }
    observe(element: Element) {
      this.state.elements.add(element)
    }
    unobserve(element: Element) {
      this.state.elements.delete(element)
    }
    disconnect() {
      this.state.elements.clear()
    }
    takeRecords() {
      return []
    }
  }
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)

  function notify(id: string, isIntersecting: boolean, top = 0) {
    for (const observer of observers) {
      const target = [...observer.elements].find((element) => element.id === id)
      if (!target) continue
      const entry = {
        target,
        isIntersecting,
        boundingClientRect: { top },
      } as unknown as IntersectionObserverEntry
      observer.callback([entry], observer as unknown as IntersectionObserver)
    }
  }

  return {
    enter: (id: string) => notify(id, true),
    /** `top > 0` means the section ended up below the viewport band. */
    leave: (id: string, top = 0) => notify(id, false, top),
  }
}
