import { useCallback, useState } from 'react'
import { world } from '../../content/world'
import type { Localized } from '../../types/content'
import { FRUIT_LANDINGS, TREE_FRUIT } from './scene'
import { useBubble } from './useBubble'

const MAX_ON_GROUND = 8

export interface FallenFruit {
  id: number
  /** Where it came to rest. */
  x: number
  y: number
  /** How far it fell and how far it drifted sideways, in scene pixels. */
  drop: number
  drift: number
}

export interface Tree {
  /** How many fruits still hang on the tree. */
  hanging: number
  fallen: FallenFruit[]
  said: Localized<string> | null
  shake: () => void
}

/**
 * Each shake drops one fruit. Once the tree is bare the next shake grows the
 * fruit back and clears the ground, and the cycle starts again.
 */
export function useTree(): Tree {
  const [hanging, setHanging] = useState(TREE_FRUIT.length)
  const [fallen, setFallen] = useState<FallenFruit[]>([])
  const [total, setTotal] = useState(0)
  const { said, say } = useBubble()

  const shake = useCallback(() => {
    if (hanging === 0) {
      setHanging(TREE_FRUIT.length)
      setFallen([])
      say(world.tree.again)
      return
    }
    const index = TREE_FRUIT.length - hanging
    const from = TREE_FRUIT[index]
    const to = FRUIT_LANDINGS[total % FRUIT_LANDINGS.length]
    if (!from || !to) return

    const next: FallenFruit = {
      id: total,
      x: to[0],
      y: to[1],
      drop: to[1] - from[1],
      drift: from[0] - to[0],
    }
    const onGround = [...fallen, next].slice(-MAX_ON_GROUND)
    setHanging(hanging - 1)
    setTotal(total + 1)
    setFallen(onGround)

    if (index === 0) say(world.tree.first)
    else {
      const count = String(Math.min(index + 1, onGround.length))
      say({
        en: world.tree.count.en.replace('{n}', count),
        pt: world.tree.count.pt.replace('{n}', count),
      })
    }
  }, [hanging, fallen, total, say])

  return { hanging, fallen, said, shake }
}
