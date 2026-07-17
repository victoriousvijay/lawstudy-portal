import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getSemester, getSubjectRoute, countTotalUnits } from '../../data/course'
import { getMaterialsForSemester } from '../../data/study-material'
import { SubjectCard } from '../../components/syllabus/SubjectCard'
import { ProgressRing } from '../../components/progress/ProgressRing'
import { ContinueStudyingCard } from '../../components/progress/ContinueStudyingCard'
import { RecentlyViewedList } from '../../components/progress/RecentlyViewedList'
import { SourceNotice } from '../../components/shared/SourceNotice'
import { QuickActionsGrid } from '../../components/dashboard/QuickActionsGrid'
import { useProgress } from '../../hooks/useProgress'
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed'
import { useBookmarks } from '../../hooks/useBookmarks'

const CURRENT_SEMESTER = 6

export function DashboardPage() {
  const semester = getSemester(CURRENT_SEMESTER)
  const { progress } = useProgress()
  const { recentItems } = useRecentlyViewed()
  const { bookmarks } = useBookmarks()

  if (!semester) return null

  const totalUnits = countTotalUnits(semester.subjects)
  const completedUnits = semester.subjects
    .flatMap((subject) => subject.units)
    .filter((unit) => progress.completedUnitIds.includes(unit.id)).length
  const availableMaterialCount = getMaterialsForSemester(CURRENT_SEMESTER).length

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-[var(--color-muted)]">Welcome back</p>
        <h1 className="text-xl font-bold text-[var(--color-ink)] md:text-2xl">
          B.A. LL.B. Academic Companion
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Currently studying · Year {semester.year} · Semester {semester.number}
        </p>
      </div>

      <section className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-blush)] p-5">
        <ProgressRing value={completedUnits} max={totalUnits} size={72} />
        <div>
          <p className="text-sm font-semibold text-[var(--color-ink)]">
            Semester {CURRENT_SEMESTER} progress
          </p>
          <p className="text-sm text-[var(--color-muted)]">
            {completedUnits} of {totalUnits} units complete · {availableMaterialCount} materials available
          </p>
          <Link
            to={`/year/${semester.year}/semester/${semester.number}`}
            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-maroon)]"
          >
            View semester <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {recentItems[0] && <ContinueStudyingCard item={recentItems[0]} />}

      <QuickActionsGrid />

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[var(--color-ink)]">
            Semester {CURRENT_SEMESTER} subjects
          </h2>
          <Link to="/study-material" className="text-sm font-medium text-[var(--color-maroon)]">
            Study material
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {semester.subjects.map((subject) => {
            const completed = subject.units.filter((unit) =>
              progress.completedUnitIds.includes(unit.id),
            ).length
            return (
              <SubjectCard
                key={subject.id}
                subject={subject}
                to={getSubjectRoute(subject)}
                completedUnits={completed}
              />
            )
          })}
        </div>
      </section>

      {recentItems.length > 0 && (
        <section>
          <h2 className="mb-3 text-base font-semibold text-[var(--color-ink)]">
            Recently viewed
          </h2>
          <RecentlyViewedList items={recentItems.slice(0, 5)} />
        </section>
      )}

      <section className="rounded-xl border border-[var(--color-border)] p-4">
        <h2 className="text-sm font-semibold text-[var(--color-ink)]">Your bookmarks</h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {bookmarks.subjectIds.length + bookmarks.unitIds.length + bookmarks.materialIds.length}{' '}
          items bookmarked
        </p>
        <Link
          to="/bookmarks"
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-maroon)]"
        >
          View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>

      <SourceNotice />
    </div>
  )
}
