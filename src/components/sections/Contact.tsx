import { profile } from '../../content/profile'
import { useLang } from '../../i18n/useLang'
import { ResumeDownload } from '../contact/ResumeDownload'
import { Button } from '../ui/Button'
import { Section } from '../layout/Section'

const linkClass =
  'inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'

export function Contact() {
  const { t, ui } = useLang()
  const { email, github, linkedin } = profile.links

  return (
    <Section id="contact" title={ui.nav.contact}>
      <p className="max-w-[45ch] font-display text-heading-3 font-medium italic">
        {t(profile.contact.pitch)}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        {email ? <Button href={`mailto:${email}`}>{email}</Button> : null}
        <ul aria-label={ui.contact.links} className="flex flex-wrap gap-x-6">
          <li>
            <a href={github} className={linkClass}>
              {ui.contact.github}
            </a>
          </li>
          <li>
            <a href={linkedin} className={linkClass}>
              {ui.contact.linkedin}
            </a>
          </li>
        </ul>
      </div>

      <ResumeDownload />
    </Section>
  )
}
