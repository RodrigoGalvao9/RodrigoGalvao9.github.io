import { Container } from './components/layout/Container'
import { Section } from './components/layout/Section'
import { SiteHeader } from './components/layout/SiteHeader'
import { SkipLink } from './components/layout/SkipLink'
import { About } from './components/sections/About'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Stack } from './components/sections/Stack'
import { sectionIds } from './content/sections'
import { useLang } from './i18n/useLang'

// Sections without a component yet render a stand-in; each one is replaced by
// its real component in the next issues.
const pending = sectionIds.filter((id) => id !== 'about' && id !== 'stack' && id !== 'projects')

export default function App() {
  const { ui } = useLang()

  return (
    <>
      <SkipLink />
      <SiteHeader />

      <main id="content" tabIndex={-1} className="outline-none lg:pl-64">
        <Container>
          <Hero />

          <About />
          <Stack />
          <Projects />

          {pending.map((id) => (
            <Section key={id} id={id} title={ui.nav[id]}>
              <p className="min-h-48 text-muted">Content for this section arrives in a later issue.</p>
            </Section>
          ))}
        </Container>
      </main>
    </>
  )
}
