import { useCallback, useState } from 'react'
import { world } from '../../content/world'
import type { CatPose, Localized } from '../../types/content'
import { useBubble } from './useBubble'

export interface Cat {
  pose: CatPose
  /** What the cat just said, or null once the bubble has faded. */
  said: Localized<string> | null
  pet: () => void
}

/** Each press moves the cat to its next step. */
export function useCat(): Cat {
  const [step, setStep] = useState(-1)
  const { said, say } = useBubble()

  const pet = useCallback(() => {
    const next = (step + 1) % world.cat.steps.length
    setStep(next)
    const current = world.cat.steps[next]
    if (current) say(current.say)
  }, [step, say])

  const pose: CatPose = step < 0 ? 'sit' : (world.cat.steps[step]?.pose ?? 'sit')
  return { pose, said, pet }
}
