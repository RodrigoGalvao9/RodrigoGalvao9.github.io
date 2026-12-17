import { describe, expect, it, vi } from 'vitest'
import { consoleGreeting, printConsoleGreeting } from './consoleGreeting'

describe('console greeting', () => {
  it('prints once, as a single message, with the repository link', () => {
    const log = vi.fn()
    printConsoleGreeting(log)
    expect(log).toHaveBeenCalledTimes(1)
    expect(log.mock.calls[0]?.[0]).toContain('https://github.com/RodrigoGalvao9/RodrigoGalvao9.github.io')
  })

  it('keeps the ASCII art narrow enough for a small console', () => {
    for (const line of consoleGreeting.slice(0, 5)) expect(line.length).toBeLessThanOrEqual(20)
  })

  it('does not publish the e-mail address', () => {
    expect(consoleGreeting.join('\n')).not.toContain('@')
  })
})
