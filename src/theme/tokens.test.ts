import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrastRatio } from '../test/contrast'

// Vitest runs from the project root.
const tokensCss = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8')

type Tokens = Record<string, string>

function parseBlock(css: string, selector: RegExp): Tokens {
  const block = selector.exec(css)?.[1]
  if (!block) throw new Error(`Block not found for ${selector}`)
  const tokens: Tokens = {}
  for (const [, name, value] of block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[name!] = value!
  }
  return tokens
}

const dark = parseBlock(tokensCss, /:root\s*\{([^}]*)\}/)
const light = { ...dark, ...parseBlock(tokensCss, /:root\[data-theme='light'\]\s*\{([^}]*)\}/) }
const lightOnly = parseBlock(tokensCss, /:root\[data-theme='light'\]\s*\{([^}]*)\}/)

const themes = { dark, light }

// [foreground, background, minimum ratio, what it covers]
const pairs: [string, string, number, string][] = [
  ['fg', 'bg', 4.5, 'body text'],
  ['fg', 'surface', 4.5, 'text on surfaces'],
  ['muted', 'bg', 4.5, 'secondary text'],
  ['muted', 'surface', 4.5, 'secondary text on surfaces'],
  ['accent', 'bg', 4.5, 'links and accent text'],
  ['accent', 'surface', 4.5, 'accent text on surfaces'],
  ['on-accent', 'accent', 4.5, 'text on accent buttons'],
  ['line-strong', 'bg', 3, 'component borders (WCAG 1.4.11)'],
  ['line-strong', 'surface', 3, 'component borders on surfaces'],
]

describe('design tokens', () => {
  it('defines the same tokens in both themes', () => {
    expect(Object.keys(lightOnly).sort()).toEqual(Object.keys(dark).sort())
  })

  for (const [name, tokens] of Object.entries(themes)) {
    describe(`${name} theme contrast (WCAG AA)`, () => {
      for (const [fg, bg, min, what] of pairs) {
        it(`${fg} on ${bg} >= ${min}:1 (${what})`, () => {
          expect(contrastRatio(tokens[fg]!, tokens[bg]!)).toBeGreaterThanOrEqual(min)
        })
      }
    })
  }
})
