import { profile } from '../../content/profile'
import { useLang } from '../../i18n/useLang'
import { Section } from '../layout/Section'

export function About() {
  const { t, ui } = useLang()

  return (
    <Section id="about" title={ui.nav.about}>
      <div className="flex max-w-[65ch] flex-col gap-5 text-reading">
        {t(profile.about).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-8 font-mono text-caption text-muted">{t(profile.location)}</p>
    </Section>
  )
}
