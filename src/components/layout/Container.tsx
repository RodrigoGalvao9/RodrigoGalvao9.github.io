import type { ReactNode } from 'react'

export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-4xl px-6 md:px-12 lg:px-16">{children}</div>
}
