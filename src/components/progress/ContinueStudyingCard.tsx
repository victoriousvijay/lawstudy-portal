import { Link } from 'react-router-dom'
import { ArrowRight, PlayCircle } from 'lucide-react'
import type { RecentItem } from '../../types'

export function ContinueStudyingCard({ item }: { item: RecentItem }) {
  return (
    <Link
      to={item.route}
      className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-blush)] p-4 hover:border-[var(--color-maroon)]"
    >
      <PlayCircle className="h-8 w-8 shrink-0 text-[var(--color-maroon)]" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-maroon-dark)]">
          Continue studying
        </p>
        <p className="truncate text-sm font-medium text-[var(--color-ink)]">{item.title}</p>
      </div>
      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-maroon)]" aria-hidden="true" />
    </Link>
  )
}
