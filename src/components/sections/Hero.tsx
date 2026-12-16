import { profile } from '../../content/profile'
import { useLang } from '../../i18n/useLang'
import { WorldScene } from '../world/WorldScene'
import { Button } from '../ui/Button'

const linkClass =
  'inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'

export function Hero() {
  const { t, ui } = useLang()

  return (
    <section id="top" className="flex flex-col gap-10 py-16 lg:py-20">
      <div>
        <h1 className="font-display text-display font-medium after:content-['.']">
          {profile.name}
        </h1>
        <p className="mt-3 font-display text-heading-3 font-medium italic text-muted">
          {t(profile.hero.tagline)}
        </p>
        <p className="mt-2 text-caption text-muted">{t(profile.title)}</p>
      </div>

      <WorldScene />

      <div className="flex flex-col gap-8">
        <p className="max-w-[40ch] font-display text-heading-3 font-medium italic">
          {t(profile.hero.quote)}
        </p>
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
    </section>
  )
}
