import { useEffect, type RefObject } from 'react'

/** Largest shift, in scene pixels, applied to the far layer. */
const RANGE = 3

function motionAllowed() {
  if (typeof window.matchMedia !== 'function') return false
  return (
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
    window.matchMedia('(pointer: fine)').matches
  )
}

/**
 * Writes --px and --py (whole numbers in -RANGE..RANGE) on the element while
 * a mouse moves over it, so CSS can shift far layers. Does nothing for touch
 * or reduced motion. One requestAnimationFrame per burst of pointer events.
 */
export function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current
    if (!element) return

    let frame = 0
    let x = 0
    let y = 0

    const apply = () => {
      frame = 0
      element.style.setProperty('--px', String(x))
      element.style.setProperty('--py', String(y))
    }
    const schedule = (nextX: number, nextY: number) => {
      x = nextX
      y = nextY
      if (!frame) frame = requestAnimationFrame(apply)
    }

    const onMove = (event: PointerEvent) => {
      if (!motionAllowed()) return
      const box = element.getBoundingClientRect()
      if (box.width === 0 || box.height === 0) return
      const dx = (event.clientX - box.left) / box.width - 0.5
      const dy = (event.clientY - box.top) / box.height - 0.5
      // Opposite to the pointer, so the stars feel further away.
      schedule(Math.round(-dx * 2 * RANGE), Math.round(-dy * 2 * RANGE))
    }
    const onLeave = () => schedule(0, 0)

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)
    return () => {
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref])
}
