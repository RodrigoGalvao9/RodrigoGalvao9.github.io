import { projects } from '../../content/projects'
import { useLang } from '../../i18n/useLang'
import { FeaturedProject } from '../projects/FeaturedProject'
import { OtherProject } from '../projects/OtherProject'
import { Section } from '../layout/Section'

const featured = projects.filter((project) => project.featured)
const others = projects.filter((project) => !project.featured)

export function Projects() {
  const { ui } = useLang()

  return (
    <Section id="projects" title={ui.nav.projects}>
      <div>
        {featured.map((project, index) => (
          <FeaturedProject key={project.id} project={project} lead={index === 0} />
        ))}
      </div>

      {others.length > 0 ? (
        <div className="mt-8">
          <h3 className="font-display text-heading-3 font-semibold">{ui.projects.others}</h3>
          <div className="mt-4 border-b border-line">
            {others.map((project) => (
              <OtherProject key={project.id} project={project} />
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  )
}
