import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const START_DELAY_MS = 700
const STEP_INTERVAL_MS = 650

/**
 * Drives the scene: how many entries are resolved so far. Plays once after the
 * first render. With reduced motion it starts (and stays) fully resolved.
 */
export function useReconciliationStep(total: number): number {
  const reducedMotion = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const timers = Array.from({ length: total }, (_, index) =>
      window.setTimeout(
        () => setStep((current) => Math.max(current, index + 1)),
        START_DELAY_MS + index * STEP_INTERVAL_MS,
      ),
    )
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [reducedMotion, total])

  return reducedMotion ? total : step
}
