import { useLang } from '../../i18n/useLang'

export function ProjectTech({ items }: { items: readonly string[] }) {
  const { ui } = useLang()

  return (
    <ul
      aria-label={ui.projects.technologies}
      className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-caption text-muted"
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
