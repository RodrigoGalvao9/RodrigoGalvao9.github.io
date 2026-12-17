import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { FILLS } from './pixels'
import { FRUIT_LANDINGS, TREE_FRUIT, buildScene } from './scene'

const css = readFileSync(resolve(process.cwd(), 'src/styles/world.css'), 'utf8')

describe('scene', () => {
  const layers = buildScene()
  const all = layers.flatMap((l) => l.paths)

  it('paints something in every layer, with known fills and valid paths', () => {
    for (const layer of layers) expect(layer.paths.length).toBeGreaterThan(0)
    for (const [fill, d] of all) {
      expect(FILLS).toContain(fill)
      expect(d).toMatch(/^(M-?\d+ -?\d+h\d+v\d+h-\d+z)+$|^M/)
    }
  })

  it('stays within a reasonable size budget', () => {
    const bytes = all.reduce((n, [, d]) => n + d.length, 0)
    expect(bytes).toBeLessThan(60_000)
  })

  it('defines every fill for both themes and as a class', () => {
    const light = css.indexOf("[data-theme='light']")
    expect(light).toBeGreaterThan(0)
    for (const fill of FILLS) {
      const re = new RegExp(`--w-${fill}:`, 'g')
      expect(css.match(re)?.length ?? 0, fill).toBeGreaterThanOrEqual(2)
      expect(css).toContain(`.w-${fill} {`)
    }
  })

  it('paints one layer per hanging fruit, and every fruit has somewhere to land', () => {
    const ids = layers.map((layer) => layer.id)
    TREE_FRUIT.forEach((_, i) => expect(ids).toContain(`fruit-${i}`))
    expect(FRUIT_LANDINGS.length).toBeGreaterThanOrEqual(TREE_FRUIT.length)
  })
})

describe('the Morse LED', () => {
  const MORSE: Record<string, string> = { R: '.-.', G: '--.' }

  /** The timeline the word should produce, one entry per unit: on or off. */
  function expected(word: string): boolean[] {
    const units: boolean[] = []
    ;[...word].forEach((letter, index) => {
      ;[...(MORSE[letter] ?? '')].forEach((sign, position, signs) => {
        units.push(...Array<boolean>(sign === '.' ? 1 : 3).fill(true))
        if (position < signs.length - 1) units.push(false)
      })
      if (index < word.length - 1) units.push(false, false, false)
    })
    return [...units, ...Array<boolean>(7).fill(false)]
  }

  it('blinks RG, with the standard timing, in the stylesheet', () => {
    const block = /@keyframes w-morse \{([^}]*(?:\}[^}]*)*?)\n\}/.exec(css)?.[1] ?? ''
    const stops = [...block.matchAll(/([\d.]+)% \{ opacity: (\d); \}/g)].map((match) => ({
      at: Number(match[1]),
      on: match[2] === '1',
    }))
    const timeline = expected('RG')
    expect(timeline).toHaveLength(26)
    const sampled = timeline.map((_, unit) => {
      const t = ((unit + 0.5) / timeline.length) * 100
      return [...stops].reverse().find((stop) => stop.at <= t)?.on
    })
    expect(sampled).toEqual(timeline)
  })

  it('lasts as many seconds as there are units', () => {
    expect(css).toMatch(/animation: w-morse 9\.1s /)
    expect(26 * 0.35).toBeCloseTo(9.1)
  })
})
