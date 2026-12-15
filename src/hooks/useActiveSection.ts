import { useEffect, useState } from 'react'

function idFromHash(ids: readonly string[]): string | null {
  const hash = window.location.hash.slice(1)
  return ids.includes(hash) ? hash : null
}

/**
 * Returns the id of the section crossing a thin band around the middle of the
 * viewport, or null while the hero (above the first section) is in view.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(() => idFromHash(ids))

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          } else if (entry.target.id === ids[0] && entry.boundingClientRect.top > 0) {
            // Scrolled back above the first section: the hero is in view.
            setActive(null)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [ids])

  return active
}
