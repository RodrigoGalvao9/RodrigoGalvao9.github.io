import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-line py-20 lg:py-28"
    >
      <h2 id={headingId} className="font-display text-heading-2 font-semibold">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}
