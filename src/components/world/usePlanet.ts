import { world } from '../../content/world'
import type { Localized } from '../../types/content'
import { useCycle } from './useCycle'

export interface Planet {
  /** True once the first press has launched the satellite. */
  orbiting: boolean
  /** The line just said, or null once the bubble has faded. */
  said: Localized<string> | null
  launch: () => void
}

/** The first press launches a satellite; every press says the next line. */
export function usePlanet(): Planet {
  const { presses, said, next } = useCycle(world.planet.facts)
  return { orbiting: presses > 0, said, launch: next }
}
