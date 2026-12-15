import { Moon, Sun } from 'lucide-react'
import { useLang } from '../../i18n/useLang'
import { useTheme } from '../../theme/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { ui } = useLang()
  const label =
    theme === 'dark' ? ui.themeToggle.switchToLight : ui.themeToggle.switchToDark
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-md border border-line-strong text-fg transition-colors hover:border-accent hover:text-accent"
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  )
}
