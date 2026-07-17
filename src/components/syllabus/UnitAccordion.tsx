import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'
import { TopicChecklist } from './TopicChecklist'
import { MaterialAvailabilityBadge } from '../study-material/MaterialAvailabilityBadge'
import { BookmarkButton } from '../progress/BookmarkButton'
import { useProgress } from '../../hooks/useProgress'
import type { LawUnit } from '../../types'

interface UnitAccordionProps {
  unit: LawUnit
  defaultOpen?: boolean
}

export function UnitAccordion({ unit, defaultOpen = false }: UnitAccordionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const { isUnitComplete, toggleUnit } = useProgress()
  const panelId = useId()
  const complete = isUnitComplete(unit.id)

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-border)]">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
          className="flex min-h-11 w-full items-center justify-between gap-3 bg-[var(--color-surface)] px-4 py-3 text-left"
        >
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span className="shrink-0 rounded-full bg-[var(--color-blush)] px-2 py-0.5 text-xs font-semibold text-[var(--color-maroon)]">
              Unit {unit.number}
            </span>
            <span className="truncate text-sm font-medium text-[var(--color-ink)]">
              {unit.title}
            </span>
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform',
              open && 'rotate-180',
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      {open && (
        <div id={panelId} className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <MaterialAvailabilityBadge status={unit.materialStatus} />
            <div className="flex items-center gap-1">
              <BookmarkButton kind="unit" id={unit.id} label={unit.title} size="sm" />
              <label className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-2 text-xs font-medium text-[var(--color-ink)]">
                <input
                  type="checkbox"
                  checked={complete}
                  onChange={() => toggleUnit(unit.id)}
                  className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-maroon)]"
                />
                Mark unit complete
              </label>
            </div>
          </div>
          <TopicChecklist unitId={unit.id} topics={unit.topics} />
        </div>
      )}
    </div>
  )
}
