import { useLang } from '../../i18n/useLang'

export function SkipLink() {
  const { ui } = useLang()

  return (
    <a
      href="#content"
      className="sr-only rounded-md bg-accent px-4 py-3 font-medium text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
    >
      {ui.skipToContent}
    </a>
  )
}
