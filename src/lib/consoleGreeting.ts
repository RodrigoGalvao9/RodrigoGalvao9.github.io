import { profile } from '../content/profile'

const REPOSITORY = `${profile.links.github}/RodrigoGalvao9.github.io`

/** Lines printed once in the browser console for whoever opens the dev tools. */
export const consoleGreeting: readonly string[] = [
  '  ____   ____ ',
  ' |  _ \\ / ___|',
  ' | |_) | |  _ ',
  ' |  _ <| |_| |',
  ' |_| \\_\\\\____|',
  '',
  'Hello, curious one. This universe is still under construction.',
  `Source: ${REPOSITORY}`,
]

export function printConsoleGreeting(log: (message: string) => void = console.log): void {
  log(consoleGreeting.join('\n'))
}
