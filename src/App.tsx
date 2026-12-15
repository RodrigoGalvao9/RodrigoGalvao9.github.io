import { LanguageToggle } from './components/ui/LanguageToggle'
import { ThemeToggle } from './components/ui/ThemeToggle'
import { useLang } from './i18n/useLang'

// Temporary page that exercises the design tokens. It is replaced by the real
// layout and sections in the next issues.
export default function App() {
  const { ui } = useLang()

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-12 px-6 py-10 md:px-12">
      <header className="flex items-center justify-end gap-3">
        <LanguageToggle />
        <ThemeToggle />
      </header>

      <main className="flex flex-col gap-8">
        <div>
          <h1 className="text-display font-semibold">Rodrigo Galvão</h1>
          <p className="mt-4 text-lead text-muted">Software Engineer / AI Engineer</p>
        </div>

        <p className="max-w-[65ch] font-serif text-reading">
          Back-end developer working with C# and .NET on financial systems, and
          building AI applications with agents and retrieval. This text uses the
          reading typeface and line height.
        </p>

        <div className="flex flex-wrap items-center gap-4 rounded-lg border border-line bg-surface p-6">
          <a href="#tokens" className="text-accent underline underline-offset-4">
            Accent link
          </a>
          <button
            type="button"
            className="rounded-md bg-accent px-5 py-3 font-medium text-on-accent"
          >
            {ui.cta.viewProjects}
          </button>
          <button
            type="button"
            className="rounded-md border border-line-strong px-5 py-3 font-medium"
          >
            Secondary action
          </button>
        </div>
      </main>
    </div>
  )
}
