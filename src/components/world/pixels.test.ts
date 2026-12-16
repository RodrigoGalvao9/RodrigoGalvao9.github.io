import { describe, expect, it } from 'vitest'
import { Canvas } from './pixels'

describe('Canvas', () => {
  it('merges adjacent pixels of one fill into a single run', () => {
    const c = new Canvas()
    c.rect(2, 2, 4, 1, 'wall')
    const d = c.paths().find(([fill]) => fill === 'wall')?.[1] ?? ''
    expect(d.match(/M/g)).toHaveLength(1)
  })

  it('ignores pixels outside the canvas', () => {
    const c = new Canvas()
    c.set(-1, -1, 'wall')
    expect(c.paths().find(([fill]) => fill === 'wall')).toBeUndefined()
  })
})
