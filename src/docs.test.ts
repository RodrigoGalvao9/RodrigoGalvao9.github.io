import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = process.cwd()
const read = (file: string) => readFileSync(resolve(root, file), 'utf8')
const docs = ['README.md', 'docs/content.md', 'docs/design.md', 'docs/deployment.md']

describe('documentation', () => {
  it('documents every npm script in the README', () => {
    const scripts = Object.keys(JSON.parse(read('package.json')).scripts)
    const readme = read('README.md')
    for (const script of scripts) {
      const command = script === 'test' ? 'npm test' : `npm run ${script}`
      expect(readme, script).toContain(command)
    }
  })

  it.each(docs)('has no broken relative links in %s', (doc) => {
    const links = [...read(doc).matchAll(/\]\((?!https?:|#|mailto:)([^)\s#]+)/g)].map((m) => m[1] ?? '')
    for (const link of links) {
      expect(existsSync(resolve(root, dirname(doc), link)), `${doc} -> ${link}`).toBe(true)
    }
  })

  it('mentions every workflow file in the deployment guide', () => {
    const guide = read('docs/deployment.md')
    for (const workflow of ['ci', 'deploy', 'codeql', 'dependency-review', 'labeler']) {
      expect(guide, workflow).toContain(`${workflow}.yml`)
    }
  })
})
