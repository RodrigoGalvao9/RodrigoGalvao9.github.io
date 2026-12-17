import { useCallback, useState } from 'react'
import { world } from '../../content/world'
import type { Localized } from '../../types/content'
import { useBubble } from './useBubble'

export interface Planet {
  /** True once the first press has launched the satellite. */
  orbiting: boolean
  /** The line just said, or null once the bubble has faded. */
  said: Localized<string> | null
  launch: () => void
}

/** The first press launches a satellite; every press says the next line. */
export function usePlanet(): Planet {
  const [presses, setPresses] = useState(0)
  const { said, say } = useBubble()

  const launch = useCallback(() => {
    const fact = world.planet.facts[presses % world.planet.facts.length]
    if (fact) say(fact)
    setPresses(presses + 1)
  }, [presses, say])

  return { orbiting: presses > 0, said, launch }
}
