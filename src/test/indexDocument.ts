import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * index.html parsed as a real document, so tests read tags and scripts through
 * the DOM instead of matching the markup with regular expressions.
 */
export const indexDocument = new DOMParser().parseFromString(
  readFileSync(resolve(process.cwd(), 'index.html'), 'utf8'),
  'text/html',
)

export function metaContent(attribute: 'name' | 'property', key: string): string | undefined {
  return (
    indexDocument.querySelector(`meta[${attribute}="${key}"]`)?.getAttribute('content') ?? undefined
  )
}
