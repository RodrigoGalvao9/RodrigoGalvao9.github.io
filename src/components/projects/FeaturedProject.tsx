import { useLang } from '../../i18n/useLang'
import type { Project } from '../../types/content'
import { ProjectLinks } from './ProjectLinks'
import { ProjectMedia } from './ProjectMedia'
import { ProjectTech } from './ProjectTech'

interface FeaturedProjectProps {
  project: Project
  /** The lead project is shown larger, with the media above the text. */
  lead?: boolean
}

export function FeaturedProject({ project, lead = false }: FeaturedProjectProps) {
  const { t } = useLang()
  const headingId = `project-${project.id}`

  return (
    <article
      aria-labelledby={headingId}
      className={
        lead
          ? 'flex flex-col gap-8 border-t border-line py-12 first:border-t-0 first:pt-0'
          : 'grid gap-8 border-t border-line py-12 md:grid-cols-[2fr_3fr] md:gap-12'
      }
    >
      <ProjectMedia image={project.image} wide={lead} />

      <div className="flex flex-col gap-6">
        <div>
          <h3
            id={headingId}
            className={
              lead
                ? 'font-display text-heading-2 font-semibold'
                : 'font-display text-heading-3 font-semibold'
            }
          >
            {project.name}
          </h3>
          {project.status ? (
            <p className="mt-1 font-mono text-caption text-accent">{t(project.status)}</p>
          ) : null}
        </div>

        <p className={lead ? 'max-w-[65ch] text-reading' : 'text-body'}>{t(project.summary)}</p>

        <ProjectTech items={project.tech} />

        <dl className={lead ? 'grid gap-5 md:grid-cols-2' : 'flex flex-col gap-3'}>
          {t(project.facets).map((facet) => (
            <div key={facet.label}>
              <dt className="font-medium">{facet.label}</dt>
              <dd className="mt-1 text-muted">{facet.text}</dd>
            </div>
          ))}
        </dl>

        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
