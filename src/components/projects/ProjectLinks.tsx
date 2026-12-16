import { useLang } from '../../i18n/useLang'
import type { Project } from '../../types/content'

const linkClass =
  'inline-flex min-h-11 min-w-11 items-center underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'

export function ProjectLinks({ project }: { project: Project }) {
  const { ui } = useLang()

  return (
    <ul aria-label={ui.projects.links} className="flex flex-wrap gap-x-6">
      {project.repositories.map((repository) => (
        <li key={repository.url}>
          <a href={repository.url} className={linkClass}>
            {repository.label}
            <span className="sr-only">, {project.name}</span>
          </a>
        </li>
      ))}
      {project.demo ? (
        <li>
          <a href={project.demo} className={linkClass}>
            {ui.projects.demo}
            <span className="sr-only">, {project.name}</span>
          </a>
        </li>
      ) : null}
    </ul>
  )
}
