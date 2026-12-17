import { useCallback, useState } from 'react'
import type { Localized } from '../../types/content'
import { useBubble } from './useBubble'

export interface Cycle {
  /** How many times it has been pressed. */
  presses: number
  /** The line just said, or null once the bubble has faded. */
  said: Localized<string> | null
  next: () => void
}

/** Says the next line of a list on every press, starting over after the last. */
export function useCycle(lines: readonly Localized<string>[]): Cycle {
  const [presses, setPresses] = useState(0)
  const { said, say } = useBubble()

  const next = useCallback(() => {
    const line = lines[presses % lines.length]
    if (line) say(line)
    setPresses(presses + 1)
  }, [lines, presses, say])

  return { presses, said, next }
}
