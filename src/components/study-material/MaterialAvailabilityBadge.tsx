import { CheckCircle2, Clock } from 'lucide-react'
import { cn } from '../../utils/cn'
import type { MaterialAvailability } from '../../types'

export function MaterialAvailabilityBadge({
  status,
}: {
  status: MaterialAvailability
}) {
  const isAvailable = status === 'available'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium',
        isAvailable
          ? 'bg-[var(--color-available)]/10 text-[var(--color-available)]'
          : 'bg-[var(--color-coming-soon)] text-[var(--color-coming-soon-text)]',
      )}
    >
      {isAvailable ? (
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {isAvailable ? 'Available' : 'Coming Soon'}
    </span>
  )
}
