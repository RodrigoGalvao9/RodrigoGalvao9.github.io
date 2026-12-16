import { education, certifications, experience, spokenLanguages } from '../../content/experience'
import { useLang } from '../../i18n/useLang'
import { byStartDescending, formatPeriod } from '../../lib/period'
import type { EducationEntry, ExperienceEntry, Period } from '../../types/content'
import { Section } from '../layout/Section'

type TimelineItem =
  | { kind: 'work'; id: string; period: Period; entry: ExperienceEntry }
  | { kind: 'education'; id: string; period: Period; entry: EducationEntry }

const timeline: TimelineItem[] = [
  ...experience.map((entry) => ({ kind: 'work' as const, id: entry.id, period: entry.period, entry })),
  ...education.map((entry) => ({
    kind: 'education' as const,
    id: entry.id,
    period: entry.period,
    entry,
  })),
].sort(byStartDescending)

export function Experience() {
  const { t, ui, language } = useLang()

  return (
    <Section id="experience" title={ui.nav.experience}>
      <ol className="ml-2 border-l border-line-strong">
        {timeline.map((item) => {
          const headingId = `timeline-${item.id}`
          const period = formatPeriod(item.period, language, ui.experience.present)
          const inProgress = item.kind === 'education' && item.entry.inProgress

          return (
            <li key={item.id} aria-labelledby={headingId} className="relative pb-12 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-2 size-2.5 rounded-full border border-line-strong bg-bg"
              />
              <p className="font-mono text-caption text-muted">
                {period}
                {inProgress ? ` (${ui.experience.inProgress})` : ''}
                <span className="sr-only">
                  , {item.kind === 'work' ? ui.experience.work : ui.experience.education}
                </span>
              </p>

              {item.kind === 'work' ? (
                <>
                  <h3 id={headingId} className="mt-1 font-display text-heading-3 font-semibold">
                    {t(item.entry.role)}
                    <span className="text-muted"> · {item.entry.organization}</span>
                  </h3>
                  <ul className="mt-4 flex max-w-[65ch] list-disc flex-col gap-2 pl-5 marker:text-line-strong">
                    {t(item.entry.highlights).map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <h3 id={headingId} className="mt-1 font-display text-heading-3 font-semibold">
                    {t(item.entry.degree)}
                  </h3>
                  <p className="mt-1 text-muted">{t(item.entry.institution)}</p>
                </>
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="font-display text-heading-3 font-semibold">
            {ui.experience.certifications}
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {certifications.map((certification) => (
              <li key={certification.id}>
                <p>{t(certification.name)}</p>
                {certification.description ? (
                  <p className="mt-1 text-muted">{t(certification.description)}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-heading-3 font-semibold">{ui.experience.languages}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {spokenLanguages.map((spoken) => (
              <li key={spoken.id} className="flex flex-wrap gap-x-3">
                <span>{t(spoken.name)}</span>
                <span className="text-muted">{t(spoken.level)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
