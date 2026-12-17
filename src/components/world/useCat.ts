import { useCallback, useEffect, useRef, useState } from 'react'
import { world } from '../../content/world'
import type { CatPose, Localized } from '../../types/content'

const BUBBLE_MS = 2400

export interface Cat {
  pose: CatPose
  /** What the cat just said, or null once the bubble has faded. */
  said: Localized<string> | null
  pet: () => void
}

/** Each press moves the cat to its next step; the bubble clears by itself. */
export function useCat(): Cat {
  const [step, setStep] = useState(-1)
  const [said, setSaid] = useState<Localized<string> | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const pet = useCallback(() => {
    const next = (step + 1) % world.cat.steps.length
    const current = world.cat.steps[next]
    setStep(next)
    setSaid(current?.say ?? null)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSaid(null), BUBBLE_MS)
  }, [step])

  const pose: CatPose = step < 0 ? 'sit' : (world.cat.steps[step]?.pose ?? 'sit')
  return { pose, said, pet }
}
