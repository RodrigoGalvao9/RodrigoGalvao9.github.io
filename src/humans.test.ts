import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { profile } from './content/profile'
import { SITE_URL } from './content/site'

const humans = readFileSync(resolve(process.cwd(), 'public/humans.txt'), 'utf8')

describe('humans.txt', () => {
  it('has the three standard sections', () => {
    for (const section of ['/* TEAM */', '/* THANKS */', '/* SITE */']) expect(humans).toContain(section)
  })

  it('points to the same site and profile as the page', () => {
    expect(humans).toContain(SITE_URL)
    expect(humans).toContain(profile.links.github)
    expect(humans).toContain(profile.links.linkedin)
  })

  it('does not publish the e-mail address', () => {
    expect(humans).not.toContain('@')
  })
})
