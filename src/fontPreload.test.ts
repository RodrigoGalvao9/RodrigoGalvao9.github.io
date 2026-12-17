import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { indexDocument } from './test/indexDocument'

const preloads = [...indexDocument.querySelectorAll('link[rel="preload"]')]
const fonts = preloads.filter((link) => link.getAttribute('as') === 'font')

describe('font preloads', () => {
  it('preloads the above-the-fold fonts', () => {
    expect(fonts.length).toBeGreaterThanOrEqual(2)
  })

  it.each(fonts.map((link) => link.getAttribute('href') ?? ''))(
    'points at a font file that exists: %s',
    (href) => {
      expect(existsSync(resolve(process.cwd(), href.replace(/^\//, '')))).toBe(true)
    },
  )

  it('declares crossorigin, which font preloads require', () => {
    for (const link of preloads) expect(link.hasAttribute('crossorigin')).toBe(true)
  })
})
