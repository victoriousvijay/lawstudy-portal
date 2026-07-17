import { Link } from 'react-router-dom'
import {
  BookMarked,
  BookOpen,
  Bookmark,
  CalendarClock,
  Gavel,
  KeyRound,
  Search,
  StickyNote,
} from 'lucide-react'

const ACTIONS = [
  { to: '/syllabus', label: 'Complete syllabus', icon: BookOpen },
  { to: '/tasks', label: 'Tasks', icon: CalendarClock },
  { to: '/notes', label: 'My notes', icon: StickyNote },
  { to: '/vault', label: 'Vault', icon: KeyRound },
  { to: '/handbook', label: 'Handbook', icon: BookMarked },
  { to: '/cases', label: 'Cases', icon: Gavel },
  { to: '/search', label: 'Search a topic', icon: Search },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
] as const

export function QuickActionsGrid() {
  return (
    <section>
      <h2 className="mb-3 text-base font-semibold text-[var(--color-ink)]">Quick actions</h2>
      <div className="grid grid-cols-3 gap-3">
        {ACTIONS.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-3 text-center transition-colors hover:border-[var(--color-maroon)] hover:bg-[var(--color-blush)]"
          >
            <action.icon className="h-5 w-5 text-[var(--color-maroon)]" aria-hidden="true" />
            <span className="text-xs font-medium leading-tight text-[var(--color-ink)]">
              {action.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
