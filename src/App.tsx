import { Container } from './components/layout/Container'
import { SiteHeader } from './components/layout/SiteHeader'
import { SkipLink } from './components/layout/SkipLink'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Stack } from './components/sections/Stack'

export default function App() {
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
          <Experience />
          <Contact />
        </Container>
      </main>
    </>
  )
}
