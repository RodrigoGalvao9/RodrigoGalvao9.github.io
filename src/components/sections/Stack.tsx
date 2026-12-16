import { stack } from '../../content/stack'
import { useLang } from '../../i18n/useLang'
import { Section } from '../layout/Section'

export function Stack() {
  const { t, ui } = useLang()

  return (
    <Section id="stack" title={ui.nav.stack}>
      <ul className="border-b border-line">
        {stack.map((group) => {
          const titleId = `stack-${group.id}`
          return (
            <li
              key={group.id}
              className="grid gap-x-8 gap-y-3 border-t border-line py-5 sm:grid-cols-[13rem_1fr]"
            >
              <h3 id={titleId} className="font-display text-heading-3 font-semibold">
                {t(group.title)}
              </h3>
              <ul
                aria-labelledby={titleId}
                className="flex flex-wrap gap-x-5 gap-y-1 sm:pt-2 font-mono text-caption text-muted"
              >
                {group.items.map((item) => (
                  <li key={item} className="text-fg">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
