import { profile } from '../../content/profile'
import { useLang } from '../../i18n/useLang'
import { ReconciliationScene } from '../hero/ReconciliationScene'
import { Button } from '../ui/Button'

const linkClass =
  'inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'

export function Hero() {
  const { t, ui } = useLang()

  return (
    <section id="top" className="flex min-h-[85vh] flex-col justify-center gap-12 py-20">
      <div>
        <h1 className="font-display text-display font-medium">{profile.name}</h1>
        <p className="mt-4 text-lead text-muted">{profile.title}</p>
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-[1fr_20rem]">
        <div className="flex flex-col gap-8">
          <p className="max-w-[65ch] text-reading">{t(profile.hero.summary)}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button href="#projects">{ui.cta.viewProjects}</Button>
            <a href={profile.links.github} className={linkClass}>
              GitHub
            </a>
            <a href={profile.links.linkedin} className={linkClass}>
              LinkedIn
            </a>
            <a href="#contact" className={linkClass}>
              {ui.nav.contact}
            </a>
          </div>
        </div>

        <ReconciliationScene />
      </div>
    </section>
  )
}
