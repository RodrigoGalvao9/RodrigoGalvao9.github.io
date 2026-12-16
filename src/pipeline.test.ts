import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (file: string) => readFileSync(resolve(process.cwd(), '.github', file), 'utf8')

describe('GitHub pipelines', () => {
  it('runs the checks on every pull request to main', () => {
    const ci = read('workflows/ci.yml')
    expect(ci).toMatch(/pull_request:\s*\n\s*branches: \[main\]/)
    for (const step of ['npm run lint', 'npm run typecheck', 'npm test', 'npm run build']) {
      expect(ci).toContain(`run: ${step}`)
    }
    expect(ci).toContain('npm audit --omit=dev')
  })

  it('only deploys from main, never from a pull request', () => {
    const deploy = read('workflows/deploy.yml')
    expect(deploy).toMatch(/push:\s*\n\s*branches: \[main\]/)
    expect(deploy).not.toContain('pull_request')
  })

  it('scans the code and the workflows with CodeQL, and reviews new dependencies', () => {
    const codeql = read('workflows/codeql.yml')
    expect(codeql).toContain('javascript-typescript')
    expect(codeql).toContain('actions')
    expect(codeql).toContain('schedule:')
    expect(read('workflows/dependency-review.yml')).toContain('actions/dependency-review-action')
  })

  it('keeps npm packages and workflow actions up to date with Dependabot', () => {
    const dependabot = read('dependabot.yml')
    expect(dependabot).toContain('package-ecosystem: npm')
    expect(dependabot).toContain('package-ecosystem: github-actions')
  })

  it('gives every workflow explicit, minimal permissions', () => {
    for (const name of ['ci', 'codeql', 'deploy', 'dependency-review', 'labeler']) {
      expect(read(`workflows/${name}.yml`), name).toMatch(/^permissions:/m)
    }
  })
})
