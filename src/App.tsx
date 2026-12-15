import { Container } from './components/layout/Container'
import { Section } from './components/layout/Section'
import { SiteHeader } from './components/layout/SiteHeader'
import { SkipLink } from './components/layout/SkipLink'
import { Button } from './components/ui/Button'
import { profile } from './content/profile'
import { sectionIds } from './content/sections'
import { useLang } from './i18n/useLang'

// The hero and the section bodies are temporary stand-ins: each one is
// replaced by its real component in the next issues.
export default function App() {
  const { t, ui } = useLang()

  return (
    <>
      <SkipLink />
      <SiteHeader />

      <main id="content" tabIndex={-1} className="outline-none lg:pl-64">
        <Container>
          <section id="top" className="flex min-h-[70vh] flex-col justify-center gap-8 py-20">
            <div>
              <h1 className="text-display font-semibold">{profile.name}</h1>
              <p className="mt-4 text-lead text-muted">{profile.title}</p>
            </div>
            <p className="max-w-[65ch] font-serif text-reading">{t(profile.hero.summary)}</p>
            <div>
              <Button href="#projects">{ui.cta.viewProjects}</Button>
            </div>
          </section>

          {sectionIds.map((id) => (
            <Section key={id} id={id} title={ui.nav[id]}>
              <p className="min-h-48 text-muted">Content for this section arrives in a later issue.</p>
            </Section>
          ))}
        </Container>
      </main>
    </>
  )
}
