import type { Language } from '../types/content'

export type ResumeFormat = 'pdf' | 'docx'

export interface ResumeFile {
  language: Language
  format: ResumeFormat
  url: string
}

export interface ResumeChoice {
  file: ResumeFile
  /** True when the file is in the other language because this one is missing. */
  fallback: boolean
}

const NAME = /resume\.(en|pt)\.(pdf|docx)$/

/** Turns a map of `path -> url` (from import.meta.glob) into typed files. */
export function parseResumeFiles(modules: Record<string, string>): ResumeFile[] {
  const files: ResumeFile[] = []
  for (const [path, url] of Object.entries(modules)) {
    const match = NAME.exec(path)
    if (match) {
      files.push({ language: match[1] as Language, format: match[2] as ResumeFormat, url })
    }
  }
  return files
}

const OTHER: Record<Language, Language> = { en: 'pt', pt: 'en' }

function inLanguage(files: readonly ResumeFile[], language: Language): ResumeFile | undefined {
  // A PDF is preferred over a Word file when both exist.
  return (
    files.find((file) => file.language === language && file.format === 'pdf') ??
    files.find((file) => file.language === language)
  )
}

/** The résumé for the site language, or the other language's as a fallback. */
export function pickResume(files: readonly ResumeFile[], language: Language): ResumeChoice | null {
  const own = inLanguage(files, language)
  if (own) return { file: own, fallback: false }
  const other = inLanguage(files, OTHER[language])
  return other ? { file: other, fallback: true } : null
}
