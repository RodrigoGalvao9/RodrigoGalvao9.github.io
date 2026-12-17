import { useCallback, useEffect, useRef, useState } from 'react'
import type { Localized } from '../../types/content'

const BUBBLE_MS = 2400

/** A line of speech that clears itself after a moment. */
export function useBubble() {
  const [said, setSaid] = useState<Localized<string> | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const say = useCallback((line: Localized<string>) => {
    setSaid(line)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSaid(null), BUBBLE_MS)
  }, [])

  return { said, say }
}
