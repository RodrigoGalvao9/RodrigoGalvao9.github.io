import { Container } from './components/layout/Container'
import { Section } from './components/layout/Section'
import { SiteHeader } from './components/layout/SiteHeader'
import { SkipLink } from './components/layout/SkipLink'
import { Hero } from './components/sections/Hero'
import { sectionIds } from './content/sections'
import { useLang } from './i18n/useLang'

// The section bodies are temporary stand-ins: each one is replaced by its real
// component in the next issues.
export default function App() {
  const { ui } = useLang()

  return (
    <>
      <SkipLink />
      <SiteHeader />

      <main id="content" tabIndex={-1} className="outline-none lg:pl-64">
        <Container>
          <Hero />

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
