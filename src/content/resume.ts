import { parseResumeFiles } from '../lib/resume'
import type { Localized } from '../types/content'

/**
 * Résumés are picked up from src/assets/resume/ at build time: drop in
 * resume.en.pdf and resume.pt.pdf (or .docx) and they appear on the site.
 * See the README in that folder.
 */
export const resumeFiles = parseResumeFiles(
  import.meta.glob('../assets/resume/resume.{en,pt}.{pdf,docx}', {
    query: '?url',
    import: 'default',
    eager: true,
  }) as Record<string, string>,
)

/** Name of the downloaded file, without the extension. */
export const resumeDownloadName: Localized<string> = {
  en: 'Rodrigo_Galvao_Resume_EN',
  pt: 'Rodrigo_Galvao_Curriculo_PT',
}
