export type Language = 'pt' | 'en'

export const LANGUAGES: readonly Language[] = ['pt', 'en']

/**
 * A value that exists in every supported language. Content files use it so a
 * missing translation is a compile-time error, not a blank spot on the page.
 */
export type Localized<T> = Record<Language, T>
