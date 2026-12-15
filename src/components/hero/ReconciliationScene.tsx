import { Check } from 'lucide-react'
import { useLang } from '../../i18n/useLang'
import {
  difference,
  entries,
  formatAmount,
  isResolved,
  receivedAmount,
} from './reconciliation'
import { useReconciliationStep } from './useReconciliationStep'

/**
 * Decorative hero illustration: two columns of entries that get matched one by
 * one until the difference reaches zero. It plays once; everything it shows is
 * in the DOM from the first render, so nothing moves around when it runs.
 */
export function ReconciliationScene() {
  const { language, ui } = useLang()
  const step = useReconciliationStep(entries.length)
  const gap = difference(entries, step)
  const settled = gap === 0

  return (
    <div
      role="img"
      aria-label={ui.reconciliation.ariaLabel}
      className="w-full max-w-xs rounded-lg border border-line bg-surface p-5 tabular-nums"
    >
      <div className="grid grid-cols-[auto_1fr_1fr_1rem] items-center gap-x-4 gap-y-3">
        <span />
        <span className="text-right text-caption text-muted">{ui.reconciliation.recorded}</span>
        <span className="text-right text-caption text-muted">{ui.reconciliation.received}</span>
        <span />

        {entries.map((entry, index) => {
          const resolved = isResolved(index, step)
          return (
            <div key={entry.ref} className="contents">
              <span className="text-caption text-muted">{entry.ref}</span>
              <span className="text-right">{formatAmount(entry.recorded, language)}</span>
              <span
                className={`text-right motion-safe:transition-colors motion-safe:duration-500 ${
                  resolved ? 'text-fg' : 'text-muted'
                }`}
              >
                {formatAmount(receivedAmount(entry, resolved), language)}
              </span>
              <Check
                aria-hidden="true"
                className={`size-4 text-accent motion-safe:transition-opacity motion-safe:duration-500 ${
                  resolved ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
        <span className="text-caption text-muted">{ui.reconciliation.difference}</span>
        <span
          className={`font-semibold motion-safe:transition-colors motion-safe:duration-500 ${
            settled ? 'text-accent' : 'text-fg'
          }`}
        >
          {formatAmount(gap, language)}
        </span>
      </div>
    </div>
  )
}
