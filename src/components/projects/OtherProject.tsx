import { useLang } from '../../i18n/useLang'
import type { Project } from '../../types/content'
import { ProjectLinks } from './ProjectLinks'
import { ProjectTech } from './ProjectTech'

export function OtherProject({ project }: { project: Project }) {
  const { t } = useLang()
  const headingId = `project-${project.id}`

  return (
    <article aria-labelledby={headingId} className="flex flex-col gap-4 border-t border-line py-8">
      <h4 id={headingId} className="font-display text-heading-3 font-semibold">
        {project.name}
      </h4>
      <p className="max-w-[65ch]">{t(project.summary)}</p>
      <ProjectTech items={project.tech} />
      <ProjectLinks project={project} />
    </article>
  )
}
