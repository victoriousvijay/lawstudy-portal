import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { LawSubjectIcon } from './LawSubjectIcon'
import { MaterialAvailabilityBadge } from '../study-material/MaterialAvailabilityBadge'
import { BookmarkButton } from '../progress/BookmarkButton'
import type { LawSubject } from '../../types'

interface SubjectCardProps {
  subject: LawSubject
  to: string
  completedUnits?: number
}

export function SubjectCard({ subject, to, completedUnits = 0 }: SubjectCardProps) {
  return (
    <div className="group relative rounded-xl border border-[var(--color-border)] bg-white p-4 transition-shadow hover:shadow-sm">
      <Link to={to} className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-blush)] text-[var(--color-maroon)]">
          <LawSubjectIcon subjectName={subject.name} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-semibold text-[var(--color-ink)]">
              {subject.name}
            </span>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="mt-0.5 block text-xs text-[var(--color-muted)]">
            {subject.paperCode && `Paper ${subject.paperCode} · `}
            Semester {subject.semester} · {subject.units.length} units
            {completedUnits > 0 && ` · ${completedUnits}/${subject.units.length} complete`}
          </span>
          <span className="mt-2 inline-block">
            <MaterialAvailabilityBadge status={subject.materialStatus} />
          </span>
        </span>
      </Link>
      <div className="absolute right-2 top-2">
        <BookmarkButton kind="subject" id={subject.id} label={subject.name} size="sm" />
      </div>
    </div>
  )
}
