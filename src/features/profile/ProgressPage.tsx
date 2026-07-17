import { Link } from 'react-router-dom'
import { getAllSemesters, getSubjectRoute } from '../../data/course'
import { useProgress } from '../../hooks/useProgress'
import { PageHeader } from '../../components/shared/PageHeader'
import { ProgressBar } from '../../components/progress/ProgressBar'

export function ProgressPage() {
  const { progress } = useProgress()
  const semesters = getAllSemesters()

  return (
    <div className="space-y-6">
      <PageHeader title="Study Progress" description="Unit completion across every semester." />

      {semesters.map((semester) => {
        const totalUnits = semester.subjects.reduce((sum, subject) => sum + subject.units.length, 0)
        const completedUnits = semester.subjects
          .flatMap((subject) => subject.units)
          .filter((unit) => progress.completedUnitIds.includes(unit.id)).length

        return (
          <section key={semester.id} className="rounded-xl border border-[var(--color-border)] p-4">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[var(--color-ink)]">
                Year {semester.year} · Semester {semester.number}
              </h2>
              <span className="text-xs text-[var(--color-muted)]">
                {completedUnits}/{totalUnits} units
              </span>
            </div>
            <ProgressBar value={completedUnits} max={totalUnits} />
            <ul className="mt-3 space-y-1">
              {semester.subjects.map((subject) => {
                const subjectCompleted = subject.units.filter((unit) =>
                  progress.completedUnitIds.includes(unit.id),
                ).length
                return (
                  <li key={subject.id}>
                    <Link
                      to={getSubjectRoute(subject)}
                      className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-[var(--color-blush)]"
                    >
                      <span className="text-[var(--color-ink)]">{subject.name}</span>
                      <span className="text-xs text-[var(--color-muted)]">
                        {subjectCompleted}/{subject.units.length}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
