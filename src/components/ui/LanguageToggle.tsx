import { useLang } from '../../i18n/useLang'
import { LANGUAGES, type Language } from '../../types/content'

// Accessible names start with the visible text (WCAG 2.5.3 Label in Name).
const NAMES: Record<Language, string> = { pt: 'Português', en: 'English' }

export function LanguageToggle() {
  const { language, setLanguage, ui } = useLang()

  return (
    <div
      role="group"
      aria-label={ui.languageToggle.label}
      className="inline-flex overflow-hidden rounded-md border border-line-strong"
    >
      {LANGUAGES.map((code) => {
        const selected = code === language
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={selected}
            aria-label={`${code.toUpperCase()}, ${NAMES[code]}`}
            onClick={() => setLanguage(code)}
            className={`min-h-11 min-w-11 px-3 text-caption font-semibold transition-colors ${
              selected
                ? 'bg-accent text-on-accent'
                : 'text-fg hover:text-accent'
            }`}
          >
            {code.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
