import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')

describe('font preloads', () => {
  const hrefs = [...html.matchAll(/<link rel="preload" href="([^"]+)" as="font"/g)].map(
    (match) => match[1] ?? '',
  )

  it('preloads the above-the-fold fonts', () => {
    expect(hrefs.length).toBeGreaterThanOrEqual(2)
  })

  it.each(hrefs)('points at a font file that exists: %s', (href) => {
    expect(existsSync(resolve(process.cwd(), href.replace(/^\//, '')))).toBe(true)
  })

  it('declares crossorigin, which font preloads require', () => {
    const tags = html.match(/<link rel="preload"[^>]*>/g) ?? []
    for (const tag of tags) expect(tag).toContain('crossorigin')
  })
})
