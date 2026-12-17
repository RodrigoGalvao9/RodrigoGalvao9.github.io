import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrastRatio } from './test/contrast'

const html = readFileSync(resolve(process.cwd(), 'public/404.html'), 'utf8')
const page = new DOMParser().parseFromString(html, 'text/html')
const css = page.querySelector('style')?.textContent ?? ''
const tokensCss = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8')

function tokens(source: string, selector: RegExp): Record<string, string> {
  const block = selector.exec(source)?.[1] ?? ''
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((m) => [m[1]!, m[2]!.toLowerCase()]),
  )
}

const dark = /:root\s*\{([^}]*)\}/
const light = /:root\[data-theme='light'\]\s*\{([^}]*)\}/

describe('404 page', () => {
  it('is kept out of search results and has a title', () => {
    expect(page.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex')
    expect(page.title).toContain('404')
  })

  it('links back to the home page with an absolute address', () => {
    expect(page.querySelector('main a')?.getAttribute('href')).toBe('/')
  })

  it('has the same text in both languages', () => {
    for (const element of page.querySelectorAll('h1, p, main a')) {
      const texts = [...element.querySelectorAll('[lang]')].map((e) => [e.getAttribute('lang'), e.textContent?.trim()])
      expect(texts.map(([lang]) => lang).sort(), element.tagName).toEqual(['en', 'pt'])
      for (const [, text] of texts) expect(text, element.tagName).toBeTruthy()
    }
  })

  it('does not load other files, because it is served at any depth', () => {
    expect(page.querySelectorAll('script[src], link[rel="stylesheet"], img').length).toBe(0)
  })

  it.each([
    ['dark', dark],
    ['light', light],
  ])('uses the same %s colors as the site', (_name, selector) => {
    const own = tokens(css, selector)
    const site = tokens(tokensCss, selector)
    expect(Object.keys(own).length).toBeGreaterThan(0)
    for (const [name, value] of Object.entries(own)) expect(site[name], name).toBe(value)
  })

  it.each([
    ['dark', dark],
    ['light', light],
  ])('keeps the text and the button readable in the %s theme', (name, selector) => {
    const base = tokens(css, dark)
    const own = { ...base, ...tokens(css, selector) }
    expect(contrastRatio(own.fg!, own.bg!), `${name} text`).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(own.muted!, own.bg!), `${name} muted`).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(own['on-accent']!, own.accent!), `${name} button`).toBeGreaterThanOrEqual(4.5)
  })
})
