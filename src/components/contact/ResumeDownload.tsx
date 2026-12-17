import { resumeDownloadName, resumeFiles } from '../../content/resume'
import { useLang } from '../../i18n/useLang'
import { pickResume, type ResumeFile } from '../../lib/resume'
import { Button } from '../ui/Button'

export function ResumeDownload({ files = resumeFiles }: { files?: readonly ResumeFile[] }) {
  const { ui, language } = useLang()
  const choice = pickResume(files, language)

  if (!choice) return null

  const { file, fallback } = choice
  const format = file.format.toUpperCase()

  return (
    <div className="mt-12 border-t border-line pt-8">
      <h3 className="font-display text-heading-3 font-semibold">{ui.resume.title}</h3>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button
          variant="secondary"
          href={file.url}
          download={`${resumeDownloadName[file.language]}.${file.format}`}
        >
          {ui.resume.download} ({format})
        </Button>
        {fallback ? (
          <p className="text-muted">
            {file.language === 'en' ? ui.resume.onlyEnglish : ui.resume.onlyPortuguese}
          </p>
        ) : null}
      </div>
    </div>
  )
}
