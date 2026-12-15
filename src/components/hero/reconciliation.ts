import type { Language } from '../../types/content'

/**
 * Illustrative entries for the hero scene. They are not real data: the scene is
 * decorative. Amounts are in cents so the arithmetic stays exact.
 * Entry 3 starts with a divergence (118.40 recorded, 118.04 received) that gets
 * corrected, which is what takes the difference to zero.
 */
export interface ReconciliationEntry {
  ref: string
  recorded: number
  received: number
}

export const entries: readonly ReconciliationEntry[] = [
  { ref: '#4102', recorded: 25000, received: 25000 },
  { ref: '#4103', recorded: 8990, received: 8990 },
  { ref: '#4104', recorded: 11840, received: 11804 },
  { ref: '#4105', recorded: 4200, received: 4200 },
]

/** An entry is resolved once the animation has moved past its index. */
export function isResolved(index: number, step: number): boolean {
  return step > index
}

/** Amount shown in the "received" column: corrected once the entry is resolved. */
export function receivedAmount(entry: ReconciliationEntry, resolved: boolean): number {
  return resolved ? entry.recorded : entry.received
}

/** Total gap between the two columns, in cents, for the entries still open. */
export function difference(list: readonly ReconciliationEntry[], step: number): number {
  return list.reduce(
    (total, entry, index) =>
      isResolved(index, step) ? total : total + Math.abs(entry.recorded - entry.received),
    0,
  )
}

const LOCALES: Record<Language, string> = { pt: 'pt-BR', en: 'en-US' }

export function formatAmount(cents: number, language: Language): string {
  return new Intl.NumberFormat(LOCALES[language], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100)
}
