import { Link } from 'react-router-dom'
import { Clock3 } from 'lucide-react'
import { formatRelativeTime } from '../../utils/format'
import { EmptyState } from '../shared/EmptyState'
import type { RecentItem } from '../../types'

export function RecentlyViewedList({ items }: { items: RecentItem[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={Clock3}
        title="Nothing viewed yet"
        description="Subjects, units, and materials you open will show up here."
      />
    )
  }

  return (
    <ul className="divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            to={item.route}
            className="flex min-h-11 items-center justify-between gap-3 px-4 py-3 text-sm hover:bg-[var(--color-blush)]"
          >
            <span className="truncate font-medium text-[var(--color-ink)]">
              {item.title}
            </span>
            <span className="shrink-0 text-xs text-[var(--color-muted)]">
              {formatRelativeTime(item.viewedAt)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
