import { Menu, X } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { profile } from '../../content/profile'
import { sectionIds } from '../../content/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useLang } from '../../i18n/useLang'
import { LanguageToggle } from '../ui/LanguageToggle'
import { ThemeToggle } from '../ui/ThemeToggle'

const MENU_ID = 'site-menu'

/**
 * One header for every size. On large screens it is a fixed side column with
 * the navigation always visible; below that it is a sticky top bar and the
 * navigation and toggles open in a panel.
 */
export function SiteHeader() {
  const { t, ui } = useLang()
  const activeId = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      menuButton.current?.focus()
    }
  }

  return (
    <header
      onKeyDown={handleKeyDown}
      className="sticky top-0 z-40 border-b border-line bg-bg lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col lg:border-b-0 lg:border-r lg:px-8 lg:py-10"
    >
      <div className="flex items-center justify-between px-6 py-3 md:px-12 lg:block lg:p-0">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-display text-heading-3 font-semibold"
        >
          {profile.name}
        </a>
        <p className="mt-1 hidden text-balance text-caption text-muted lg:block">{t(profile.title)}</p>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={MENU_ID}
          aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
          className="inline-flex size-11 items-center justify-center rounded-md border border-line-strong lg:hidden"
        >
          {open ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <div
        id={MENU_ID}
        className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-6 border-b border-line bg-bg px-6 py-6 md:px-12 lg:static lg:mt-14 lg:flex lg:flex-1 lg:justify-between lg:border-b-0 lg:p-0`}
      >
        <nav aria-label={ui.nav.label}>
          <ul className="flex flex-col">
            {sectionIds.map((id) => {
              const isActive = id === activeId
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center border-l-2 pl-4 transition-colors ${
                      isActive
                        ? 'border-accent font-semibold text-fg'
                        : 'border-line text-muted hover:text-fg'
                    }`}
                  >
                    {ui.nav[id]}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
