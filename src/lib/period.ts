import type { Language, Period } from '../types/content'

const LOCALES: Record<Language, string> = { en: 'en', pt: 'pt-BR' }

/** 'YYYY-MM' becomes "Aug 2024" / "ago. de 2024"; a bare 'YYYY' stays as is. */
export function formatMoment(value: string, language: Language): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value)
  if (!match) return value
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1))
  return new Intl.DateTimeFormat(LOCALES[language], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

/** "Aug 2024 – present". `present` labels an open-ended period. */
export function formatPeriod(period: Period, language: Language, present: string): string {
  const end = period.end === null ? present : formatMoment(period.end, language)
  return `${formatMoment(period.start, language)} – ${end}`
}

/** Newest first; 'YYYY-MM' sorts after a bare 'YYYY' of the same year. */
export function byStartDescending<T extends { period: Period }>(a: T, b: T): number {
  return b.period.start.localeCompare(a.period.start)
}
