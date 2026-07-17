import { NavLink } from 'react-router-dom'
import {
  BookMarked,
  Bookmark,
  CalendarClock,
  FolderOpen,
  Gavel,
  KeyRound,
  LayoutDashboard,
  LibraryBig,
  Scale,
  Search,
  Settings,
  StickyNote,
  TrendingUp,
} from 'lucide-react'
import { cn } from '../../utils/cn'

interface SidebarLink {
  to: string
  label: string
  icon: typeof LayoutDashboard
  end?: boolean
}

const PRIMARY_LINKS: SidebarLink[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/syllabus', label: 'My Course', icon: LibraryBig },
]

const YEAR_LINKS: SidebarLink[] = [1, 2, 3, 4, 5].map((year) => ({
  to: `/syllabus?year=${year}`,
  label: `Year ${year}`,
  icon: Scale,
}))

const BROWSE_LINKS: SidebarLink[] = [
  { to: '/syllabus', label: 'All Semesters', icon: LibraryBig },
  { to: '/syllabus', label: 'All Subjects', icon: LibraryBig },
  { to: '/study-material', label: 'Study Material', icon: FolderOpen },
  { to: '/cases', label: 'Cases', icon: Gavel },
  { to: '/syllabus?practical=true', label: 'Practical & Clinical Papers', icon: Gavel },
]

const TOOLS_LINKS: SidebarLink[] = [
  { to: '/tasks', label: 'Tasks', icon: CalendarClock },
  { to: '/notes', label: 'My Notes', icon: StickyNote },
  { to: '/vault', label: 'Vault', icon: KeyRound },
  { to: '/handbook', label: 'Handbook', icon: BookMarked },
]

const PERSONAL_LINKS: SidebarLink[] = [
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/progress', label: 'Study Progress', icon: TrendingUp },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/profile', label: 'Settings', icon: Settings },
]

function SidebarGroup({ links }: { links: SidebarLink[] }) {
  return (
    <ul className="space-y-0.5">
      {links.map((link) => (
        <li key={`${link.to}-${link.label}`}>
          <NavLink
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              cn(
                'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[var(--color-blush)] text-[var(--color-maroon-dark)]'
                  : 'text-[var(--color-ink)] hover:bg-[var(--color-blush)]',
              )
            }
          >
            <link.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{link.label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export function DesktopSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-[var(--color-border)] bg-[var(--color-surface)] md:block">
      <div className="sticky top-0 flex h-screen flex-col overflow-y-auto p-4">
        <div className="mb-6 flex items-center gap-2 px-2">
          <Scale className="h-6 w-6 text-[var(--color-maroon)]" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold leading-tight text-[var(--color-ink)]">
              Vrinda LLB Study Portal
            </p>
            <p className="text-xs leading-tight text-[var(--color-muted)]">
              B.A. LL.B. Academic Companion
            </p>
          </div>
        </div>

        <nav aria-label="Primary" className="flex-1 space-y-6">
          <SidebarGroup links={PRIMARY_LINKS} />

          <div>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">
              Years
            </p>
            <SidebarGroup links={YEAR_LINKS} />
          </div>

          <div>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">
              Browse
            </p>
            <SidebarGroup links={BROWSE_LINKS} />
          </div>

          <div>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">
              Tools
            </p>
            <SidebarGroup links={TOOLS_LINKS} />
          </div>

          <div>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">
              You
            </p>
            <SidebarGroup links={PERSONAL_LINKS} />
          </div>
        </nav>
      </div>
    </aside>
  )
}
