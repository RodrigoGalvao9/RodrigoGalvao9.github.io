import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { profile } from './content/profile'
import { SITE_URL, siteDescription, siteTitle } from './content/site'
import { indexDocument, metaContent } from './test/indexDocument'

const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8')
const meta = metaContent

describe('index.html metadata', () => {
  it('has the English title and description from the content data', () => {
    expect(indexDocument.title).toBe(siteTitle.en)
    expect(meta('name', 'description')).toBe(siteDescription.en)
  })

  it('has a canonical link and matching Open Graph and Twitter tags', () => {
    expect(indexDocument.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_URL)
    expect(meta('property', 'og:url')).toBe(SITE_URL)
    expect(meta('property', 'og:title')).toBe(siteTitle.en)
    expect(meta('property', 'og:description')).toBe(siteDescription.en)
    expect(meta('property', 'og:locale')).toBe('en_US')
    expect(meta('property', 'og:locale:alternate')).toBe('pt_BR')
    expect(meta('name', 'twitter:card')).toBe('summary_large_image')
    expect(meta('name', 'twitter:title')).toBe(siteTitle.en)
    expect(meta('name', 'twitter:description')).toBe(siteDescription.en)
  })

  it('points the share image and icons at files that exist', () => {
    const image = meta('property', 'og:image') ?? ''
    expect(image.startsWith(SITE_URL)).toBe(true)
    expect(meta('name', 'twitter:image')).toBe(image)
    for (const file of [image.replace(SITE_URL, ''), 'favicon.svg', 'apple-touch-icon.png']) {
      expect(existsSync(resolve(process.cwd(), 'public', file)), file).toBe(true)
    }
  })

  it('describes the person with structured data from the profile', () => {
    const json = indexDocument.querySelector('script[type="application/ld+json"]')?.textContent ?? ''
    const data = JSON.parse(json)
    expect(data['@type']).toBe('Person')
    expect(data.name).toBe(profile.name)
    expect(data.jobTitle).toBe(profile.title.en)
    expect(data.url).toBe(SITE_URL)
    expect(data.sameAs).toEqual([profile.links.github, profile.links.linkedin])
  })
})

describe('crawler files', () => {
  it('lists the site in the sitemap and the sitemap in robots.txt', () => {
    expect(read('public/sitemap.xml')).toContain(`<loc>${SITE_URL}</loc>`)
    expect(read('public/robots.txt')).toContain(`Sitemap: ${SITE_URL}sitemap.xml`)
  })
})
