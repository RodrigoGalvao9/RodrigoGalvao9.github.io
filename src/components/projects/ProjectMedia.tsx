import { useLang } from '../../i18n/useLang'
import type { ProjectImage } from '../../types/content'

/** The project screenshot, or a neutral frame while there is none yet. */
export function ProjectMedia({ image, wide = false }: { image?: ProjectImage; wide?: boolean }) {
  const { t, ui } = useLang()
  const frame = `${wide ? 'aspect-[2/1]' : 'aspect-[16/10]'} w-full overflow-hidden rounded-lg border border-line-strong`

  if (image) {
    return (
      <div className={frame}>
        <img
          src={image.src}
          alt={t(image.alt)}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </div>
    )
  }

  return (
    <div className={`${frame} flex items-center justify-center bg-surface`}>
      <p className="font-mono text-caption text-muted">{ui.projects.screenshotSoon}</p>
    </div>
  )
}
